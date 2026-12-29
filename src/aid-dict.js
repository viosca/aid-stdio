/**
 * AID-Dict — Modular Dictionary Pack Registry & Resolver for AI Dungeon
 *
 * Zero-dependency, QuickJS-safe, lazy per-namespace dictionary resolver supporting:
 * - Built-in `common.*` canonical baseline (eliminates EC/IE cross-repo drift)
 * - In-VM code packs (`globalThis.AID_DICTS` / `AIDDict.registerPack`)
 * - Plaintext `SysDict` Story Cards (empty `keys` = zero LLM context leakage)
 * - Strict subset-YAML (`<ns>:\n  + term\n  - term\n  k: v`) and JSON opt-in
 * - Deterministic merge/replace/remove by `(priority asc, id asc)` and `lang`
 * - Safe escaped RegExp & Unicode-aware word-boundary helpers
 *
 * License: MIT
 */
(function (root, factory) {
    const api = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }
    root.AIDDict = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";

    const RUNTIME_KEY = "_AID_DICT_RUNTIME";
    const SECTION_HEADER_RX = /^([a-z][a-z0-9_]*\.[a-z][a-z0-9_]*)\s*:$/i;
    const META_LINE_RX = /^#?\s*(id|version|lang|priority|mode)\s*:\s*(.+)$/i;
    const DISABLED_TITLE_RX = /\[(?:OFF|Disabled)\]\s*$/i;

    function getRuntime() {
        const g = typeof globalThis !== "undefined" ? globalThis : {};
        if (!g[RUNTIME_KEY] || typeof g[RUNTIME_KEY] !== "object") {
            g[RUNTIME_KEY] = {
                activeLang: null,
                codePacks: new Map(),
                resolved: new Map(),
                cardCache: new Map(),
                warnings: []
            };
        }
        return g[RUNTIME_KEY];
    }

    function escapeRegExp(str) {
        return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function foldAccent(str) {
        return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function slugifyId(raw) {
        return String(raw || "")
            .replace(/^Dict\s*Pack\s*:\s*/i, "")
            .replace(/\s*\[(?:ON|OFF|Disabled|Active|Inactive)\]\s*$/i, "")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9._-]+/g, "-")
            .replace(/^-+|-+$/g, "") || "unnamed-pack";
    }

    function normalizeLang(raw) {
        const s = String(raw || "").trim().toLowerCase().replace(/_/g, "-");
        if (!s || s === "all" || s === "any") return "*";
        return s;
    }

    function langMatches(packLang, activeLang, includeEn) {
        const pLang = normalizeLang(packLang);
        const aLang = normalizeLang(activeLang);
        if (pLang === "*" || aLang === "*") return true;
        if (pLang === aLang) return true;
        const pBase = pLang.split("-")[0];
        const aBase = aLang.split("-")[0];
        if (pBase && aBase && pBase === aBase) return true;
        if (includeEn && pBase === "en") return true;
        return false;
    }

    function fnv1a32(str) {
        let h = 0x811c9dc5;
        const s = String(str || "");
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 0x01000193);
        }
        return (h >>> 0).toString(16);
    }

    function getStoryCards(opts) {
        if (opts && Array.isArray(opts.storyCards)) return opts.storyCards;
        if (typeof storyCards !== "undefined" && Array.isArray(storyCards)) return storyCards;
        if (typeof globalThis !== "undefined" && Array.isArray(globalThis.storyCards)) return globalThis.storyCards;
        return [];
    }

    function detectCSCPActiveLang(opts) {
        const cscp = (opts && opts.cscp)
            || (typeof globalThis !== "undefined" ? globalThis.AID_CSCP : null);
        if (cscp && typeof cscp.read === "function") {
            try {
                const pkt = cscp.read();
                if (pkt && pkt.modules && typeof pkt.modules === "object") {
                    for (const mod of Object.values(pkt.modules)) {
                        if (mod && typeof mod.lang === "string" && mod.lang.trim()) {
                            return normalizeLang(mod.lang);
                        }
                    }
                }
                if (pkt && typeof pkt.lang === "string" && pkt.lang.trim()) {
                    return normalizeLang(pkt.lang);
                }
            } catch (_) {}
        }
        const cards = getStoryCards(opts);
        for (const c of cards) {
            if (!c || typeof c !== "object") continue;
            if (String(c.type || "").trim() !== "SysConfig") continue;
            const title = String(c.title || "").trim();
            if (!/^(?:Loca-?LoLa|Localized\s+Languages)\b/i.test(title)) continue;
            if (DISABLED_TITLE_RX.test(title)) continue;
            const entry = String(c.entry || "");
            const m = entry.match(/(?:ISO\s*Code\s*:\s*([a-z0-9-]+)|Active\s+Language\s*:[^\n(]*\(([a-z0-9-]+)\))/i);
            if (m && (m[1] || m[2])) {
                return normalizeLang(m[1] || m[2]);
            }
        }
        return null;
    }

    function setActiveLang(lang) {
        const rt = getRuntime();
        rt.activeLang = lang ? normalizeLang(lang) : null;
        rt.resolved.clear();
        return rt.activeLang;
    }

    function getActiveLang(opts = {}) {
        if (opts && typeof opts.lang === "string" && opts.lang.trim()) {
            return normalizeLang(opts.lang);
        }
        const rt = getRuntime();
        if (rt.activeLang) return rt.activeLang;
        const cscpLang = detectCSCPActiveLang(opts);
        if (cscpLang) return cscpLang;
        return "en";
    }

    // ========================================================================
    // Canonical Tier-0 Shared Baseline (`common.*`)
    // ========================================================================

    const BUILTIN_COMMON_PACKS = [
        {
            id: "common-universal",
            version: "1.0.0",
            lang: "*",
            priority: 0,
            mode: "merge",
            dicts: {
                "common.ooc_markers": ["ooc", "oob"],
                "common.non_person_types": [
                    "location", "place", "organization", "faction",
                    "thing", "item", "object", "event", "lore",
                    "concept", "race", "species"
                ],
                "common.bool_true": ["true", "t", "yes", "y", "on"],
                "common.bool_false": ["false", "f", "no", "n", "off"],
                "common.reserved_cards": [
                    "shared library", "input modifier", "context modifier",
                    "output modifier", "lsiv2 guide", "state display",
                    "console log", "debug log", "critical data",
                    "debug data", "edit to enable auto-cards"
                ]
            }
        },
        {
            id: "common-en",
            version: "1.0.0",
            lang: "en",
            priority: 0,
            mode: "merge",
            dicts: {
                "common.venues": [
                    "tavern", "inn", "shop", "store", "market", "guild",
                    "clinic", "academy", "school", "castle", "fortress",
                    "palace", "tower", "temple", "church", "shrine",
                    "hall", "chamber", "room", "office", "house", "manor",
                    "estate", "warehouse", "workshop", "forge", "bakery",
                    "apothecary", "library", "archive", "dock", "pier", "gate"
                ],
                "common.honorifics": ["mr.", "ms.", "mrs.", "mx.", "dr."],
                "common.abbreviations": [
                    "Dr", "Mrs", "Mr", "Ms", "Mx", "Jr", "Sr", "Prof", "Gen",
                    "Col", "Capt", "Maj", "Lt", "Cpl", "Sgt", "Pvt",
                    "e.g", "i.e", "etc", "vs", "cf", "viz", "et al", "ibid", "id",
                    "in", "ft", "yd", "mi", "km", "cm", "mm", "kg", "g", "mg",
                    "lb", "oz", "ml", "L", "cc", "sq", "cu", "F", "C",
                    "St", "Ave", "Blvd", "Rd", "Ct", "Pl", "P.O", "Co", "Corp",
                    "Inc", "Ltd", "Assn", "Dept", "Univ", "Gov", "Mfg",
                    "Jan", "Feb", "Mar", "Apr", "Jun", "Jul", "Aug", "Sep",
                    "Oct", "Nov", "Dec",
                    "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun",
                    "A.M", "P.M",
                    "Ph.D", "M.D", "B.A", "B.S", "M.A", "J.D", "Esq",
                    "U.S", "U.S.A", "U.K", "E.U", "N.A.S.A", "F.B.I",
                    "C.I.A", "D.E.A", "I.C.E",
                    "Vol", "Chap", "Sec", "Para", "App", "Conf", "Min", "Max",
                    "Avg", "No", "Fig", "ex."
                ],
                "common.pe_headings": [
                    "setting", "style", "writing style", "world", "notes",
                    "plot", "rules", "instructions", "ai instructions",
                    "summary", "genre", "tone", "theme", "pov", "perspective",
                    "author's note", "authors note", "memory", "backstory",
                    "character", "characters", "protagonist", "you", "player",
                    "inventory", "stats", "skills", "location", "system",
                    "format", "constraints", "guidelines", "entity", "card"
                ]
            }
        }
    ];

    // ========================================================================
    // Pack Parsing (`SysDict` subset-YAML & JSON)
    // ========================================================================

    function unquoteValue(raw) {
        const s = String(raw || "").trim();
        if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
            return s.slice(1, -1);
        }
        return s;
    }

    function parseMetaLines(text, target) {
        for (const rawLine of String(text || "").split(/\r?\n/)) {
            const line = rawLine.trim();
            if (!line) continue;
            if (SECTION_HEADER_RX.test(line)) break;
            const m = line.match(META_LINE_RX);
            if (!m) continue;
            const k = m[1].toLowerCase();
            const v = unquoteValue(m[2]);
            if (k === "id" && v) target.id = slugifyId(v);
            else if (k === "version" && v) target.version = v;
            else if (k === "lang" && v) target.lang = normalizeLang(v);
            else if (k === "priority") {
                const n = Number(v);
                if (Number.isFinite(n)) target.priority = n;
            } else if (k === "mode" && (v === "merge" || v === "replace")) {
                target.mode = v;
            }
        }
    }

    function parseSubsetYamlBody(body, packId, defaultMode, warnings) {
        const dicts = Object.create(null);
        let curNs = null;
        const lines = String(body || "").split(/\r?\n/);

        for (let idx = 0; idx < lines.length; idx++) {
            const rawLine = lines[idx];
            const trimmed = rawLine.trim();
            if (!trimmed || trimmed.startsWith("#")) continue;

            // Unindented `<domain>.<key>:` header
            if (!/^\s/.test(rawLine)) {
                const secMatch = trimmed.match(SECTION_HEADER_RX);
                if (secMatch) {
                    curNs = secMatch[1].toLowerCase();
                    if (!dicts[curNs]) {
                        dicts[curNs] = { op: defaultMode, add: [], remove: [], map: null };
                    }
                    continue;
                }
            }

            if (!curNs) {
                if (META_LINE_RX.test(trimmed)) continue;
                warnings.push({ packId, line: idx + 1, text: trimmed.slice(0, 80), reason: "Content outside namespace section" });
                continue;
            }

            const sec = dicts[curNs];
            if (trimmed.startsWith("+ ") || trimmed === "+") {
                const term = unquoteValue(trimmed.slice(1));
                if (term) sec.add.push(term);
                continue;
            }
            if (trimmed.startsWith("- ") || trimmed === "-") {
                const term = unquoteValue(trimmed.slice(1));
                if (term) sec.remove.push(term);
                continue;
            }

            const kvMatch = trimmed.match(/^([^:]+?)\s*:\s*(.*)$/);
            if (kvMatch) {
                const k = unquoteValue(kvMatch[1]);
                const v = unquoteValue(kvMatch[2]);
                if (k.toLowerCase() === "mode" && (v === "merge" || v === "replace")) {
                    sec.op = v;
                } else if (k) {
                    sec.map ??= Object.create(null);
                    sec.map[k] = v;
                }
                continue;
            }

            warnings.push({ packId, line: idx + 1, text: trimmed.slice(0, 80), reason: "Unrecognized SysDict line" });
        }

        return dicts;
    }

    function normalizePackSpec(raw, defaultPriority = 50, source = "code") {
        if (!raw || typeof raw !== "object") return null;
        const id = slugifyId(raw.id || raw.name || "pack");
        const priority = Number.isFinite(Number(raw.priority)) ? Number(raw.priority) : defaultPriority;
        const lang = normalizeLang(raw.lang || "*");
        const mode = raw.mode === "replace" ? "replace" : "merge";
        const version = String(raw.version || "1.0.0").trim();
        const dicts = Object.create(null);

        if (raw.dicts && typeof raw.dicts === "object") {
            for (const [rawNs, val] of Object.entries(raw.dicts)) {
                const ns = String(rawNs || "").trim().toLowerCase();
                if (!ns) continue;
                if (Array.isArray(val)) {
                    dicts[ns] = { op: mode, add: val.map(String).filter(Boolean), remove: [], map: null };
                } else if (val && typeof val === "object") {
                    if (Array.isArray(val.add) || Array.isArray(val.remove) || val.op || val.map) {
                        dicts[ns] = {
                            op: val.op === "replace" ? "replace" : (val.op === "remove" ? "remove" : mode),
                            add: Array.isArray(val.add) ? val.add.map(String).filter(Boolean) : [],
                            remove: Array.isArray(val.remove) ? val.remove.map(String).filter(Boolean) : [],
                            map: (val.map && typeof val.map === "object") ? Object.assign(Object.create(null), val.map) : null
                        };
                    } else {
                        dicts[ns] = { op: mode, add: [], remove: [], map: Object.assign(Object.create(null), val) };
                    }
                }
            }
        }

        return { id, version, lang, priority, mode, source, dicts };
    }

    function parseSysDictCard(card, warnings) {
        if (!card || typeof card !== "object") return null;
        if (String(card.type || "").trim().toLowerCase() !== "sysdict") return null;
        const title = String(card.title || "").trim();
        if (DISABLED_TITLE_RX.test(title)) return null;

        const entry = String(card.entry || "");
        const desc = String(card.description || "");
        const rt = getRuntime();
        const cacheKey = `${title}::${fnv1a32(entry + "\n" + desc)}`;
        if (rt.cardCache.has(cacheKey)) {
            return rt.cardCache.get(cacheKey);
        }

        const meta = {
            id: slugifyId(title),
            version: "1.0.0",
            lang: "*",
            priority: 80,
            mode: "merge"
        };
        parseMetaLines(entry, meta);

        const trimmedDesc = desc.trim();
        let pack = null;
        if (trimmedDesc.startsWith("{")) {
            try {
                const parsed = JSON.parse(trimmedDesc);
                pack = normalizePackSpec(Object.assign({}, meta, parsed), meta.priority, "card");
            } catch (err) {
                warnings.push({ packId: meta.id, line: 1, text: trimmedDesc.slice(0, 80), reason: `Invalid JSON: ${err.message}` });
                return null;
            }
        } else {
            parseMetaLines(desc, meta);
            const dicts = parseSubsetYamlBody(desc, meta.id, meta.mode, warnings);
            pack = {
                id: meta.id,
                version: meta.version,
                lang: meta.lang,
                priority: meta.priority,
                mode: meta.mode,
                source: "card",
                dicts
            };
        }

        rt.cardCache.set(cacheKey, pack);
        return pack;
    }

    // ========================================================================
    // Pack Discovery & Resolution
    // ========================================================================

    function registerPack(rawPack) {
        const norm = normalizePackSpec(rawPack, 50, "code");
        if (!norm) return null;
        const rt = getRuntime();
        rt.codePacks.set(norm.id, norm);
        rt.resolved.clear();
        return norm;
    }

    function collectPacks(opts = {}) {
        const rt = getRuntime();
        const activeLang = getActiveLang(opts);
        const includeEn = Boolean(opts.includeEn);
        const all = [];

        for (const p of BUILTIN_COMMON_PACKS) {
            all.push(normalizePackSpec(p, 0, "builtin"));
        }

        if (typeof globalThis !== "undefined" && globalThis.AID_DICTS && typeof globalThis.AID_DICTS === "object") {
            const list = Array.isArray(globalThis.AID_DICTS)
                ? globalThis.AID_DICTS
                : Object.values(globalThis.AID_DICTS);
            for (const raw of list) {
                const p = normalizePackSpec(raw, 25, "global");
                if (p) all.push(p);
            }
        }

        for (const p of rt.codePacks.values()) {
            all.push(p);
        }

        const cards = getStoryCards(opts);
        for (const c of cards) {
            const p = parseSysDictCard(c, rt.warnings);
            if (p) all.push(p);
        }

        return all
            .filter(p => p && langMatches(p.lang, activeLang, includeEn))
            .sort((a, b) => (a.priority - b.priority) || (a.id < b.id ? -1 : (a.id > b.id ? 1 : 0)));
    }

    function resolveNamespace(ns, opts = {}) {
        const key = String(ns || "").trim().toLowerCase();
        const activeLang = getActiveLang(opts);
        const includeEn = Boolean(opts.includeEn);
        const lowercase = opts.lowercase !== false;
        const fold = Boolean(opts.foldAccent);
        const rt = getRuntime();

        const packs = collectPacks(opts);
        const matching = packs.filter(p => p.dicts && Object.prototype.hasOwnProperty.call(p.dicts, key));
        const fp = `${key}|${activeLang}|${includeEn ? 1 : 0}|${lowercase ? 1 : 0}|${fold ? 1 : 0}|`
            + matching.map(p => `${p.id}@${p.version}:${p.priority}`).join(",");

        // Only reuse cache when no custom storyCards array was passed
        const canCache = !(opts && opts.storyCards);
        if (canCache && rt.resolved.has(fp)) {
            return rt.resolved.get(fp);
        }

        const list = [];
        const seen = new Map(); // normalized -> index in list (null if removed)
        const map = Object.create(null);
        const trace = new Map();

        const normToken = (t) => {
            let s = String(t || "").trim();
            if (fold) s = foldAccent(s);
            return lowercase ? s.toLowerCase() : s;
        };

        for (const pack of matching) {
            const sec = pack.dicts[key];
            if (!sec) continue;
            if (sec.op === "replace") {
                list.length = 0;
                seen.clear();
                for (const k of Object.keys(map)) delete map[k];
                trace.clear();
            }
            if (sec.op !== "remove" && Array.isArray(sec.add)) {
                for (const rawTerm of sec.add) {
                    const tok = normToken(rawTerm);
                    if (!tok) continue;
                    const lKey = tok.toLowerCase();
                    if (!seen.has(lKey)) {
                        seen.set(lKey, list.length);
                        list.push(tok);
                    }
                    const hist = trace.get(lKey) || [];
                    hist.push(`+${pack.id}`);
                    trace.set(lKey, hist);
                }
            }
            const removals = sec.op === "remove"
                ? [...(sec.add || []), ...(sec.remove || [])]
                : (sec.remove || []);
            for (const rawRem of removals) {
                const tok = normToken(rawRem);
                if (!tok) continue;
                const lKey = tok.toLowerCase();
                if (seen.has(lKey)) {
                    seen.delete(lKey);
                }
                const hist = trace.get(lKey) || [];
                hist.push(`-${pack.id}`);
                trace.set(lKey, hist);
                if (Object.prototype.hasOwnProperty.call(map, lKey)) {
                    delete map[lKey];
                }
            }
            if (sec.map && typeof sec.map === "object") {
                for (const [mk, mv] of Object.entries(sec.map)) {
                    const mKey = lowercase ? String(mk).trim().toLowerCase() : String(mk).trim();
                    if (mKey) map[mKey] = mv;
                }
            }
        }

        const finalList = Object.freeze(list.filter(item => seen.has(item.toLowerCase())));
        const set = new Set(finalList.map(item => item.toLowerCase()));
        const entry = {
            fingerprint: fp,
            list: finalList,
            set,
            map: Object.freeze(map),
            trace,
            regexes: new Map()
        };

        if (canCache) {
            rt.resolved.set(fp, entry);
        }
        return entry;
    }

    function getList(ns, opts) {
        return resolveNamespace(ns, opts).list;
    }

    function getSet(ns, opts) {
        return resolveNamespace(ns, opts).set;
    }

    function getMap(ns, opts) {
        return resolveNamespace(ns, opts).map;
    }

    function has(ns, value, opts) {
        const set = resolveNamespace(ns, opts).set;
        const needle = opts && opts.foldAccent
            ? foldAccent(String(value || "").trim()).toLowerCase()
            : String(value || "").trim().toLowerCase();
        return set.has(needle);
    }

    function unicodeWordRx(terms, flags = "iu") {
        const sorted = [...new Set((Array.isArray(terms) ? terms : []).map(t => String(t || "").trim()).filter(Boolean))]
            .sort((a, b) => b.length - a.length);
        if (sorted.length === 0) return /(?!)/;
        const alt = sorted.map(escapeRegExp).join("|");
        return new RegExp(`(?<![\\p{L}\\p{N}_])(?:${alt})(?![\\p{L}\\p{N}_])`, flags);
    }

    function getRegex(ns, builderFn, opts = {}) {
        const res = resolveNamespace(ns, opts);
        const cacheTag = String(opts.cacheTag || "default");
        if (res.regexes.has(cacheTag)) {
            return res.regexes.get(cacheTag);
        }
        const rx = typeof builderFn === "function"
            ? builderFn(res.list, res.map, { escapeRegExp, unicodeWordRx })
            : unicodeWordRx(res.list, opts.flags || "iu");
        res.regexes.set(cacheTag, rx);
        return rx;
    }

    function listPacks(opts = {}) {
        return collectPacks(opts).map(p => ({
            id: p.id,
            version: p.version,
            lang: p.lang,
            priority: p.priority,
            source: p.source,
            namespaces: Object.keys(p.dicts || {})
        }));
    }

    function explain(ns, opts = {}) {
        const res = resolveNamespace(ns, opts);
        const out = [];
        for (const [term, history] of res.trace.entries()) {
            out.push({ term, active: res.set.has(term), history: [...history] });
        }
        return out;
    }

    function getWarnings() {
        return [...getRuntime().warnings];
    }

    function clearCache() {
        const rt = getRuntime();
        rt.resolved.clear();
        rt.cardCache.clear();
        rt.warnings.length = 0;
    }

    return {
        BUILTIN_COMMON_PACKS,
        escapeRegExp,
        foldAccent,
        unicodeWordRx,
        registerPack,
        setActiveLang,
        getActiveLang,
        getList,
        getSet,
        getMap,
        has,
        getRegex,
        listPacks,
        explain,
        getWarnings,
        clearCache
    };
});
