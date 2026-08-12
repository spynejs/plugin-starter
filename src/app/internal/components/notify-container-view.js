import { ViewStream } from "spyne";
import { NotifyContainerTraits } from "../traits/notify-container-traits";

// Persistent-tier host (see kb: assign-view-lifecycle-tier / the
// toast-notification-system record): mounted once by the plugin, never
// disposed; renders empty and populates on channel events. Notification
// items are its self-terminating, parent-bounded children.
export class NotifyContainerView extends ViewStream {
  constructor(props = {}) {
    const [posY, posX] = props.config.position;
    props.tagName = "div";
    props.class = `spyne-notify-container spyne-notify-container--${posY}-${posX}`;
    props.traits = [NotifyContainerTraits];
    props.channels = ["CHANNEL_NOTIFY"];
    super(props);
  }

  addActionListeners() {
    return [["CHANNEL_NOTIFY_SEND_EVENT", "notifyContainer$OnSendEvent"]];
  }
}
