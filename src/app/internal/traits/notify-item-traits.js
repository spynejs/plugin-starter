import { SpyneTrait } from "spyne";

export class NotifyItemTraits extends SpyneTrait {
  constructor(context) {
    const traitPrefix = "notifyItem$";
    super(context, traitPrefix);
  }

  static notifyItem$EventData() {
    const { notifyId, message } = this.props;
    return { id: notifyId, message };
  }

  static notifyItem$OnRendered() {
    this.sendInfoToChannel(
      "CHANNEL_NOTIFY",
      this.notifyItem$EventData(),
      "CHANNEL_NOTIFY_SHOWN_EVENT",
    );

    const { duration } = this.props;
    if (duration > 0) {
      this.props.dismissTimer = window.setTimeout(() => {
        this.notifyItem$Dismiss("timeout");
      }, duration);
    }
  }

  static notifyItem$OnUiClick(e) {
    const { action } = e.payload;
    if (action === "dismiss") {
      this.notifyItem$Dismiss("close-click");
    } else if (action === "clicked") {
      this.sendInfoToChannel(
        "CHANNEL_NOTIFY",
        this.notifyItem$EventData(),
        "CHANNEL_NOTIFY_CLICKED_EVENT",
      );
    }
  }

  static notifyItem$Dismiss(reason) {
    window.clearTimeout(this.props.dismissTimer);
    this.sendInfoToChannel(
      "CHANNEL_NOTIFY",
      { ...this.notifyItem$EventData(), reason },
      "CHANNEL_NOTIFY_DISMISSED_EVENT",
    );
    this.disposeViewStream();
  }
}
