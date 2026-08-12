import { SpyneTrait } from "spyne";

export class DemoViewTraits extends SpyneTrait {
  constructor(context) {
    const traitPrefix = "demo$";
    super(context, traitPrefix);
  }

  static demo$OnBtnClick(e) {
    const { action } = e.payload;
    const payload =
      action === "send-sticky"
        ? { message: "Sticky notification — dismiss me by hand", duration: 0 }
        : { message: `Hello from the demo shell (${new Date().toLocaleTimeString()})` };

    this.sendInfoToChannel(
      "CHANNEL_NOTIFY",
      payload,
      "CHANNEL_NOTIFY_SEND_EVENT",
    );
    this.demo$Log("→ SEND", payload.message);
  }

  static demo$OnNotifyShown(e) {
    this.demo$Log("← SHOWN", `#${e.payload.id} "${e.payload.message}"`);
  }

  static demo$OnNotifyDismissed(e) {
    this.demo$Log(
      "← DISMISSED",
      `#${e.payload.id} (${e.payload.reason})`,
    );
  }

  static demo$OnNotifyClicked(e) {
    this.demo$Log("← CLICKED", `#${e.payload.id}`);
  }

  static demo$Log(label, detail) {
    const li = document.createElement("li");
    li.textContent = `${label} ${detail}`;
    this.props.el$(".demo-panel__log").el.prepend(li);
  }
}
