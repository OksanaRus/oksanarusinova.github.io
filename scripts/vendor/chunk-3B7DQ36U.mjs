import { a as Pt } from "./chunk-E5PSPBOD.mjs";
import {
  a as it,
  b as at,
  c as st,
  d as be,
  e as Pe,
  f as xe,
  g as lt,
  h as dt,
  i as ct,
  j as ut,
  k as pt,
  l as ye,
  m as we,
  n as ft,
} from "./chunk-TKMS3VKI.mjs";
import { a as mt } from "./chunk-HOG2UN6V.mjs";
import { a as he } from "./chunk-SCCCCPCG.mjs";
import { Xj as Je, e as me, hk as Ze, ik as Qe } from "./chunk-BCFF2FHF.mjs";
import { ja as Ge } from "./chunk-3GZKYRCF.mjs";
import { c as St, e as Ce } from "./chunk-45BCIQHG.mjs";
import { e as It, f as Rt, j as Ct } from "./chunk-QNW6ED2Z.mjs";
import { B as Ot } from "./chunk-FA2NZDRG.mjs";
import { a as gt } from "./chunk-GVYYDRD3.mjs";
import { a as Tt } from "./chunk-7MDQJIXY.mjs";
import { a as xt, b as ee } from "./chunk-2HMX6YUC.mjs";
import { a as ot } from "./chunk-G3KF7MVA.mjs";
import { a as Ie } from "./chunk-MLLVM74B.mjs";
import { a as ht, b as bt } from "./chunk-P6Q3LWLD.mjs";
import { a as yt, b as wt } from "./chunk-TS24LVSZ.mjs";
import { c as ie, d as Re } from "./chunk-JISO7MHF.mjs";
import { a as vt } from "./chunk-PWRZTSCR.mjs";
import { a as rt } from "./chunk-QD6AFLKE.mjs";
import { e as Q } from "./chunk-2VCLZHP2.mjs";
import { b as nt } from "./chunk-IMG6DEFK.mjs";
import { a as tt, b as N } from "./chunk-IQHFL3FP.mjs";
import { a as Et } from "./chunk-AHBUMA74.mjs";
import { a as w } from "./chunk-QFU6OGL3.mjs";
import { h as ve, ya as ge } from "./chunk-DPHJW6UJ.mjs";
import { e as Z } from "./chunk-LKQQ5OBE.mjs";
import { b as H } from "./chunk-UF2F6AK6.mjs";
import { a as te } from "./chunk-UAMXF3FE.mjs";
import { a as et } from "./chunk-RNHTTH2C.mjs";
import { a as qe } from "./chunk-NCNMTHT5.mjs";
import { b as _e } from "./chunk-5WL5Y35Q.mjs";
import { a as O } from "./chunk-2FCXHKEL.mjs";
import { a as T } from "./chunk-SWYZG2NI.mjs";
import { f as je } from "./chunk-E3TH4M7W.mjs";
import { s as Ke } from "./chunk-7TIAP3O4.mjs";
import { b as A, f as C, g as ze, p as Xe, r as Ye } from "./chunk-ARJ7WQTJ.mjs";
import { c as Ue } from "./chunk-4JY5UMT2.mjs";
import { e as g } from "./chunk-WLHSDIGQ.mjs";
var z = g(T());
var kt = [
  "button:not(:disabled):not([tabindex='-1'])",
  "[href]:not([tabindex='-1'])",
  "input:not(:disabled):not([tabindex='-1'])",
  "select:not(:disabled):not([tabindex='-1'])",
  "textarea:not(:disabled):not([tabindex='-1'])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");
function Te(t) {
  return t.matches(kt);
}
function Wt(t) {
  return t ? Array.from(t.querySelectorAll(kt)) : [];
}
function pn(t, { preventScroll: e = !1, onFocus: o } = {}) {
  return !t || !Te(t) ? !1 : ee(t, { preventScroll: e, onFocus: o });
}
var x = g(O()),
  ae = z.default.createContext(null);
ae.displayName = "NavigationStackItemContext";
var wo = (t) => t,
  se = ({
    stack: t,
    currentIndex: e,
    onBack: o,
    onClose: n,
    renderNavigationBarWrapper: r = wo,
    navigationBarHidden: a = !1,
  }) => {
    xt();
    let i = t[e],
      s = e > 0,
      d = i?.displayDivider !== !0,
      c = i?.toolbarAction,
      u = i?.autoFocusInside ?? !0,
      p = z.default.useRef(null),
      v = t[e + 1]?.triggerRef,
      b = z.default.useCallback(
        (h) => {
          if (!(h instanceof HTMLElement) || h.contains(document.activeElement) || !u) return;
          let l = h.getAttribute("data-transition-index");
          if (Number(l) !== e) return;
          let f = v?.current;
          if (f instanceof HTMLElement && Te(f) && h.contains(f)) {
            ge.render(() => {
              ee(f);
            });
            return;
          }
          let R = Io(h);
          R &&
            ge.render(() => {
              ee(R, { preventScroll: !0 });
            });
        },
        [u, e, v]
      );
    return (
      z.default.useEffect(() => {
        let h = p.current;
        h && b(h);
      }, [e, i?.id, b]),
      (0, x.jsxs)(x.Fragment, {
        children: [
          !a &&
            r(
              (0, x.jsx)(Co, {
                disableDivider: d,
                toolbarAction: c,
                onBack: s ? o : void 0,
                onClose: n,
                children: (0, x.jsx)(To, { stack: t, currentIndex: e }),
              })
            ),
          (0, x.jsx)("div", {
            className: it,
            children: t.map((h, l) => {
              let y = l === e;
              return (0, x.jsx)(
                ae.Provider,
                {
                  value: h.id,
                  children: (0, x.jsx)(Ro, {
                    ref: y ? p : void 0,
                    index: l,
                    currentIndex: e,
                    inert: y ? void 0 : "",
                    "aria-hidden": y ? void 0 : !0,
                    children: h.element,
                  }),
                },
                h.id + h.timestamp
              );
            }),
          }),
        ],
      })
    );
  };
function Io(t) {
  let e = Wt(t),
    o = e.filter((i) => !i.matches("button")),
    n = o.length > 0 ? o : e,
    r,
    a = -1;
  for (let i of n) {
    let s = i.tabIndex;
    s > a && ((r = i), (a = s));
  }
  return r;
}
var Ro = z.default.forwardRef(function (
  { index: e, currentIndex: o, inert: n, "aria-hidden": r, children: a },
  i
) {
  return (0, x.jsx)("div", {
    ref: i,
    "data-transition-index": e,
    inert: n,
    "aria-hidden": r,
    className: w(at, e === o && st, e < o && Pe, e < o && be, e > o && xe),
    children: a,
  });
});
function Co({ disableDivider: t, toolbarAction: e, onBack: o, onClose: n, children: r }) {
  return (0, x.jsx)(nt, {
    children: (0, x.jsxs)(vt, {
      className: w(lt, !t && dt),
      direction: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 0,
      children: [
        (0, x.jsx)(Q, {
          variant: "clean",
          title: "Back",
          onClick: o,
          className: w(Ie, ye, !o && we),
          tabIndex: o ? 0 : -1,
          children: (0, x.jsx)(Pt, {}),
        }),
        r,
        e ??
          (0, x.jsx)(Q, {
            variant: "clean",
            title: "Close",
            onClick: n,
            className: w(Ie, ye, !n && we),
            children: (0, x.jsx)(ot, {}),
          }),
      ],
    }),
  });
}
function Nt({ index: t, currentIndex: e, stackItem: o }) {
  return (0, x.jsx)("div", {
    className: w(ct, !o.centerTitle && t === 0 && pt, t !== e && be, t < e && Pe, t > e && xe),
    children: (0, x.jsx)("span", { className: w(t === e && ut), children: o.title }),
  });
}
function Cn({ title: t }) {
  return (0, x.jsx)(Nt, {
    index: 0,
    currentIndex: 0,
    stackItem: { id: "1", title: t, timestamp: 0, element: (0, x.jsx)("div", { children: t }) },
  });
}
function To({ currentIndex: t, stack: e }) {
  return (0, x.jsx)(x.Fragment, {
    children: e.map((o, n) => (0, x.jsx)(Nt, { index: n, currentIndex: t, stackItem: o }, o.id)),
  });
}
var D = g(T(), 1);
var le = g(T(), 1);
function Oo(t) {
  try {
    return A(t) ? JSON.parse(t) : null;
  } catch {
    return null;
  }
}
function Oe(t, e) {
  let o = localStorage.getItem(t),
    n = Oo(o);
  return e(n) ? n : null;
}
function En(t, e) {
  let [o] = (0, le.useState)(() => Oe(t, e)),
    n = (0, le.useCallback)(
      (r) => {
        let a = JSON.stringify(r);
        localStorage.setItem(t, a);
      },
      [t]
    );
  return [o, n];
}
var $ = g(T(), 1);
var Mt = "wuk326o",
  Bt = "n283lgw",
  Dt = "pue1ity";
var M = g(O(), 1),
  Vt = 0.1,
  Ee = 9999999999999;
function So(t, e) {
  let r = e.width - t.width,
    a = e.height - t.height;
  return { minX: 0, minY: 0, maxX: r, maxY: a };
}
function Lt(t) {
  let e = t.trim(),
    o = parseInt(e);
  return C(o)
    ? e.endsWith("%")
      ? { value: o, unit: "%" }
      : e.endsWith("px")
        ? { value: o, unit: "px" }
        : null
    : null;
}
function ko(t) {
  switch (t) {
    case "app":
      return "0px";
    case "toolbar":
      return "var(--framerInternalUI-chromeToolbarHeight)";
    case "canvas":
      return "var(--framerInternalUI-chromeMarginTop)";
    default:
      Ue(t);
  }
}
var de = class extends $.default.Component {
    containerRef = $.default.createRef();
    contentWrapperRef = $.default.createRef();
    static defaultProps = { visible: !0, constraintBy: "canvas" };
    setContainerRefs = (e) => {
      this.containerRef.current = e;
      let { containerRef: o } = this.props;
      o && (o.current = e);
    };
    setContentWrapperRefs = (e) => {
      this.contentWrapperRef.current = e;
      let { contentWrapperRef: o } = this.props;
      o && (o.current = e);
    };
    componentDidMount() {
      let { restorationKey: e } = this.props;
      if (!e) return;
      let o = Oe(e, Ft);
      o && this.setFloatingWindowProperties(o);
    }
    render() {
      let {
          initialTopOffset: e,
          initialLeftOffset: o,
          rightInsetOverride: n,
          requiredContentWidth: r,
          visible: a,
          className: i,
          zIndex: s,
          constraintBy: d = "canvas",
          verticalConstraintBy: c = d,
        } = this.props,
        u = Ee,
        p = 0,
        v = 1,
        b = 0,
        h = 1;
      if (A(e)) {
        let P = Lt(e);
        P &&
          (P.unit === "%"
            ? ((p = ve(0, 100, P.value)), (v = 100 - P.value))
            : P.unit === "px"
              ? ((u = P.value), (p = 1), (v = 0))
              : (P.unit, void 0));
      }
      if (A(o)) {
        let P = Lt(o);
        P?.unit === "%" && ((b = ve(0, 100, P.value)), (h = 100 - P.value));
      }
      let l = rt.css.panelPadding,
        y = ko(c),
        f = c === "app" ? "0px" : "var(--framerInternalUI-chromeMarginBottom)",
        R = `calc(${u}px - ${y} - ${l})`,
        m = d === "app" ? "0px" : "var(--framerInternalUI-chromeMarginLeft)",
        S = n ?? (d === "app" ? "0px" : "var(--framerInternalUI-chromeMarginRight)"),
        V = `calc(${l} * 2)`,
        L = `calc(100vw - ${S} - ${V})`,
        F = r ? `min(${m}, max(0px, calc(${L} - ${r})))` : m;
      return (0, M.jsxs)("div", {
        ref: this.setContainerRefs,
        className: w(Bt, i),
        style: {
          position: "absolute",
          top: `calc(${y} + ${l})`,
          left: `calc(${F} + ${l})`,
          right: `calc(${S} + ${l})`,
          bottom: `calc(${f} + ${l})`,
          display: "flex",
          visibility: a ? "visible" : "hidden",
          flexDirection: "row",
          zIndex: s,
        },
        children: [
          (0, M.jsx)("div", { style: { width: 0, flexGrow: `var(--floating-window-left, ${b})` } }),
          (0, M.jsxs)("div", {
            style: { width: "auto", display: "flex", flexDirection: "column" },
            children: [
              (0, M.jsx)("div", {
                style: {
                  height: 0,
                  flexGrow: `var(--floating-window-top, ${p})`,
                  maxHeight: `var(--floating-window-fixed-top, ${R})`,
                },
              }),
              (0, M.jsx)("div", {
                ref: this.setContentWrapperRefs,
                onPointerDownCapture: this.props.onPointerDownCapture,
                draggable: !1,
                className: w(Dt, he),
                style: {
                  position: "relative",
                  height: "auto",
                  width: "auto",
                  maxHeight: "100%",
                  flexShrink: 0,
                  transform:
                    "translate(var(--floating-window-x, 0px), var(--floating-window-y, 0px))",
                  transition: "var(--floating-window-transform)",
                },
                children: (0, M.jsx)(Se.Provider, { value: this, children: this.props.children }),
              }),
              (0, M.jsx)("div", {
                style: { height: 0, flexGrow: `var(--floating-window-bottom, ${v})` },
              }),
            ],
          }),
          (0, M.jsx)("div", {
            style: { width: 0, flexGrow: `var(--floating-window-right, ${h})` },
          }),
        ],
      });
    }
    hasMoved = !1;
    dragStartRect = null;
    getConstraintsRect = () => {
      let e = this.containerRef.current;
      return e ? e.getBoundingClientRect() : null;
    };
    getWindowRect = () => {
      let e = this.getConstraintsRect();
      if (!e) return null;
      let o = this.contentWrapperRef.current;
      if (!o) return null;
      let n = o.getBoundingClientRect();
      return { x: n.left - e.x, y: n.top - e.y, width: n.width, height: n.height };
    };
    onDragStart = (e) => {
      ((this.dragStartRect = this.getWindowRect()), (this.hasMoved = !1));
    };
    onDrag = (e) => {
      if (!this.dragStartRect) return;
      let o = this.getWindowRect();
      if (!o) return;
      let { width: n, height: r } = o;
      (!this.hasMoved && e.offset.x === 0 && e.offset.y === 0) ||
        ((this.hasMoved = !0),
        this.setRect(
          { ...me.add(e.offset, this.dragStartRect), width: n, height: r },
          { rubberBandingEnabled: !0, snapToEdges: !0, fixedTop: !1 }
        ));
    };
    onDragEnd = (e) => {
      this.dragStartRect &&
        ((this.dragStartRect = null),
        this.hasMoved &&
          (this.setFloatingWindowProperties({
            x: 0,
            y: 0,
            transition: "transform 0.2s cubic-bezier(0.2, 0, 0, 1)",
          }),
          this.props.onDragEnd?.()));
    };
    setPosition(e, { snapToEdges: o }) {
      let n = this.getConstraintsRect(),
        r = this.getWindowRect();
      if (!r || !n) return;
      let a = me.subtract(e, n);
      this.setRect(
        { ...a, width: r.width, height: r.height },
        { rubberBandingEnabled: !1, fixedTop: !0, snapToEdges: o }
      );
    }
    setRect(e, { rubberBandingEnabled: o, snapToEdges: n, fixedTop: r }) {
      let a = this.getConstraintsRect();
      if (!a) return;
      let { minX: i, minY: s, maxX: d, maxY: c } = So(e, a),
        u = e.x,
        p = e.y;
      if (n) {
        let f = Math.abs(u - i),
          R = Math.abs(u - d),
          m = Math.abs(p - s),
          E = Math.abs(p - c);
        (f < 16 ? (u = i) : R < 16 && (u = d), m < 16 ? (p = s) : E < 16 && (p = c));
      }
      let v = 0,
        b = 0;
      (u <= i ? ((u = 0), (v = e.x - i)) : u >= d && (v = e.x - d),
        p < s ? ((p = s), (b = e.y - s)) : p >= c && (b = e.y - c));
      let h = 0,
        l = 0;
      o && ((h = v * Vt), (l = b * Vt));
      let y = Ao({ ...e, x: u, y: p }, a);
      this.setFloatingWindowProperties({
        top: r ? 1 : y.top,
        bottom: r ? 0 : y.bottom,
        fixedTop: r ? y.top : void 0,
        right: y.right,
        left: y.left,
        x: h,
        y: l,
        transition: "",
      });
    }
    setResizeRect({ top: e, right: o, bottom: n, left: r }) {
      this.setFloatingWindowProperties({
        top: e,
        right: o,
        bottom: n,
        left: r,
        fixedTop: void 0,
        x: 0,
        y: 0,
        transition: "",
      });
    }
    persistCurrentTopOffset = () => {
      let e = this.getWindowRect();
      e && this.setFloatingWindowProperties({ fixedTop: e.y, top: 1, bottom: 0 });
    };
    hasPersistedTopOffset = () => {
      let e = this.containerRef.current?.style.getPropertyValue("--floating-window-fixed-top"),
        o = parseInt(e || "");
      return C(o) && o !== Ee;
    };
    setFloatingWindowProperties(e) {
      let o = this.containerRef.current;
      if (!o) return;
      let n = {};
      (C(e.top) && (n["--floating-window-top"] = e.top.toString()),
        C(e.right) && (n["--floating-window-right"] = e.right.toString()),
        C(e.bottom) && (n["--floating-window-bottom"] = e.bottom.toString()),
        C(e.left) && (n["--floating-window-left"] = e.left.toString()),
        C(e.fixedTop)
          ? (n["--floating-window-fixed-top"] = `${e.fixedTop}px`)
          : (n["--floating-window-fixed-top"] = `${Ee}px`),
        C(e.x) && (n["--floating-window-x"] = `${e.x}px`),
        C(e.y) && (n["--floating-window-y"] = `${e.y}px`),
        A(e.transition) && (n["--floating-window-transform"] = e.transition));
      let r = Object.keys(n);
      for (let i of r) {
        let s = n[i];
        o.style.setProperty(i, s);
      }
      let { restorationKey: a } = this.props;
      if (a && Ft(e, { strict: !1 })) {
        let i = {
            top: e.top,
            bottom: e.bottom,
            left: e.left,
            right: e.right,
            fixedTop: e.fixedTop,
          },
          s = JSON.stringify(i);
        localStorage.setItem(a, s);
      }
    }
  },
  Wo = "top",
  No = "right",
  Mo = "bottom",
  Bo = "left",
  Do = "fixedTop",
  Vo = "x",
  Lo = "y",
  Fo = "transition";
function Ft(t, { strict: e } = { strict: !0 }) {
  if (
    !ze(t) ||
    (e && (Vo in t || Lo in t || Fo in t)) ||
    !C(t[Wo]) ||
    !C(t[No]) ||
    !C(t[Mo]) ||
    !C(t[Bo])
  )
    return !1;
  let o = t[Do];
  return C(o) || Xe(o);
}
var Se = $.default.createContext(null);
Se.displayName = "ConstraintWindowContext";
var At = $.default.forwardRef(function (e, o) {
  let n = $.default.useContext(Se);
  return (0, M.jsx)(St, {
    ref: o,
    ...e,
    className: w(e.className, Mt, he),
    onDragStart: n?.onDragStart,
    onDrag: n?.onDrag || et,
    onDragEnd: n?.onDragEnd,
    cursor: "grabbing",
  });
});
function Ao(t, e) {
  let o = t.y,
    n = o + t.height,
    r = t.x,
    a = r + t.width,
    i = o,
    s = r,
    d = e.height - n,
    c = e.width - a;
  return { top: i, bottom: d, left: s, right: c };
}
var k = g(T(), 1);
var Ht = g(T(), 1),
  oe = g(O(), 1),
  ce = Ht.default.createContext(void 0);
ce.displayName = "PropertiesScopeThemeContext";
function ke({ scope: t, children: e }) {
  return (0, oe.jsx)(ce.Provider, {
    value: t,
    children: (0, oe.jsx)(Re, {
      mode: t,
      children: (0, oe.jsx)(Re, { mode: "properties", children: e }),
    }),
  });
}
function Yn({ children: t }) {
  let e = ie();
  return (0, oe.jsx)(ke, { scope: e, children: t });
}
var Ne = g(T(), 1);
var We = g(T(), 1),
  $t = We.default.createContext(!1),
  Gn = $t.Provider;
function Kt() {
  return We.default.useContext($t);
}
var ne = Ne.default.createContext(void 0);
ne.displayName = "VariableProviderInfoContext";
function ar(t = !0) {
  let e = H(),
    o = Kt(),
    n = Ne.default.useContext(ne),
    r = mt(
      () => (!N(e) || o || !t ? null : e.stores.treeStore.variableProviderInfo),
      [o, t],
      "VariableProviderInfo"
    );
  return t ? (n !== void 0 ? n : r) : null;
}
function Ho(t, e) {
  let { id: o, providerId: n = e?.fallbackProvider } = t;
  return !e || !n
    ? { variable: void 0, providerId: n }
    : { variable: e.combined.get(n)?.get(o), providerId: n };
}
function sr(t, e) {
  let o = Ho(t, e);
  if (!e || t.providerId !== Ge) return o;
  let n = ft(e);
  if (!n) return o;
  let r = e.combined.get(n.providerId)?.get(n.variableId);
  if (!r || !Ze(r)) return o;
  let a = r.itemVariables.find((i) => i.id === t.id);
  return !a || a.type === "divider"
    ? o
    : { variable: a, providerId: n.providerId, arrayVariableId: r.id };
}
function lr(t, e) {
  let { id: o, providerId: n = e?.fallbackProvider } = t;
  if (!(!e || !n)) return e.combined.get(n)?.get(o);
}
var ue = g(T(), 1),
  Me = (0, ue.createContext)(!1);
Me.displayName = "ShaderControlContext";
var jt = Me.Provider;
function Ut() {
  return (0, ue.useContext)(Me);
}
var I = g(T(), 1),
  Yt = g(O(), 1),
  Be = (0, I.createContext)(() => () => {});
function ur(t, e) {
  let o = (0, I.useContext)(Be),
    [n, r] = (0, I.useState)(!1);
  return (
    (0, I.useLayoutEffect)(
      () =>
        o((a) => {
          r(() =>
            t
              ? t.some((i) => a.variantOverrideKeys.has(i))
              : e
                ? e.some((i) => a.variantOverrideTraitTypes.has(i))
                : !1
          );
        }),
      [t, e, o]
    ),
    n
  );
}
function zt() {
  let t = (0, I.useContext)(Be),
    [e, o] = (0, I.useState)({
      variantOverrideKeys: new Set(),
      variantOverrideTraitTypes: new Set(),
    });
  return (
    (0, I.useLayoutEffect)(
      () =>
        t((n) => {
          o(n);
        }),
      [t, o]
    ),
    e
  );
}
function Xt({ children: t, variantOverrideTraitTypes: e, variantOverrideKeys: o }) {
  let n = (0, I.useRef)(),
    r = (0, I.useMemo)(() => {
      let a = new Set();
      return {
        listeners: a,
        addListener: (i) => {
          a.add(i);
          let s = n.current;
          return (
            s && i(s),
            () => {
              a.delete(i);
            }
          );
        },
      };
    }, []);
  return (
    (0, I.useLayoutEffect)(() => {
      let a = { variantOverrideTraitTypes: e, variantOverrideKeys: o };
      ((n.current = a), r.listeners.forEach((i) => i(a)));
    }, [r, o, e]),
    (0, Yt.jsx)(Be.Provider, { value: r.addListener, children: t })
  );
}
var qt = "pvjhuxd",
  Gt = "pcpv5lz",
  _t = "p1awmd8";
var Jt = g(T(), 1),
  K = (0, Jt.createContext)(null);
K.displayName = "PopoutContext";
var B = g(T(), 1);
function De(t) {
  switch (t) {
    case "Confirmation":
    case "DeprecatedDrafts":
    case "ImageCrop":
    case "ImageFocalPoint":
    case "QuickActions":
    case "UpsellEnterprise":
    case "UpsellFeature":
      return !0;
    default:
      return !1;
  }
}
function Pr(t) {
  return t === "ConfirmationPlugin" ? 28 : De(t) ? 27 : 24;
}
function Ko() {
  let t = tt(),
    e = Z(() => {
      let { activePlugin: n } = t.stores.pluginStore;
      return n ? n.modeHandlers.mode !== "canvas" : !1;
    }, []),
    o = Z(() => De(t.stores.modalStore.active.type), []);
  return e || o;
}
function jo() {
  return !1;
}
var Zt = Ke() ? jo : Ko;
var X = class {
  #t = [];
  #e = -1;
  get stack() {
    return this.#t;
  }
  get currentStackIndex() {
    return this.#e;
  }
  triggerRender;
  willOpen;
  willPush;
  willPop;
  constructor({ triggerRender: e, willOpen: o, willPush: n, willPop: r }) {
    ((this.triggerRender = e), (this.willOpen = o), (this.willPush = n), (this.willPop = r));
  }
  present = (
    e,
    o,
    {
      parent: n,
      triggerRef: r,
      displayDivider: a,
      title: i,
      className: s,
      onDismiss: d,
      onPresent: c,
      toolbarAction: u,
      autoFocusInside: p,
    }
  ) => {
    if (e && this.isPresenting(e, { atIndex: 0 })) {
      this.#e === 0 ? this.close() : (this.setStackIndex(0), this.willOpen?.(r?.current));
      return;
    }
    if (n) {
      let v = this.indexForItem(n);
      if (v === -1) return null;
      ((this.#t = this.#t.slice(0, v + 1)), c?.(), this.willPush?.());
    } else (this.setStackIndex(-1), c?.(), this.willOpen?.(r?.current));
    (this.#t.push({
      id: e,
      timestamp: Date.now(),
      element: o,
      triggerRef: r,
      displayDivider: a,
      title: i,
      className: s,
      onDismiss: d,
      onPresent: c,
      dismissed: !1,
      toolbarAction: u,
      autoFocusInside: p,
    }),
      this.setStackIndex(this.#e + 1));
  };
  updatePopout = (e, o, n, r) => {
    if (this.isClosed()) return;
    let a = this.indexForItem(e);
    if (a === -1) return;
    let i = this.#t[a];
    if (!i) return;
    let s = i.element,
      d = i.title,
      c = i.autoFocusInside;
    (s === o && d === n && c === r) ||
      ((i.element = o),
      (i.title = n),
      (i.autoFocusInside = r),
      a <= this.#e && requestAnimationFrame(this.triggerRender));
  };
  isPresenting = (e, o) => {
    if (this.isClosed()) return !1;
    let n = this.indexForItem(e);
    return !(n < 0 || n > this.#e || (o && o.atIndex !== n));
  };
  isOpen = () => this.#e > -1;
  isClosed = () => !this.isOpen();
  close = () => {
    this.setStackIndex(-1);
  };
  #o = !1;
  get isSuspended() {
    return this.#o;
  }
  set isSuspended(e) {
    this.#o !== e && ((this.#o = e), this.triggerRender());
  }
  dismiss = (e) => {
    let o = this.indexForItem(e);
    o !== -1 && this.#e >= o && (this.willPop?.(), this.setStackIndex(o - 1));
  };
  goBack = (e = !1) => {
    let o = this.stack[0];
    if ((this.willPop?.(), this.setStackIndex(this.#e - 1), e && this.currentStackIndex === -1)) {
      let n = o?.triggerRef?.current;
      n instanceof HTMLElement && n.focus();
    }
  };
  indexForItem = (e) => this.#t.findIndex((o) => o.id === e);
  setStackIndex = (e) => {
    let o = Math.max(-1, e);
    this.#e !== o &&
      (this.#t.forEach((n, r) => {
        r <= e || n.dismissed || ((n.dismissed = !0), n.onDismiss?.());
      }),
      (this.#e = o),
      o < 0 && (this.#t = []),
      this.triggerRender(),
      this.listeners.forEach((n) => n()));
  };
  listeners = new Set();
  addListener(e) {
    this.listeners.add(e);
  }
  removeListener(e) {
    this.listeners.delete(e);
  }
  registeredPopouts = {};
  shouldPresentPopoutIds = new Set();
  registerPopout = (e, o) => {
    ((this.registeredPopouts[e] = o),
      this.shouldPresentPopoutIds.has(e) && (o(), this.shouldPresentPopoutIds.delete(e)));
  };
  deregisterPopout = (e) => {
    delete this.registeredPopouts[e];
    let o = this.indexForItem(e);
    o === -1 || this.#e < o || this.setStackIndex(o - 1);
  };
  popoutIsRegistered = (e) => e in this.registeredPopouts;
  presentPopout = (e) => {
    if (this.isPresenting(e, { atIndex: 0 })) return;
    let o = this.registeredPopouts[e];
    Ye(o) ? o() : this.presentPopoutOnRegistration(e);
  };
  presentPopoutOnRegistration = (e) => {
    this.shouldPresentPopoutIds.has(e) ||
      (this.shouldPresentPopoutIds.add(e),
      setTimeout(() => {
        this.shouldPresentPopoutIds.delete(e);
      }, 100));
  };
};
var Qt = "pjkind9",
  eo = "s1l0qpj8",
  to = "cftx8i9";
var Y = g(T(), 1),
  Ve = (0, Y.createContext)(!1);
Ve.displayName = "IsInVariableModalContext";
var Nr = Ve.Provider;
function oo() {
  return (0, Y.useContext)(Ve);
}
var Le = (0, Y.createContext)(!0);
Le.displayName = "VariableDefaultValueAppliesContext";
var Mr = Le.Provider;
function Br() {
  return (0, Y.useContext)(Le);
}
function Dr(t, e) {
  return !t || !Qe(t) ? !0 : Je(t, e);
}
var no = g(T(), 1);
function pe(t) {
  let e = H(),
    o = Z(
      () => N(e) && e.stores.chromeStore.overlayStack.at(-1)?.type === "componentRichTextContent",
      [e]
    );
  (0, no.useLayoutEffect)(() => {
    t.isSuspended = o;
  }, [t, o]);
}
var j = g(O(), 1),
  zo = { x: 10, y: 0 };
function ro({
  navigationRef: t,
  anchorRef: e,
  children: o,
  attachTo: n = "right",
  alignment: r = "center",
  offset: a = zo,
  within: i,
  onKeydown: s,
  onCopy: d,
  fallbackToModalAppearance: c,
  showArrow: u = !1,
  themeBehavior: p,
}) {
  let v = H(),
    b = B.default.useRef(s);
  b.current = s;
  let h = Zt(),
    l = oo(),
    y = l ? B.default.Fragment : Tt,
    [f, R] = B.default.useState(0),
    [m] = B.default.useState(() => new X({ triggerRender: () => R((P) => P + 1) }));
  pe(m);
  let E = m.isOpen(),
    S = m.isSuspended,
    V = B.default.useCallback(
      (P) => {
        if ((N(v) && v.stores.mouseStore.setModifiers(P.nativeEvent), P.key === "Escape")) {
          if (m.isSuspended) return;
          (m.goBack(!0), P.stopPropagation());
        }
        b.current?.(P);
      },
      [m]
    ),
    L = B.default.useCallback((P) => {
      N(v) && v.stores.mouseStore.setModifiers(P.nativeEvent);
    }, []);
  ((0, B.useImperativeHandle)(t, () => m, [m]),
    B.default.useEffect(() => {
      if (!(!E || !d))
        return (
          document.addEventListener("copy", d),
          document.addEventListener("cut", d),
          () => {
            (document.removeEventListener("copy", d), document.removeEventListener("cut", d));
          }
        );
    }, [E, d]));
  let F = B.default.useMemo(() => ({ ...a }), [f, a]);
  return (0, j.jsxs)(K.Provider, {
    value: m,
    children: [
      o,
      E &&
        (0, j.jsx)(y, {
          children: (0, j.jsx)(Ct, {
            anchor: e.current,
            alignSelf: r,
            attachTo: n,
            offset: F,
            within: i,
            onClose: () => {
              m.isSuspended || m.close();
            },
            className: w(Qt, S && eo),
            onKeyDown: V,
            onKeyUp: L,
            focusTrapEnabled: !h && !S,
            showArrow: u,
            arrow: u ? { anchor: e.current } : void 0,
            fallbackToModalAppearance: c,
            themeBehavior: l ? "none" : p,
            backdropEnabled: !S,
            backdropTintEnabled: !S,
            hidden: S,
            children: (0, j.jsx)("div", {
              className: w(to),
              children: (0, j.jsx)(se, {
                stack: m.stack,
                currentIndex: m.currentStackIndex,
                onBack: m.goBack,
                onClose: m.close,
              }),
            }),
          }),
        }),
    ],
  });
}
var W = g(O(), 1),
  so = "data-is-popout-button",
  Xo = "data-is-field-settings-popout",
  lo = `[${so}]`,
  Yo = `${lo}:not([${Xo}])`;
function qo({
  popout: t,
  navigationTitle: e,
  navigationClassName: o,
  toolbarAction: n,
  id: r,
  enabled: a = !0,
  displayDivider: i,
  onBeforePresent: s = () => !0,
  onPresent: d = () => {},
  onDismiss: c = () => {},
  ref: u,
  autoFocusInside: p,
  displayInPopover: v,
}) {
  let b = _o(r),
    h = k.default.useRef(null),
    l = u ?? h,
    y = k.default.useContext(ae),
    f = k.default.useContext(K),
    [R, m] = k.default.useState(!1),
    E = wt(),
    S = bt(),
    V = zt(),
    L = k.default.useContext(ne),
    F = Rt(v),
    P = Ut(),
    U = ie(),
    fe = k.default.useContext(ce),
    G = io(
      (0, W.jsx)(ne.Provider, {
        value: L,
        children: (0, W.jsx)(It.Provider, {
          value: F,
          children: (0, W.jsx)(ht.Provider, {
            value: S,
            children: (0, W.jsx)(yt.Provider, {
              value: E,
              children: (0, W.jsx)(Xt, {
                variantOverrideKeys: V.variantOverrideKeys,
                variantOverrideTraitTypes: V.variantOverrideTraitTypes,
                children: (0, W.jsx)(jt, {
                  value: P,
                  children: U === "properties" ? (0, W.jsx)(ke, { scope: fe, children: t }) : t,
                }),
              }),
            }),
          }),
        }),
      })
    ),
    _ = io(e);
  f?.updatePopout(b, G, _, p);
  let re = te(c),
    J = te(d),
    He = te(() => {
      if (f) {
        if (!a || !s()) {
          f.close();
          return;
        }
        f.present(b, G, {
          parent: y,
          triggerRef: l,
          displayDivider: i,
          title: _,
          toolbarAction: n,
          className: o,
          onDismiss: re,
          onPresent: J,
          autoFocusInside: p,
        });
      }
    }),
    yo = te(() => {
      f?.dismiss(b);
    });
  return (
    k.default.useEffect(() => {
      if (!a || !f) return;
      let $e = () => {
        je.isTest || m(f.isPresenting(b));
      };
      return (
        f.addListener($e),
        f.registerPopout(b, He),
        () => {
          (f.removeListener($e), f.deregisterPopout(b));
        }
      );
    }, [b, a, f]),
    { present: He, dismiss: yo, isPresenting: R, ref: l }
  );
}
function io(t) {
  let e = k.default.useRef(t);
  return (qe(t, e.current) || (e.current = t), e.current);
}
function gi({
  popoverNavigationRef: t,
  displayInPopover: e,
  popoverAttachmentEdge: o,
  popoverAlignment: n,
  fallbackToModalAppearance: r,
  popoverOffset: a,
  showArrow: i,
  onPopoverKeydown: s,
  onPopoverCopy: d,
  ...c
}) {
  let u = k.default.useRef(null),
    p = (0, W.jsx)(Go, { displayInPopover: e, ...c, ref: u });
  return e
    ? (0, W.jsx)(ro, {
        navigationRef: t,
        anchorRef: u,
        attachTo: o,
        alignment: n,
        onKeydown: s,
        onCopy: d,
        offset: a,
        fallbackToModalAppearance: r,
        showArrow: i,
        children: p,
      })
    : p;
}
var Go = k.default.forwardRef(function (
  {
    id: e,
    large: o,
    popout: n,
    displayDivider: r,
    navigationTitle: a,
    navigationClassName: i,
    toolbarAction: s,
    className: d,
    onKeyDown: c,
    onClick: u,
    tabIndex: p = 0,
    enabled: v = !0,
    useFrescoButton: b = !1,
    withoutStyles: h = !1,
    frescoButtonProps: l = {},
    onBeforePresent: y,
    onPresent: f,
    onDismiss: R,
    autoFocusInside: m,
    togglePopoutEnabled: E = !1,
    displayInPopover: S,
    ...V
  },
  L
) {
  let {
      present: F,
      dismiss: P,
      isPresenting: U,
    } = qo({
      popout: n,
      id: e,
      displayDivider: r,
      navigationTitle: a,
      navigationClassName: i,
      toolbarAction: s,
      enabled: v,
      onBeforePresent: y,
      onPresent: f,
      onDismiss: R,
      ref: L,
      autoFocusInside: m,
      displayInPopover: S,
    }),
    fe = (J) => {
      switch (J.key) {
        case "Enter":
        case " ":
          (F(), J.preventDefault());
          break;
        case "Escape":
          (J.currentTarget.blur(), P());
          break;
      }
    },
    G = v === !1,
    _ = {
      role: "button",
      ref: L,
      tabIndex: G ? void 0 : p,
      "aria-selected": U ? "true" : "false",
      className: w(d, !b && !h && w(qt, G && Gt, o && _t)),
      onKeyDown: ao(fe, c),
      [so]: !0,
      ...V,
    },
    re = E && U ? u : ao(F, u);
  return b
    ? (0, W.jsx)(Q, { enabled: v, ...l, ..._, onClick: re })
    : (0, W.jsx)("div", { id: e, ..._, onClick: re });
});
function Fe(t) {
  return t instanceof HTMLElement ? !!t.closest(lo) : !1;
}
function hi(t) {
  return t.querySelector(Yo);
}
function bi(t) {
  return document.getElementById(t);
}
function _o(t) {
  let e = k.default.useRef(t);
  return (t && e.current !== t ? (e.current = t) : e.current || (e.current = _e()), e.current);
}
function ao(t, e) {
  return e
    ? (o) => {
        (t(o), e(o));
      }
    : t;
}
var co = w(gt, "wrgelve"),
  uo = "w1ufy8me";
var Zo = "data-is-project-bar",
  Ci = `[${Zo}]`,
  Qo = "data-is-left-panel",
  Ti = `[${Qo}]`,
  en = "data-is-right-panel",
  po = `[${en}]`,
  tn = "data-is-code-editor",
  fo = `[${tn}]`,
  on = "data-is-analytics",
  mo = `[${on}]`,
  nn = "data-is-collection-table",
  vo = `[${nn}]`,
  rn = "data-is-collection-left-panel",
  go = `[${rn}]`,
  an = "data-is-agent-chat-panel",
  Oi = `[${an}]`,
  sn = "data-is-editor-overlay",
  ho = `[${sn}]`;
var q = g(O(), 1),
  Po = "data-is-popover-window",
  xo = `[${Po}="true"]`;
function ln(t, e) {
  return t.closest(ho) ? "100%" : e.left < window.innerWidth - e.right ? "0%" : "100%";
}
var Ae = class {
  navigation;
  floatingWindowRef = D.default.createRef();
  initialWindowTopOffset = "0px";
  initialWindowLeftOffset = "100%";
  constraintBy;
  verticalConstraintBy;
  getWindowPosition;
  configuredInitialLeftOffset;
  getOutsidePointerDownBehavior;
  repositionWhenOpen;
  fitContentWidth;
  constructor({
    constraintBy: e = "canvas",
    verticalConstraintBy: o = e,
    getWindowPosition: n = dn,
    initialLeftOffset: r,
    getOutsidePointerDownBehavior: a = () => "default",
    repositionWhenOpen: i = !0,
    fitContentWidth: s = !1,
  } = {}) {
    ((this.constraintBy = e),
      (this.verticalConstraintBy = o),
      (this.getWindowPosition = n),
      (this.configuredInitialLeftOffset = r),
      (this.getOutsidePointerDownBehavior = a),
      (this.repositionWhenOpen = i),
      (this.fitContentWidth = s),
      (this.navigation = new X({
        triggerRender: this.rerender,
        willOpen: this.positionWindowNearElement,
        willPush: this.persistCurrentTopOffset,
        willPop: this.persistCurrentTopOffset,
      })));
  }
  positionWindowNearElement = (e) => {
    if (!(e instanceof HTMLElement)) return;
    let o = this.floatingWindowRef.current,
      n = e.getBoundingClientRect(),
      r = this.getWindowPosition(e, n);
    if (o) {
      if (!this.repositionWhenOpen) return;
      o.setPosition(r, { snapToEdges: !1 });
    } else
      ((this.initialWindowTopOffset = `${r.y}px`),
        (this.initialWindowLeftOffset = this.configuredInitialLeftOffset ?? ln(e, n)));
  };
  persistCurrentTopOffset = () => {
    let e = this.floatingWindowRef.current;
    e && (e.hasPersistedTopOffset() || e.persistCurrentTopOffset());
  };
  isOpen = () => this.navigation.isOpen();
  close = () => {
    this.navigation.close();
  };
  _rerender;
  rerender = () => this._rerender?.();
  navigationBarWrapper = (e) => (0, q.jsx)(At, { children: e });
  Component = D.default.memo(
    ({
      zIndex: e,
      visible: o,
      rightInsetOverride: n,
      requiredContentWidth: r,
      initialTopOffset: a,
      onPointerDownCapture: i,
    }) => {
      let s = H();
      pe(this.navigation);
      let d = Et();
      (0, D.useEffect)(
        () => (
          (this._rerender = d),
          () => {
            this._rerender = void 0;
          }
        ),
        [d]
      );
      let c = this.navigation.isOpen();
      D.default.useEffect(() => {
        if (!c) return;
        let l = !1,
          y = !1,
          f = (m) => {
            if (this.navigation.isSuspended) return;
            l = !0;
            let E = this.getOutsidePointerDownBehavior(m.target);
            ((y = E === "keep-open"), E === "close" && this.closeIfPointerDownOutside(m));
          },
          R = (m) => {
            if (!this.navigation.isSuspended && l) {
              if (y) {
                y = !1;
                return;
              }
              this.closeIfClickedOutside(m);
            }
          };
        return (
          document.addEventListener("mousedown", f, { capture: !0 }),
          document.addEventListener("click", R),
          () => {
            (document.removeEventListener("mousedown", f, { capture: !0 }),
              document.removeEventListener("click", R));
          }
        );
      }, [c]);
      let u = (0, D.useCallback)((l) => {
          if (
            (N(s) && s.stores.mouseStore.setModifiers(l.nativeEvent),
            !l.defaultPrevented && l.key === "Escape")
          ) {
            if (this.navigation.isSuspended) return;
            (this.navigation.goBack(!0), l.stopPropagation());
          }
        }, []),
        p = (0, D.useCallback)((l) => {
          N(s) && s.stores.mouseStore.setModifiers(l.nativeEvent);
        }, []);
      if (!c) return null;
      let v = this.navigation.stack[this.navigation.currentStackIndex];
      if (!v) return null;
      let b = this.navigation.isSuspended,
        h = A(v.title) ? v.title : void 0;
      return (0, q.jsx)(de, {
        ref: this.floatingWindowRef,
        zIndex: e,
        visible: o && !b,
        rightInsetOverride: n,
        requiredContentWidth: r,
        onPointerDownCapture: i,
        initialTopOffset: a ?? this.initialWindowTopOffset,
        initialLeftOffset: this.initialWindowLeftOffset,
        constraintBy: this.constraintBy,
        verticalConstraintBy: this.verticalConstraintBy,
        children: (0, q.jsx)("div", {
          role: "dialog",
          "aria-label": h,
          className: w(
            co,
            this.fitContentWidth && uo,
            this.navigation.stack[this.navigation.currentStackIndex]?.className
          ),
          onKeyDown: u,
          onKeyUp: p,
          onMouseUp: (l) => {
            N(s) && s.stores.canvasMouseTarget.handleMouseUp(l);
          },
          tabIndex: 0,
          [Po]: !0,
          children: (0, q.jsx)(K.Provider, {
            value: this.navigation,
            children: (0, q.jsx)(se, {
              stack: this.navigation.stack,
              currentIndex: this.navigation.currentStackIndex,
              onBack: this.navigation.goBack,
              onClose: this.navigation.close,
              renderNavigationBarWrapper: this.navigationBarWrapper,
            }),
          }),
        }),
      });
    }
  );
  closeIfClickedOutside = ({ target: e }) => {
    Ce(e) || Fe(e) || (cn(e) && (bo(), this.navigation.close()));
  };
  closeIfPointerDownOutside = ({ target: e }) => {
    Ce(e) ||
      Fe(e) ||
      (e instanceof Element && e.closest(xo)) ||
      Ot(e) ||
      (bo(), this.navigation.close());
  };
};
function bo() {
  let t = document.activeElement;
  t instanceof HTMLElement && t.closest(xo) && t.blur();
}
function dn(t, e) {
  return { x: e.left, y: e.top - 9 };
}
function cn(t) {
  return t instanceof HTMLElement
    ? !!t.closest(po) || !!t.closest(fo) || !!t.closest(mo) || !!t.closest(go) || !!t.closest(vo)
    : !1;
}
var ji = new Ae();
export {
  kt as a,
  Te as b,
  Wt as c,
  pn as d,
  ae as e,
  se as f,
  Co as g,
  Cn as h,
  Yn as i,
  Gn as j,
  Kt as k,
  ne as l,
  ar as m,
  Ho as n,
  sr as o,
  lr as p,
  jt as q,
  Ut as r,
  ur as s,
  Xt as t,
  qt as u,
  K as v,
  Pr as w,
  Zt as x,
  X as y,
  Nr as z,
  oo as A,
  Mr as B,
  Br as C,
  Dr as D,
  ro as E,
  so as F,
  Xo as G,
  qo as H,
  gi as I,
  Fe as J,
  hi as K,
  bi as L,
  En as M,
  de as N,
  At as O,
  Zo as P,
  Ci as Q,
  Qo as R,
  Ti as S,
  en as T,
  tn as U,
  on as V,
  nn as W,
  vo as X,
  rn as Y,
  an as Z,
  Oi as _,
  sn as $,
  xo as aa,
  Ae as ba,
  ji as ca,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-3B7DQ36U.mjs.map
