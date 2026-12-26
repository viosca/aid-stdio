#!/usr/bin/env node
"use strict";

const assert = require("assert");
const { Container } = require("../src/container.js");

console.log("\n==================================================================");
console.log("  TEST SUITE: Generic Container Module (Brace, Bracket, XML)");
console.log("==================================================================");

// 1. Default brace style ({}) with type + title
{
    const c = new Container({ style: "{}" });
    const wrapped = c.wrap("> Loyalty: High\n> Trust: Warm", { type: "Bonds", title: "Elena" });
    assert.strictEqual(wrapped, "{ Bonds: Elena\n> Loyalty: High\n> Trust: Warm\n}");
    assert.strictEqual(c.isWrapped(wrapped, { type: "Bonds", title: "Elena" }), true);
    assert.strictEqual(c.wrap(wrapped, { type: "Bonds", title: "Elena" }), wrapped, "wrap must be idempotent");
    assert.strictEqual(c.unwrap(wrapped, { type: "Bonds", title: "Elena" }), "> Loyalty: High\n> Trust: Warm");
    console.log("   ✔ 1. Brace ({}) style wrap, idempotency, and unwrap verified");
}

// 2. Bracket style ([])
{
    const c = new Container({ style: "[]" });
    const wrapped = c.wrap("A quiet harbor.", { type: "Location", title: "Old Dock" });
    assert.strictEqual(wrapped, "[Location: Old Dock]\nA quiet harbor.\n[/Location]");
    assert.strictEqual(c.unwrap(wrapped, { type: "Location", title: "Old Dock" }), "A quiet harbor.");
    console.log("   ✔ 2. Bracket ([]) style wrap & unwrap verified");
}

// 3. XML style (<>) with attribute escaping
{
    const c = new Container({ style: "xml" });
    const wrapped = c.wrap("A ledger keeper.", { type: "Person", title: 'Elena "V"' });
    assert.strictEqual(wrapped, '<person name="Elena &quot;V&quot;">\nA ledger keeper.\n</person>');
    assert.strictEqual(c.unwrap(wrapped, { type: "Person", title: 'Elena "V"' }), "A ledger keeper.");
    console.log("   ✔ 3. XML (<>) style wrap, escaping, & unwrap verified");
}

// 4. Custom Entity-Cards style ({ Entity: ... \n}) + maxLen + process()
{
    const ec = new Container({ open: "{ Entity: ", close: "\n}", maxLen: 40 });
    const wrapped = ec.wrap("1234567890123456789012345678901234567890");
    assert(wrapped.length <= 40, `Expected <= 40 chars, got ${wrapped.length}`);
    assert(wrapped.startsWith("{ Entity: ") && wrapped.endsWith("\n}"));
    const processed = ec.process(wrapped, s => s.slice(0, 5));
    assert.strictEqual(processed, "{ Entity: 12345\n}");
    assert.strictEqual(ec.unwrap("Unwrapped text\n}"), "Unwrapped text\n}", "unwrap must not strip closing brace if open is absent");
    console.log("   ✔ 4. Custom EC-style delimiters, maxLen, process(), & safe unwrap verified");
}

// 5. Non-destructive wrapContextLore (with rewritten ECContextHeader, skips already wrapped & duplicates)
{
    const c = new Container({ style: "brace" });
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
    const out = c.wrapContextLore(ctx, cards);
    assert(out.includes("{ Bonds: Elena\n> Tie: Ally\n> Standing: Trusted\n}"), "Expected Elena wrapped with Bonds type");
    assert(!out.includes("{ Person: Marcus"), "Already containerized Marcus must not be double-wrapped");
    assert(!out.includes("{ lore: DupA"), "Ambiguous duplicate entry must not be wrapped");
    assert(out.endsWith("Recent Story:\nElena nods across the table."), "Recent Story must remain untouched");
    console.log("   ✔ 5. Non-destructive wrapContextLore (custom header, no double-wrap, duplicate guard) verified");
}

// 6. Tagname-free pass-through & missing type handling (no invented "Card" default, optional requireType)
{
    const c = new Container({ style: "brace" });
    assert.strictEqual(c.wrap("Fact.", { type: "custom_tag", title: "Alpha" }), "{ custom_tag: Alpha\nFact.\n}");
    assert.strictEqual(c.wrap("Fact.", { title: "Alpha" }), "{ Alpha\nFact.\n}");
    assert.strictEqual(c.wrap("Fact."), "{\nFact.\n}");

    const b = new Container({ style: "bracket" });
    assert.strictEqual(b.wrap("Fact.", { title: "Alpha" }), "[Alpha]\nFact.\n[/Alpha]");
    assert.strictEqual(b.wrap("Fact."), "[\nFact.\n]");

    const strict = new Container({ style: "brace", requireType: true });
    assert.throws(() => strict.wrap("Fact.", { title: "Alpha" }), /meta\.type is required/);
    console.log("   ✔ 6. Tagname-free pass-through, typeless containers, & requireType verified");
}

console.log("\n==================================================================");
console.log("  🎉 ALL CONTAINER MODULE TESTS PASSED (100%)");
console.log("==================================================================\n");
