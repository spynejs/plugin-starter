import { ViewStream, ChannelPayloadFilter } from "spyne";
import { NotifyItemTraits } from "../traits/notify-item-traits";
import NotifyItemTmpl from "./templates/notify-item.tmpl.html";

// Self-terminating, parent-bounded child (kb: dispose-as-unit): the host
// container's cascade bounds its existence; its own timeout or close click
// is the early exit. CHANNEL_NOTIFY has no replay, so no skip-first is
// needed (kb: skip-replayed-birth-event — condition precise).
export class NotifyItemView extends ViewStream {
  constructor(props = {}) {
    props.tagName = "div";
    props.class = `spyne-notify-item spyne-notify-item--${props.notifyType}`;
    props.template = NotifyItemTmpl;
    props.data = { id: props.notifyId, message: props.message };
    props.traits = [NotifyItemTraits];
    props.channels = ["CHANNEL_UI"];
    super(props);
  }

  broadcastEvents() {
    return [
      [".spyne-notify-item__close", "click"],
      [".spyne-notify-item__body", "click"],
    ];
  }

  addActionListeners() {
    // One listener per action name; the trait dispatches on the element's
    // data-action, narrowed to this item by its data-notify-id.
    return [
      [
        "CHANNEL_UI_CLICK_EVENT",
        "notifyItem$OnUiClick",
        new ChannelPayloadFilter({ notifyId: String(this.props.notifyId) }),
      ],
    ];
  }

  onRendered() {
    this.notifyItem$OnRendered();
  }
}
