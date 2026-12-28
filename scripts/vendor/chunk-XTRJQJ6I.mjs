import { c as Rr } from "./chunk-4TJX7EZ4.mjs";
import { a as ne } from "./chunk-F5LK22EG.mjs";
import {
  Ud as pr,
  Xd as mr,
  Yd as cr,
  ae as ur,
  ke as yr,
  le as te,
  me as oe,
  ne as vr,
  te as gr,
} from "./chunk-FJMPHGH3.mjs";
import { L as ir } from "./chunk-2KLOV3QS.mjs";
import {
  D as ie,
  E as Tr,
  h as Pr,
  o as xr,
  p as Ir,
  u as Vr,
  v as ae,
} from "./chunk-PSQ7FS2W.mjs";
import { a as Ie } from "./chunk-WUQTFD2F.mjs";
import { r as xe } from "./chunk-UZS3JYJM.mjs";
import { V as fr, W as Cr, X as hr } from "./chunk-QDPC5T6L.mjs";
import { $ as D, N as sr, _ as lr, b as ar, f as dr } from "./chunk-BYLR57UX.mjs";
import {
  Ed as er,
  Jd as rr,
  Qa as qe,
  Sa as $e,
  db as Ye,
  eb as Ze,
  qi as or,
  ri as nr,
  sg as tr,
  si as k,
} from "./chunk-PRAQNHGP.mjs";
import {
  Yk as Ge,
  Zk as Qe,
  f as ee,
  g as Be,
  ik as je,
  j as He,
  yh as Ue,
} from "./chunk-4PJ76OJM.mjs";
import {
  Aa as B,
  Ac as ke,
  E as J,
  Ea as Pe,
  Fa as H,
  Go as Ke,
  Ia as x,
  Io as re,
  Kk as Ee,
  Lo as Je,
  Mo as Xe,
  Nm as ze,
  Wl as j,
  co as We,
  ed as Z,
  fa as be,
  hm as Ae,
  ho as _e,
  im as Oe,
  vb as Se,
  wk as De,
  xa as Re,
  yc as we,
  yl as Fe,
  zc as Ne,
} from "./chunk-BCFF2FHF.mjs";
import { g as Ve, i as Te, j as Y, r as Me } from "./chunk-JXSHCXNA.mjs";
import { Sb as U, va as Le } from "./chunk-3GZKYRCF.mjs";
import { g as K } from "./chunk-WCKYYOJP.mjs";
import { a as br } from "./chunk-P5JW6YGY.mjs";
import { a as ve } from "./chunk-SAYJ2K6I.mjs";
import { jf as ge } from "./chunk-DPHJW6UJ.mjs";
import { a as X } from "./chunk-NCNMTHT5.mjs";
import { a as C } from "./chunk-2FCXHKEL.mjs";
import { a as N } from "./chunk-SWYZG2NI.mjs";
import { j as z } from "./chunk-ZXPZRVKN.mjs";
import { m as he } from "./chunk-7TIAP3O4.mjs";
import { b as P, f as $, g as W, j as _ } from "./chunk-ARJ7WQTJ.mjs";
import { b as ye } from "./chunk-4JY5UMT2.mjs";
import { e as c } from "./chunk-WLHSDIGQ.mjs";
var yt = "groundNodeWrapper",
  vt = "d197x122",
  gt = "dpj2ndz",
  bt = "d1tskyf",
  Rt = "d74qriz",
  Pt = "dyirmfz",
  xt = "gh7q592",
  It = "c880hsu";
function St(e, r, t, o, n, a, i, s, l) {
  let { combinedVariableValueMap: d, combinedVariableControlMap: p } =
    e.combineVariableValueAndControlMaps(r, t, o, n, a, i, s, l);
  if (t) {
    let m = Ke(t, d, a);
    ((d = re(d, void 0, m, Je, t.getPrimaryId())), (p = re(p, void 0, m, Xe, t.getPrimaryId())));
  }
  return { combinedValueMap: d, combinedControlMap: p };
}
function Lt(e, r, t, o, n, a, i) {
  let s = new Map(t);
  return (s.set(e.getPrimaryId(), j(r, o, n, a, i)), s);
}
var de = c(C(), 1);
function Ot({ tree: e, componentLoader: r, node: t, richTextProps: o, children: n }) {
  let a = t.getComponentPresets(),
    i = {},
    s = gr();
  for (let [l, d] of a) {
    let p = e.get(d);
    if (!p) continue;
    p.linkTo(t.id);
    let m = r.reactComponentForIdentifier(p.componentIdentifier);
    if (((p.cache.isComponentLoaded = !!m), !m)) continue;
    let u = p.getRawControlProps(),
      f = ar(m, "onlyPresets"),
      h = je(f, u);
    i[l] = qe(
      f,
      h,
      $e({
        assetResolverWithHash: s,
        variableValueResolver: p.cache,
        getVariableControlByReference: (y) => p.cache.getVariableControlByReference(y),
        getResolvedFetchDataValue: void 0,
        getCanvasTree: () => e,
        componentLoader: r,
        fontPreview: p.cache.fontPreview,
      })
    );
  }
  return (0, de.jsx)(sr, { presets: i, children: (0, de.jsx)(Pr, { ...o, children: n }) });
}
function G(e) {
  return !(
    e.hasAttribute("data-debug") ||
    e.hasAttribute("data-frame-border") ||
    e.hasAttribute("data-empty-state") ||
    e.hasAttribute("data-framer-background-image-wrapper")
  );
}
function Mr(e) {
  if (!e) return [];
  let r = Array.from(e.children),
    t = r.length;
  if (t === 0) return [];
  let o = r.map((i) => Array.from(i.children).filter(G)),
    n = o.reduce((i, s) => i + s.length, 0),
    a = [];
  for (let i = 0; a.length < n; i++) {
    let s = xr(t, i),
      l = o[s];
    if (l && l.length > 0) {
      let d = l.shift();
      if (!d) continue;
      a.push(d);
    }
  }
  return a;
}
var se = c(N(), 1),
  le = c(C(), 1);
function Sr(e, r) {
  let o = se.default.Children.toArray(e).filter(
    (n) => se.default.isValidElement(n) && (n.props.visible ?? !0)
  );
  if (r) {
    let n = 0;
    for (let {
      index: a,
      attributes: { width: i, height: s, style: l },
    } of r) {
      let d = (0, le.jsx)(Ur, { width: i, height: s, style: l }, n);
      ((n += 1), o.splice(a, 0, d));
    }
  }
  return o;
}
function Ur({ width: e, height: r, style: t }) {
  return (0, le.jsx)(x, {
    width: e,
    height: r,
    style: { position: "relative", ...t },
    background: br.tint,
    opacity: 0.1,
  });
}
var L = c(N(), 1);
var E = c(C(), 1),
  jr = Ir(x),
  oo = L.default.forwardRef(function (r, t) {
    let {
        visible: o,
        placeholders: n,
        children: a,
        _needsMeasure: i,
        isRepeater: s = !1,
        style: l,
        ...d
      } = r,
      p = L.default.useContext(B),
      m = L.default.useRef(null),
      u = t ?? m,
      f = r.node && Z(r.node) ? Mr : Gr;
    H(r, u, f);
    let h = Sr(a, n);
    if ((he() && ((h = Qr(h)), Lr(l || {})), o === !1)) return null;
    let y = r.node && Z(r.node) ? jr : x;
    return p
      ? (0, E.jsx)(J, {
          parentSize: 1,
          children: (0, E.jsx)(y, { ...d, style: l, ref: u, children: h }),
        })
      : (0, E.jsx)(J, {
          parentSize: s ? 1 : 2,
          children: (0, E.jsx)(y, { ...d, style: l, ref: u, children: h }),
        });
  });
function Gr(e) {
  return e ? Array.from(e.children).filter(G) : [];
}
function Lr(e) {
  (!("rotate" in e) || e.rotate === 0) && (e.rotate = "0deg");
}
function Qr(e) {
  return e.map((r) => {
    if (!L.default.isValidElement(r)) return r;
    let t = r.props.style || {};
    return (Lr(t), L.default.cloneElement(r, { style: t }));
  });
}
var M = c(N(), 1);
var Q = c(N(), 1);
var F = c(C(), 1),
  qr = z("SandboxComponentError");
function $r(e, r) {
  let t = Me(e);
  return Ve(t)
    ? dr(t)
      ? !0
      : r === "canvasComponent"
    : !!(Te(t) && (t.type === "canvasComponent" || t.type === "screen"));
}
var Kr = /\s*(?:at|in) (\S+)/;
function Jr(e, r) {
  let t = [];
  for (let o of e.split(`
`)) {
    if (!o) continue;
    if (o.match(Kr)?.[1] === r.name) break;
    t.push(o);
  }
  return t;
}
function wr(e) {
  class r extends Q.default.Component {
    logsToSentry = !1;
    lastComponentIdentifier;
    state = { isOverBudget: !1 };
    shouldLogToSentry(o, n) {
      return this.lastComponentIdentifier === o
        ? this.logsToSentry
        : ((this.lastComponentIdentifier = o), (this.logsToSentry = $r(o, n)));
    }
    scheduledTimer;
    scheduleRerenderDueToBudget() {
      this.scheduledTimer ||
        (this.scheduledTimer = window.setTimeout(() => {
          ((this.scheduledTimer = void 0), this.setState({ isOverBudget: !1 }));
        }, 0));
    }
    static getDerivedStateFromError(o) {
      return { lastError: { error: o } };
    }
    componentDidCatch(o, n) {
      if (o instanceof Ie) {
        (this.setState({ isOverBudget: !0 }), this.scheduleRerenderDueToBudget());
        return;
      }
      let a = n.componentStack ? Jr(n.componentStack, this.constructor) : void 0;
      this.setState({ lastError: { error: o, stack: a } });
    }
    renderErrorPlaceholder(o) {
      let n = {};
      return (
        this.props.widthType === 2 && ((n.width = 200), (n.widthType = 0)),
        this.props.heightType === 2 && ((n.height = 200), (n.heightType = 0)),
        (0, F.jsx)(x, {
          ...this.props,
          layoutId: void 0,
          layoutIdKey: void 0,
          ...n,
          background: null,
          children: (0, F.jsx)(xe, { error: o }),
        })
      );
    }
    componentDidUpdate(o, n) {
      (this.props.__rendering?.setLastRenderingError(this.state.lastError?.error ?? null),
        this.state.lastError !== void 0 &&
          n.lastError === this.state.lastError &&
          this.setState({ lastError: void 0 }));
    }
    render() {
      let {
          componentLoader: o,
          __logger: n = qr,
          __externalModuleType: a,
          __rendering: i,
          forwardedRef: s,
          ...l
        } = this.props,
        d = this.props.componentIdentifier,
        { lastError: p } = this.state;
      if (Xr(this.props.children)) {
        let m = o.errorForIdentifier(d);
        if (m) {
          let u = ae(m, void 0);
          return this.renderErrorPlaceholder(u);
        }
      }
      if (this.state.isOverBudget) return this.renderErrorPlaceholder({ message: "", title: "" });
      if (p) {
        let m = o.componentForIdentifier(d),
          u = ae(m, p.error);
        if (this.shouldLogToSentry(d, a)) {
          let f = m ? m.file : "???";
          n.reportErrorOncePerMinute(p.error, { file: f, stack: p.stack });
        }
        return this.renderErrorPlaceholder(u);
      }
      return (0, F.jsx)(e, { ...l, ref: s });
    }
  }
  return Q.default.forwardRef((t, o) => (0, F.jsx)(r, { ...t, forwardedRef: o }));
}
function Xr(e) {
  if (!e) return !0;
  if (Array.isArray(e)) {
    let r = Q.default.Children.count(e);
    if (r === 0) return !0;
    let [t] = e;
    if (t === null && r === 1) return !0;
  }
  return !1;
}
var pe = c(N(), 1),
  kr = c(C(), 1),
  Nr = (e) =>
    pe.default.forwardRef((r, t) => {
      let { innerRef: o, ...n } = r,
        a = pe.default.useRef(null),
        i = o ?? a;
      return (H(n, i, Pe), (0, kr.jsx)(e, { ...r, innerRef: i, ref: t }));
    });
var T = c(C(), 1);
function Yr(e) {
  return e ? e === "framer/Page" || e === "framer/Scroll" : !1;
}
var me = class extends M.default.Component {
    shouldComponentUpdate(r) {
      return !X(this.props, r, !0);
    }
    render() {
      return this.props.children;
    }
  },
  ce = class extends M.default.Component {
    shouldComponentUpdate(r) {
      let t = K.current() !== K.canvas;
      return r._needsMeasure || !X(this.props, r, t);
    }
    render() {
      let {
          children: r,
          innerRef: t,
          forwardedRef: o,
          componentIdentifier: n,
          __withWidth: a,
          isSlotContainer: i,
          ...s
        } = this.props,
        l = this.props.layoutId,
        d = be(),
        p = !Yr(n),
        { frameProps: m, childProps: u = {} } = et(s, {
          layoutId: l,
          forwardedRef: o,
          onCanvas: d,
        });
      (a && (u.width = s.width), window.__checkComponentBudget__?.());
      let f = r;
      return (
        (!d || a) &&
          (f = M.default.Children.map(r, (h) =>
            M.default.isValidElement(h) ? M.default.cloneElement(h, u) : h
          )),
        d
          ? (f = (0, T.jsx)(me, { children: f }))
          : p &&
            (f = (0, T.jsx)(ge, {
              inherit: !1,
              id: l,
              children: (0, T.jsx)(Re, { enabled: !1, children: f }),
            })),
        (0, T.jsx)(B.Provider, {
          value: !i,
          children: (0, T.jsx)(x, {
            "data-framer-component-container": !0,
            background: null,
            overflow: "visible",
            ref: t,
            ...m,
            "data-framer-component-type": "ComponentContainer",
            style: { ...m.style, pointerEvents: void 0 },
            children: f,
          }),
        })
      );
    }
  },
  Zr = M.default.forwardRef((e, r) => (0, T.jsx)(ce, { ...e, forwardedRef: r })),
  ko = wr(Vr(Nr(Zr)));
function et(e, { layoutId: r, forwardedRef: t, onCanvas: o }) {
  if (o) return { frameProps: e };
  let {
    opacity: n,
    children: a,
    left: i,
    right: s,
    top: l,
    bottom: d,
    center: p,
    centerX: m,
    centerY: u,
    aspectRatio: f,
    parentSize: h,
    width: y,
    height: V,
    rotation: v,
    visible: S,
    _constraints: b,
    _initialStyle: g,
    name: R,
    positionSticky: Ce,
    positionStickyTop: I,
    positionStickyRight: w,
    positionStickyBottom: A,
    positionStickyLeft: O,
    style: zr,
    duplicatedFrom: Wr,
    widthType: _r,
    heightType: Br,
    ...Hr
  } = e;
  return {
    childProps: Object.assign(Hr, { ref: t }),
    frameProps: {
      id: e.id + "-container",
      layoutId: r,
      style: zr,
      _constraints: b,
      _initialStyle: g,
      left: i,
      right: s,
      top: l,
      bottom: d,
      center: p,
      centerX: m,
      centerY: u,
      aspectRatio: f,
      parentSize: h,
      width: y,
      height: V,
      rotation: v,
      visible: S,
      name: R,
      duplicatedFrom: Wr,
      widthType: _r,
      heightType: Br,
      positionSticky: Ce,
      positionStickyTop: I,
      positionStickyRight: w,
      positionStickyBottom: A,
      positionStickyLeft: O,
    },
  };
}
var ue = c(C(), 1),
  Dr = "framer-viewport-portal-root";
function Fo(e) {
  return e.id.startsWith(Dr);
}
function rt(e, r = "none") {
  return `${Dr}-${e}-${r}`;
}
var Ao = ({ id: e, viewportHeight: r, type: t }) =>
    (0, ue.jsx)("div", {
      id: rt(e, t),
      style: { top: 0, left: 0, right: 0, position: "absolute", height: r, maxHeight: "100%" },
    }),
  tt = "framer-portal-root";
function ot(e, r = "none") {
  return `${tt}-${e}-${r}`;
}
var Oo = ({ id: e, type: r }) =>
  (0, ue.jsx)("div", {
    id: ot(e, r),
    style: { position: "fixed", width: "100%", height: "100%", top: 0, left: 0, zIndex: Ue },
  });
var nt = z("canvasServerQuery"),
  Er = 50;
function $o(e, r, t, o, n) {
  let a = {
      tree: e,
      componentLoader: r,
      getReferenceValue: (l) => {
        let d = t.cache.getVariableReferenceValue(l, o);
        if (d === void 0 || pr(d)) return d;
        ve("A collection list is filtered by a variable whose value is not JSON", t.id, l.id);
      },
      onError: (l) => nt.warn(l),
    },
    i = $(t.collectionLimit) ? Math.min(t.collectionLimit, Er) : Er;
  return (
    er(t) && (i = Math.min(i, rr(t))),
    {
      ...{
        collectionId: te(t),
        columns: oe(ne(e, t)),
        filters: yr(a, t),
        orderBy: vr(a, t),
        offset: $(t.collectionStartOffset) ? t.collectionStartOffset : 0,
        limit: i,
      },
      chainedLocaleIds: ie(n ?? null),
    }
  );
}
function Ko(e, r, t, o) {
  return {
    ...{
      collectionId: te(r),
      columns: oe(ne(e, r)),
      filters: {
        operator: "all",
        conditions: [{ fieldPath: [], transforms: [{ name: "equals", value: t }] }],
      },
      orderBy: [],
      offset: 0,
      limit: 1,
    },
    chainedLocaleIds: ie(o ?? null),
  };
}
var fe = c(C(), 1);
function tn(e) {
  if (!e.__unsafeIsGroundNode()) return;
  let { contentOffsetX: r, contentOffsetY: t } = fr(e.x, e.y);
  return { left: r, top: t };
}
function at(e, r, t, o, n) {
  let a = n ?? e.getProps(r, t);
  if (Se(e))
    return (0, fe.jsx)(
      hr,
      { ...a, isRootVectorNode: o, children: e.children.map((i) => at(i, r, t, !1, void 0)) },
      e.id
    );
  if (ze(e)) return (0, fe.jsx)(Cr, { ...a, isRootVectorNode: o }, e.id);
  throw Error(`WARNING: Unknown vector node: ${e.__class}`);
}
function it({
  tree: e,
  node: r,
  providerId: t,
  componentLoader: o,
  componentLoaderHash: n,
  sandboxRepeaterData: a,
  combinedValueMap: i,
}) {
  if (t === Ee)
    return {
      providerControlMap: Ae(),
      providerValueMap: Oe(r, i ?? r.cache.getUnsafeInheritedCombinedVariableValueMap()),
    };
  if (We(t)) {
    let d = _e(r, t, o, i ?? r.cache.getUnsafeInheritedCombinedVariableValueMap());
    return d ? { providerControlMap: d.controlMap, providerValueMap: d.valueMap } : void 0;
  }
  let s = or(r, t);
  if (!s) return;
  let l = nr(r, s);
  return {
    providerControlMap: s.getProvidedControlMap(e, l, o, n),
    providerValueMap: s.getProvidedValueMap(e, l, o, a, n),
  };
}
function dt({
  tree: e,
  node: r,
  renderId: t,
  componentLoader: o,
  componentLoaderHash: n,
  sandboxRepeaterData: a,
  combinedValueMap: i,
  combinedControlMap: s,
  trackLoaded: l,
  maxItems: d,
}) {
  let p = Ne(e, r);
  if (!p) {
    let { controlMap: I } = k(void 0);
    return (a.set(t, void 0, I), null);
  }
  let m = p.providerId;
  ye(m, "Variable must have providerId");
  let u = it({
    tree: e,
    node: r,
    providerId: m,
    componentLoader: o,
    componentLoaderHash: n,
    sandboxRepeaterData: a,
    combinedValueMap: i,
  });
  if (!u) {
    let { controlMap: I } = k(void 0);
    return (a.set(t, void 0, I), null);
  }
  let { providerControlMap: f, providerValueMap: h } = u,
    y = s?.get(m)?.get(p.id),
    V = f?.get(p.id),
    v = y ?? V,
    { controlMap: S } = k(v);
  l?.(t);
  let b = i?.get(m)?.get(p.id) ?? h?.get(p.id),
    g = r.repeatArrayTransforms?.length ? ke(e, r) : void 0,
    R = g ? Qe(g, r.cache, i, v, v, r.cache.activeRouterLocale, { startValue: b }) : b;
  return !_(R) || !R.every(W)
    ? (a.set(t, void 0, S), null)
    : (a.set(t, R, S, g ? "shallow" : "identity"),
      R.length === 0
        ? null
        : {
            items: (d === void 0 ? R : R.slice(0, d)).map((I, w) => {
              let A = Rr(I, w),
                O = Be(t, r.id, A, w);
              return { id: A, index: w, value: I, parentRenderId: O, renderId: ee(O, r.id) };
            }),
            arrayControl: v,
            itemCount: R.length,
          });
}
function yn({
  tree: e,
  node: r,
  itemValue: t,
  itemIndex: o,
  arrayControl: n,
  itemCount: a,
  combinedValueMap: i,
  combinedControlMap: s,
}) {
  let { controlMap: l } = k(n),
    d = new Map(s);
  d.set(r.getPrimaryId(), l);
  let p = new Map(i),
    m = j(e, l, t, o, a);
  return (p.set(r.getPrimaryId(), m), { combinedValueMap: p, combinedControlMap: d });
}
function st(e, r) {
  return `${e}-${r}`;
}
function vn({
  tree: e,
  componentNodeId: r,
  componentRenderId: t,
  slotKey: o,
  slotItems: n,
  maxItemCount: a,
  componentLoader: i,
  componentLoaderHash: s,
  sandboxRepeaterData: l,
  combinedValueMap: d,
  combinedControlMap: p,
  trackLoaded: m,
}) {
  let u = [];
  for (let f of n) {
    let h = a === void 0 ? void 0 : a - u.length,
      y = He(t, r, o, f.key),
      V = f.node;
    if (!we(V)) {
      if (h === 0) continue;
      u.push({
        key: f.key,
        node: V,
        parentRenderId: y,
        renderId: y,
        repeatItem: void 0,
        repeatArrayControl: void 0,
        repeatItemCount: void 0,
      });
      continue;
    }
    let v = V,
      S = ee(y, v.id),
      b = dt({
        tree: e,
        node: v,
        renderId: S,
        componentLoader: i,
        componentLoaderHash: s,
        sandboxRepeaterData: l,
        combinedValueMap: d,
        combinedControlMap: p,
        trackLoaded: m,
        maxItems: h,
      });
    if (b)
      for (let g of b.items)
        u.push({
          key: st(f.key, g.id),
          node: v,
          parentRenderId: g.parentRenderId,
          renderId: g.renderId,
          repeatItem: g,
          repeatArrayControl: b.arrayControl,
          repeatItemCount: b.itemCount,
        });
  }
  return u;
}
function lt(e) {
  let r = e.cache;
  if (
    r.lastUpdate !== e.update &&
    ((r.lastUpdate = e.update), (r.calculatedPaths = null), e.children)
  )
    for (let t of e.children) lt(t);
}
var Or = c(C(), 1),
  Fr = new WeakMap();
function Ar(e, r, t) {
  let o = cr(r),
    n = mr(o, t, r);
  if (!n) return;
  let a = e.tree();
  return ur(r, n, (i) => (a ? e.getNodeTextStylePreset(a, i)?.id : void 0));
}
function pt(e, r, t) {
  if (P(r)) return Ar(e, r, t);
  let o = Fr.get(e);
  o || ((o = new WeakMap()), Fr.set(e, o));
  let n = e.tree(),
    a = n ? (ir.get(n) ?? void 0) : void 0,
    i = o.get(t);
  if (i && i.presets === a) return i.styled;
  let s = Ar(e, r, t);
  return (o.set(t, { presets: a, styled: s }), s);
}
function Dn(e, r, t) {
  if (e.htmlContent) {
    let a = e.resolveValue("htmlContent", r);
    return P(a) ? D(a) : U(a) ? lr(a) : a;
  }
  let o = Fe(t, e.htmlLocalized),
    n = (o && pt(e, e.html, o)) ?? e.html;
  return D(n);
}
function En(e, r, t) {
  let o = e.textContent;
  if (!Le(o)) return;
  let n = o.transforms[0],
    a = Ge(o, r, e.cache, t);
  if (P(a))
    return (0, Or.jsx)(Tr, {
      date: a,
      dateFormat: n.format,
      dateStyle: n.dateStyle,
      dateCapitalize: n.capitalize,
      locale: n.locale,
    });
}
function Fn(e, r) {
  if (!r?.id || !e.textFitViewBoxSize || !e.textFitViewBoxSizeLocalized) return;
  let t = e.textFitViewBoxSizeLocalized[r.id];
  if (t) return tr(t);
}
function q(e, r, t, o) {
  let n = r.getControlPropSourceIdentifier();
  if (!n) return;
  let a = t.getPropertyControlsForIdentifier(n);
  if (!a) return;
  let i = Ye(t, n);
  for (let s in a) {
    let l = a[s];
    if (!De(l)) continue;
    let d = i ? Ze(i, s) : s,
      p = e[d],
      m = ct(p, l.control.controls, o);
    m !== p && (e[d] = m);
  }
}
function ct(e, r, t) {
  if (!_(e)) return e;
  let o;
  for (let n = 0; n < e.length; n++) {
    let a = e[n];
    if (!W(a)) continue;
    let i;
    for (let s in r) {
      let l = r[s];
      if (!l) continue;
      let d = a[s],
        p = t(l, d);
      p !== d && ((i ??= { ...a }), (i[s] = p));
    }
    i && ((o ??= [...e]), (o[n] = i));
  }
  return o ?? e;
}
function Hn(e, r, t, o) {
  q(e, r, t, (n, a) => (n.type === "vectorsetitem" && P(a) && Y(a) ? o(a) : a));
}
function Un(e, r, t) {
  let o = [];
  return (q(e, r, t, (n, a) => (n.type === "vectorsetitem" && P(a) && Y(a) && o.push(a), a)), o);
}
function Jn(e, r, t) {
  q(e, r, t.componentLoader, (o, n) => (o.type === "richtext" ? ut(n, t) : n));
}
function ut(e, r) {
  return !P(e) && !U(e)
    ? e
    : D(
        e,
        {
          componentLoader: r.componentLoader,
          resolveVectorSetItem: r.resolveVectorSetItem,
          tree: r.tree,
        },
        r.cacheKey
      );
}
export {
  St as a,
  Lt as b,
  Ot as c,
  Mr as d,
  Ur as e,
  oo as f,
  Gr as g,
  wr as h,
  ko as i,
  Fo as j,
  rt as k,
  Ao as l,
  ot as m,
  Oo as n,
  $o as o,
  Ko as p,
  tn as q,
  at as r,
  dt as s,
  yn as t,
  vn as u,
  lt as v,
  Dn as w,
  En as x,
  Fn as y,
  Hn as z,
  Un as A,
  Jn as B,
  ut as C,
  yt as D,
  vt as E,
  gt as F,
  bt as G,
  Rt as H,
  Pt as I,
  xt as J,
  It as K,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-XTRJQJ6I.mjs.map
