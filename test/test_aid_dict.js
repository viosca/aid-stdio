"use strict";

const assert = require("assert");
const path = require("path");
const AIDDict = require(path.resolve(__dirname, "..", "src", "aid-dict.js"));
const AIDStdio = require(path.resolve(__dirname, "..", "src", "stdio.js"));

let passed = 0;
function test(name, fn) {
    AIDDict.clearCache();
    AIDDict.setActiveLang(null);
    delete globalThis.AID_DICTS;
    delete globalThis.AID_CSCP;
    fn();
    passed++;
}

test("builtin common.* baseline loads cleanly", () => {
    assert(AIDDict.has("common.venues", "tavern"));
    assert(AIDDict.has("common.honorifics", "mx."));
    assert(AIDDict.has("common.abbreviations", "Mx"));
    assert(AIDDict.has("common.ooc_markers", "OOC"));
    assert(AIDDict.has("common.non_person_types", "organization"));
    assert(AIDDict.has("common.pe_headings", "ai instructions"));
});

test("SysDict subset-YAML parses +, -, colons in values, and maps without crashing on bad lines", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict Pack: fantasy [ON]",
            keys: "",
            entry: "priority: 60\nlang: *",
            description: [
                "# Fantasy overrides",
                "common.venues:",
                "  + guildhall",
                "  - office",
                "common.ooc_markers:",
                "  + OOC:",
                "ec.type_aliases:",
                "  sect: Organization",
                "bad line outside section",
                "common.venues:",
                "  unrecognized token"
            ].join("\n")
        },
        {
            type: "SysDict",
            title: "Dict Pack: disabled-pack [OFF]",
            keys: "",
            entry: "",
            description: "common.venues:\n  + spaceship"
        }
    ];

    assert(AIDDict.has("common.venues", "guildhall", { storyCards: cards }));
    assert(!AIDDict.has("common.venues", "office", { storyCards: cards }));
    assert(!AIDDict.has("common.venues", "spaceship", { storyCards: cards }));
    assert(AIDDict.has("common.ooc_markers", "ooc:", { storyCards: cards }));
    assert.strictEqual(AIDDict.getMap("ec.type_aliases", { storyCards: cards }).sect, "Organization");
    assert(AIDDict.getWarnings().length >= 2);
});

test("SysDict JSON opt-in and deterministic priority ordering", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict Pack: high-prio",
            keys: "",
            entry: "priority: 90",
            description: JSON.stringify({
                dicts: {
                    "ec.banned_entities": { op: "remove", remove: ["dragon"] }
                }
            })
        },
        {
            type: "SysDict",
            title: "Dict Pack: mid-prio",
            keys: "",
            entry: "priority: 50",
            description: "ec.banned_entities:\n  + dragon\n  + elf"
        }
    ];

    const set = AIDDict.getSet("ec.banned_entities", { storyCards: cards });
    assert(!set.has("dragon"));
    assert(set.has("elf"));
});

test("lang filtering excludes en when activeLang is es unless includeEn is true", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict Pack: es-core",
            keys: "",
            entry: "lang: es\npriority: 20",
            description: "ie.filler_inputs:\n  + vale\n  + sí"
        }
    ];

    AIDDict.setActiveLang("es-MX");
    assert(!AIDDict.has("common.venues", "tavern", { storyCards: cards }));
    assert(AIDDict.has("common.ooc_markers", "ooc", { storyCards: cards }));
    assert(AIDDict.has("ie.filler_inputs", "vale", { storyCards: cards }));
    assert(AIDDict.has("common.venues", "tavern", { storyCards: cards, includeEn: true }));
});

test("safe regex builder escapes metacharacters, sorts longest-first, and uses Unicode boundaries", () => {
    const rx = AIDDict.unicodeWordRx(["c++", "walk", "walk out", "été", "はい"], "iu");
    assert(rx.test("she chose c++ today"));
    assert.strictEqual("walk out".match(rx)[0], "walk out");
    assert(rx.test("l'été arrive"));
    assert(rx.test("はい！"));
    assert(!rx.test("walking"));
});

test("AIDStdio writeStoryCardTarget blocks writes to SysDict cards", () => {
    const cards = [
        { type: "SysDict", title: "Dict Pack: fantasy [ON]", keys: "", entry: "", description: "ok" }
    ];
    const res = AIDStdio.writeStoryCardTarget({ title: "Dict Pack: fantasy [ON]", field: "entry", append: false }, "hacked", { storyCards: cards });
    assert.strictEqual(res.ok, false);
    assert.strictEqual(cards[0].entry, "");
});

test("per-section [lang] tags isolate languages and switch cleanly without stale cache", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict: Romance Languages",
            keys: "",
            entry: "id: locale-group-romance\nlang: es,fr,gl\npriority: 15\nmode: merge",
            description: [
                "ec.minor_words [es]:",
                "  + de",
                "  + la",
                "ec.minor_words [fr]:",
                "  + du",
                "  + le",
                "ec.minor_words [es, gl]:",
                "  + dos",
                "ec.minor_words [*]:",
                "  + universal",
                "ie.filler_inputs [fr]:",
                "  + oui"
            ].join("\n")
        }
    ];

    AIDDict.setActiveLang("es");
    let words = AIDDict.getSet("ec.minor_words", { storyCards: cards });
    assert(words.has("de") && words.has("la") && words.has("dos") && words.has("universal"));
    assert(!words.has("du") && !words.has("le"));
    const esPacks = AIDDict.listPacks({ storyCards: cards }).find(p => p.id === "locale-group-romance");
    assert(esPacks && esPacks.namespaces.includes("ec.minor_words"));
    assert(!esPacks.namespaces.includes("ie.filler_inputs"));

    AIDDict.setActiveLang("fr");
    words = AIDDict.getSet("ec.minor_words", { storyCards: cards });
    assert(words.has("du") && words.has("le") && words.has("universal"));
    assert(!words.has("de") && !words.has("dos"));
    const frPacks = AIDDict.listPacks({ storyCards: cards }).find(p => p.id === "locale-group-romance");
    assert(frPacks && frPacks.namespaces.includes("ie.filler_inputs"));

    AIDDict.setActiveLang("gl");
    words = AIDDict.getSet("ec.minor_words", { storyCards: cards });
    assert(words.has("dos") && words.has("universal"));
    assert(!words.has("de") && !words.has("du"));

    AIDDict.setActiveLang("de");
    const dePacks = AIDDict.listPacks({ storyCards: cards }).find(p => p.id === "locale-group-romance");
    assert.strictEqual(dePacks, undefined);
});

test("detectCSCPActiveLang reads Language Code from Loca-LoLa SysConfig for conlangs", () => {
    const cards = [
        {
            type: "SysConfig",
            title: "Loca-LoLa [ON]",
            keys: "",
            entry: "> Active Language: High Elvish\n> Language Code: x-elvish",
            description: ""
        }
    ];
    assert.strictEqual(AIDDict.getActiveLang({ storyCards: cards }), "x-elvish");
});

test("unquoteValue unescapes \\n and parseSubsetYamlBody supports block scalar key: |", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict: Help Pack",
            keys: "",
            entry: "id: help-test\nlang: es\npriority: 20",
            description: [
                "am.ui [es]:",
                "  boot: \"Línea 1\\nLínea 2\"",
                "  help: |",
                "    Ayuda línea 1",
                "      indentado",
                "",
                "    Ayuda línea 4",
                "  after: listo"
            ].join("\n")
        }
    ];
    AIDDict.setActiveLang("es");
    const m = AIDDict.getMap("am.ui", { storyCards: cards, lowercase: false });
    assert.strictEqual(m.boot, "Línea 1\nLínea 2");
    assert.strictEqual(m.help, "Ayuda línea 1\n  indentado\n\nAyuda línea 4");
    assert.strictEqual(m.after, "listo");
});

test("SysDict lifecycle helpers: findPackCard, seedPacks, setPackEnabled, resetPack, getCatalogStatus", () => {
    AIDDict.clearCache();
    AIDDict.setActiveLang("en");
    const cards = [];
    const fantasy = {
        id: "genre-fantasy",
        title: "Dict Pack: genre-fantasy [ON]",
        aliases: ["fantasy"],
        entry: "id: genre-fantasy\nversion: 1.0.0\nlang: *\npriority: 50\nmode: merge",
        description: "ec.banned_entities:\n  + goblin\n  + mana"
    };
    const medical = {
        id: "frames-medical",
        title: "Dict: Medical Overlay [ON]",
        aliases: ["medical"],
        entry: "id: frames-medical\nversion: 1.0.0\nlang: *\npriority: 50\nmode: merge",
        description: "common.venues:\n  + infirmary"
    };

    // Initial seed adds both packs
    let r = AIDDict.seedPacks([fantasy, medical], { storyCards: cards });
    assert.strictEqual(r.added, 2);
    assert.strictEqual(r.skipped, 0);
    assert.strictEqual(cards.length, 2);

    // Re-seeding is idempotent (skips existing)
    r = AIDDict.seedPacks([fantasy, medical], { storyCards: cards });
    assert.strictEqual(r.added, 0);
    assert.strictEqual(r.skipped, 2);

    // findPackCard matches by entry id, Dict/Dict Pack prefix, and fallback array
    assert.strictEqual(AIDDict.findPackCard(cards, "genre-fantasy"), cards[0]);
    assert.strictEqual(AIDDict.findPackCard(cards, "medical-overlay"), cards[1]);
    assert.strictEqual(AIDDict.findPackCard(cards, ["nope", "genre-fantasy"]), cards[0]);
    assert.strictEqual(AIDDict.findPackCard(cards, "missing"), null);

    // Active pack resolves terms
    assert(AIDDict.has("ec.banned_entities", "goblin", { storyCards: cards }));

    // Custom edit survives toggling OFF/ON
    cards[0].description += "\n  + troll";
    const offRes = AIDDict.setPackEnabled(cards, "genre-fantasy", false);
    assert.strictEqual(offRes.found, true);
    assert.strictEqual(offRes.changed, true);
    assert.strictEqual(offRes.enabled, false);
    assert.strictEqual(cards[0].title, "Dict Pack: genre-fantasy [OFF]");
    assert(!AIDDict.has("ec.banned_entities", "goblin", { storyCards: cards }));

    // Re-seeding still skips [OFF] cards
    r = AIDDict.seedPacks([fantasy], { storyCards: cards });
    assert.strictEqual(r.added, 0);
    assert.strictEqual(r.skipped, 1);

    // Toggle back ON preserves custom edit
    const onRes = AIDDict.setPackEnabled(cards, "genre-fantasy", true);
    assert.strictEqual(onRes.changed, true);
    assert(AIDDict.has("ec.banned_entities", "troll", { storyCards: cards }));

    // getCatalogStatus reports on, off, and unseeded
    AIDDict.setPackEnabled(cards, "frames-medical", false);
    const scifi = {
        id: "genre-scifi",
        title: "Dict Pack: genre-scifi [ON]",
        entry: "id: genre-scifi\nlang: *\npriority: 50",
        description: "common.venues:\n  + starport"
    };
    const status = AIDDict.getCatalogStatus(cards, [fantasy, medical, scifi]);
    assert.deepStrictEqual(
        status.map(s => [s.id, s.status]),
        [["genre-fantasy", "on"], ["frames-medical", "off"], ["genre-scifi", "unseeded"]]
    );

    // resetPack restores edited card & seeds missing card
    const resetRes = AIDDict.resetPack(cards, fantasy);
    assert.strictEqual(resetRes.action, "reset");
    assert(!AIDDict.has("ec.banned_entities", "troll", { storyCards: cards }));
    assert(AIDDict.has("ec.banned_entities", "goblin", { storyCards: cards }));

    const seedResetRes = AIDDict.resetPack(cards, scifi);
    assert.strictEqual(seedResetRes.action, "seeded");
    assert.strictEqual(cards.length, 3);
    assert(AIDDict.has("common.venues", "starport", { storyCards: cards }));
});

test("setPackEnabled missing pack returns found:false & mode:replace overrides lower priority", () => {
    const cards = [
        {
            type: "SysDict",
            title: "Dict Pack: base [ON]",
            keys: "",
            entry: "id: base\nlang: *\npriority: 20\nmode: merge",
            description: "ec.banned_entities:\n  + goblin\n  + mana"
        },
        {
            type: "SysDict",
            title: "Dict Pack: override [ON]",
            keys: "",
            entry: "id: override\nlang: *\npriority: 60\nmode: replace",
            description: "ec.banned_entities:\n  + laser"
        },
        {
            type: "SysDict",
            title: "Dict Pack: spanish-only [ON]",
            keys: "",
            entry: "id: spanish-only\nlang: es\npriority: 70\nmode: merge",
            description: "common.honorifics:\n  + don\n  + doña"
        }
    ];
    const miss = AIDDict.setPackEnabled(cards, "nonexistent-pack", false);
    assert.deepStrictEqual({ found: miss.found, changed: miss.changed }, { found: false, changed: false });

    AIDDict.setActiveLang("en");
    assert(AIDDict.has("ec.banned_entities", "laser", { storyCards: cards }));
    assert(!AIDDict.has("ec.banned_entities", "goblin", { storyCards: cards }), "mode:replace must discard lower-priority list entries");
    assert(!AIDDict.has("common.honorifics", "don", { storyCards: cards }), "lang:es pack must be inactive when lang=en");

    AIDDict.setActiveLang("es");
    assert(AIDDict.has("common.honorifics", "don", { storyCards: cards }), "lang:es pack must activate when lang=es");
    AIDDict.setActiveLang("en");
});

console.log(`test_aid_dict.js: ${passed} passed`);
