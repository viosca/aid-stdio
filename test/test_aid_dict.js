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

console.log(`test_aid_dict.js: ${passed} passed`);
