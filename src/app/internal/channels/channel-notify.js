import { Channel } from "spyne";
import { NotifyChannelTraits } from "../traits/notify-channel-traits";

// CHANNEL_NOTIFY — the plugin's public contract.
//
// Inbound:  CHANNEL_NOTIFY_SEND_EVENT (app → plugin) — {message, duration?};
//           the paired trait method stamps an id and re-emits.
// Outbound: SHOWN / DISMISSED / CLICKED — transmitted by notification item
//           views, relayed to all subscribers (validate-and-rebroadcast).
//
// Replay is deliberately OFF: notifications are ephemeral events, not
// current-value state — late subscribers should not inherit them.
export class ChannelNotify extends Channel {
  constructor(name, props = {}) {
    name = "CHANNEL_NOTIFY";
    props.replay = false;
    props.traits = [NotifyChannelTraits];
    props.nextId = 1;
    super(name, props);
  }

  addRegisteredActions() {
    return [
      "CHANNEL_NOTIFY_SEND_EVENT",
      "CHANNEL_NOTIFY_SHOWN_EVENT",
      "CHANNEL_NOTIFY_DISMISSED_EVENT",
      "CHANNEL_NOTIFY_CLICKED_EVENT",
    ];
  }

  // All transmits route here (plain-string registration); dispatch to the
  // channel trait methods. Deliberate form: ["ACTION", "method"] pairs are
  // for view→channel transmits only (one label, one direction — the paired
  // method emits a DIFFERENT plain label). This channel re-emits the same
  // labels its views transmit, so plain strings + dispatch is the correct
  // shape; emitting a method-paired label draws a framework warning.
  onViewStreamInfo(e) {
    if (e.action === "CHANNEL_NOTIFY_SEND_EVENT") {
      this.notifyChannel$OnSendRequest(e);
    } else {
      this.notifyChannel$RelayItemEvent(e);
    }
  }
}
