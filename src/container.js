/**
 * Container — Generic delimiter-based content containerizer for QuickJS / Node.
 *
 * Supports brace (`{}`), bracket (`[]`), and XML (`<>`) styles as well as
 * custom open/close delimiters, idempotent wrap/unwrap, and non-destructive
 * context lore wrapping.
 */
(function (root) {
    "use strict";

    function escapeRegExp(str) {
        return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function normalizeStyle(style) {
        const s = String(style || "brace").trim().toLowerCase();
        if (s === "brace" || s === "braces" || s === "{}" || s === "{") return "brace";
        if (s === "bracket" || s === "brackets" || s === "[]" || s === "[") return "bracket";
        if (s === "xml" || s === "angle" || s === "<>" || s === "<") return "xml";
        return "brace";
    }

    function sanitizeXmlTag(raw, fallback = "container") {
        const cleaned = String(raw || "")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9_-]+/g, "_")
            .replace(/^_+|_+$/g, "");
        return cleaned && /^[a-z]/.test(cleaned) ? cleaned : fallback;
    }

    function escapeXmlAttr(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function defaultClip(str, limit) {
        const s = String(str ?? "");
        if (!Number.isFinite(limit) || limit <= 0 || s.length <= limit) {
            return limit === 0 ? "" : s;
        }
        return s.slice(0, limit).trimEnd();
    }

    class Container {
        /**
         * @param {Object} [options]
         * @param {"brace"|"bracket"|"xml"|"{}"|"[]"|"<>"} [options.style="brace"]
         * @param {string|Function} [options.open] Custom opening delimiter or `(meta) => string`
         * @param {string|Function} [options.close] Custom closing delimiter or `(meta) => string`
         * @param {string} [options.defaultType=""] Optional fallback type label when `meta.type` is omitted
         * @param {boolean} [options.requireType=false] Throw if `meta.type` is missing (and no `defaultType` / custom `open`)
         * @param {number} [options.maxLen=0] Optional total max length (0 or Infinity = unlimited)
         * @param {Function} [options.clip] Optional `(body, maxBodyLen) => string`
         * @param {RegExp} [options.anyContainerRx] Pattern for detecting any existing container
         */
        constructor(options = {}) {
            this.style = normalizeStyle(options.style);
            this.customOpen = options.open !== undefined ? options.open : null;
            this.customClose = options.close !== undefined ? options.close : null;
            this.defaultType = String(options.defaultType ?? "").trim();
            this.requireType = Boolean(options.requireType);
            this.maxLen = (typeof options.maxLen === "number" && options.maxLen > 0) ? options.maxLen : Infinity;
            this.clip = typeof options.clip === "function" ? options.clip : defaultClip;
            this.anyContainerRx = options.anyContainerRx instanceof RegExp
                ? options.anyContainerRx
                : /^\s*(?:\{|\[|<[a-z_][a-z0-9_-]*(?:\s+[^>]*)?>|#{1,6}\s|===)/i;
        }

        /**
         * Resolves `{ open, close }` strings for the given metadata.
         * @param {Object} [meta]
         * @param {string} [meta.type]
         * @param {string} [meta.title]
         * @returns {{ open: string, close: string }}
         */
        resolveDelimiters(meta = {}) {
            const type = String(meta?.type ?? "").trim();
            const title = String(meta?.title ?? "").trim();
            const labelType = type || this.defaultType;

            if (this.requireType && !labelType && this.customOpen === null) {
                throw new Error("Container: meta.type is required");
            }

            let open;
            if (typeof this.customOpen === "function") {
                open = String(this.customOpen({ type: labelType, title }) ?? "");
            } else if (typeof this.customOpen === "string") {
                open = this.customOpen;
            } else if (this.style === "bracket") {
                if (labelType && title) open = `[${labelType}: ${title}]\n`;
                else if (labelType) open = `[${labelType}]\n`;
                else if (title) open = `[${title}]\n`;
                else open = "[\n";
            } else if (this.style === "xml") {
                const tag = sanitizeXmlTag(labelType, "container");
                open = title ? `<${tag} name="${escapeXmlAttr(title)}">\n` : `<${tag}>\n`;
            } else {
                if (labelType && title) open = `{ ${labelType}: ${title}\n`;
                else if (labelType) open = `{ ${labelType}:\n`;
                else if (title) open = `{ ${title}\n`;
                else open = "{\n";
            }

            let close;
            if (typeof this.customClose === "function") {
                close = String(this.customClose({ type: labelType, title }) ?? "");
            } else if (typeof this.customClose === "string") {
                close = this.customClose;
            } else if (this.style === "bracket") {
                if (labelType) close = `\n[/${labelType}]`;
                else if (title) close = `\n[/${title}]`;
                else close = "\n]";
            } else if (this.style === "xml") {
                const tag = sanitizeXmlTag(labelType, "container");
                close = `\n</${tag}>`;
            } else {
                close = "\n}";
            }

            return { open, close };
        }

        /**
         * Checks whether `content` already starts with this container's opening delimiter
         * (or any recognized container when `detectAny` is true).
         * @param {string} content
         * @param {Object} [meta]
         * @param {boolean} [detectAny=false]
         * @returns {boolean}
         */
        isWrapped(content, meta = {}, detectAny = false) {
            const text = String(content ?? "");
            if (!text.trim()) return false;
            const { open } = this.resolveDelimiters(meta);
            if (open) {
                const openRx = new RegExp(`^\\s*${escapeRegExp(open.trimEnd())}`, "i");
                if (openRx.test(text)) return true;
            }
            if (detectAny && this.anyContainerRx.test(text)) {
                return true;
            }
            return false;
        }

        /**
         * Wraps `content` with resolved delimiters (idempotent if already wrapped).
         * @param {string} content
         * @param {Object} [meta]
         * @returns {string}
         */
        wrap(content, meta = {}) {
            const raw = String(content ?? "");
            if (this.isWrapped(raw, meta, false)) {
                return raw;
            }
            const { open, close } = this.resolveDelimiters(meta);
            const overhead = open.length + close.length;
            const bodyLimit = Number.isFinite(this.maxLen) ? Math.max(0, this.maxLen - overhead) : Infinity;
            const body = Number.isFinite(bodyLimit) ? this.clip(raw, bodyLimit) : raw;
            return open + body + close;
        }

        /**
         * Unwraps matching opening/closing delimiters from `content`.
         * Only strips `close` when `open` matched so malformed text isn't clipped.
         * @param {string} content
         * @param {Object} [meta]
         * @returns {string}
         */
        unwrap(content, meta = {}) {
            const raw = String(content ?? "");
            const { open, close } = this.resolveDelimiters(meta);
            if (!open) return raw;
            const openRx = new RegExp(`^\\s*${escapeRegExp(open)}\\s*`, "i");
            if (!openRx.test(raw)) {
                return raw;
            }
            let out = raw.replace(openRx, "");
            if (close) {
                const closeRx = new RegExp(`\\s*${escapeRegExp(close)}\\s*$`, "i");
                if (closeRx.test(raw)) {
                    out = out.replace(closeRx, "");
                }
            }
            return out;
        }

        /**
         * Unwraps, transforms with `fn`, and re-wraps.
         * @param {string} content
         * @param {Function} fn
         * @param {Object} [meta]
         * @param {...*} args
         * @returns {string}
         */
        process(content, fn, meta = {}, ...args) {
            const inner = this.unwrap(content, meta);
            const next = typeof fn === "function" ? fn(inner, ...args) : inner;
            return this.wrap(next, meta);
        }

        /**
         * Non-destructively wraps uncontainerized card entries inside the lore region
         * of `contextText` (before `Recent Story:`), regardless of whether the lore
         * header is `World Lore:` or a custom rewritten header (e.g. `ECContextHeader`).
         *
         * @param {string} contextText
         * @param {Array<Object>} cards
         * @param {Object} [options]
         * @param {number} [options.minLen=15] Minimum trimmed entry length to wrap
         * @param {Function} [options.isSystemCard] Predicate `(card) => boolean` to skip system cards
         * @returns {string}
         */
        wrapContextLore(contextText, cards, options = {}) {
            const text = String(contextText ?? "");
            if (!text || !Array.isArray(cards) || cards.length === 0) return text;

            const minLen = Number.isInteger(options.minLen) ? options.minLen : 15;
            const isSystemCard = typeof options.isSystemCard === "function"
                ? options.isSystemCard
                : (c) => !c || c.type === "SysConfig" || c.type === "SysTask" || c.isPinned === true;

            const recentMatch = text.match(/(?:^|\n)[ \t]*Recent\s+Story\s*:/i);
            const loreEnd = recentMatch ? recentMatch.index : text.length;
            let loreSlice = text.slice(0, loreEnd);
            const tailSlice = text.slice(loreEnd);

            // Count trimmed entries so ambiguous identical entries are skipped
            const entryCounts = new Map();
            const candidates = [];
            for (const c of cards) {
                if (!c || isSystemCard(c)) continue;
                const entry = String(c.entry || c.value || "").trim();
                const title = String(c.title || "").trim();
                if (!title || entry.length < minLen) continue;
                if (this.isWrapped(entry, { type: c.type, title }, true)) continue;
                if (entry.toLowerCase().startsWith(title.toLowerCase())) continue;
                entryCounts.set(entry, (entryCounts.get(entry) || 0) + 1);
                candidates.push({ card: c, entry, title });
            }

            for (const item of candidates) {
                if (entryCounts.get(item.entry) !== 1) continue;
                const idx = loreSlice.indexOf(item.entry);
                if (idx === -1) continue;
                const wrapped = this.wrap(item.entry, { type: item.card.type, title: item.title });
                loreSlice = loreSlice.slice(0, idx) + wrapped + loreSlice.slice(idx + item.entry.length);
            }

            return loreSlice + tailSlice;
        }
    }

    if (root && typeof root === "object") {
        root.Container = Container;
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { Container };
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
