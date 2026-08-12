// ─────────────────────────────────────────────────────────────
// Styles — the plugin owns its own stylesheet; consumers get it
// bundled with the /lib build
// ─────────────────────────────────────────────────────────────
require("../scss/main-plugin.scss");

// ─────────────────────────────────────────────────────────────
// Spyne core
// ─────────────────────────────────────────────────────────────
import { SpynePlugin, SpyneApp } from "spyne";

// ─────────────────────────────────────────────────────────────
// Plugin internals
// ─────────────────────────────────────────────────────────────
import { ChannelNotify } from "./internal/channels/channel-notify";
import { NotifyContainerView } from "./internal/components/notify-container-view";

// ─────────────────────────────────────────────────────────────
// NotifyPlugin — the template's stub plugin
//
// One channel (CHANNEL_NOTIFY), one persistent container view,
// self-terminating notification items. The commented REFERENCE
// blocks below are the SpynePlugin hook surface, preserved from
// the CMS plugin implementation — they document what a plugin
// CAN do at each hook, beyond what this stub does.
// ─────────────────────────────────────────────────────────────
class NotifyPlugin extends SpynePlugin {
  constructor(props = {}) {
    props.name = "spyneNotify";

    // Events the host app's WINDOW channel must broadcast for this
    // plugin to function; SpynePlugin verifies presence and warns.
    props.requiredEvents = ["click"];

    // HOOK REFERENCE — custom events (from the CMS plugin):
    // a plugin whose custom elements emit their own DOM events
    // declares them so the host app's WINDOW channel config is
    // checked at registration:
    //   props.requiredCustomEvents = [MyCustomElement.connectedEventConfig];

    super(props);
  }

  // ───────────────────────────────────────────────────────────
  // HOOK: onBeforeRegistered() — runs before channel registration.
  //
  // REFERENCE (from the CMS plugin): publish the plugin's config as
  // a cached-payload channel so late subscribers still receive it:
  //
  //   onBeforeRegistered() {
  //     SpyneApp.registerChannel(
  //       new Channel("CHANNEL_MY_PLUGIN_CONFIG", {
  //         data: this.props.config,
  //         sendCachedPayload: true,
  //       }),
  //     );
  //     this.checkForRequiredWindowEvent();
  //   }
  // ───────────────────────────────────────────────────────────

  // ───────────────────────────────────────────────────────────
  // HOOK: defaultConfig() — the config surface consumers override.
  // Merged with the props the consumer passes at construction.
  //
  // REFERENCE (from the CMS plugin):
  //
  //   defaultConfig() {
  //     return {
  //       pluginMethods: { mapData: this.onMapData.bind(this) },
  //       position: ["top", "right"],
  //       openOnLoad: true,
  //       darkMode: true,
  //     };
  //   }
  //
  // pluginMethods entries surface on SpyneApp.pluginsFn so the host
  // app can call into the plugin without importing it.
  // ───────────────────────────────────────────────────────────
  defaultConfig() {
    return {
      position: ["bottom", "right"],
      duration: 4000,
      type: "info",
    };
  }

  // ───────────────────────────────────────────────────────────
  // HOOK: onRegistered() — the plugin's channels register here.
  //
  // REFERENCE (from the CMS plugin): register every channel the
  // plugin owns; channels the plugin adds for internal use can be
  // kept out of dev consoles via
  // SpyneAppProperties.excludeChannelsFromConsole = [...names].
  //
  //   onRegistered() {
  //     SpyneApp.registerChannel(new ChannelMyPluginDomain());
  //     SpyneApp.registerChannel(
  //       new ChannelFetch("CHANNEL_MY_PLUGIN_DATA", { url }),
  //     );
  //   }
  // ───────────────────────────────────────────────────────────
  onRegistered() {
    SpyneApp.registerChannel(new ChannelNotify());
  }

  // ───────────────────────────────────────────────────────────
  // HOOK: onRender() — the plugin's DOM enters the document.
  //
  // REFERENCE (from the CMS plugin): custom elements are defined
  // here (window.customElements.define), then the plugin's main
  // ViewStream is constructed and appended:
  //
  //   onRender() {
  //     const { config } = this.props;
  //     this.props.mainEl = new MainPluginView({ config });
  //     this.props.mainEl.appendToDom(this.props.parentEl);
  //   }
  // ───────────────────────────────────────────────────────────
  onRender() {
    const { config } = this.props;
    this.props.mainEl = new NotifyContainerView({ config });
    this.props.mainEl.appendToDom(this.props.parentEl);
  }
}

export { NotifyPlugin };
