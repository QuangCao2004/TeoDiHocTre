# Architecture — Tèo Đi Học Trễ (TrollKit v2)

> A browser-based troll / point-and-click puzzle game written in **zero-dependency Vanilla JavaScript (ES Modules)**.
> There is no bundler, no build step and no runtime dependencies: `index.html` loads `v2/main.js` directly as a module.

---

## 1. High-level overview

The codebase is split into two clearly separated layers:

| Layer | Folder | Responsibility |
|---|---|---|
| **Engine** ("TrollKit v2") | `engine/` | Generic, game-agnostic runtime: lifecycle, HUD, menus, scenes, actors, inventory, timeline/cutscenes, sound, i18n, hints, anti-tamper. |
| **Game content** | `v2/` | The actual game *Tèo Đi Học Trễ*: scene backdrops (SVG), characters, NPCs, 70+ levels, shared level helpers and styles. |

The game layer only talks to the engine through a small public API (`registerScene`, `registerActor`, `registerLevel`, `mount`) and the per-level **`ctx`** object passed to each level's `setup()` function.

```mermaid
flowchart TD
    HTML["index.html"] -->|"script type=module"| MAIN["v2/main.js (composition root)"]
    HTML -->|"link"| CSS["engine.css + tokens.css + shared.css"]

    MAIN -->|"new GameEngine(config)"| ENGINE["engine/ (TrollKit v2)"]
    MAIN -->|"registerScene"| SCENES["v2/assets/*Scene.js"]
    MAIN -->|"registerActor"| ACTORS["v2/assets/actors/* + npcs/*"]
    MAIN -->|"registerLevel"| LEVELS["v2/levels/levelN/levelN.js"]

    LEVELS -->|"import helpers"| SHARED["v2/shared/ (layout, drag, ui)"]
    LEVELS -->|"import minigame"| RCG["v2/assets/roadCrossingGame.js"]
    LEVELS -->|"styles: [url]"| LCSS["v2/levels/levelN/levelN.css"]

    ENGINE -->|"setup(ctx)"| LEVELS
```

---

## 2. Directory layout

```text
TeoDiHocTre_Develop/
├── index.html                 # Entry page: global CSS + <div id="game-root"> + v2/main.js
├── README.md                  # Player-facing readme (VI / EN)
├── engine/                    # ── TrollKit v2 engine (reusable) ──
│   ├── index.js               # Public barrel export
│   ├── styles/engine.css      # Engine UI: stage, HUD, menus, modals, speech bubbles, hints
│   └── core/
│       ├── GameEngine.js      # Orchestrator (~2000 LOC): lifecycle, DOM shell, menu, level loading, ctx, hints, tamper handling
│       ├── Scene.js           # Scene + Hotspot classes
│       ├── Actor.js           # Character instances (moods, speech, movement, click/use handlers)
│       ├── Inventory.js       # Bag UI, selection, item combining (recipes)
│       ├── Timeline.js        # Abortable wait()/run() for cutscenes
│       ├── EventBus.js        # Minimal pub/sub
│       ├── SoundSynth.js      # Procedural Web Audio SFX
│       ├── TamperGuard.js     # DevTools DOM / CSS tamper detection
│       └── i18n.js            # VI/EN dictionary + language manager
└── v2/                        # ── Game content ──
    ├── main.js                # Composition root: config, registrations, level list, storage migration, mount
    ├── assets/
    │   ├── schoolScene.js         # 'school_front' + 'school_back'
    │   ├── schoolStreetScene.js   # 'school_street'
    │   ├── oppositeStreetScene.js # 'opposite_street'
    │   ├── roadCrossingScene.js   # 'road_crossing'
    │   ├── roadTrafficJamScene.js # 'road_traffic_jam'
    │   ├── teoBedroomScene.js     # 'teo_bedroom'
    │   ├── sewerFrontScene.js     # 'sewer_front'
    │   ├── sewerBackScene.js      # 'sewer_back'
    │   ├── sewerCrossingScene.js  # 'sewer_crossing'
    │   ├── cyberVoidScene.js      # 'cyber_void'
    │   ├── roadCrossingGame.js    # Shared canvas top-down road-crossing minigame
    │   ├── actors/                # Core cast: teo, principal, guard, author-fox (+ index.js registerCoreActors)
    │   ├── npcs/                  # 17 NPC templates (students, teachers, police, vendors, AI bots…)
    │   └── npcsAdapter.js         # Converts NPC templates into engine actor blueprints
    ├── shared/
    │   ├── layout.js          # Backdrop/world ↔ stage coordinate helpers, layout observer
    │   ├── drag.js            # makeDraggable (ctx-aware, auto-cleaned)
    │   └── ui.js              # Reusable overlays: modal, scene-switch button, BSOD, inspect box, poof badge, passing bus
    ├── styles/
    │   ├── tokens.css         # Shared CSS variables
    │   └── shared.css         # Shared scene/NPC/UI component styles
    └── levels/
        ├── level0 … level70/  # One folder per level: levelN.js (+ optional levelN.css)
        ├── levelBonus/        # Kept but currently disabled in main.js
        └── levelShowcase/     # Kept but currently disabled in main.js
```

---

## 3. Boot sequence

[`v2/main.js`](v2/main.js) is the single composition root:

1. **Create the engine** — `new GameEngine({...})` with:
   - `title` (localized `{vi, en}`), `storageKey: 'trollkit_teo_completed'`, `debug`, `hintInstant`
   - `antiTamper` (`enabled`, `watchDom`, `actorId: 'author_fox'`, author name)
   - `menu` (version string, kicker/title/subtitle, menu cast, contact info, character gallery entries)
2. **Register scenes** — 11 scene blueprints under string IDs (`school_front`, `school_back`, `school_street`, `opposite_street`, `road_crossing`, `road_traffic_jam`, `teo_bedroom`, `sewer_front`, `sewer_back`, `sewer_crossing`, `cyber_void`).
3. **Register actors** — `registerCoreActors(engine)` (4 core actors) and `registerSchoolNPCs(engine)` (17 NPCs).
4. **Register levels** — the ordered `ALL_LEVELS` array (`level0` … `level70`). Array order = play order.
5. **Migrate saved progress** — rewrites legacy IDs (`level1` → `level_1`, `level4` → `level_4`) in `localStorage`.
6. **Mount** — `engine.mount(document.getElementById('game-root'))` builds the DOM shell and opens the main menu.
7. Exposes `window.TrollKitDemo = engine` for debugging.

```mermaid
sequenceDiagram
    participant B as Browser
    participant M as v2/main.js
    participant E as GameEngine
    participant L as Level
    B->>M: load module
    M->>E: new GameEngine(config)
    M->>E: registerScene x11, registerActor x21, registerLevel x71
    M->>M: migrate localStorage IDs
    M->>E: mount(#game-root)
    E->>B: render stage, HUD, menu, modals
    B->>E: player picks a level
    E->>E: cleanup previous level, load level CSS
    E->>E: new Timeline, mount scene, spawn actors
    E->>L: setup(ctx)
    L->>E: ctx.win() / ctx.lose()
    E->>E: mark completed (localStorage), show result
```

---

## 4. Engine (`engine/`)

### 4.1 `GameEngine` — the orchestrator

[`engine/core/GameEngine.js`](engine/core/GameEngine.js) owns everything that is not level-specific:

- **Registries**: `_scenes` (Map), `_actors` (Map), `_levels` (Array). All `register*` methods are chainable.
- **DOM shell** (`mount`): builds `.tk-stage` containing `.tk-backdrop` (scene layer), `.tk-actors-layer`, HUD badge, top banner (title / hint / mute / debug), nav (Menu / Level select / Restart), hint widget, inventory, debug box, result modal, level-select modal, main menu, characters / settings / guide / update modals.
- **Responsive scaling**: `_syncStageScale` sets `--tk-ui-scale` / `--tk-speech-scale` CSS variables based on stage height (via `ResizeObserver` / window resize).
- **Menus**: `openMainMenu`, `openLevelSelect`, `openCharacters`, `openSettings` (language, volume), `openGuide`, `openUpdateInfo`; `_syncLocalizedUI` re-renders text when the language changes.
- **Progress**: completed level IDs stored as a JSON array in `localStorage[storageKey]` (`_getCompletedSet`, `_markCompleted`).
- **Level lifecycle**: `loadLevel` → `_cleanupActiveLevel` → `_mountLevelStyles` → `_loadLevelInternal` (see §5).
- **Result flow**: `_showResult(isWin, title, desc)` with a "click to continue" prompt before the result modal.
- **Hint system** (private `#` fields/methods): 3-step hints per level, 10s cooldown between unlocks (`HINT_COOLDOWN_MS`), final hint can render on-screen pointers via `getTargets(ctx)`. Anti-cheat: trap properties (`hintInstant`, `_hintStates`, …) defined with `Object.defineProperty` and a captured native `Date`/`Date.now` to detect clock tampering — both trigger the tamper flow.
- **Tamper handling**: `_handleTamperCaught` shows the **Author Fox** actor in an overlay that trolls the player back.
- **Debug panel**: listens to `EventBus` events (`debug:click`, `inventory:change`, `actor:mood`) and renders live state.

### 4.2 Supporting modules

| Module | Key API | Notes |
|---|---|---|
| `Scene.js` → `Scene` | `setState(key, value)`, `hotspot(selector)`, `destroy()` | Injects `blueprint.template` (SVG/HTML) into the backdrop, applies `initialState`, calls named `states[key](el, value)` mutators. |
| `Scene.js` → `Hotspot` | `onClick`, `onUse(itemId(s), fn, {consume})`, `makeCollectible(itemDef)`, `setVisible` | Click routing: if an item is selected → matching `onUse`; else `onClick`; otherwise emits `inventory:mismatch`. Listeners are bound with the level's `AbortSignal`. |
| `Actor.js` → `Actor` | `setMood`, `say`, `setPos`, `setVisible`, `setState`, `query`, `moveTo`, `fadeIn/Out`, `shake`, `onClick`, `onUse`, `onWrongItem`, `destroy` | Builds `.tk-actor` with speech bubble + SVG visual. Moods map to `faceId` (shown face group), default text and optional `animClass`. Converts `vw/vh` sizes to container units (`cqw/cqh`). |
| `Inventory.js` → `Inventory` | `add`, `remove`, `has`, `getSelected`, `clearSelection`, `registerRecipe(a, b, result, onCombine)`, `setVisible`, `reset`, `snapshot` | Bag UI; selecting one item then clicking another with a recipe combines them (highlighted green). |
| `Timeline.js` → `Timeline` | `wait(ms)`, `run(asyncFn)`, `abort()`, `signal`, `isBusy` | One per level load. `abort()` cancels all timers and rejects pending waits with `TimelineAbortedError`, which `run()` swallows silently. |
| `EventBus.js` | `on`, `off`, `emit`, `clear` | Decouples engine modules (inventory ↔ debug ↔ hotspots). |
| `SoundSynth.js` | `click`, `blip`, `pickup`, `combine`, `clock`, `zap`, `lose`, `win` | Procedural Web Audio oscillators, no audio files; persisted volume/mute. |
| `TamperGuard.js` | `start`, `stop`, `reset`, `runTrusted(fn)`, `allowStyleNode`, `disallowStyleNode` | `MutationObserver`s on the root, `<head>`, and document + stylesheet polling. Engine-initiated DOM changes are wrapped in `runTrusted`. Only active when `antiTamper.watchDom` is `true` (currently `false` in `main.js`). |
| `i18n.js` | `i18n`, `getLang`, `setLang`, `t(key, params)`, `pick(value)`, `L(vi, en)` | Engine UI dictionary (VI/EN); language persisted in `localStorage['trollkit_lang']`. `pick` resolves `{vi, en}` objects; `L` is a shorthand used everywhere in levels. |

```mermaid
classDiagram
    class GameEngine {
      +bus: EventBus
      +sfx: SoundSynth
      +inventory: Inventory
      +registerScene(id, def)
      +registerActor(id, def)
      +registerLevel(def)
      +mount(rootEl)
      +loadLevel(indexOrId)
      +openMainMenu()
      +openLevelSelect()
    }
    class Scene { +setState(); +hotspot(); +destroy() }
    class Hotspot { +onClick(); +onUse(); +makeCollectible(); +setVisible() }
    class Actor { +setMood(); +say(); +moveTo(); +onClick(); +onUse() }
    class Inventory { +add(); +remove(); +has(); +registerRecipe() }
    class Timeline { +wait(); +run(); +abort() }
    class TamperGuard { +start(); +runTrusted(); +allowStyleNode() }
    class EventBus { +on(); +emit() }
    class SoundSynth
    GameEngine *-- EventBus
    GameEngine *-- SoundSynth
    GameEngine *-- Inventory
    GameEngine o-- TamperGuard
    GameEngine o-- Timeline : one per level
    GameEngine o-- Scene : active scene
    GameEngine o-- Actor : spawned actors
    Scene *-- Hotspot
```

---

## 5. Level lifecycle & the `ctx` API

### 5.1 Loading a level

`loadLevel(indexOrId)`:

1. Increments a `_loadToken` (guards against overlapping async loads), clears any tamper overlay, hides the menu.
2. **`_cleanupActiveLevel()`** — tears down *everything* from the previous level:
   - aborts the level `Timeline` (cancels timers, cutscenes and every listener registered with its `signal`),
   - runs `ctx.onCleanup` callbacks, removes `ctx.overlay` elements,
   - removes per-level `<link>` stylesheets, destroys actors and scene, resets inventory, HUD badge and hints.
3. Sets `stage.dataset.level = levelDef.id` (lets level CSS scope itself with `[data-level="level_N"]`).
4. **`_mountLevelStyles(levelDef.styles)`** — appends `<link>` tags (whitelisted in `TamperGuard`) and awaits load (2s timeout).
5. **`_loadLevelInternal(idx)`** — creates a new `Timeline`, sets title/hint text, mounts `levelDef.scene`, spawns `levelDef.actors`, shows inventory if `showInventory`, calls `levelDef.setup(ctx)`, initialises hints.

**Restart** simply calls `loadLevel` on the current index — because all state lives in the per-level runtime, a restart is a full clean rebuild.

### 5.2 Level definition shape

```js
export const levelN = {
  id: 'level_N',                       // persistent progress key — never rename without migration
  category: 'meta' | 'craft' | 'academic',
  title: { vi, en },
  hint:  { vi, en },                   // short banner text
  hints: [ {vi,en}, {vi,en}, { text:{vi,en}, getTargets: ctx => [{ el, label }] } ],
  scene: 'school_front',               // registered scene id
  showInventory: true,                 // optional
  styles: [new URL('./levelN.css', import.meta.url).href], // optional, auto-loaded/unloaded
  actors: { teo: { mood: 'confused' }, cop: { type: 'police', left: '70%' } },
  setup(ctx) { /* puzzle logic */ }
};
```

### 5.3 `ctx` — the level sandbox

| Group | Members |
|---|---|
| Scene | `scene` (getter, current `Scene`), `setScene(id)` (switch backdrop mid-level), `stageEl`, `backdropEl`, `badgeEl` |
| Actors | `spawn(type, opts)`, `actor(key)` |
| DOM & events | `overlay(el)` (auto-removed), `on(el, evt, fn, opts)` (auto-unbound via abort signal), `onCleanup(fn)` |
| HUD | `hud.setBadge(text, {variant, title, date})`, `hud.onBadgeClick(fn)` |
| State | `inventory`, `state` (free per-level object), `sfx` |
| i18n | `lang`, `t`, `pick`, `L(vi, en)` |
| Async | `wait(ms)`, `run(asyncFn)` (Timeline-backed, abortable) |
| Flow | `finish()` (lock input), `isFinished()`, `shakeStage()`, `win(title, desc)`, `lose(title, desc)` |

**Rule of thumb**: levels must use `ctx.wait / ctx.run / ctx.on / ctx.overlay / ctx.onCleanup` instead of raw `setTimeout` / `addEventListener` / manual DOM append, so the engine can clean up on restart or level switch.

---

## 6. Game content (`v2/`)

### 6.1 Scenes (`v2/assets/*Scene.js`)

Plain objects (blueprints) — no classes:

```js
export const teoBedroomScene = {
  template: `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice">…</svg>`,
  initialState: { alarmRinging: true, doorOpen: false },
  states: {
    alarmRinging(el, ringing) { /* toggle classes / display */ },
    doorOpen(el, isOpen) { /* … */ }
  }
};
```

Element IDs inside templates act as hotspot selectors (`scene.hotspot('#gate-lock')`). Each scene uses its own ID prefix (`front-*`, `street-*`, `room-*` …) to avoid SVG ID collisions.

Current usage: 66 levels start on `school_front`, 3 on `opposite_street`, 2 on `teo_bedroom`; ~40 levels switch scenes at runtime with `ctx.setScene`.

### 6.2 Actors

- **Core actors** (`v2/assets/actors/`): `teo`, `principal`, `guard`, `author_fox`. Blueprint fields: `defaultPos`, `defaultSize`, `defaultZ`, `defaultMood`, `moods` (`{ faceId, text, animClass }`), `states`, `svg`.
- **NPCs** (`v2/assets/npcs/`): each file exports `id` and `template` (`{ defaultText, moods, svg }`). [`npcsAdapter.js`](v2/assets/npcsAdapter.js) wraps them into full actor blueprints with shared default size/position. Includes students, teachers, canteen aunt, street vendor, police, firefighter, Mr. John, science teacher, vlogger, repairman, and 4 AI-parody characters (ChatJPT, Geminy, Claudy, GrokX).

### 6.3 Shared level helpers (`v2/shared/`)

| File | Exports | Purpose |
|---|---|---|
| `layout.js` | `getBackdropMetrics`, `worldToStage`, `getElementStageRect`, `observeStageLayout(ctx, fn)` | Map the 1280×720 SVG world (with `slice` scaling) to stage pixels; re-sync overlays on resize. |
| `drag.js` | `makeDraggable(ctx, el, {bounds, canDrag, onStart, onMove, onEnd})` | Pointer-based dragging with listeners tied to the level lifecycle. |
| `ui.js` | `createSceneSwitchBtn`, `createModal`, `createBsodOverlay`, `showDebugInspectBox`, `spawnPoofBadge`, `createPassingBusFg` | Reusable overlays used by many levels (fake BSOD, fake DevTools inspect, bus animation, etc.). |

Import counts across levels: `ui.js` (44), `layout.js` (19), `roadCrossingGame.js` (12), `drag.js` (3).

### 6.4 Road crossing minigame (`v2/assets/roadCrossingGame.js`)

A self-contained `<canvas>` top-down traffic minigame (lane constants, vehicle drawing, ninja-lead NPC). `createRoadCrossingController(ctx)` mounts it via `ctx.overlay` and returns `{ start, stop, isActive, hudEl }`. Used by levels that travel between `school_front` ⇄ `opposite_street` via `road_crossing`.

### 6.5 Levels (`v2/levels/`)

- One folder per level (`levelN/levelN.js` + optional `levelN.css`), exporting a `levelN` definition object (§5.2).
- 71 active levels (`level0`–`level70`); categories: `craft` (33), `meta` (20), `academic` (18). `levelBonus` and `levelShowcase` exist but are commented out in `main.js`.
- Each level is a self-contained puzzle: a set of **troll traps** (obvious actions → `ctx.lose`) and one or more **solution paths** (hotspots, item use, combining, drag, scene switches, meta tricks on the HUD) ending in `ctx.win`.

### 6.6 Styling

Load order (all static except level CSS):

1. `engine/styles/engine.css` — engine shell & components (`tk-*` classes).
2. `v2/styles/tokens.css` — design tokens (CSS variables).
3. `v2/styles/shared.css` — game-wide components (NPCs, BSOD, bus, crossing, livestream…).
4. `v2/levels/levelN/levelN.css` — injected/removed dynamically per level via `levelDef.styles`, scoped with `[data-level]`.

Manual `<style>`/`<link>` injection from levels is forbidden (would be flagged as `style_inject` by `TamperGuard`).

---

## 7. Cross-cutting concerns

| Concern | Mechanism |
|---|---|
| **Cleanup / leak safety** | Per-level `Timeline` + `AbortController`; all engine listeners use `{ signal }`; `_cleanupActiveLevel` resets everything. |
| **Async race safety** | `_loadToken` invalidates stale loads; `TimelineAbortedError` silently ends cutscenes on restart. |
| **Localization** | Every user-facing string is `{ vi, en }` resolved via `pick` / `L`; engine strings via `t(key)`. Language switch re-renders UI. |
| **Persistence** | `localStorage`: `trollkit_teo_completed` (progress), `trollkit_lang` (language), volume settings. |
| **Anti-cheat** | Hint cooldown with native `Date` capture and property traps; optional DOM/CSS `TamperGuard`; Author Fox "punishment" overlay. |
| **Responsiveness** | Stage-based scaling variables, container query units for actors, `preserveAspectRatio="xMidYMax slice"` backdrops, `layout.js` coordinate mapping. Target: landscape desktop. |
| **Debugging** | Optional debug box (`debug: true` or banner toggle) fed by `EventBus`; `window.TrollKitDemo` global. |

---

## 8. Extending the game

**Add a level**
1. Create `v2/levels/levelN/levelN.js` exporting `levelN` with `id: 'level_N'`.
2. (Optional) add `levelN.css` and reference it through `styles: [new URL('./levelN.css', import.meta.url).href]`.
3. Import it in `v2/main.js` and append it to `ALL_LEVELS`.

**Add a scene** — create `v2/assets/<name>Scene.js` (`template`, `initialState`, `states`), use a unique SVG ID prefix, and `engine.registerScene('<id>', …)` in `main.js`.

**Add an NPC** — create `v2/assets/npcs/<name>.js` exporting `id` + `template`, then add it to `ALL_NPCS` in `npcsAdapter.js` (and optionally to `menu.characters` in `main.js`).
