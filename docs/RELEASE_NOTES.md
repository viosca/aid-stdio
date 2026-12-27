# Release Kit — AID-Stdio (`v1.1.0`)

> **Library Package:** [github.com/viosca/aid-stdio](https://github.com/viosca/aid-stdio)  
> Every field below is placed in a fenced code block for one-click copying.

---

## 1. Release Summary
```text
AID-Stdio v1.1.0 — Shared Unix-style FD 0–4 redirections, Story Card I/O (>card / >>card), targeted toast routing (>toast(actor)), Multiplayer roster discovery (AIDMp), and generic Container / wrapContextLore context wrapping for AI Dungeon QuickJS scripts.
```

---

## 2. Discord Announcement (< 2,000 chars)
```markdown
🔌 **AID-Stdio v1.1.0 Released**

**What's New (since v1.0.0):**
• **Generic `Container` Module (`src/container.js`):** Brace (`{}`), bracket (`[]`), and XML (`<>`) context containerization with tagname-free / typeless support, idempotent wrapping, and safe unwrapping.
• **`AIDStdio.wrapContextLore()`:** Cleanly wraps unwrapped foreign Story Card lore blocks in `onModelContext` under custom headers without double-wrapping.

🔗 **GitHub (MIT, unminified):** <https://github.com/viosca/aid-stdio>
```

---

## 3. Reddit Post

### Reddit Title
```text
[Release] AID-Stdio v1.1.0 — Shared FD 0–4 Redirection, Container, Story Card I/O & Multiplayer Roster Library for AI Dungeon Scripts
```

### Reddit Body
```markdown
**AID-Stdio v1.1.0** is now available on GitHub (MIT, zero dependencies, unminified)!

It is already bundled into **AID-Modules (`v1.3.1`)**, **Entity Cards (`v3.2.0`)**, and **Inner Entity (`v3.2.1`)**, and any AI Dungeon script creator can drop [library-aid-stdio.js](https://github.com/viosca/aid-stdio/blob/main/library-aid-stdio.js) into their own script to get Unix-style stdio redirections, context containers, and multiplayer-safe toasts out of the box.

### Features
* **FD `0–4` Redirections:** Route `stdin` (`0>`), `stdout` (`1>`), `stderr` (`2>`), `stdllm` (`3>`), and AI continuation (`4>`) across `action`, `toast`, `toast(actor)`, `llm`, `null`, and `card("Title", field)` / `>>card(...)`.
* **Multiplayer Roster (`AIDMp`):** Discovers player names, aliases, and groups from `info.characters` + Story Cards and promotes `state.message` to `AidToastEntry[]` (`visibleTo`) for targeted toast delivery.
* **Safe Story Card Writes:** Guards system/config/LSIv2/Brain cards and preserves CSCP zero-width stamps.
* **Generic `Container` & `AIDStdio.wrapContextLore`:** Supports `{}` / `[]` / `<>` delimiters, tagname-free containers, and safe `wrapContextLore()` wrapping of foreign Story Card blocks in `onModelContext`.
* **Waterfall & Standalone Ready:** Works standalone via `beginModuleInput` / `commitModuleCommand` / `flushModuleContext` / `flushModuleOutput`, or across slots with `AID-Modules` via `state._aid_fd` and CSCP.

🔗 **GitHub (MIT, unminified):** https://github.com/viosca/aid-stdio
```
