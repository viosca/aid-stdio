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
🔌 **AID-Stdio v1.1.0 Released (MIT, Zero Dependencies)**

**AID-Stdio** (`AIDStdio` + `AIDMp` + `Container`) is the shared I/O, Context Container, & Multiplayer library powering **AID-Modules (`v1.3.1`)**, **Entity Cards (`v3.2.0`)**, and **Inner Entity (`v3.2.1`)** — and it can also be bundled standalone into your own AI Dungeon scripts!

**What It Provides:**
• **Unix-Style `FD 0–4` Redirections:** `0>null`, `>toast`, `>toast(actor)`, `>llm`, `>-toast`, `>+action`, `2>null`, `2>&1`, `&>`, `>card("Title", field)` / `>>card(...)`, and `4>card(...)`.
• **Multiplayer Roster & Targeted Toasts (`AIDMp`):** Discovers players/aliases/groups from `info.characters` + player Story Cards and emits `AidToastEntry[]` (`{ text, visibleTo }`) so commands default to the acting player.
• **Safe Story Card Routing:** Protects `SysConfig`, `SysTask`, `Configure ...`, and `LSIv2` cards while preserving CSCP stamps.
• **Generic `Container` & `AIDStdio.wrapContextLore`:** Brace (`{}`), bracket (`[]`), and XML (`<>`) context containerization with tagname-free / typeless support and duplicate-wrap guards.
• **Cross-Slot or Standalone:** Drop `library-aid-stdio.js` into any Shared Library, or use the lightweight `state._aid_fd` bridge behind `AID-Modules`.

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
