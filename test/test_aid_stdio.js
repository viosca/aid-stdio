#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");
const AIDMp = require("../src/aid-mp.js");
const AIDStdio = require("../src/stdio.js");

console.log("==================================================================");
console.log("  TEST SUITE: AID-Stdio (FD 0-4, Story Cards, Toasts & Boundary)");
console.log("==================================================================");

// 1. unwrapCommandInputWithActor (Say/Do, apostrophes, curly quotes, balanced parens)
{
    const roster = AIDMp.discoverRoster({
        storyCards: [
            { title: "O'Malley", type: "player", description: "{player: true}" },
            { title: "Sam", type: "player", description: '{player: true, aliases: "Sammy"}' }
        ]
    });

    const u1 = AIDStdio.unwrapCommandInputWithActor('> O\'Malley says, "/ie -i"', roster);
    assert.strictEqual(u1.actor, "O'Malley");
    assert.strictEqual(u1.command, "/ie -i");

    const u2 = AIDStdio.unwrapCommandInputWithActor('> Sammy says, \u201C/print "hi" >toast(Sam)\u201D.', roster);
    assert.strictEqual(u2.actor, "Sam");
    assert.strictEqual(u2.command, '/print "hi" >toast(Sam)');

    const u3 = AIDStdio.unwrapCommandInputWithActor('> [POV: 3rd/omniscient] Sam /print "clue" >>card("Notes", notes)', roster);
    assert.strictEqual(u3.actor, "Sam");
    assert.strictEqual(u3.command, '/print "clue" >>card("Notes", notes)');

    const u4 = AIDStdio.unwrapCommandInputWithActor('> You say, "/ec "hi""', roster);
    assert.strictEqual(u4.actor, null);
    assert.strictEqual(u4.command, '/ec "hi"');

    const u5 = AIDStdio.unwrapCommandInputWithActor('> You /ie -i)', roster);
    assert.strictEqual(u5.actor, null);
    assert.strictEqual(u5.command, "/ie -i");
    console.log("   ✔ 1. unwrapCommandInputWithActor (apostrophes, curly quotes, balanced parens) verified");
}

// 2. parseRedirections (FD 0-4, &> coalescing, >&N meta cloning, fail-closed errors)
{
    const p1 = AIDStdio.parseRedirections('"Hello" >toast(Sam, scouts) 4>>card("Session Log", notes)');
    assert.strictEqual(p1.cleanArgs, '"Hello"');
    assert.strictEqual(p1.redirects[1], "toast");
    assert.deepStrictEqual(p1.meta[1], { mode: "append", targets: ["Sam", "scouts"] });
    assert.strictEqual(p1.redirects[4], "storycard");
    assert.deepStrictEqual(p1.meta[4], { mode: "append", card: { title: "Session Log", field: "description" } });
    assert.strictEqual(p1.errors.length, 0);

    const p2 = AIDStdio.parseRedirections('>toast(Sam) 2>&1');
    assert.strictEqual(p2.redirects[2], "toast");
    assert.deepStrictEqual(p2.meta[2], { mode: "append", targets: ["Sam"] });
    assert.notStrictEqual(p2.meta[2], p2.meta[1], "2>&1 must deep-clone meta");

    const p3 = AIDStdio.parseRedirections('>toast(none)');
    assert.strictEqual(p3.redirects[1], "null");
    assert.strictEqual(p3.meta[1], undefined);

    // Fail-closed on malformed redirections
    const pErr = AIDStdio.parseRedirections('secret >card("Notes", bogusfield) 2>toast(Sam');
    assert.strictEqual(pErr.cleanArgs, "secret");
    assert.strictEqual(pErr.redirects[1], "null", "Malformed FD 1 must fail closed to null");
    assert.strictEqual(pErr.redirects[2], "null", "Unclosed '(' on FD 2 must fail closed to null");
    assert.strictEqual(pErr.errors.length, 2);
    console.log("   ✔ 2. parseRedirections (FD 0-4, >&N meta cloning, fail-closed errors) verified");
}

// 3. emitToast (SP string vs MP AidToastEntry[] promotion & coalescing)
{
    const spState = {};
    AIDStdio.emitToast("Line 1", { state: spState });
    AIDStdio.emitToast("Line 2", { state: spState });
    assert.strictEqual(spState.message, "Line 1\nLine 2", "Single-player broadcast must stay plain string");

    const mpState = { message: "Global alert" };
    const roster = AIDMp.discoverRoster({
        storyCards: [
            { title: "Sam", type: "player", description: '{player: true, groups: "party"}' },
            { title: "Elena", type: "player", description: '{player: true, groups: "party"}' }
        ]
    });
    AIDStdio.emitToast("Secret A", { state: mpState, roster }, { targets: ["Sam"] });
    AIDStdio.emitToast("Secret B", { state: mpState, roster }, { targets: ["Sam"] });
    assert(Array.isArray(mpState.message) && mpState.message.length === 2);
    assert.deepStrictEqual(mpState.message[0], { text: "Global alert", visibleTo: ["Sam", "Elena"] });
    assert.deepStrictEqual(mpState.message[1], { text: "Secret A\nSecret B", visibleTo: ["Sam"] });
    console.log("   ✔ 3. emitToast (SP string + MP AidToastEntry[] promotion & coalescing) verified");
}

// 4. writeStoryCardTarget & routeOutput (&>card coalescing, Brain skip, LSIv2 blacklist, CSCP stamp)
{
    const cards = [
        { title: "Elena", keys: '"agent"', type: "Brain", entry: "IE brain", description: "mind" },
        { title: "Elena", keys: "elena\u200D\uFE00\u200Dabc\u200D\uFE00\u200D", type: "character", entry: "Old entry", description: "Old notes" },
        { title: "Shared Library", keys: "Shared Library", type: "class", entry: "userCode()", description: "" }
    ];
    const st = {};
    const rOk = AIDStdio.routeOutput(
        { stdout: "Out line", stderr: "Err line" },
        AIDStdio.parseRedirections('&>card("Elena", notes)'),
        { state: st, storyCards: cards }
    );
    assert.strictEqual(rOk.cardWrites, 1, "&>card must coalesce stdout+stderr into 1 write");
    assert.strictEqual(cards[0].description, "mind", "Brain card must be skipped");
    assert.strictEqual(cards[1].description, "Out line\nErr line");

    // Preserve CSCP stamp on keys
    const rKeys = AIDStdio.writeStoryCardTarget(
        { mode: "append", card: { title: "Elena", field: "keys" } },
        "elena_extra",
        { storyCards: cards }
    );
    assert.strictEqual(rKeys.ok, true);
    assert(cards[1].keys.endsWith("\u200D\uFE00\u200Dabc\u200D\uFE00\u200D"), "CSCP stamp on keys must be preserved");
    assert(cards[1].keys.includes("elena_extra"));

    // Reject LSIv2 card
    const rBlock = AIDStdio.writeStoryCardTarget(
        { mode: "overwrite", card: { title: "Shared Library", field: "entry" } },
        "pwned()",
        { storyCards: cards }
    );
    assert.strictEqual(rBlock.ok, false);
    assert.strictEqual(cards[2].entry, "userCode()");
    console.log("   ✔ 4. writeStoryCardTarget & routeOutput (&> coalescing, Brain skip, LSIv2 block, CSCP stamp) verified");
}

// 5. Boundary helpers (beginModuleInput -> commitModuleCommand -> flushModuleContext -> flushModuleOutput)
{
    const cards = [{ title: "Sam", type: "player", description: "{player: true}" }];
    const st = {};
    const env = { state: st, info: { actionCount: 3, characters: [{ name: "Sam" }] }, storyCards: cards };

    const turnCtx = AIDStdio.beginModuleInput("aid-modules", '> Sam /print "hi" >llm 4>>card("Log", notes)', env);
    assert.strictEqual(turnCtx.actor, "Sam");
    assert.strictEqual(turnCtx.cleanCommand, '/print "hi"');

    const inOut = AIDStdio.commitModuleCommand("aid-modules", turnCtx, {
        env,
        rawInput: '> Sam /print "hi" >llm 4>>card("Log", notes)',
        stdout: "hi"
    });
    assert.strictEqual(inOut, '> Sam /print "hi" >llm 4>>card("Log", notes)');
    assert.strictEqual(st._aid_fd.allowAiTurn, true);

    const [ctxText, ctxStop] = AIDStdio.flushModuleContext("aid-modules", "Story so far.", false, env);
    assert.strictEqual(ctxStop, false);
    assert(ctxText.includes("<SYSTEM>\n[Command Output]"), "flushModuleContext must inject LLM queue");

    const outRes = AIDStdio.flushModuleOutput("aid-modules", "LLM reply text.", env);
    assert.strictEqual(outRes.handled, true);
    assert.strictEqual(outRes.text, "\u200B");
    const logCard = cards.find(c => c.title === "Log");
    assert(logCard && logCard.description === "LLM reply text.", "FD 4 must write LLM output to Log card");
    console.log("   ✔ 5. Boundary lifecycle helpers (FD 4 llmOut routing) verified");
}

// 6. Built UMD bundle evaluation check
{
    const bundlePath = path.resolve(__dirname, "..", "library-aid-stdio.js");
    const code = fs.readFileSync(bundlePath, "utf8");
    const sandbox = { globalThis: null };
    sandbox.globalThis = sandbox;
    vm.runInNewContext(code, sandbox);
    assert(sandbox.AIDMp && typeof sandbox.AIDMp.discoverRoster === "function");
    assert(typeof sandbox.Container === "function");
    assert(sandbox.AIDStdio && typeof sandbox.AIDStdio.parseRedirections === "function");
    assert(typeof sandbox.AIDStdio.wrapContextLore === "function");
    console.log("   ✔ 6. library-aid-stdio.js UMD bundle exports AIDMp, Container, and AIDStdio cleanly");
}

// 7. Non-destructive AIDStdio.wrapContextLore (friend function composing Container)
{
    const cards = [
        { type: "Bonds", title: "Elena", entry: "> Tie: Ally\n> Standing: Trusted" },
        { type: "Person", title: "Marcus", entry: "{ Entity: Marcus\nA scarred captain.\n}" },
        { type: "SysConfig", title: "System Modules", entry: "> Enable: true" },
        { type: "lore", title: "DupA", entry: "Identical duplicate lore block." },
        { type: "lore", title: "DupB", entry: "Identical duplicate lore block." }
    ];
    const ctx = [
        "Named Entities (NER):",
        "> Tie: Ally\n> Standing: Trusted",
        "{ Entity: Marcus\nA scarred captain.\n}",
        "Identical duplicate lore block.",
        "",
        "Recent Story:",
        "Elena nods across the table."
    ].join("\n");
    const out = AIDStdio.wrapContextLore(ctx, cards, { style: "brace" });
    assert(out.includes("{ Bonds: Elena\n> Tie: Ally\n> Standing: Trusted\n}"), "Expected Elena wrapped with Bonds type");
    assert(!out.includes("{ Person: Marcus"), "Already containerized Marcus must not be double-wrapped");
    assert(!out.includes("{ lore: DupA"), "Ambiguous duplicate entry must not be wrapped");
    assert(out.endsWith("Recent Story:\nElena nods across the table."), "Recent Story must remain untouched");
    console.log("   ✔ 7. AIDStdio.wrapContextLore (custom header, no double-wrap, duplicate guard) verified");
}

// 8. Multi-module input cascade: subsequent module's beginModuleInput must NOT clobber earlier module's st._aid_fd
{
    const env = { state: {}, info: { actionCount: 12 }, storyCards: [] };
    const ctx1 = AIDStdio.beginModuleInput("entity-tune", "/et list", env);
    AIDStdio.commitModuleCommand("entity-tune", ctx1, { env, rawInput: "/et list", stdout: "/ET packs: ..." });
    assert(env.state._aid_fd && env.state._aid_fd.ownerMod === "entity-tune", "Expected entity-tune to claim _aid_fd");
    // Second module runs beginModuleInput in the same input hook on the same turn
    AIDStdio.beginModuleInput("loca-lola", "/et list", env);
    assert(env.state._aid_fd && env.state._aid_fd.ownerMod === "entity-tune", "Second module must NOT wipe earlier module's _aid_fd");
    const flushedCtx = AIDStdio.flushModuleContext("entity-tune", "ctx", false, env);
    assert.strictEqual(flushedCtx[0], "ctx", "Expected context text preserved when not >llm");
    const flushedOut = AIDStdio.flushModuleOutput("entity-tune", "LLM output", env);
    assert(flushedOut.handled && flushedOut.text.includes("/ET packs: ..."), "Expected entity-tune output to flush");
    console.log("   ✔ 8. Multi-module input cascade preserves earlier module's _aid_fd");
}

// 9. _aid_fd boundary cases: stale turn cleanup, same-module retry reset, and allowAiTurn (>llm) lifecycle
{
    // Stale _aid_fd from turn 10 must be cleared on turn 11 by any module
    const envStale = { state: {}, info: { actionCount: 10 }, storyCards: [] };
    const c10 = AIDStdio.beginModuleInput("entity-tune", "/et list", envStale);
    AIDStdio.commitModuleCommand("entity-tune", c10, { env: envStale, rawInput: "/et list", stdout: "old" });
    envStale.info.actionCount = 11;
    AIDStdio.beginModuleInput("loca-lola", "You walk into the tavern.", envStale);
    assert.strictEqual(envStale.state._aid_fd, undefined, "Stale _aid_fd from previous actionCount must be cleared");

    // Same-module retry on the same turn clears its own previous _aid_fd
    const envRetry = { state: {}, info: { actionCount: 11 }, storyCards: [] };
    const r1 = AIDStdio.beginModuleInput("entity-tune", "/et list", envRetry);
    AIDStdio.commitModuleCommand("entity-tune", r1, { env: envRetry, rawInput: "/et list", stdout: "first" });
    AIDStdio.beginModuleInput("entity-tune", "Hello world", envRetry);
    assert.strictEqual(envRetry.state._aid_fd, undefined, "Same-module re-invocation on same turn must clear its prior _aid_fd");

    // allowAiTurn = true (>llm / 4>card) preserves _aid_fd through context until output consumes it
    const envAi = { state: {}, info: { actionCount: 12 }, storyCards: [] };
    const cAi = AIDStdio.beginModuleInput("entity-tune", "/et list 1>llm 4>card(Trace)", envAi);
    AIDStdio.commitModuleCommand("entity-tune", cAi, { env: envAi, rawInput: "/et list 1>llm 4>card(Trace)", stdout: "DATA" });
    assert(envAi.state._aid_fd && envAi.state._aid_fd.allowAiTurn === true, "Expected allowAiTurn=true");
    const ctxAi = AIDStdio.flushModuleContext("entity-tune", "Prompt base", false, envAi);
    assert(ctxAi[0].includes("DATA"), "Expected >llm to inject stdout into context");
    assert(envAi.state._aid_fd, "Expected _aid_fd preserved until output hook for allowAiTurn");
    const outAi = AIDStdio.flushModuleOutput("entity-tune", "AI response", envAi);
    assert(outAi.handled, "Expected 4>card to handle output");
    assert.strictEqual(envAi.state._aid_fd, undefined, "Expected _aid_fd deleted after output flush");
    const traceCard = envAi.storyCards.find(c => c.title === "Trace");
    assert(traceCard && String(traceCard.entry || "").includes("AI response"), "Expected 4>card(Trace) to capture AI response");
    console.log("   ✔ 9. _aid_fd boundary cases (stale turn cleanup, same-module retry, >llm + 4>card lifecycle) verified");
}

// 10. AIDStdio.alias (canonical command + runtime alias validation, collision check, matcher & reset)
{
    const env = {
        state: {
            _aid_modules: {
                "entity-cards": { prefix: "/entity-cards", aliases: ["/ec", "/ac"] }
            }
        }
    };
    const A = AIDStdio.alias;
    assert(A && typeof A.applyAliasCommand === "function", "Expected AIDStdio.alias exported");
    assert.deepStrictEqual(A.getActiveAliases("inner-entity", "/inner-entity", ["/ie", "/is"], env), ["/ie", "/is"]);

    const show = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "", env });
    assert(show.includes("Canonical: /inner-entity") && show.includes("/ie, /is"), `Unexpected show: ${show}`);

    const col = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "ec", env });
    assert(col.includes('already claimed by "entity-cards"'), `Expected collision error: ${col}`);

    const bad = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "1bad", env });
    assert(bad.includes("Invalid alias"), `Expected invalid error: ${bad}`);

    const same = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "inner-entity", env });
    assert(same.includes("already the canonical command"), `Expected canonical error: ${same}`);

    let synced = null;
    const ok = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "mind", env, onSync: (l) => { synced = l; } });
    assert(ok.includes("Active alias set to /mind"), `Expected set ok: ${ok}`);
    assert.deepStrictEqual(synced, ["/mind"]);
    const rx = A.buildMatcher("inner-entity", "/inner-entity", ["/ie", "/is"], env);
    assert(rx.test("/mind -i") && rx.test("/inner-entity -i") && !rx.test("/ie -i"), "Matcher must match new alias & canonical only");

    const rst = A.applyAliasCommand({ modId: "inner-entity", tag: "IE", canonicalPrefix: "/inner-entity", defaultAliases: ["/ie", "/is"], rawAlias: "reset", env, onSync: (l) => { synced = l; } });
    assert(rst.includes("Reset aliases to default: /ie, /is"), `Expected reset ok: ${rst}`);
    assert.deepStrictEqual(synced, ["/ie", "/is"]);
    console.log("   ✔ 10. AIDStdio.alias (validation, collision check, matcher & reset) verified");
}

console.log("\n==================================================================");
console.log("  🎉 ALL AID-STDIO TESTS PASSED (100% SUCCESS)");
console.log("==================================================================");
