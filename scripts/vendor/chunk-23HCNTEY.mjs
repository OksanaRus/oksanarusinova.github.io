import { b as s } from "./chunk-667IITAK.mjs";
var o = class extends Error {
  reason = "ai-disabled";
  constructor(r = "AI features have been disabled.") {
    (super(r), (this.name = "AiDisabledError"));
  }
};
function f(e) {
  return e instanceof o;
}
function n(e) {
  let r = e.stores.projectStore.project?.space.id;
  if (!r) return !1;
  let t = e.stores.sessionStore.user.spaces.find((i) => i.id === r);
  return s(t) && t.configuration.disableAi === !0;
}
function a(e, r) {
  e.stores.modalStore.set({
    type: "Confirmation",
    source: r,
    title: "AI Features Disabled",
    description: "An admin has disabled all AI features. Contact them to re-enable access.",
    cancelLabel: "Dismiss",
    onCancel: () => e.stores.modalStore.dismiss(),
  });
}
function m(e, r) {
  return n(e) ? (a(e, r), !0) : !1;
}
export { o as a, f as b, n as c, m as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-23HCNTEY.mjs.map
