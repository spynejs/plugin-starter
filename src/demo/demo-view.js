import { ViewStream, ChannelPayloadFilter } from "spyne";
import { DemoViewTraits } from "./demo-view-traits";
import DemoTmpl from "./templates/demo-view.tmpl.html";

// Demo round trip: buttons SEND through CHANNEL_NOTIFY; the plugin's
// broadcast events (shown/dismissed/clicked) re-enter the stream and are
// logged visibly below. Development only — never packaged to /lib.
export class DemoView extends ViewStream {
  constructor(props = {}) {
    props.tagName = "section";
    props.class = "demo-panel";
    props.template = DemoTmpl;
    props.traits = [DemoViewTraits];
    props.channels = ["CHANNEL_UI", "CHANNEL_NOTIFY"];
    super(props);
  }

  broadcastEvents() {
    return [[".demo-panel__btn", "click"]];
  }

  addActionListeners() {
    return [
      [
        "CHANNEL_UI_CLICK_EVENT",
        "demo$OnBtnClick",
        new ChannelPayloadFilter({ type: "demo-btn" }),
      ],
      ["CHANNEL_NOTIFY_SHOWN_EVENT", "demo$OnNotifyShown"],
      ["CHANNEL_NOTIFY_DISMISSED_EVENT", "demo$OnNotifyDismissed"],
      ["CHANNEL_NOTIFY_CLICKED_EVENT", "demo$OnNotifyClicked"],
    ];
  }
}
