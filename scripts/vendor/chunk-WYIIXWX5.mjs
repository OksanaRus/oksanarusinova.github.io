import { b as he } from "./chunk-F5PNRL3S.mjs";
import { ha as le } from "./chunk-VTT6F5VS.mjs";
import { ca as ge } from "./chunk-3B7DQ36U.mjs";
import { c as fe } from "./chunk-THJBFJ4P.mjs";
import { m as T } from "./chunk-4SL6N6RU.mjs";
import { G as me } from "./chunk-7ZRPTU2W.mjs";
import { fb as se, me as de, wb as ae, ye as ce } from "./chunk-RCNYBJAV.mjs";
import { c as ee } from "./chunk-23HCNTEY.mjs";
import { se as pe } from "./chunk-FJMPHGH3.mjs";
import { sb as ie } from "./chunk-D6S6TQ6U.mjs";
import { b as ne } from "./chunk-QDPC5T6L.mjs";
import { _a as B, mc as M } from "./chunk-PRAQNHGP.mjs";
import { Il as oe, Je as te } from "./chunk-4PJ76OJM.mjs";
import {
  Hf as Y,
  Mm as $,
  cb as H,
  el as Q,
  gb as K,
  jh as J,
  lb as _,
  nf as P,
  sf as k,
  xf as X,
} from "./chunk-BCFF2FHF.mjs";
import { Ab as I } from "./chunk-3GZKYRCF.mjs";
import { a as G } from "./chunk-NWWZOHUQ.mjs";
import { a as D, b as ke } from "./chunk-6PFZIZK4.mjs";
import { b as be } from "./chunk-MCCTKWMM.mjs";
import { b as ue } from "./chunk-R4EK2ZR6.mjs";
import { a as we } from "./chunk-PLZKQ22A.mjs";
import { a as xe } from "./chunk-T734EZSO.mjs";
import { a as ve } from "./chunk-45BCIQHG.mjs";
import { e as W } from "./chunk-ZGFJEFOC.mjs";
import { a as R } from "./chunk-QD6AFLKE.mjs";
import { h as C } from "./chunk-BN44CDWY.mjs";
import { g as L } from "./chunk-353CJT4I.mjs";
import { b as re } from "./chunk-UF2F6AK6.mjs";
import { c as h } from "./chunk-AYNVEX5D.mjs";
import { a as b } from "./chunk-2FCXHKEL.mjs";
import { a as Z } from "./chunk-SWYZG2NI.mjs";
import { f as U } from "./chunk-E3TH4M7W.mjs";
import { s as q } from "./chunk-ARJ7WQTJ.mjs";
import { e as v } from "./chunk-WLHSDIGQ.mjs";
var y = v(b());
function Ue(e) {
  return (0, y.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    ...e,
    children: [
      (0, y.jsx)("path", {
        d: "M 1.5 1.5 C 1.5 0.948 1.948 0.5 2.5 0.5 C 4.231 0.5 7.769 0.5 9.5 0.5 C 10.052 0.5 10.5 0.948 10.5 1.5 C 10.5 2.749 10.5 4.969 10.5 7 C 10.5 9.485 8.485 11.5 6 11.5 C 6 11.5 6 11.5 5.999 11.5 C 3.514 11.5 1.5 9.486 1.5 7.001 C 1.5 4.969 1.5 2.749 1.5 1.5 Z",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, y.jsx)("path", { d: "M 2 3 L 10 3", fill: "transparent", stroke: "currentColor" }),
    ],
  });
}
var ye = 5,
  ze = 10,
  _e = "pkl1u3r",
  Xe = "wxcte9l",
  Ye = "s1n3299g",
  Je = "e1cpb4ns",
  Qe = "fumf1gf",
  $e = "hlm2yka",
  et = "b1y4oj9c",
  tt = "c1ij4rv5",
  rt = "r22re6d",
  ot = "i3a6bsw",
  nt = "dnk44v2",
  it = "f7w6jhd",
  st = "f1lh8oh8",
  at = "f75f24d",
  dt = "f1jbtcak",
  pt = "f1dszvl0",
  ct = "rm7bfh1",
  lt = "r1c93fyy",
  mt = "rycho2l",
  ft = "r1l73qz1",
  ut = "e6f1f6n",
  vt = "ezss8d7",
  gt = "e1s9i75j",
  wt = "eew0mza",
  ht = "e197yvux",
  xt = "ekq4o28",
  bt = "eucpfl1",
  kt = "rigyoxs",
  yt = "r1lggvcn",
  zt = "ruizue0",
  St = "cojol7w",
  It = "cwv16zo",
  Pt = "sptfq1",
  Bt = "s1ms7hw1",
  Ct = "e1n0mz9l",
  Et = "e1kmtpsw";
var Re = "fullsize-preview-container";
function Mt() {
  let e = document.getElementById(Re);
  return e instanceof HTMLElement ? { width: e.offsetWidth, height: e.offsetHeight } : ne.zero;
}
var Se = (ze * 2 + ye) * 2,
  E = (e) =>
    window.innerWidth -
    e.stores.layoutState.currentChromeMarginRight -
    (L.isOn("previewAgentPanel") ? 0 : Se),
  Rt = (e) => {
    let r =
        e.stores.chromeStore.chromeIsVisible && e.stores.chromeStore.statusBarIsVisible
          ? R.values.statusBarHeight
          : 0,
      n = L.isOn("previewAgentPanel") ? 0 : Se;
    return window.innerHeight - n - R.values.webBarHeight - r;
  },
  Tt = 100;
function Wt(e, t, r) {
  return Math.min(Math.max(Math.floor(e), r), t);
}
var N = (e, t) => Math.min(t, e ?? t);
function Te(e, t, r, n) {
  if (!r?.id || !t) return null;
  let o = Object.keys(t),
    i = o.indexOf(r.id);
  if (i === -1) return null;
  let a = i + n,
    s = o[a];
  return s ? V(e, s) : null;
}
function V(e, t) {
  let r = e.tree.get(t);
  return I(r) && Y(r) ? r : null;
}
function We(e, t) {
  if (t?.type !== "node") return;
  let r = e.tree.get(t.nodeId);
  if (!r) return;
  let o = de(r, e.tree).entryScopeNode;
  if (o && !(!k(o) || !o.isLoaded())) return o.getBreakpointValues();
}
var De = {
  menu: { [-1]: "preview-breakpoint-previous-menu", 1: "preview-breakpoint-next-menu" },
  shortcut: { [-1]: "preview-breakpoint-previous-shortcut", 1: "preview-breakpoint-next-shortcut" },
};
function $t(e, t, r) {
  let n = E(e),
    { chromeStore: o, previewStore: i, fullsizePreviewStore: a } = e.stores,
    s = a.resizablePreviewSize,
    c = N(s?.width, n),
    d = We(e, i.item);
  if (!d) return;
  let p = P(d, c);
  if (!p) return;
  let m = V(e, p),
    f = Te(e, d, m, t);
  if (!f || (a.updatePreviewSizeWithBreakpoint(f), o.mainView !== 3)) return;
  let l = N(f.width, n);
  P(d, l) === f.id && G({ page: "preview", id: De[r][t] });
}
function Ie(e, t, r) {
  let n = P(t, r);
  return n ? V(e, n) : null;
}
function er(e, t, r, n) {
  let o = [];
  for (let i in t) {
    let a = V(e, i),
      s = a?.resolveValue("name");
    !a ||
      q(s) ||
      o.push({
        ...n(a),
        label: s,
        enabled: r >= a.width,
        click: () => {
          (C("ui_interaction", { page: "preview", id: "preview-breakpoint-select" }),
            e.stores.fullsizePreviewStore.updatePreviewSizeWithBreakpoint(a));
        },
      });
  }
  return o;
}
var j = v(b());
function rr() {
  return (0, j.jsx)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    "aria-hidden": "true",
    children: (0, j.jsx)("path", {
      d: "M 5.25 0 C 6.7 0 8.012 0.588 8.962 1.538 C 9.912 2.488 10.5 3.8 10.5 5.25 C 10.5 6.7 9.912 8.012 8.962 8.962 C 8.012 9.912 6.7 10.5 5.25 10.5 C 3.8 10.5 2.488 9.912 1.538 8.962 C 0.588 8.012 0 6.7 0 5.25 C 0 3.8 0.588 2.488 1.538 1.538 C 2.013 1.063 2.578 0.678 3.206 0.413 C 3.835 0.147 4.525 0 5.25 0 Z",
      transform: "translate(0.75 0.75) rotate(-18 5.25 5.25)",
      fill: "transparent",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeDasharray: "3.3, 3.3",
    }),
  });
}
var g = v(Z(), 1);
var z = [],
  S = [];
function dr(e) {
  (0, g.useEffect)(
    () => (
      (z = [e, ...z]),
      () => {
        z = z.filter((t) => t !== e);
      }
    ),
    [e]
  );
}
function pr(e) {
  (0, g.useEffect)(
    () => (
      (S = [e, ...S]),
      () => {
        S = S.filter((t) => t !== e);
      }
    ),
    [e]
  );
}
function cr({ globalKeyBindings: e }) {
  let t = (0, g.useCallback)(
      (o) => {
        if (!(o instanceof KeyboardEvent)) return;
        let i = e.get(o);
        i && (C("keyboard_shortcut", { shortcut: be(o) }), i.action(o));
      },
      [e]
    ),
    r = (0, g.useCallback)(async (o) => {
      if (!ue(o) && o.clipboardData) {
        for (let i of S) if ((await i(o), o.defaultPrevented)) return;
        W(o.type, { event: o });
      }
    }, []),
    n = (0, g.useCallback)(async (o) => {
      if (!o.defaultPrevented) {
        for (let i of z) if ((await i(o), o.defaultPrevented)) return;
        W(o.type, { event: o });
      }
    }, []);
  (0, g.useEffect)(
    () => (
      window.addEventListener("keydown", t),
      window.addEventListener("copy", r, !0),
      window.addEventListener("cut", r, !0),
      window.addEventListener("paste", n, !0),
      window.addEventListener("wheel", Be, { passive: !1 }),
      window.addEventListener("touchmove", Pe, { passive: !1 }),
      () => {
        (window.removeEventListener("keydown", t),
          window.removeEventListener("copy", r, !0),
          window.removeEventListener("cut", r, !0),
          window.removeEventListener("paste", n, !0),
          window.removeEventListener("wheel", Be),
          window.removeEventListener("touchmove", Pe));
      }
    ),
    [t, n, r]
  );
}
function Pe(e) {
  e.touches.length > 1 && (e.preventDefault(), e.stopPropagation());
}
function Be(e) {
  !e.defaultPrevented && e.ctrlKey && e.preventDefault();
}
var A = v(Z());
var x = v(b()),
  Ce = 10 ** 7,
  wr = A.default.memo(
    A.default.forwardRef(function (
      { value: t, onChange: r, min: n, max: o, step: i = 1, enabled: a = !0, large: s = !1, ...c },
      d
    ) {
      let p = !0,
        m = !0,
        { smallNudgeIncrement: f, largeNudgeIncrement: l } = A.default.useContext(ve),
        u = i === "nudge" ? f : i,
        Ae = i === "nudge" ? l : u * 10,
        F = (Le, He) => {
          let Me = He.shiftKey ? Ae : u,
            w = h(t) ? t + Le * (Me || 1) : 0;
          (h(n) && (w = Math.max(w, n)),
            h(o) && (w = Math.min(w, o)),
            (w = Math.round(w * Ce) / Ce),
            r(w));
        };
      return (
        h(t) && (h(n) && (p = t > n), h(o) && (m = t < o)),
        (0, x.jsxs)(ke, {
          ...c,
          large: s,
          enabled: a,
          ref: d,
          children: [
            (0, x.jsx)(D, {
              identifier: -1,
              title: "Decrease",
              selected: !1,
              onSelect: F,
              enabled: p,
              children: (0, x.jsx)(xe, {}),
            }),
            (0, x.jsx)(D, {
              identifier: 1,
              title: "Increase",
              selected: !1,
              onSelect: F,
              enabled: m,
              children: (0, x.jsx)(we, {}),
            }),
          ],
        })
      );
    })
  );
function Pr(e, t = Q) {
  let r = re();
  return he(["Tree", "ActiveBundle"], () => ie(oe(r.stores.treeStore), r.componentLoader, e, t), [
    e,
    t,
  ]);
}
function Ee(e) {
  let { popoverStore: t, contextMenuStore: r } = e.stores;
  return t.active !== 0 || r.isOpen || ge.isOpen();
}
function je(e) {
  return (
    e.stores.chromeStore.rightPanel === 7 && !U.isPhone && !ce(e) && !ee(e) && Oe(e) !== void 0
  );
}
function to(e) {
  if (!je(e)) return !1;
  let { chromeStore: t } = e.stores;
  return (
    !t.previewAgentSelectEnabled &&
      !Ee(e) &&
      e.scheduler.process(() => {
        t.previewAgentSelectEnabled = !0;
      }),
    !0
  );
}
function Oe(e) {
  let t = me(e);
  if (!t) return;
  let r = e.stores.treeStore.getDataTree(),
    n = r.get(t.nodeId),
    o = t.scopeId ? r.get(t.scopeId) : void 0;
  if (k(o)) return o.id;
  if (H(o)) return t.nodeId;
  if (n && !_(n) && K(o ?? r.getScopeNodeFor(n))) return r.getGroundNodeFor(n).id;
}
function Fe(e, t, r) {
  let n = e.tree.get(t),
    o = B(n) ? n.loaded : void 0;
  if (!k(o)) return null;
  let i = e.stores.fullsizePreviewStore.resizablePreviewSize,
    a = N(i?.width, r);
  return Ie(e, o.getBreakpointValues(), a);
}
function ro(e, t, r) {
  let n = e.tree.get(t),
    o = B(n) ? n.loaded : void 0,
    i = o ?? e.tree.getScopeNodeFor(n),
    a = fe(i);
  if (H(i)) {
    let c = new Map(i.getTopLevelVariants().map((d) => [se(d.id), { id: d.id, ...Ne(e, d) }]));
    return {
      rootId: t,
      usesComponentTint: a,
      selectable: [],
      clippingClassNames: [],
      primaryIds: new Map(),
      componentVariants: c,
    };
  }
  let s = r ?? (k(o) ? o.getPrimaryVariant() : B(n) ? void 0 : n);
  return { rootId: t, usesComponentTint: a, ...Ne(e, s), componentVariants: new Map() };
}
function Ne(e, t) {
  let r = [],
    n = [],
    o = new Map(),
    i = new Map();
  if (t) {
    let a = O(e, e.tree.getParent(t.id));
    for (let s of t.walk()) {
      let c = e.tree.getParent(s.id)?.id,
        d = c === void 0 ? void 0 : i.get(c),
        p = (M(s) ? s.locked : void 0) ?? d?.locked ?? a,
        m = !p && !Ve(e, s),
        f = $(s) && J(s),
        l = te(s);
      if ((i.set(s.id, { locked: p, className: m ? l : void 0 }), f && n.push(l), !m)) continue;
      let u = s === t && !T(s);
      (r.push({
        className: l,
        parentClassName: d?.className,
        ...(le(s) && { isComponent: !0 }),
        ...(u && { requiresDragSelectContainment: u }),
      }),
        o.set(l, s.getPrimaryId()));
    }
  }
  return { selectable: r, clippingClassNames: n, primaryIds: o };
}
function oo(e, { rootId: t, primaryIds: r, componentVariants: n }, o, i) {
  let { variantClassName: a, layoutTemplateHit: s } = i,
    c = a ? n.get(a) : void 0;
  if (a && !c) return [];
  let d = Fe(e, t, E(e)),
    p = d ?? e.tree.get(c?.id ?? t),
    m = new Set();
  s && d && X(e.tree, d) === s && !O(e, d) && m.add(d.id);
  for (let f of o) {
    let l = (c?.primaryIds ?? r).get(f);
    if (!l) continue;
    let u = p && p.id !== p.getPrimaryId() ? ae(p, l, e.tree) : e.tree.get(l);
    u && !Ve(e, u) && !O(e, u) && m.add(u.id);
  }
  return [...m];
}
function Ve(e, t) {
  return I(t) && e.tree.isGroundNode(t) && !T(t);
}
function O(e, t) {
  for (let r = t; r; r = e.tree.getParent(r.id)) if (M(r) && r.locked !== void 0) return r.locked;
  return !1;
}
function so(e, t = "small") {
  let r = pe();
  if (!r) return e;
  let n = r(e, { preferredSize: t });
  return n || e;
}
export {
  _e as a,
  Xe as b,
  Ye as c,
  Je as d,
  Qe as e,
  $e as f,
  et as g,
  tt as h,
  rt as i,
  ot as j,
  nt as k,
  it as l,
  st as m,
  at as n,
  dt as o,
  pt as p,
  ct as q,
  lt as r,
  mt as s,
  ft as t,
  ut as u,
  vt as v,
  gt as w,
  wt as x,
  ht as y,
  xt as z,
  bt as A,
  kt as B,
  yt as C,
  zt as D,
  St as E,
  It as F,
  Pt as G,
  Bt as H,
  Ct as I,
  Et as J,
  Re as K,
  Mt as L,
  Se as M,
  E as N,
  Rt as O,
  Tt as P,
  Wt as Q,
  Ee as R,
  N as S,
  Te as T,
  V as U,
  We as V,
  $t as W,
  Ie as X,
  er as Y,
  je as Z,
  to as _,
  Oe as $,
  Fe as aa,
  ro as ba,
  oo as ca,
  Ue as da,
  rr as ea,
  so as fa,
  dr as ga,
  pr as ha,
  cr as ia,
  wr as ja,
  Pr as ka,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-WYIIXWX5.mjs.map
