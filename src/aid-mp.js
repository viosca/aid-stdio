/**
 * AID-MP — Multiplayer Roster Discovery & Target Resolution for AI Dungeon
 *
 * Ephemeral per-hook roster discovery from `info.characters` and `storyCards`
 * (`type: "player"` or `{player: true, groups?: ..., aliases?: ...}`).
 * License: MIT
 */
(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    }
    root.AIDMp = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";

    const SYSTEM_CARD_TYPES = new Set(["sysconfig", "systask", "sysdata"]);

    function cleanPlayerName(name) {
        if (typeof name !== "string") return "";
        const cleaned = name
            .replace(/^[^\u200B]*\u200B\s*/, "")
            .replace(/[\u200B-\u200D]/g, "")
            .replace(/\s+/g, " ")
            .trim();
        if (!cleaned || cleaned.toLowerCase() === "you") return "";
        return cleaned;
    }

    function extractBraceBlocks(text) {
        const blocks = [];
        const s = String(text || "");
        let i = 0;
        while (i < s.length) {
            if (s[i] !== "{") {
                i++;
                continue;
            }
            let depth = 0;
            let quote = null;
            let escaped = false;
            const start = i;
            for (; i < s.length; i++) {
                const ch = s[i];
                if (escaped) {
                    escaped = false;
                    continue;
                }
                if (ch === "\\" && quote) {
                    escaped = true;
                    continue;
                }
                if (quote) {
                    if (ch === quote) quote = null;
                    continue;
                }
                if (ch === '"' || ch === "'" || ch === "\u201C" || ch === "\u2018") {
                    quote = ch;
                    continue;
                }
                if (ch === "{") depth++;
                else if (ch === "}") {
                    depth--;
                    if (depth === 0) {
                        blocks.push(s.slice(start + 1, i));
                        i++;
                        break;
                    }
                }
            }
            if (depth > 0) break;
        }
        return blocks;
    }

    function parsePlayerMeta(description) {
        const blocks = extractBraceBlocks(description);
        for (const inner of blocks) {
            if (!/\bplayer\s*:\s*true\b/i.test(inner)) continue;
            const meta = { isPlayer: true, groups: [], aliases: [] };

            const groupMatch = inner.match(/\bgroups?\s*:\s*(?:"([^"]*)"|'([^']*)'|\u201C([^\u201D]*)\u201D|([^\n,}]+))/i);
            const rawGroups = groupMatch ? (groupMatch[1] ?? groupMatch[2] ?? groupMatch[3] ?? groupMatch[4] ?? "") : "";
            if (rawGroups) {
                meta.groups = rawGroups
                    .split(",")
                    .map(g => g.trim().toLowerCase())
                    .filter(Boolean);
            }

            const aliasMatch = inner.match(/\baliases\s*:\s*(?:"([^"]*)"|'([^']*)'|\u201C([^\u201D]*)\u201D|([^\n,}]+))/i);
            const rawAliases = aliasMatch ? (aliasMatch[1] ?? aliasMatch[2] ?? aliasMatch[3] ?? aliasMatch[4] ?? "") : "";
            if (rawAliases) {
                meta.aliases = rawAliases
                    .split(",")
                    .map(a => cleanPlayerName(a))
                    .filter(Boolean);
            }
            return meta;
        }
        return null;
    }

    function discoverRoster({ info, storyCards } = {}) {
        const players = [];
        const aliasToCanon = Object.create(null);
        const groups = Object.create(null);
        let validInfoCharCount = 0;

        function registerPlayer(rawName) {
            const cleaned = cleanPlayerName(rawName);
            if (!cleaned) return null;
            const lower = cleaned.toLowerCase();
            if (aliasToCanon[lower]) return aliasToCanon[lower];
            players.push(cleaned);
            aliasToCanon[lower] = cleaned;
            return cleaned;
        }

        if (info && Array.isArray(info.characters)) {
            for (const entry of info.characters) {
                const raw = typeof entry === "string" ? entry : (entry && typeof entry.name === "string" ? entry.name : "");
                const canon = registerPlayer(raw);
                if (canon) validInfoCharCount++;
            }
        }
        if (info && Array.isArray(info.characterNames)) {
            for (const raw of info.characterNames) {
                const canon = registerPlayer(raw);
                if (canon) validInfoCharCount++;
            }
        }

        if (Array.isArray(storyCards)) {
            for (const card of storyCards) {
                if (!card || typeof card !== "object") continue;
                const typeLower = String(card.type || "").trim().toLowerCase();
                if (SYSTEM_CARD_TYPES.has(typeLower) || typeLower === "brain") continue;
                if (typeof card.keys === "string" && card.keys.includes('"agent"')) continue;

                const meta = parsePlayerMeta(card.description);
                const isTypePlayer = typeLower === "player";
                if (!isTypePlayer && !meta) continue;

                const canon = registerPlayer(String(card.title || ""));
                if (!canon) continue;

                if (meta) {
                    for (const grp of meta.groups) {
                        if (!groups[grp]) groups[grp] = [];
                        if (!groups[grp].includes(canon)) groups[grp].push(canon);
                    }
                    for (const alias of meta.aliases) {
                        const aLower = alias.toLowerCase();
                        if (!aliasToCanon[aLower]) aliasToCanon[aLower] = canon;
                    }
                }
            }
        }

        return {
            players,
            aliasToCanon,
            groups,
            isMultiplayer: validInfoCharCount > 0 || players.length > 1
        };
    }

    function resolveToastTargets(rawTargets, roster, actor) {
        if (!Array.isArray(rawTargets) || rawTargets.length === 0) {
            return null;
        }
        const resolved = [];
        const seen = new Set();
        const r = roster || { players: [], aliasToCanon: Object.create(null), groups: Object.create(null) };

        function addTarget(name) {
            const cleaned = cleanPlayerName(name);
            if (!cleaned) return;
            const lower = cleaned.toLowerCase();
            if (seen.has(lower)) return;
            seen.add(lower);
            resolved.push(cleaned);
        }

        for (const raw of rawTargets) {
            const tok = cleanPlayerName(String(raw || ""));
            if (!tok) continue;
            const lower = tok.toLowerCase();
            if (lower === "all") return null;
            if (lower === "self" || lower === "me") {
                if (actor) addTarget(r.aliasToCanon[actor.toLowerCase()] || actor);
                continue;
            }
            if (r.groups && Array.isArray(r.groups[lower])) {
                for (const member of r.groups[lower]) addTarget(member);
                continue;
            }
            if (r.aliasToCanon && r.aliasToCanon[lower]) {
                addTarget(r.aliasToCanon[lower]);
                continue;
            }
            addTarget(tok);
        }

        return resolved;
    }

    function isPlayerCharacter(name, roster) {
        const cleaned = cleanPlayerName(name);
        if (!cleaned || !roster || !roster.aliasToCanon) return false;
        return Boolean(roster.aliasToCanon[cleaned.toLowerCase()]);
    }

    return {
        cleanPlayerName,
        discoverRoster,
        resolveToastTargets,
        isPlayerCharacter
    };
});
