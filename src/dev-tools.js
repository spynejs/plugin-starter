// dev-tools.js — development-only tooling, loaded via the env-gated
// dynamic import in index.js. The bundler code-splits this module, so
// nothing here enters a production bundle.
import { SpyneApp } from "spyne";
import { SpynePluginConsole } from "spyne-plugin-console";

SpyneApp.registerPlugin(
  new SpynePluginConsole({
    position: ["bottom", "left"],
    maximize: true,
  }),
);
