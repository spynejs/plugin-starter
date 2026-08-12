import { SpyneTrait } from "spyne";

export class NotifyChannelTraits extends SpyneTrait {
  constructor(context) {
    const traitPrefix = "notifyChannel$";
    super(context, traitPrefix);
  }

  // Inbound send request: stamp an id, then emit to subscribers
  // (the container view listens and renders the item).
  static notifyChannel$OnSendRequest(e) {
    const { message = "", duration } = e.payload || {};
    const id = String(this.props.nextId++);
    this.sendChannelPayload("CHANNEL_NOTIFY_SEND_EVENT", {
      id,
      message,
      duration,
    });
  }

  // Item-view lifecycle transmits (shown/dismissed/clicked) relay to all
  // subscribers unchanged — transmits map 1:1 to emissions here.
  static notifyChannel$RelayItemEvent(e) {
    const { action, payload, srcElement } = e;
    this.sendChannelPayload(action, payload, srcElement);
  }
}
