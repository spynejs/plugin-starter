import { SpyneTrait } from "spyne";
import { NotifyItemView } from "../components/notify-item-view";

export class NotifyContainerTraits extends SpyneTrait {
  constructor(context) {
    const traitPrefix = "notifyContainer$";
    super(context, traitPrefix);
  }

  // A send emission becomes a child item view; config supplies defaults
  // the payload didn't override.
  static notifyContainer$OnSendEvent(e) {
    const { id, message, duration } = e.payload;
    const { config } = this.props;
    // notifyId/notifyType, not id/type: attribute-named props would land
    // on the root element as HTML attributes.
    this.appendView(
      new NotifyItemView({
        notifyId: id,
        message,
        notifyType: config.type,
        duration: duration !== undefined ? duration : config.duration,
      }),
    );
  }
}
