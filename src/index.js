// ─────────────────────────────────────────────────────────────
// Demo shell — development only, never packaged to /lib.
// A working application that imports the plugin directly; the
// living demo of the round trip (send → render → events back).
// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────
require("./scss/main.scss");

// ─────────────────────────────────────────────────────────────
// Spyne core
// ─────────────────────────────────────────────────────────────
const { SpyneApp } = require("spyne");

// ─────────────────────────────────────────────────────────────
// Plugins
// ─────────────────────────────────────────────────────────────
import { NotifyPlugin } from "./app/spyne-notify-plugin";

// ─────────────────────────────────────────────────────────────
// Demo views
// ─────────────────────────────────────────────────────────────
import { DemoView } from "./demo/demo-view";

// ─────────────────────────────────────────────────────────────
// Spyne app configuration
// ─────────────────────────────────────────────────────────────
const config = {
  mode: "app",
  strict: false,
  debug: true,

  channels: {
    WINDOW: {
      events: ["click"],
    },
  },
};

// ─────────────────────────────────────────────────────────────
// Initialize Spyne + register the plugin
// ─────────────────────────────────────────────────────────────
SpyneApp.init(config);
SpyneApp.registerPlugin(new NotifyPlugin());

// ─────────────────────────────────────────────────────────────
// Dev tools — gate at the IMPORT, and dynamic, so the bundler
// code-splits dev tooling out of production bundles
// ─────────────────────────────────────────────────────────────
if (process.env.NODE_ENV === "development") {
  import("./dev-tools.js");
}

// ─────────────────────────────────────────────────────────────
// Demo round trip:
//   1. a button sends a notification through CHANNEL_NOTIFY
//   2. the plugin renders it
//   3. the plugin's broadcast events (shown / dismissed / clicked)
//      re-enter the stream and are logged visibly on the page
// ─────────────────────────────────────────────────────────────
new DemoView().appendToDom(document.getElementById("demo-app"));
