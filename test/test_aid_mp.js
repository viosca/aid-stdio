#!/usr/bin/env node
"use strict";

const assert = require("assert");
const AIDMp = require("../src/aid-mp.js");

console.log("==================================================================");
console.log("  TEST SUITE: AID-MP (Multiplayer Roster & Toast Targets)");
console.log("==================================================================");

// 1. cleanPlayerName
{
    assert.strictEqual(AIDMp.cleanPlayerName("🎭\u200B Sam "), "Sam");
    assert.strictEqual(AIDMp.cleanPlayerName("✦\u200B  Elena  Vance "), "Elena Vance");
    assert.strictEqual(AIDMp.cleanPlayerName("You"), "");
    assert.strictEqual(AIDMp.cleanPlayerName("  \u200B\u200C  "), "");
    console.log("   ✔ 1. cleanPlayerName strips custom IE indicators, ZWS, and 'you'");
}

// 2. discoverRoster (info.characters + Story Card {player: true, groups, aliases} + Brain skip)
{
    const roster = AIDMp.discoverRoster({
        info: { characters: [{ name: "Sam" }, { name: "You" }] },
        storyCards: [
            { title: "Sam", keys: '"agent"', type: "Brain", entry: "secret", description: "{player: true, groups: \"ignore\"}" },
            { title: "Sam", keys: "sam", type: "character", entry: "A scout.", description: '{player: true, groups: "party, scouts", aliases: "Sammy, S"}' },
            { title: "Elena", keys: "elena", type: "player", entry: "A mage.", description: '{player: true, group: "party"}' },
            { title: "Auto-Cards [ON]", keys: "ac", type: "SysConfig", entry: "", description: "{player: true}" }
        ]
    });

    assert.deepStrictEqual(roster.players, ["Sam", "Elena"]);
    assert.strictEqual(roster.isMultiplayer, true);
    assert.strictEqual(roster.aliasToCanon["sammy"], "Sam");
    assert.strictEqual(roster.aliasToCanon["s"], "Sam");
    assert.deepStrictEqual(roster.groups["party"], ["Sam", "Elena"]);
    assert.deepStrictEqual(roster.groups["scouts"], ["Sam"]);
    assert.strictEqual(roster.groups["ignore"], undefined, "Brain card must be skipped");
    assert.strictEqual(AIDMp.isPlayerCharacter("🎭\u200B Sammy", roster), true);
    assert.strictEqual(AIDMp.isPlayerCharacter("Aldric", roster), false);
    console.log("   ✔ 2. discoverRoster merges info.characters, player cards, groups & aliases");
}

// 3. resolveToastTargets
{
    const roster = AIDMp.discoverRoster({
        storyCards: [
            { title: "Sam", type: "player", description: '{player: true, groups: "party, scouts", aliases: "Sammy"}' },
            { title: "Elena", type: "player", description: '{player: true, groups: "party"}' }
        ]
    });
    assert.strictEqual(AIDMp.resolveToastTargets([], roster, "Sam"), null);
    assert.strictEqual(AIDMp.resolveToastTargets(["all"], roster, "Sam"), null);
    assert.deepStrictEqual(AIDMp.resolveToastTargets(["self"], roster, "Sammy"), ["Sam"]);
    assert.deepStrictEqual(AIDMp.resolveToastTargets(["party"], roster, "Sam"), ["Sam", "Elena"]);
    assert.deepStrictEqual(AIDMp.resolveToastTargets(["scouts", "Sammy"], roster, "Sam"), ["Sam"]);
    assert.deepStrictEqual(AIDMp.resolveToastTargets(["nonexistent_group"], roster, "Sam"), ["nonexistent_group"]);
    console.log("   ✔ 3. resolveToastTargets (all, self, groups, aliases) verified");
}

console.log("\n==================================================================");
console.log("  🎉 ALL AID-MP TESTS PASSED (100% SUCCESS)");
console.log("==================================================================");
