import { Ia as R, Kd as fe } from "./chunk-D6S6TQ6U.mjs";
import { I as F, Yj as ue, _j as G, ea as de, fc as ce, qg as me } from "./chunk-PRAQNHGP.mjs";
import {
  $ as re,
  Bd as le,
  Ka as ae,
  _a as ne,
  ob as se,
  ua as oe,
  xa as x,
} from "./chunk-4PJ76OJM.mjs";
import {
  $d as S,
  Hf as $,
  Kk as N,
  Lk as T,
  Mk as W,
  Nm as te,
  Tc as P,
  Xa as E,
  Ya as y,
  Za as v,
  Zc as J,
  _a as _,
  a as f,
  ae as V,
  cd as K,
  db as U,
  fb as B,
  hc as w,
  jb as M,
  jf as A,
  kb as Z,
  kf as L,
  l as D,
  lb as j,
  ll as ee,
  nn as ie,
  t as H,
  zf as k,
} from "./chunk-BCFF2FHF.mjs";
import { Ab as C, bb as q, eb as X, pb as Q, yb as Y } from "./chunk-3GZKYRCF.mjs";
import { d as he } from "./chunk-ZURJI63S.mjs";
import { a as ge } from "./chunk-LUVJZUJW.mjs";
import { h as pe } from "./chunk-BN44CDWY.mjs";
import { j as u } from "./chunk-SAYJ2K6I.mjs";
import { a as h, b as g } from "./chunk-WRBBN7SY.mjs";
import { g as O, p as z } from "./chunk-ARJ7WQTJ.mjs";
import { b as p } from "./chunk-4JY5UMT2.mjs";
var Me = ({ naturalWidth: t, naturalHeight: i }) => ({
  nonZeroNaturalWidth: t === 0 ? 300 : t,
  nonZeroNaturalHeight: i === 0 ? 150 : i,
});
var Fe = {
  cm: 96 / 2.54,
  mm: 96 / 2.54 / 10,
  Q: 96 / 2.54 / 40,
  in: 96,
  pc: 96 / 6,
  pt: 96 / 72,
  px: 1,
  em: 16,
  ex: 8,
  ch: 8,
  rem: 16,
};
function I(t) {
  if (!t) return null;
  let i = /(-?[\d.]+)([a-z%]*)/u.exec(t);
  if (!i) return null;
  let [r, o, a] = i;
  if (o === void 0 || a?.startsWith("%")) return null;
  let e = Math.round(parseFloat(o) * ((a && Fe[a]) || 1));
  return e <= 0 ? 0 : e;
}
function Je(t) {
  let i = Re(t);
  if (!i) throw Error("Invalid SVG");
  let r = I(i.getAttribute("width")),
    o = I(i.getAttribute("height"));
  if (r !== null && o !== null) return { width: r, height: o };
  let a = i.getAttribute("viewBox");
  if (a) {
    let e = a.split(" "),
      n = I(e[2]),
      s = I(e[3]);
    if (n !== null && s !== null) {
      let d = s !== 0 ? n / s : 2;
      return r !== null && o === null
        ? { width: r, height: r / d }
        : o !== null && r === null
          ? { width: o * d, height: o }
          : { width: n, height: s };
    }
  }
  return { width: r ?? 300, height: o ?? 150 };
}
function Re(t) {
  let i = ee(t, "image/svg+xml"),
    r = i.rootElement || i.childNodes[0];
  if (r?.nodeName.toUpperCase() === "SVG") return r;
}
var Ge = 5e4,
  Ie = 'xlink:href="data:image/',
  ye = /xlink:href=['"]data:image\/[^;]+;base64,([A-Za-z\d+=/]+)/gu;
function Ke(t) {
  return t.length > Ge || t.includes(Ie);
}
function $e(t) {
  let i = 0,
    r;
  for (; (r = ye.exec(t));) {
    let [, o] = r;
    (p(o, "The image regex must have a capture group for the image base64 data"), (i += o.length));
  }
  return (
    (ye.lastIndex = 0),
    i < 50 * 1024
      ? !1
      : (he({
          key: "svg-large-raster-image",
          type: "add",
          variant: "error",
          primaryText: "SVGs with raster images",
          secondaryText: "are not supported.",
          duration: 5e3,
          extraAction: {
            title: "Learn more",
            onClick() {
              ge(
                "https://www.framer.com/help/articles/understanding-and-fixing-the-svgs-with-large-images-inside-are-not-supported-error/"
              );
            },
          },
        }),
        !0)
  );
}
function tt(t, i, r, o) {
  let a = { ...i.draftOrCurrent().replicaInfo },
    e = { ...a.overrides };
  ((a.overrides = e), (e[r] = { ...e[r], ...o }), i.set({ replicaInfo: a }, t));
}
function Ce(t, i, r) {
  let o = { ...i.draftOrCurrent().replicaInfo },
    a = { ...o.overrides };
  o.overrides = a;
  for (let e in r) a[e] = { ...a[e], ...r[e] };
  i.set({ replicaInfo: o }, t);
}
function Se(t, i, r, o, a) {
  if (w(o)) return;
  let e = te(i) ? 2 : 0,
    n = f(r.x, e),
    s = f(r.y, e);
  if (
    (V(a.x)
      ? ((a.x = n), (a.y = s))
      : (!g(a.x) && a.x !== n && (a.x = h), !g(a.y) && a.y !== s && (a.y = h)),
    !x(i) || !o)
  )
    return;
  let d = de(t, i);
  if (!d?.positioning) return;
  let c = d.positioning,
    m = f(c.width - D.maxX(r), e),
    b = f(c.height - D.maxY(r), e);
  V(a.right)
    ? ((a.right = m), (a.bottom = b))
    : (!g(a.right) && a.right !== m && (a.right = h),
      !g(a.bottom) && a.bottom !== b && (a.bottom = h));
}
var l = {
  padding: 0,
  gridRowCount: 2,
  gridColumnCount: 2,
  gridRowHeight: 200,
  gridColumnWidth: 200,
  gridColumnMinWidth: 50,
};
Object.freeze(l);
function Mt(t) {
  switch (t) {
    case 23:
      return 0;
    case 24:
      return 1;
    case 26:
      return 4;
    case 27:
      return 3;
    case 25:
    case 28:
      return 2;
    case 22:
      return 5;
  }
}
var Te = 10,
  De = (t = "horizontal", i = !0, r) => {
    let o = r?.stores.persistedUserDefaults.layoutGap ?? Te;
    return {
      layout: "stack",
      stackDirection: t,
      stackDistribution: "start",
      stackAlignment: "center",
      gap: o,
      stackWrapEnabled: !1,
      paddingPerSide: !1,
      padding: i ? o : l.padding,
      paddingTop: l.padding,
      paddingBottom: l.padding,
      paddingLeft: l.padding,
      paddingRight: l.padding,
    };
  },
  Ee = {
    gridItemFillCellWidth: !0,
    gridItemFillCellHeight: !0,
    gridItemHorizontalAlignment: "center",
    gridItemVerticalAlignment: "center",
    gridItemColumnSpan: 1,
    gridItemRowSpan: 1,
  },
  Pe = (t) => ({
    layout: "grid",
    gridColumnCount: l.gridColumnCount,
    gridAlignment: "center",
    gridColumnWidthType: "minmax",
    gridColumnWidth: l.gridColumnWidth,
    gridColumnMinWidth: 50,
    gridRowHeightType: "auto",
    gridRowCount: l.gridRowCount,
    gridRowHeight: l.gridRowHeight,
    gridType: void 0,
    gap: t?.stores.persistedUserDefaults.layoutGap ?? Te,
    paddingPerSide: !1,
    padding: l.padding,
    paddingTop: l.padding,
    paddingBottom: l.padding,
    paddingLeft: l.padding,
    paddingRight: l.padding,
  }),
  Ve = "#BDF",
  be = (t, i = {}, r = {}) => {
    let { source: o } = r;
    return Ae(t, i, Ve, o);
  };
function Ae(t, i, r, o) {
  o && pe("layout_frame", { source: o });
  let a = { fillEnabled: !0, fillColor: r };
  return (
    y(t) &&
      !t.stackWrapEnabled &&
      (t.widthType !== 2 && ((a.width = 1), (a.widthType = 3)),
      t.heightType !== 2 && ((a.height = 1), (a.heightType = 3))),
    Object.assign(a, i),
    new R(a)
  );
}
var Zt = (t, i) => {
    switch (t) {
      case 0:
      case 1: {
        ((i.layout = "stack"), (i.stackDirection = t === 0 ? "vertical" : "horizontal"));
        break;
      }
      case 2:
      case 3:
      case 4:
        i.overflow = "clip";
        break;
    }
  },
  Le = (t, i, r, o, a, e) => {
    let n = new R({ ...De(r, a, t), fillEnabled: !1, ...i });
    p(y(n));
    let s = e ? { widthType: 0, width: e.width, heightType: 0, height: e.height } : void 0;
    for (let d = 0; d < o; d++) {
      let c = be(n, s);
      n.addChild(c);
    }
    return n;
  },
  ke = (t, i, r) => {
    if (!t || !u(i)) return;
    let o = u(r) ? r : 0,
      a = i - o,
      e = Math.floor(a / 3),
      n = i - o - e;
    return { smallHeight: e, tallHeight: n };
  },
  Ne = (t, i, r, o) => {
    let a = new R({ ...Pe(t), fillEnabled: !1, ...i });
    p(v(a));
    let e = i.gridType === P,
      n = ke(e, u(i.height) ? i.height : void 0, u(a.gap) ? a.gap : void 0);
    for (let s = 0; s < r; s++) {
      let d = {};
      if (n) {
        let b = s === 0 || s === r - 1 ? n.tallHeight : n.smallHeight;
        Object.assign(d, { heightType: 0, height: b, gridItemFillCellHeight: void 0 });
      } else
        switch (o) {
          case 3:
            s === 0 && (d.gridItemRowSpan = 2);
            break;
          case 4:
            s + 1 === r && (d.gridItemColumnSpan = 2);
            break;
          default:
            break;
        }
      let c = be(a, { ...Ee, ...d });
      a.addChild(c);
    }
    return (e && a.setProp("heightType", 2), a);
  },
  jt = (t, i, r, o = !1) => {
    if (i === 2) return Ne(t, r, o ? 0 : 4);
    if (i === 3 || i === 4) return Ne(t, r, o ? 0 : 3, i);
    let a = o ? 0 : 2;
    return Le(t, r, r.stackDirection ?? "horizontal", a, !1);
  },
  ve = oe.width,
  We = (t, i, r, o, a, e) => {
    let n = { x: S, y: S, right: S, bottom: S };
    (Se(t, i, r, o, n),
      u(n.x) && u(n.right) && a - n.x - n.right < 200 && ((e.left = 0), (e.right = 0)));
  },
  Oe = (t, i) => {
    (t.stackDirection === "horizontal" && !t.stackWrapEnabled && (i.stackDirection = "vertical"),
      t.stackWrapEnabled && t.stackDistribution === "start" && (i.stackDistribution = "center"));
  },
  ze = (t) => {
    let i = {};
    return (
      t.children?.forEach((r) => {
        if (!ae(r)) return;
        let o = r.getPrimaryId();
        i[o] = { maxWidth: "100%" };
      }),
      i
    );
  },
  He = (t, i) => {
    u(t.gridColumnCount) && (i.gridColumnCount = 1);
  },
  _e = (t, i, r, o, a, e) => {
    (We(t, i, r, o, a, e), !(a > ve) && (y(i) && Oe(i, e), v(i) && He(i, e)));
  },
  Ue = (t, i, r, o, a, e) => {
    let n = i.getPrimaryId(),
      s = {};
    if ((_e(t, i, r, o, a, s), (e[n] = s), K(i) && i.stackWrapEnabled && a <= ve)) {
      let c = ze(i);
      for (let m in c) e[m] = { ...e[m], ...c[m] };
    }
  };
function qt(t, i, r) {
  let o = t.tree.getNode(i);
  if (!o || !_(o)) return;
  let a = t.tree.get(r);
  if (!a || !Q(a) || !C(a)) return;
  let e = t.tree.getScopeNodeFor(a);
  if (!e || !B(e)) return;
  let n = t.tree.getRect(o),
    s = e.getBreakpointValues();
  for (let d in s) {
    if (d === r) continue;
    let c = t.tree.get(d);
    if (!c || !q(c) || !$(c)) continue;
    let m = {};
    (Ue(t.tree, o, n, a, c.width, m), Ce(t.tree, c, m));
  }
}
function Xt(t, i, r, o = t.getParent(r.id), a = se(t, r)) {
  let e = {
    width: { 2: !0, 0: !0, 3: !0, 1: !0, 4: !0, 5: !0 },
    height: { 2: !0, 0: !0, 3: !0, 1: !0, 4: !0, 5: !0 },
  };
  if (
    (!o || !x(r) || (fe(r) && r.autoSize === !0) || re(r)
      ? ((e.width[1] = !1),
        (e.height[1] = !1),
        (e.width[3] = !1),
        (e.height[3] = !1),
        (e.width[4] = !1),
        (e.height[4] = !1))
      : v(o)
        ? F(r, o)
          ? ((e.width[3] = !0), (e.height[3] = o.gridRowHeightType !== "fit" && o.gridType !== P))
          : ((e.width[3] = !1), (e.height[3] = !1))
        : y(o)
          ? (F(r, o) || (e.width[3] = !1), F(r, o) || (e.height[3] = !1))
          : ((e.width[3] = !1), (e.height[3] = !1)),
    me(r) &&
      O(r.textFitViewBoxSize) &&
      ((e.height[2] = !0),
      (e.width[2] = !1),
      (e.height[0] = !1),
      (e.height[1] = !1),
      (e.height[3] = !1),
      (e.height[4] = !1)),
    (!ie(r) || C(r)) && ((e.width[5] = !1), (e.height[5] = !1)),
    j(r))
  ) {
    let s = r.getSupportedLayout(i);
    (A(s.width) || (e.width[2] = !1),
      A(s.height) || (e.height[2] = !1),
      L(s.width) || ((e.width[0] = !1), (e.width[1] = !1), (e.width[3] = !1), (e.width[4] = !1)),
      L(s.height) ||
        ((e.height[0] = !1), (e.height[1] = !1), (e.height[3] = !1), (e.height[4] = !1)));
  } else if (E(r)) {
    if (C(r)) {
      ((e.width[2] = !1),
        k(r) && ((e.height[0] = !1), (e.height[1] = !1), (e.height[3] = !1), (e.height[4] = !1)));
      let s = t.get(r.parentid);
      U(s) && (e.height[2] = !1);
    }
    r.children.length === 0 && ((e.width[2] = !1), (e.height[2] = !1));
  } else E(r) || M(r) || Z(r) || ((e.width[2] = !1), le(r) || (e.height[2] = !1));
  return (
    J(r) && z(r.layout) && X(r) && !Y(r) && ((e.width[2] = !1), (e.height[2] = !1)),
    a || ((e.width[4] = !1), (e.height[4] = !1)),
    ((C(o) && ne(o) && H(o.heightType)) || k(o)) && ((e.height[3] = !1), (e.height[1] = !1)),
    w(o) && ((e.width[3] = !1), (e.width[1] = !1), (e.height[3] = !1), (e.height[1] = !1)),
    e
  );
}
function Be(t) {
  let i = t === "next" ? T.nextPage : T.previousPage;
  return G(i, void 0, N);
}
function ei(t) {
  return { ...G(T.goToPage, void 0, N), payload: { [W]: { type: "number", value: t } } };
}
function ti(t) {
  return ue(t) && t.controls.providerId?.value === N;
}
function ii(t) {
  switch (t.actionIdentifier) {
    case "framer/useCarouselNavigation": {
      let i = t.controls.direction?.value === "previous" ? "previous" : "next";
      return { ...Be(i), identifier: t.identifier, meta: t.meta };
    }
    case "framer/useGoToCarouselPage": {
      let i = t.controls.page;
      return { ...G(T.goToPage, t.identifier, N), meta: t.meta, ...(i && { payload: { [W]: i } }) };
    }
    default:
      return;
  }
}
function ai(t) {
  let i = ce.boundingBox(t),
    r = t.pathSegments.map((o) => o.merge({ x: o.x - i.x, y: o.y - i.y }));
  return [{ pathClosed: t.pathClosed, pathSegments: r }, i];
}
export {
  tt as a,
  Ce as b,
  Be as c,
  ei as d,
  ti as e,
  ii as f,
  ai as g,
  Me as h,
  Je as i,
  Re as j,
  Ke as k,
  $e as l,
  Se as m,
  l as n,
  Mt as o,
  De as p,
  Zt as q,
  jt as r,
  Ue as s,
  qt as t,
  Xt as u,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-ERHDB2DW.mjs.map
