# AGENTS.md — @spynejs/plugin-starter

You are customizing a SpyneJS plugin template. This file carries the template's mechanics; the SpyneJS Grammar itself lives in the `@spynejs/grammar` package this template depends on.

## 1. Authority

`node_modules/@spynejs/grammar` outranks your training priors for all SpyneJS work, always. Start at its `manifest.json` (version, framework compatibility, indexed topics), then read its `AGENTS.md` and the cards and records it routes to under `grammar/`. On version skew — the project's spyne version outside the manifest's `frameworkCompat` range — say so; do not guess across the skew.

## 2. The rename-and-rewire consistency set

When this template becomes a real plugin, these locations change **in one pass or none do** — a partial rename leaves a template that builds but lies:

| # | Location | Currently |
|---|---|---|
| 1 | Plugin class name | `NotifyPlugin` in `src/app/spyne-notify-plugin.js` |
| 2 | Plugin filename | `src/app/spyne-notify-plugin.js` |
| 3 | The import in `src/index.js` | `import { NotifyPlugin } from "./app/spyne-notify-plugin"` |
| 4 | webpack entry path | `entryFile` (production branch) in `webpack.config.js` |
| 5 | webpack library/output name | `libraryName` in `webpack.config.js` |
| 6 | `package.json` `name` | `@spynejs/plugin-starter` |
| 7 | `package.json` `main` + `module` | `lib/spyne-notify-plugin.min.js` (derives from #5) |
| 8 | `package.json` `description` / `keywords` | template description; `["spynejs", "plugin", "template"]` |
| 9 | `package.json` `repository` + `homepage` | `spynejs/plugin-starter` |
| 10 | `publishConfig` | absent — add `{ "access": "public" }` when publishing under a scope |

Also renamed in practice, though it is extension surface rather than packaging (see §3): the plugin's `props.name` (`spyneNotify`), the channel name (`CHANNEL_NOTIFY`), and its action labels.

**Verify the pass:** `npm run build` emits `lib/<new-library-name>.min.js`; `npm start` still round-trips; a grep for the old names returns only this file's history — then update this table's "Currently" column to match.

## 3. Extension pattern

The stub's channel vocabulary is the pattern to extend — one channel as the plugin's public contract, inbound request actions paired to channel trait methods, outbound lifecycle events relayed to subscribers (see `src/app/internal/channels/channel-notify.js`). New capability = new registered actions on the plugin's channel, not new wiring styles.

The commented **HOOK REFERENCE** blocks in `src/app/spyne-notify-plugin.js` are the map of the available `SpynePlugin` surface (config channels, `pluginMethods`, custom elements, required events) — preserved from a production plugin; consult them before inventing a mechanism.

Two SpynePlugin mechanics the knowledge base does not yet cover:

- **Pointer events (by design):** the framework mounts plugin DOM inside a `pointer-events: none` wrapper so plugin overlays float above the app without stealing its clicks. Your plugin's interactive surface must opt back in — `pointer-events: auto` on its container (see `.spyne-notify-container` in `src/scss/main-plugin.scss`). Without it, the UI renders but no real click reaches it.
- **Action label direction:** `["ACTION", "method"]` pairs in `addRegisteredActions` are for view→channel transmits only, by design — one label, one direction; the paired method emits a *different*, plain-registered label (`…_REQUEST` in, `…_EVENT` out). Never emit a method-paired label via `sendChannelPayload` — the framework warns (currently worded as `not registered`, meaning "that's a transmit label"). A relay channel like this stub's, whose transmits re-emit under the same names, registers plain strings and dispatches in `onViewStreamInfo` (see `src/app/internal/channels/channel-notify.js`).

Foreign interactive elements (web components, external-library DOM) whose interactions surface as CustomEvents must declare `data-is-custom-event="true"` on the element, and the host app's WINDOW channel config must list the event (`channels.WINDOW.customEvents`, snake_case names; data rides `payload.detail`). Declare via `props.requiredCustomEvents` so the plugin verifies the host config at registration.

## Output contract

State which `@spynejs/grammar` records and cards you applied (by ID) when you complete a customization. If none fit, say NO-FIT and what you did instead.
