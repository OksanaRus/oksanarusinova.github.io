import { U as f } from "./chunk-PRAQNHGP.mjs";
import { ub as i } from "./chunk-4PJ76OJM.mjs";
import { f as s, i as a, j as m, r as d } from "./chunk-JXSHCXNA.mjs";
function y(t, e) {
  let r = i(e) ? e : t.tree.getNodeWithTrait(e.cache.overlayAncestorId, i);
  if (!r) return !1;
  let { overlayStore: o, selectionStore: n } = t.stores;
  return (o.showOverlay(n, r, r.parentid), !0);
}
function N(t, e, r = !0) {
  t.scheduler.process(() => {
    let {
      overlayStore: o,
      selectionStore: n,
      scopeStore: c,
      canvasStore: l,
      persistedUserDefaults: p,
    } = t.stores;
    if ((c.selectByNode(e.id), y(t, e) || o.hideAll(), n.set(e.id), r)) {
      let u = f(t.tree, [e]);
      l.zoomToCenter(u, { animated: p.animateOnZoom, maxZoom: 1, source: "user" });
    }
  });
}
function I(t, e) {
  let r = t.componentForIdentifier(e);
  if (r) return r;
  let o = d(e);
  return !a(o) || !m(o) ? null : t.componentForIdentifier(s(o));
}
export { y as a, N as b, I as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-CJPQ6SMR.mjs.map
