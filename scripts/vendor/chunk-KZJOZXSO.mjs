import { fj as Z } from "./chunk-RCNYBJAV.mjs";
import { lb as z } from "./chunk-FJMPHGH3.mjs";
import { Ia as B } from "./chunk-D6S6TQ6U.mjs";
import { Bk as b, Je as U, bk as X, ck as A, dk as Y, yk as $ } from "./chunk-PRAQNHGP.mjs";
import {
  $ as G,
  W as H,
  X as k,
  Y as R,
  aa as V,
  ba as M,
  pa as K,
  r as _,
  sh as N,
  yh as j,
  z as u,
} from "./chunk-4PJ76OJM.mjs";
import {
  Xa as g,
  cb as y,
  fb as v,
  gb as O,
  hb as F,
  lb as m,
  nb as W,
  we as x,
} from "./chunk-BCFF2FHF.mjs";
import { D as S } from "./chunk-JXSHCXNA.mjs";
import { Ab as C, pb as L } from "./chunk-3GZKYRCF.mjs";
import { h as P } from "./chunk-BN44CDWY.mjs";
import { b as w } from "./chunk-ZW375ATV.mjs";
import { j as I } from "./chunk-ZXPZRVKN.mjs";
import { b as p, c as h } from "./chunk-4JY5UMT2.mjs";
function ne(e, o) {
  let t, r, n, i, a;
  for (let d of e)
    v(d, !0)
      ? (o === d.id && (t = t ?? d), d.dataIdentifier ? (n = n ?? d) : (r = r ?? d))
      : O(d, !0)
        ? (a = a ?? d)
        : F(d, !0) && (i = i ?? d);
  let s = t ?? r ?? n ?? a ?? i;
  return (
    p(s, "findFirstScopes: Tree must contain at least one Web Page, Design Page or Canvas Page"),
    {
      maybeFirstPage: s,
      homePage: t,
      firstWebPageWithCollection: n,
      firstWebPageWithoutCollection: r,
      firstCanvasPage: i,
      firstDesignPage: a,
    }
  );
}
function ie(e, o) {
  return ae(e) && o ? o : e;
}
function Ne(e, o) {
  let t = ne(e, o);
  return ie(t.maybeFirstPage, t.firstDesignPage);
}
function ae(e) {
  if (!v(e) || !e.isLoaded()) return !1;
  for (let o of e.children) if (!g(o) || o.children.length > 0) return !1;
  return !0;
}
function Ae(e) {
  return e ? v(e, !0) || F(e, !0) || y(e, !0) || O(e, !0) : !1;
}
function J(e, o, t = !1, r = !1) {
  let n = o?.[e];
  if (n) return n;
  if (e === _ && t) return r ? "Key" : "Key & gamepad";
  if (r && e === "onMouseEnter") return "Enter";
  if (r && e === "onMouseLeave") return "Leave";
  let a = (e.startsWith("on") && e.length > 2 ? e.substring(2) : e).replace("Tap", "Click");
  return w(a);
}
function de() {
  let e = null,
    o = null;
  return (t, r) => {
    let n = t.componentForIdentifier(r.codeComponentIdentifier);
    if (n === e) return o;
    if (!n?.properties) return null;
    let i = {},
      a = Object.keys(n.properties);
    for (let s = 0, d = a.length; s < d; s++) {
      let l = a[s];
      if (l === void 0) continue;
      let c = n.properties[l];
      c?.type === "eventhandler" && c.title && (i[l] = c.title);
    }
    return ((e = n), (o = i), i);
  };
}
var be = de();
var me = I("createAndAssignActionVariableToNode");
function Q(e, o, t, r, n, i) {
  if (!(u(t) || m(t))) return null;
  let a = e.getScopeNodeFor(t);
  if (!a || !y(a)) return null;
  let s = e.getGroundNodeFor(t);
  if (!s || !L(s)) return null;
  let d = o.componentForIdentifier("framer/useTriggerEvent");
  if (!d) return null;
  let l = Z(e, {
    scopeId: a.id,
    type: "eventhandler",
    name: n ?? J(r, null),
    initialValue: void 0,
  });
  if (!l) return null;
  A(e, o, t, r, d, { id: { type: "string", value: l.id } }, void 0, void 0);
  let c = a.getTopLevelReplicaVariants();
  for (let f of c) {
    let { overrides: T } = f.replicaInfo;
    T[t.id] && Y(e, o, f, t.id, r, d, { id: { type: "string", value: l.id } });
  }
  return (i && i.updateComponent(a.id).catch((f) => me.error(f)), l.id);
}
function ee(e) {
  return { id: S(), trigger: { trackingId: "", interactions: [] }, action: e };
}
var D = {
    width: 200,
    height: 150,
    radius: 10,
    boxShadows: [x({ x: 0, y: 10, blur: 20, color: "rgba(0,0,0,0.05)", spread: 0 })],
    floatingPositionEnabled: !0,
    floatingPlacement: V,
    floatingAlignment: M,
    floatingOffsetX: k,
    floatingOffsetY: R,
    floatingCollisionDetection: !0,
    floatingCollisionPadding: H,
  },
  E = {
    zIndex: j,
    styleAppearEffectEnabled: !0,
    styleAppearEffectTrigger: "onMount",
    overflow: "clip",
    position: "absolute",
    ...U.fadeIn(),
  },
  Xe = { ...D, ...E };
function fe(e, o) {
  let t = X(e, o);
  if (Object.keys(t).length !== 0) {
    for (let n in t) if (t[n]?.length === 0) return n;
  }
}
function pe(e, o, t) {
  switch (o) {
    case "framer/useShowOverlay":
      return e.insertNode(new z(), t);
    case "framer/useShowRelativeOverlay":
      return e.insertNode(new B({ ...D }), t);
    default:
      h(o);
  }
}
function te(e, o, t, r) {
  t &&
    p(
      (o === "framer/useShowOverlay" && W(t)) ||
        (o === "framer/useShowRelativeOverlay" && (g(t) || m(t))),
      () => `Invalid overlay type: ${t.__class} for overlay action: ${o}`
    );
  let n = t ?? pe(e, o, r.id);
  return (G(n) && n.set({ ...E }), n);
}
function ce(e, o, t, r, n, i) {
  p(b(r), "Parent is not a local smart component instance, events can't be created");
  let a = $(e, r);
  e.loadScopes([a], ([s]) => {
    if (!s) return;
    let d = s.getPrimaryVariant();
    p(d, "SmartComponentNode should have a primary variant");
    let l = Q(e, o, d, n, n === "onMouseEnter" ? "Hover" : void 0, t);
    (p(l, "Should be able to create event key for local smart component node"), i(l));
  });
}
function oe(e, o, t, r, n, i) {
  let a = o.componentForIdentifier(t);
  (p(a, "Cannot find overlay action definition"),
    A(e, o, i, n, a, { overlay: { type: "string", value: r.id } }, void 0, !0));
}
function re(e) {
  switch (e) {
    case "framer/useShowOverlay":
      return "fixed";
    case "framer/useShowRelativeOverlay":
      return "relative";
    default:
      h(e);
  }
}
function co(e, o, t, r, n) {
  let i = o.treeStore.tree.get(r);
  if (!i) return;
  let a = N(o.treeStore.tree, i);
  if (a) return C(a) ? ge(o, t, r, n) : ue(e, o, t, r, n);
}
function ue(e, { treeStore: o, codeGenerationStore: t }, r, n, i) {
  let a = o.tree.get(n);
  if (!a) return;
  let s = N(o.tree, a);
  if (!s || (!u(s) && !m(s))) return;
  let d = r === "framer/useShowRelativeOverlay" ? "onMouseEnter" : "onTap",
    l = m(s) ? fe(e, s) : d,
    c = b(s);
  if (!l && !c) return;
  let f = te(o.tree, r, i, s);
  return (
    l ? oe(o.tree, e, r, f, l ?? d, s) : ce(o.tree, e, t, s, d, (T) => oe(o.tree, e, r, f, T, s)),
    P("overlay_create", {
      source: i ? "duplicate" : "events_panel",
      overlayType: re(r),
      triggerType: C(s) ? "breakpoint" : m(s) ? "component" : "frame",
    }),
    f
  );
}
function ge({ treeStore: e }, o, t, r) {
  let n = e.tree.get(t);
  if (!n) return;
  let i = N(e.tree, n);
  if (!i || (!u(i) && !m(i))) return;
  let a = te(e.tree, o, r, i);
  return (
    K(a) ||
      (a.set({ triggerActions: [ee({ type: "showOverlay" })] }),
      P("trigger_actions_create", { actionType: "showOverlay", triggerCount: 1 })),
    P("overlay_create", {
      source: r ? "duplicate" : "events_panel",
      overlayType: re(o),
      triggerType: C(i) ? "breakpoint" : m(i) ? "component" : "frame",
    }),
    a
  );
}
export {
  J as a,
  be as b,
  Q as c,
  ne as d,
  ie as e,
  Ne as f,
  Ae as g,
  ee as h,
  Xe as i,
  oe as j,
  co as k,
  ue as l,
  ge as m,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-KZJOZXSO.mjs.map
