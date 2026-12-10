# Agent Guide — Tèo Đi Học Trễ (TrollKit v2)

## 1. Project Context
**Tèo Đi Học Trễ** (*Tèo's Late for School*) is a browser-based Vietnamese schoolyard troll / point-and-click puzzle game built on **TrollKit v2**, a custom **zero-dependency Vanilla JavaScript (ES Modules)** engine.
- **No bundler or build step:** `index.html` loads `v2/main.js` directly as an ES module.
- **Scale:** 11 scenes, 21 registered actors (4 core + 17 NPCs), and 71 active levels (`level0`–`level70`).

---

## 2. Required Reading (Documentation)
Before reading code blindly, modifying levels, or writing character dialogue, read these two completed docs at the repo root:

1. **[`ARCHITECTURE.md`](ARCHITECTURE.md)** — Technical architecture: `engine/` vs `v2/` layers, boot sequence, `GameEngine` / `Scene` / `Actor` / `Inventory` / `Timeline` / `TamperGuard` / `i18n`, level lifecycle & the `ctx` API, `v2/shared/` helpers, CSS load order, and how to extend the game.
2. **[`LORE_AND_CHARACTERS.md`](LORE_AND_CHARACTERS.md)** — World & character bible: setting/landmarks, multi-part narrative arc (Prequel + Parts 1–4), humor tone, running gags, and strict personality + language-lock rules for every actor and NPC (so agents never drift character voices).

---

## 3. Agent Workflow & Non-Negotiable Rules

### Check `material-for-agents/` First
- Always check `material-for-agents/` first when asked to create a new level, scene, or character integration — drafts, HTML previews, and character prompt specs often live there.
- Note: both `material-for-agents/` and `AGENT.md` are in `.gitignore` (local internal workspace). Runtime assets must live under `v2/assets/` or `v2/levels/` and be registered in `v2/main.js` (or `v2/assets/npcsAdapter.js`).
- CSS prefetch (`FEAT-04`) is already implemented in `engine/core/GameEngine.js` (`_prefetchNextLevelStyles`); keep tracking remaining backlog items in `agents-public/PROJECT_AUDIT_AND_BACKLOG.md`.

### Level & Code Conventions (`v2/levels/`)
1. **Folder & ID format:** Place each level in `v2/levels/level<N>/level<N>.js` (exporting `level<N>`) and append it to `ALL_LEVELS` in `v2/main.js`. Keep `id: 'level_<N>'` consistent (it is the `localStorage` key `trollkit_teo_completed` — never rename old IDs without migrating in `v2/main.js`).
2. **Per-level CSS:** Put level-specific styles in `v2/levels/level<N>/level<N>.css` (inheriting from `v2/styles/tokens.css` and `v2/styles/shared.css`), scoped to `[data-level="level_<N>"]`, and declare `styles: [new URL('./level<N>.css', import.meta.url).href]`. Never manually inject `<style>` or `<link>` tags into the DOM (`TamperGuard` flags that as `style_inject`).
3. **Lifecycle & leak safety:** Always use `ctx.wait()`, `ctx.run()`, `ctx.on()`, `ctx.overlay()`, and `ctx.onCleanup()` instead of raw `setTimeout`/`setInterval`/`addEventListener`. Call `ctx.finish()` before win/lose cutscenes.
4. **Reuse shared helpers:** Prefer `v2/shared/{layout,drag,ui}.js` and `v2/assets/roadCrossingGame.js` over reimplementing coordinate mapping, dragging, modals, BSOD overlays, DevTools inspect boxes, poof badges, passing buses, or scene-switch buttons.
5. **SVG ID uniqueness:** Always namespace SVG gradients, filters, symbols, and `faceId`s by scene/actor (e.g., `street-*`, `room-*`, `<actor>-*`) so active scenes and actors never collide.
6. **Localization & character locks:** Use `{ vi, en }` (or `ctx.L(vi, en)`) for all UI and dialogue — **except** `mr_john` (English only) and `cn_vlogger` (Mandarin Chinese only).
