import { d as An } from "./chunk-EZHSJUV7.mjs";
import { S as In, U as On } from "./chunk-QDPC5T6L.mjs";
import { q as Vn } from "./chunk-BYLR57UX.mjs";
import {
  b as Yt,
  c as be,
  g as Oe,
  l as Cn,
  m as Te,
  n as Pn,
  p as Ln,
  q as Mn,
  r as Dn,
} from "./chunk-H7OGX3E6.mjs";
import {
  Ai as bn,
  Gi as Sn,
  Li as Rn,
  Mi as xn,
  Ni as Tn,
  Si as wn,
  Ug as gn,
  Vg as yn,
  b as je,
  oj as vn,
  uj as En,
  vj as kn,
  xi as hn,
} from "./chunk-PRAQNHGP.mjs";
import { _k as mn } from "./chunk-4PJ76OJM.mjs";
import {
  A as ce,
  Aa as Ye,
  Bf as sn,
  D as he,
  Fa as xe,
  Ga as Zt,
  I as Ie,
  Ia as ht,
  K as Wt,
  Kj as bt,
  Lj as un,
  R as _e,
  T as Ut,
  X as gt,
  Y as yt,
  da as Kt,
  ea as le,
  eg as an,
  fa as We,
  h as ye,
  ig as cn,
  ji as ln,
  ka as Ue,
  ll as dn,
  m as X,
  nf as rn,
  o as B,
  ra as Se,
  t as ut,
  ta as Re,
  tf as on,
  ua as Ce,
  y as dt,
  ya as te,
} from "./chunk-BCFF2FHF.mjs";
import { i as en, r as tn } from "./chunk-JXSHCXNA.mjs";
import { x as Xt } from "./chunk-VISR7CUW.mjs";
import { g as Jt, h as qt, i as Qt } from "./chunk-YVOK4BV2.mjs";
import { a as K, c as Be, g as b } from "./chunk-WCKYYOJP.mjs";
import { a as Fn } from "./chunk-Q3VNIFQS.mjs";
import { b as pn, c as we } from "./chunk-AV3HSSQZ.mjs";
import { d as fn } from "./chunk-72INWGMI.mjs";
import { b as Le } from "./chunk-SAYJ2K6I.mjs";
import {
  Tf as Bt,
  Wf as Ve,
  eg as _t,
  fg as jt,
  jg as mt,
  ld as pt,
  xf as De,
  ya as ft,
} from "./chunk-DPHJW6UJ.mjs";
import { g as nn } from "./chunk-353CJT4I.mjs";
import {
  A as ae,
  b as se,
  c as lt,
  d as D,
  e as M,
  f as me,
  g as L,
  i as ge,
  l as Ht,
  p as zt,
  q as Me,
  u as $t,
} from "./chunk-UZPM4XYH.mjs";
import { a as S } from "./chunk-2FCXHKEL.mjs";
import { a as V } from "./chunk-SWYZG2NI.mjs";
import { J as Nt, n as Gt } from "./chunk-7TIAP3O4.mjs";
import { e as m } from "./chunk-WLHSDIGQ.mjs";
var G = m(V(), 1);
var Hn = m(S(), 1),
  Gn = (0, G.createContext)({ register: () => {}, deregister: () => {} }),
  Ci = ({ isCurrent: t, isOverlayed: e, children: n }) => {
    let r = Fn(),
      o = (0, G.useCallback)(
        (a) => {
          if (r.has(a)) {
            console.warn("NavigationTargetWrapper: already registered");
            return;
          }
          r.set(a, void 0);
        },
        [r]
      ),
      i = (0, G.useCallback)(
        (a) => {
          (r.get(a)?.(), r.delete(a));
        },
        [r]
      ),
      s = (0, G.useRef)({ register: o, deregister: i }).current;
    return (
      (0, G.useEffect)(
        () => (
          r.forEach((a, c) => {
            let u = c(t, e);
            r.set(c, se(u) ? u : void 0);
          }),
          () => {
            r.forEach((a, c) => {
              a && (a(), r.set(c, void 0));
            });
          }
        ),
        [t, e, r]
      ),
      (0, Hn.jsx)(Gn.Provider, { value: s, children: n })
    );
  };
function Nn(t, e = []) {
  let { register: n, deregister: r } = (0, G.useContext)(Gn);
  (0, G.useEffect)(() => {
    if (t) return (n(t), () => r(t));
  }, [n, r, ...e]);
}
var ue = m(V(), 1);
function ki(t) {
  return L(t) && t.mapping !== void 0;
}
function Ir(t, e) {
  return t.length !== e.length || !t.every((n, r) => e[r] === n);
}
function Or() {
  let t = new Set(),
    e = !1,
    n = null,
    r = [],
    o = () => {
      let l = zn();
      if (!l) return;
      let { gamepad: d, inputs: g } = l,
        { mapping: f, id: p } = d;
      (Ir(r, g) && t.forEach((y) => y({ inputs: g, mapping: f, id: p })),
        (r = g),
        (n = K.requestAnimationFrame(o)));
    },
    i = () => {
      e || n || (o(), (e = !0));
    },
    s = () => {
      n && (K.cancelAnimationFrame(n), (n = null));
    },
    a = () => {
      e && (s(), (e = !1));
    },
    c = () => {
      if (n) return;
      if (!zn()) {
        K.addEventListener("gamepadconnected", i);
        return;
      }
      (K.addEventListener("gamepaddisconnected", a), (e = !0), o());
    },
    u = () => {
      n &&
        (K.removeEventListener("gamepadconnected", i),
        K.removeEventListener("gamepaddisconnected", a),
        s());
    };
  return {
    register(l) {
      (t.size === 0 && c(), t.add(l));
    },
    unregister(l) {
      (t.delete(l), t.size === 0 && u());
    },
  };
}
var Fr = Or(),
  Ar = ue.default.createContext(Fr);
function zn() {
  let t = null,
    e = navigator.getGamepads();
  for (let n of e) {
    if (!n) continue;
    t || (t = n);
    let r = [...Gr(n), ...Nr(n)];
    if (r.length > 0) return { gamepad: n, inputs: r };
  }
  return t ? { gamepad: t, inputs: [] } : null;
}
function Gr(t) {
  let e = [];
  for (let [n, r] of t.axes.entries())
    n > 3 || (r <= -0.5 && e.push(`Axis ${n}-`), r > 0.5 && e.push(`Axis ${n}+`));
  return e;
}
function Nr(t) {
  let e = [];
  for (let [n, r] of t.buttons.entries()) Hr(r) && e.push(`Button ${n}`);
  return e;
}
function Hr(t) {
  return t.pressed === !0 || t.value > 0;
}
function Pi(t, e, { mapping: n, on: r } = {}) {
  let o = ue.default.useContext(Ar),
    i = we(() => ({ mapping: n ?? "standard", on: r ?? "keydown" })),
    s = ue.default.useRef({ pressed: !1, handler: e }),
    a = ue.default.useCallback(
      (c) => {
        let { pressed: u, handler: l } = s.current;
        c.inputs.includes(t) && i.mapping === c.mapping
          ? (i.on === "keydown" && l(), (s.current.pressed = !0))
          : u && (i.on === "keyup" && l(), (s.current.pressed = !1));
      },
      [t, i]
    );
  (Nn((c, u) => (c && !u ? o.register(a) : o.unregister(a), () => o.unregister(a)), []),
    ue.default.useEffect(() => () => o.unregister(a), [a, o]),
    ue.default.useEffect(() => {
      s.current.handler = e;
    }, [e]));
}
var w = m(V(), 1);
var J = m(V(), 1);
function Fe() {
  return { current: null };
}
async function St(t, e) {
  let n = t.current;
  if (n) return n;
  let r,
    o = new Promise((i, s) => {
      ((r = i), e.signal.addEventListener("abort", () => s()));
    });
  return (
    Object.defineProperty(t, "current", {
      get() {
        return n;
      },
      set(i) {
        if (((n = i), i === null)) {
          e.abort();
          return;
        }
        r(i);
      },
      configurable: !0,
    }),
    o
  );
}
var ne = m(S(), 1),
  _n = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    skewX: 0,
    skewY: 0,
    filter: "none",
  };
function zr(t) {
  return t in _n;
}
function $r(t, e) {
  let n = {};
  for (let r in t) {
    if (!zr(r)) continue;
    let o = t[r],
      i = _n[r];
    ge(o) || ge(i) || (e && r !== "opacity") || (n[r] = [o, i]);
  }
  return n;
}
var Br = new RegExp(
    "\\p{Regional_Indicator}{2}|\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?(?:\\u{200d}\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?)*|.",
    "gu"
  ),
  Rt = { textDecoration: "inherit" };
function _r(t, e = "character", n, r, o) {
  if (r) {
    let i = Fe();
    return (n.add(i), (0, ne.jsx)("span", { ref: i, style: o, children: t }));
  }
  switch (e) {
    case "character":
    case "line": {
      let i = t.split(" "),
        s = i.length - 1;
      return i.map((a, c) => {
        let u = c === s,
          l = a.length <= 12;
        return (0, ne.jsxs)(
          J.Fragment,
          {
            children: [
              (0, ne.jsx)("span", {
                style: { ...Rt, whiteSpace: l ? "nowrap" : "unset" },
                children: a.match(Br)?.map((d, g) => {
                  let f = Fe();
                  return (n.add(f), (0, ne.jsx)("span", { ref: f, style: o, children: d }, d + g));
                }),
              }),
              u ? null : " ",
            ],
          },
          a + c + u
        );
      });
    }
    case "word": {
      let i = t.split(" "),
        s = i.length - 1;
      return i.map((a, c) => {
        let u = c === s,
          l = Fe();
        return (
          n.add(l),
          (0, ne.jsxs)(
            J.Fragment,
            { children: [(0, ne.jsx)("span", { ref: l, style: o, children: a }), u ? null : " "] },
            a + c + u
          )
        );
      });
    }
    default:
      return t;
  }
}
function jr(t) {
  let e = t.type;
  if (e === "appear") return t.tokenization ?? "character";
  ae(e);
}
function $n(t) {
  let e = [];
  return (
    M(t.x) && e.push(`translateX(${t.x}px)`),
    M(t.y) && e.push(`translateY(${t.y}px)`),
    M(t.scale) && e.push(`scale(${t.scale})`),
    M(t.rotate) && e.push(`rotate(${t.rotate}deg)`),
    M(t.rotateX) && e.push(`rotateX(${t.rotateX}deg)`),
    M(t.rotateY) && e.push(`rotateY(${t.rotateY}deg)`),
    M(t.skewX) && e.push(`skewX(${t.skewX}deg)`),
    M(t.skewY) && e.push(`skewY(${t.skewY}deg)`),
    e.join(" ")
  );
}
function Wr(t, e, n, r) {
  if (!n?.effect) return;
  let o = n.type;
  if (o === "appear")
    return n.tokenization === "element"
      ? !t || !e
        ? void 0
        : {
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : $n(n.effect),
          }
      : !t || !e
        ? { ...Rt, display: "inline-block" }
        : {
            ...Rt,
            display: "inline-block",
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : $n(n.effect),
          };
  ae(o);
}
function jn(t, e, n) {
  let r = we(() => new Set()),
    o = We(),
    i = n || !o,
    s = Bt(),
    a = J.useRef({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: t });
  a.current.effect = t;
  let c = t?.trigger ?? "onMount",
    u = t?.target,
    l = t?.threshold;
  J.useEffect(() => {
    if (!i || n) return;
    a.current.hasMounted = !0;
    function f() {
      let { effect: p } = a.current;
      if (
        !i ||
        !p ||
        (p?.repeat !== !0 && a.current.hasAnimatedOnce) ||
        (p?.type === "appear" && a.current.isAnimating)
      )
        return;
      Object.assign(a.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let y = p.type;
      if (y === "appear") {
        let { transition: R, startDelay: v, repeat: E, tokenization: O } = p,
          k = { current: void 0 };
        return (
          Bn(
            O,
            p.effect,
            r,
            R,
            v,
            E,
            s,
            () => {
              Object.assign(a.current, { isAnimating: !1 });
            },
            k
          ),
          () => k.current?.()
        );
      } else ae(y);
    }
    switch (c) {
      case "onMount":
        f();
        return;
      case "onInView": {
        let p = e?.current;
        return p ? mt(p, f, { amount: l ?? 0 }) : void 0;
      }
      case "onScrollTarget": {
        let p = u?.ref?.current;
        return p
          ? mt(p, f, {
              amount: l ?? 0,
              root: document,
              margin: u?.offset ? `${u.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        ae(c);
    }
  }, [i, r, n, e, u, l, c]);
  let d = !!t,
    g = t ? jr(t) : void 0;
  return J.useMemo(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !d)) return;
        let { hasMounted: f, hasAnimatedOnce: p, effect: y } = a.current,
          R = Wr(i, n || Ur(f, p, y), a.current.effect, s);
        return {
          text: (v) => _r(v, g, r, s, R),
          props: (v) => {
            if (y?.tokenization !== "element") return;
            let E = Fe();
            return (r.add(E), { ref: E, style: { ...v, ...R } });
          },
        };
      },
      play: () => {
        let { effect: f } = a.current;
        if (!f) return;
        let p = f.type;
        if (p === "appear") {
          let { transition: y, startDelay: R } = f;
          Bn(g, f.effect, r, y, R, !1, s);
        } else ae(p);
      },
    }),
    [i, d, r, n, g]
  );
}
function Ur(t, e, n) {
  return !(
    (t && n?.trigger === "onMount") ||
    (e && !n?.repeat && (n?.trigger === "onInView" || n?.trigger === "onScrollTarget"))
  );
}
async function Bn(t = "character", e, n, r, o = 0, i = !1, s, a, c) {
  let u = $r(e, s),
    l = new AbortController();
  switch ((c && (c.current = () => l.abort()), t)) {
    case "character":
    case "element":
    case "word": {
      let d = await Yr(n, l);
      if (
        d === null ||
        (Ve(d, u, { ...r, restDelta: 0.001, delay: pt(r?.delay ?? 0, { startDelay: o }) }).then(
          () => a?.()
        ),
        !i || !c)
      )
        return;
      c.current = () => {
        let g = s ? { opacity: e.opacity } : e;
        Ve(d, g, { ...r, restDelta: 0.001, delay: pt(r?.delay ?? 0, { startDelay: o }) });
      };
      return;
    }
    case "line": {
      try {
        for (let g of n) await St(g, l);
      } catch {
        return;
      }
      let d;
      if (
        (ft.read(() => {
          ((d = Kr(n)),
            d.length !== 0 &&
              ft.update(() => {
                let g = d.map((f, p) =>
                  Ve(f, u, { ...r, restDelta: 0.001, delay: o + p * (r?.delay ?? 0) })
                );
                Promise.all(g).then(() => a?.());
              }));
        }),
        !i || !c)
      )
        return;
      c.current = () => {
        if (d.length === 0) return;
        let g = s ? { opacity: e.opacity } : e;
        d.forEach((f, p) => {
          Ve(f, g, { ...r, restDelta: 0.001, delay: o + p * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      ae(t);
  }
}
async function Yr(t, e) {
  if (t.size === 0) return null;
  let n = [];
  for (let r of t)
    try {
      let o = await St(r, e);
      o && n.push(o);
    } catch {
      return null;
    }
  return n;
}
function Kr(t) {
  let e = [],
    n = [],
    r = null;
  for (let o of t) {
    if (!o.current) continue;
    let i = o.current.offsetTop,
      s = o.current.offsetHeight;
    (!s || r === null || i === r ? n.push(o.current) : (e.push(n), (n = [o.current])),
      s && (r = i));
  }
  return (e.push(n), e);
}
var N = m(S(), 1),
  Xr = (0, w.forwardRef)(function (e, n) {
    return (0, N.jsx)("svg", { ...e, ref: n, children: e.children });
  }),
  Jr = De.create(Xr),
  Wn = (0, w.forwardRef)(function ({ viewBoxScale: e, viewBox: n, children: r, ...o }, i) {
    return (0, N.jsx)(Jr, {
      ...o,
      ref: i,
      viewBox: n,
      children: (0, N.jsx)(De.foreignObject, {
        width: "100%",
        height: "100%",
        className: "framer-fit-text",
        transform: `scale(${e})`,
        style: { overflow: "visible", transformOrigin: "center center" },
        children: r,
      }),
    });
  }),
  qr = [],
  Ct = "RichTextContainer",
  Qr = (0, w.forwardRef)(function (e, n) {
    let {
        __fromCanvasComponent: r = !1,
        _forwardedOverrideId: o,
        _forwardedOverrides: i,
        _usesDOMRect: s,
        anchorLinkOffsetY: a,
        as: c,
        bottom: u,
        center: l,
        children: d,
        environment: g = b.current,
        fonts: f = qr,
        height: p,
        isEditable: y = !1,
        left: R,
        name: v,
        opacity: E,
        positionSticky: O,
        positionStickyBottom: k,
        positionStickyLeft: F,
        positionStickyRight: z,
        positionStickyTop: $,
        right: C,
        rotation: de = 0,
        style: h,
        _initialStyle: Q,
        stylesPresetsClassNames: A,
        text: Z,
        top: oe,
        verticalAlignment: W = "top",
        visible: tt = !0,
        width: Ne,
        withExternalLayout: nt = !1,
        viewBox: He,
        viewBoxScale: ze = 1,
        effect: $e,
        ...P
      } = e,
      U = he(),
      fe = g(),
      Y = fe === b.canvas,
      Ee = Y || fe === b.export,
      rt = (0, w.useContext)(Ye),
      pe = te(e),
      ke = (0, w.useRef)(null),
      ee = n ?? ke;
    (xe(e, ee), Dn(f, r, ee));
    let Dt = jn($e, ee),
      ot = (0, w.useMemo)(() => {
        if (d) return Yn(d, A, Z, a, void 0, Dt.getTokenizer());
      }, [d, A, Z, a, Dt]);
    if (!tt) return null;
    let x = { opacity: y && Y ? 0 : E },
      Vt = Mn(W);
    Vt !== Xt.justifyContent && (x.justifyContent = Vt);
    let Pe = {},
      It = b.hasRestrictions(),
      ie = ce(e, U || 0, !1),
      Ot = s && (Ne === "auto" || p === "auto"),
      Ft = !!e.transformTemplate || !ie || !It || r || Ot,
      it = Ft ? (e.transformTemplate ?? Ce(l)) : void 0;
    (nt ||
      (ie && It && !Ot
        ? ((Pe.x = ie.x + (M(h?.x) ? h.x : 0)),
          (Pe.y = ie.y + (M(h?.y) ? h.y : 0)),
          (Pe.left = 0),
          (Pe.top = 0),
          (x.rotate = ye.getNumber(de)),
          (x.width = ie.width),
          (x.minWidth = ie.width),
          (x.height = ie.height))
        : ((x.left = R),
          (x.right = C),
          (x.top = oe),
          (x.bottom = u),
          (x.width = Ne),
          (x.height = p),
          (x.rotate = de)),
      O
        ? (!Ee || rt) &&
          ((x.position = "sticky"),
          (x.willChange = "transform"),
          (x.top = $),
          (x.right = z),
          (x.bottom = k),
          (x.left = F))
        : Y && (e.positionFixed || e.positionAbsolute) && (x.position = "absolute")),
      be(e, x),
      je(e, x),
      Object.assign(x, Q, h, Pe),
      pe && (P.layout = "preserve-aspect"));
    let At = Ue(e.as),
      st = P["data-framer-name"] ?? v,
      at = Te(B(P)),
      ct = Re(Ft ? l : void 0, h);
    return D(e.viewBox)
      ? e.as !== void 0
        ? (0, N.jsx)(At, {
            ...at,
            ...ct,
            ref: ee,
            style: x,
            layoutId: pe,
            transformTemplate: it,
            "data-framer-name": st,
            "data-framer-component-type": Ct,
            children: (0, N.jsx)(Wn, {
              viewBox: He,
              viewBoxScale: ze,
              style: { width: "100%", height: "100%" },
              children: ot,
            }),
          })
        : (0, N.jsx)(Wn, {
            ...at,
            ...ct,
            ref: ee,
            style: x,
            layoutId: pe,
            viewBox: He,
            viewBoxScale: ze,
            transformTemplate: it,
            "data-framer-name": st,
            "data-framer-component-type": Ct,
            children: ot,
          })
      : (0, N.jsx)(At, {
          ...at,
          ...ct,
          ref: ee,
          style: x,
          layoutId: pe,
          transformTemplate: it,
          "data-framer-name": st,
          "data-framer-component-type": Ct,
          children: ot,
        });
  });
function Zr(t) {
  return t.type === w.Fragment;
}
function eo(t) {
  return t.type === "br";
}
function Yn(t, e, n, r, o = {}, i, s = Zr(t) ? -1 : 0) {
  let a = w.Children.toArray(t.props.children);
  ge(n) || (a = a.slice(0, 1));
  let c = !0;
  a = a.map((d) => {
    if (((!(0, w.isValidElement)(d) || !eo(d)) && (c = !1), (0, w.isValidElement)(d)))
      return Yn(d, e, n, r, o, i, s + 1);
    let g = ge(n) ? d : n;
    return D(g) && i ? i.text(g) : g;
  });
  let { ["data-preset-tag"]: u, ...l } = t.props;
  if (D(t.type) || _t(t.type)) {
    let d = jt(t.type) || t.type,
      g = u || d,
      f = D(g) ? e?.[g] : void 0;
    ((l.className = Oe("framer-text", l.className, f)),
      i && s === 0 && !c && Object.assign(l, i.props(l.style)));
    let p = d === "h1" || d === "h2" || d === "h3" || d === "h4" || d === "h5" || d === "h6",
      y = e?.anchor;
    if (p && y) {
      let R = to(a, o);
      l.id = R;
      let v = Oe("framer-text", y),
        E = (0, N.jsx)("a", { href: `#${R}`, className: v, children: a });
      ((l.style = { ...l.style, scrollMarginTop: r }), (a = [E]));
    }
    g === "ol" &&
      (l.style = {
        ...l.style,
        [qt]: no(l.start ?? 1, w.Children.count(l.children), l.style?.[Jt] ?? ""),
      });
  }
  return (0, w.cloneElement)(t, l, ...a);
}
function to(t, e) {
  let n = t.map(xt).join(""),
    r = pn(n),
    o = e[r] ?? 0;
  return (o > 0 && (r += `-${o}`), (e[r] = o + 1), r);
}
function xt(t) {
  return D(t) || M(t)
    ? t.toString()
    : (0, w.isValidElement)(t)
      ? xt(t.props.children)
      : Array.isArray(t)
        ? t.map(xt).join("")
        : "";
}
function no(t, e, n) {
  let r = Number(t) || 1;
  return Qt(r, e, n);
}
var ro = (0, w.forwardRef)(function ({ children: e, html: n, htmlFromDesign: r, ...o }, i) {
    let s = n || e || r;
    if (D(s)) {
      !o.stylesPresetsClassName &&
        L(o.stylesPresetsClassNames) &&
        (o.stylesPresetsClassName = Object.values(o.stylesPresetsClassNames).join(" "));
      let a = { [D(n) ? "html" : "htmlFromDesign"]: s };
      return (0, N.jsx)(Ln, { ...o, ...a, ref: i });
    }
    if (!o.stylesPresetsClassNames && D(o.stylesPresetsClassName)) {
      let [a, c, u, l, d] = o.stylesPresetsClassName.split(" ");
      a === void 0 || c === void 0 || u === void 0 || l === void 0 || d === void 0
        ? console.warn(`Encountered invalid stylesPresetsClassNames: ${o.stylesPresetsClassNames}`)
        : (o.stylesPresetsClassNames = { h1: a, h2: c, h3: u, p: l, a: d });
    }
    return (0, N.jsx)(Qr, { ...o, ref: i, children: (0, w.isValidElement)(s) ? s : void 0 });
  }),
  ss = Se(ro);
var Tt = m(V(), 1),
  oo = Tt.default.createContext(void 0),
  Kn = () => Tt.default.useContext(oo);
var qn = m(V(), 1);
var Ke = Gt(),
  wt = class {
    constructor(e, n, r, o, i = 0) {
      this.id = e;
      this.svg = n;
      this.innerHTML = r;
      this.viewBox = o;
      this.count = i;
    }
    id;
    svg;
    innerHTML;
    viewBox;
    count;
  },
  Xn =
    "position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict",
  vt = class {
    entries = new Map();
    vectorSetItems = new Map();
    debugGetEntries() {
      return this.entries;
    }
    subscribe(e, n, r, o) {
      if (!e || e === "") return "";
      let i = this.entries.get(e);
      if (!i) {
        r || (r = `svg${String(Ut(e))}_${String(e.length)}`);
        let s = e,
          a,
          c = io(e);
        (c &&
          (n && so(c, r),
          (c.id = r),
          (a = uo(c)),
          c.removeAttribute("xmlns"),
          c.removeAttribute("xlink"),
          c.removeAttribute("xmlns:xlink"),
          (s = c.outerHTML)),
          (i = this.createDOMElementFor(s, r, a, o)),
          this.entries.set(e, i));
      }
      return ((i.count += 1), i.innerHTML);
    }
    getViewBox(e) {
      return !e || e === "" ? void 0 : this.entries.get(e)?.viewBox;
    }
    unsubscribe(e) {
      if (!e || e === "") return;
      let n = this.entries.get(e);
      n && ((n.count -= 1), !(n.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
    }
    maybeRemoveEntry(e) {
      let n = this.entries.get(e);
      n && (n.count > 0 || (this.entries.delete(e), this.removeDOMElement(n)));
    }
    removeDOMElement(e) {
      Ke && document?.getElementById(e.id)?.remove();
    }
    getOrCreateTemplateContainer() {
      let e = document.getElementById("svg-templates");
      if (e) return e;
      let n = document.createElement("div");
      return (
        (n.id = "svg-templates"),
        (n.ariaHidden = "true"),
        (n.style.cssText = Xn),
        document.body.appendChild(n),
        n
      );
    }
    maybeAppendTemplate(e, n) {
      if (document.getElementById(e)) return;
      let r = document.createElement("div");
      r.innerHTML = n;
      let o = r.firstElementChild;
      o && ((o.id = e), this.getOrCreateTemplateContainer().appendChild(o));
    }
    createDOMElementFor(e, n, r, o) {
      Ke && this.maybeAppendTemplate(n, e);
      let i = r ? `0 0 ${r.width} ${r.height}` : void 0,
        s = i ? ` viewBox="${i}"` : "",
        a = `<svg style="width:100%;height:100%;${o ? "overflow: visible;" : ""}"${s}><use href="#${n}"/></svg>`;
      return new wt(n, e, a, i);
    }
    template(e, n) {
      return this.vectorSetItems.get(e)
        ? `#${e}`
        : (this.vectorSetItems.set(e, { svg: n, count: 0 }),
          Ke ? (this.maybeAppendTemplate(e, n), `#${e}`) : `#${e}`);
    }
    subscribeToTemplate(e) {
      let n = this.vectorSetItems.get(e);
      if (n)
        return (
          n.count++,
          () => {
            let r = this.vectorSetItems.get(e);
            r &&
              (r.count--,
              !(r.count > 0) &&
                setTimeout(() => {
                  this.vectorSetItems.get(e)?.count ||
                    (this.vectorSetItems.delete(e), Ke && document?.getElementById(e)?.remove());
                }, 5e3));
          }
        );
    }
    clear() {
      this.entries.clear();
    }
    generateTemplates() {
      let e = [];
      return (
        e.push(`<div id="svg-templates" style="${Xn}" aria-hidden="true">`),
        this.entries.forEach((n) => e.push(n.svg)),
        this.vectorSetItems.forEach((n, r) => {
          let o = n.svg;
          e.push(o.includes(`id="${r}"`) ? o : o.replace(/^<svg/u, `<svg id="${r}"`));
        }),
        e.push("</div>"),
        e.join(`
`)
      );
    }
  };
function fs(t, e) {
  return ((0, qn.useEffect)(() => q.subscribeToTemplate(t), [t]), q.template(t, e));
}
var q = new vt();
function io(t) {
  try {
    let n = dn(t).getElementsByTagName("svg")[0];
    if (!n) throw Error("no svg element found");
    return n;
  } catch {
    return;
  }
}
function so(t, e) {
  let n = ao(e);
  Qn(t, n);
}
function ao(t) {
  return t.replace(/[^\w\-:.]|^[^a-z]+/gi, "");
}
function Qn(t, e) {
  (co(t, e),
    Array.from(t.children).forEach((r) => {
      Qn(r, e);
    }));
}
function co(t, e) {
  t.getAttributeNames().forEach((r) => {
    let o = t.getAttribute(r);
    if (!o) return;
    if ((r === "id" && t.setAttribute(r, `${e}_${o}`), r === "href" || r === "xlink:href")) {
      let [s, a] = o.split("#");
      if (s) return;
      t.setAttribute(r, `#${e}_${a}`);
      return;
    }
    let i = "url(#";
    if (o.includes(i)) {
      let s = o.replace(i, `${i}${e}_`);
      t.setAttribute(r, s);
    }
  });
}
var lo = {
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
function Jn(t) {
  if (!t) return;
  let e = /(-?[\d.]+)([a-z%]*)/u.exec(t);
  if (!(e?.[1] === void 0 || e?.[2] === void 0) && !e[2]?.startsWith("%"))
    return Math.round(parseFloat(e[1]) * (lo[e[2]] || 1));
}
function uo(t) {
  let e = Jn(t.getAttribute("width")),
    n = Jn(t.getAttribute("height"));
  if (!(typeof e != "number" || typeof n != "number") && !(e <= 0 || n <= 0))
    return { width: e, height: n };
}
var Ae = m(V(), 1);
var I = m(S(), 1),
  po = (0, Ae.forwardRef)(function (e, n) {
    let r = he(),
      o = te(e),
      i = Ae.default.useRef(null),
      s = n ?? i,
      a = Kn();
    return (
      xe(e, i),
      (0, I.jsx)(bo, { ...e, innerRef: s, parentSize: r, layoutId: o, providedWindow: a })
    );
  }),
  mo = 5e4;
function go(t) {
  return t.indexOf("image") >= 0;
}
function yo(t) {
  return t.indexOf("var(--") >= 0;
}
function ho(t) {
  return !!(
    t.borderRadius ||
    t.borderBottomLeftRadius ||
    t.borderBottomRightRadius ||
    t.borderTopLeftRadius ||
    t.borderTopRightRadius
  );
}
function Zn(t, e) {
  let n = t.current;
  if (!n) return;
  let r = e.providedWindow ?? K,
    o = n.firstElementChild;
  if (!o || !(o instanceof r.SVGSVGElement)) return;
  if (!o.getAttribute("viewBox")) {
    let d = q.getViewBox(e.svg);
    d && o.setAttribute("viewBox", d);
  }
  let { withExternalLayout: i, parentSize: s } = e;
  if (!i && dt(e) && s !== 1 && s !== 2) return;
  let { intrinsicWidth: c, intrinsicHeight: u, _constraints: l } = e;
  (o.viewBox?.baseVal?.width === 0 &&
    o.viewBox?.baseVal?.height === 0 &&
    X(c) &&
    X(u) &&
    o.setAttribute("viewBox", `0 0 ${c} ${u}`),
    l?.aspectRatio
      ? o.setAttribute("preserveAspectRatio", "")
      : o.setAttribute("preserveAspectRatio", "none"),
    o.setAttribute("width", "100%"),
    o.setAttribute("height", "100%"));
}
var bo = class er extends le {
    static supportsConstraints = !0;
    static defaultSVGProps = {
      left: void 0,
      right: void 0,
      top: void 0,
      bottom: void 0,
      style: void 0,
      _constraints: { enabled: !0, aspectRatio: null },
      parentSize: 0,
      rotation: 0,
      visible: !0,
      svg: "",
      shadows: [],
    };
    static defaultProps = { ...le.defaultProps, ...er.defaultSVGProps };
    static frame(e) {
      return ce(e, e.parentSize || 0);
    }
    container = Ae.default.createRef();
    svgElement = null;
    setSVGElement = (e) => {
      ((this.svgElement = e), this.setLayerElement(e));
    };
    previouslyRenderedSVG = "";
    get frame() {
      return ce(this.props, this.props.parentSize || 0);
    }
    unmountedSVG = "";
    componentDidMount() {
      if (this.unmountedSVG) {
        let { svgContentId: e } = this.props,
          n = e ? `svg${e}` : null;
        (q.subscribe(this.unmountedSVG, !e, n), (this.previouslyRenderedSVG = this.unmountedSVG));
      }
      this.props.svgContentId || Zn(this.container, this.props);
    }
    componentWillUnmount() {
      (q.unsubscribe(this.previouslyRenderedSVG),
        (this.unmountedSVG = this.previouslyRenderedSVG),
        (this.previouslyRenderedSVG = ""));
    }
    componentDidUpdate(e) {
      if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
      let { fill: n } = this.props;
      (Ie.isImageObject(n) &&
        Ie.isImageObject(e.fill) &&
        n.src !== e.fill.src &&
        Kt(this.svgElement, "fill", null, !1),
        Zn(this.container, this.props));
    }
    collectLayout(e, n) {
      if (this.props.withExternalLayout) {
        ((n.width = "100%"), (n.height = "100%"), (n.aspectRatio = "inherit"));
        return;
      }
      let r = this.frame,
        { rotation: o, intrinsicWidth: i, intrinsicHeight: s, width: a, height: c } = this.props,
        u = ye.getNumber(o);
      if (
        ((e.opacity = X(this.props.opacity) ? this.props.opacity : 1), b.hasRestrictions() && r)
      ) {
        (Object.assign(e, {
          transform: `translate(${r.x}px, ${r.y}px) rotate(${u.toFixed(4)}deg)`,
          width: `${r.width}px`,
          height: `${r.height}px`,
        }),
          dt(this.props) && (e.position = "absolute"));
        let p = r.width / (i || 1),
          y = r.height / (s || 1);
        n.transformOrigin = "top left";
        let { zoom: R, target: v } = Be;
        if (v === b.export) {
          let E = R > 1 ? R : 1;
          ((n.transform = `scale(${p * E}, ${y * E})`), (n.zoom = 1 / E));
        } else n.transform = `scale(${p}, ${y})`;
        i && s && ((n.width = i), (n.height = s));
        return;
      }
      let { left: l, right: d, top: g, bottom: f } = this.props;
      (Object.assign(e, { left: l, right: d, top: g, bottom: f, width: a, height: c, rotate: u }),
        Object.assign(n, { left: 0, top: 0, bottom: 0, right: 0, position: "absolute" }));
    }
    render() {
      let {
        id: e,
        visible: n,
        style: r,
        fill: o,
        svg: i,
        intrinsicHeight: s,
        intrinsicWidth: a,
        title: c,
        description: u,
        layoutId: l,
        className: d,
        variants: g,
        withExternalLayout: f,
        innerRef: p,
        svgContentId: y,
        height: R,
        opacity: v,
        width: E,
        requiresOverflowVisible: O,
        ...k
      } = this.props;
      if (!f && (!n || !e)) return null;
      let F = e ?? l ?? "svg",
        z = this.frame,
        $ = z || { width: a || 100, height: s || 100 },
        C = { ...r, imageRendering: "pixelated", flexShrink: 0 },
        de = {};
      (this.collectLayout(C, de),
        Yt(this.props, C),
        be(this.props, C),
        le.applyWillChange(this.props, C, !1));
      let h = null;
      if (typeof o == "string" || _e.isColorObject(o)) {
        let P = _e.isColorObject(o) ? o.initialValue || _e.toRgbString(o) : o;
        ((C.fill = P), (C.color = P));
      } else if (gt.isLinearGradient(o)) {
        let P = o,
          U = `${encodeURI(e || "")}g${gt.hash(P)}`;
        C.fill = `url(#${U})`;
        let { stops: fe, x1: Y, x2: Ee, y1: rt, y2: pe } = gn(P, F);
        h = (0, I.jsx)("svg", {
          ref: this.setSVGElement,
          width: "100%",
          height: "100%",
          style: { position: "absolute" },
          role: "presentation",
          children: (0, I.jsx)("linearGradient", {
            id: U,
            x1: Y,
            x2: Ee,
            y1: rt,
            y2: pe,
            children: fe.map((ke, ee) =>
              (0, I.jsx)(
                "stop",
                { offset: ke.position, stopColor: ke.color, stopOpacity: ke.alpha },
                ee
              )
            ),
          }),
        });
      } else if (yt.isRadialGradient(o)) {
        let P = o,
          U = `${encodeURI(e || "")}g${yt.hash(P)}`;
        C.fill = `url(#${U})`;
        let fe = yn(P, F);
        h = (0, I.jsx)("svg", {
          ref: this.setSVGElement,
          width: "100%",
          height: "100%",
          style: { position: "absolute" },
          role: "presentation",
          children: (0, I.jsx)("radialGradient", {
            id: U,
            cy: P.centerAnchorY,
            cx: P.centerAnchorX,
            r: P.widthFactor,
            children: fe.stops.map((Y, Ee) =>
              (0, I.jsx)(
                "stop",
                { offset: Y.position, stopColor: Y.color, stopOpacity: Y.alpha },
                Ee
              )
            ),
          }),
        });
      } else if (Ie.isImageObject(o)) {
        let P = In(o, $, F);
        P &&
          ((C.fill = `url(#${P.id})`),
          (h = (0, I.jsx)("svg", {
            ref: this.setSVGElement,
            width: "100%",
            height: "100%",
            style: { position: "absolute" },
            role: "presentation",
            children: (0, I.jsx)("defs", { children: (0, I.jsx)(On, { ...P }) }),
          })));
      }
      let Q = { "data-framer-component-type": "SVG" },
        A = !z;
      Object.assign(Q, Re(A ? this.props.center : void 0, this.props.style));
      let Z =
          !O &&
          !h &&
          !C.fill &&
          !C.background &&
          !C.backgroundImage &&
          i.length < mo &&
          !go(i) &&
          !yo(i),
        oe = null;
      if (Z)
        ((C.backgroundSize = "100% 100%"),
          (C.backgroundImage = $t(i)),
          q.unsubscribe(this.previouslyRenderedSVG),
          (this.previouslyRenderedSVG = ""));
      else {
        let P = y ? `svg${y}` : null,
          U = q.subscribe(i, !y, P, O);
        (q.unsubscribe(this.previouslyRenderedSVG),
          (this.previouslyRenderedSVG = i),
          ho(C) && (C.overflow = "hidden"),
          (oe = (0, I.jsxs)(I.Fragment, {
            children: [
              h,
              (0, I.jsx)(
                "div",
                {
                  className: "svgContainer",
                  style: de,
                  ref: this.container,
                  dangerouslySetInnerHTML: { __html: U },
                },
                Ie.isImageObject(o) ? o.src : ""
              ),
            ],
          })));
      }
      let W = Ue(this.props.as),
        { href: tt, target: Ne, rel: nt, onClick: He, onTap: ze } = this.props,
        $e = c || u;
      return (0, I.jsx)(W, {
        ...Q,
        ...Te(B(k)),
        layoutId: l,
        transformTemplate: A ? Ce(this.props.center) : void 0,
        id: e,
        ref: p,
        style: C,
        className: d,
        variants: g,
        tabIndex: this.props.tabIndex,
        role: $e ? "img" : void 0,
        "aria-label": c,
        "aria-description": u,
        "aria-hidden": $e ? void 0 : "true",
        onTap: ze,
        onClick: He,
        href: tt,
        target: Ne,
        rel: nt,
        children: oe,
      });
    }
  },
  Bs = Se(po);
var _ = m(V(), 1);
var Et = m(V(), 1);
function tr(t = [], e = 5e3) {
  let n = t.filter((i) => !Le.fontStore.isSelectorLoaded(i)),
    [r, o] = Et.default.useState(n.length ? "loading" : "done");
  return (
    Et.default.useEffect(() => {
      if (!n.length) return;
      o("loading");
      let i = setTimeout(() => {
        o("timeout");
      }, e);
      Le.fontStore.loadFonts(n).then(() => {
        (clearTimeout(i), o("done"));
      });
    }, [t.join(", "), n.join(", ")]),
    r
  );
}
var Xe = m(S(), 1),
  So = _.default.forwardRef(function (e, n) {
    let r = he(),
      o = te(e),
      i = (0, _.useRef)(null),
      s = n ?? i,
      { navigate: a, getRoute: c } = hn(),
      u = bn();
    En(e.preload ?? []);
    let l = xn(),
      d = Rn(e.__link),
      g = tr(e.fonts);
    xe(e, s);
    let { fonts: f, __fromCanvasComponent: p } = e,
      y = (0, _.useRef)([]),
      R = !Pn(y.current ?? [], f ?? []);
    ((y.current = f),
      (0, _.useEffect)(() => {
        !R ||
          !f ||
          Le.fontStore.loadFonts(f).then(({ newlyLoadedFontCount: k }) => {
            !p || !s.current || b.current() !== b.canvas || (k !== 0 && Zt(s.current));
          });
      }, [f]));
    let v = Sn(),
      E = _.default.useCallback(
        (k) => {
          let F = kn(k.target, s.current);
          if (Nt(k) || !a || !F) return;
          ln(a, F, v) && k.preventDefault();
        },
        [a, v, s]
      );
    (0, _.useEffect)(() => {
      let k = s.current;
      if (k) return (k.addEventListener("click", E), () => k.removeEventListener("click", E));
    }, [E]);
    let O = _.default.useMemo(
      () => (!e.rawHTML || l || !c || !u ? e.rawHTML : Cn(e.rawHTML, c, u, v)),
      [e.rawHTML, l, c, u, v]
    );
    return (0, Xe.jsx)(Ro, {
      ...e,
      innerRef: s,
      layoutId: o,
      parentSize: r,
      fontLoadStatus: g,
      rawHTML: O,
      matchesCurrentRoute: d,
    });
  }),
  Ro = class nr extends le {
    static supportsConstraints = !0;
    static defaultTextProps = {
      opacity: void 0,
      left: void 0,
      right: void 0,
      top: void 0,
      bottom: void 0,
      _constraints: { enabled: !0, aspectRatio: null },
      rotation: 0,
      visible: !0,
      alignment: void 0,
      verticalAlignment: "top",
      shadows: [],
      font: "16px Arial",
    };
    static defaultProps = {
      ...le.defaultProps,
      ...nr.defaultTextProps,
      isEditable: !1,
      environment: b.current,
      withExternalLayout: !1,
      fontLoadStatus: "loading",
    };
    editorText;
    get frame() {
      return ce(this.props, this.props.parentSize || 0, !1);
    }
    getOverrideText() {
      let { _forwardedOverrideId: e, _forwardedOverrides: n, id: r } = this.props,
        o = e ?? r;
      if (o && n) {
        let i = n[o];
        if (D(i)) return i;
      }
    }
    render() {
      return (0, Xe.jsx)(Ye.Consumer, { children: this.renderMain });
    }
    collectLayout(e, n) {
      if (this.props.withExternalLayout) return;
      let r = this.frame,
        {
          rotation: o,
          autoSize: i,
          positionSticky: s,
          positionStickyTop: a,
          positionStickyRight: c,
          positionStickyBottom: u,
          positionStickyLeft: l,
          width: d,
          height: g,
          _usesDOMRect: f,
          positionFixed: p,
          positionAbsolute: y,
        } = this.props,
        R = ye.getNumber(o);
      if (r && !(f && (d === "auto" || g === "auto")) && b.hasRestrictions())
        Object.assign(e, {
          transform: `translate(${r.x}px, ${r.y}px) rotate(${R.toFixed(4)}deg)`,
          width: i ? "auto" : `${r.width}px`,
          minWidth: `${r.width}px`,
          height: `${r.height}px`,
        });
      else {
        let { left: O, right: k, top: F, bottom: z } = this.props,
          $,
          C;
        (i
          ? (($ = "auto"), (C = "auto"))
          : ((!X(O) || !X(k)) && ($ = d), (!X(F) || !X(z)) && (C = g)),
          Object.assign(e, {
            left: O,
            right: k,
            top: F,
            bottom: z,
            width: $,
            height: C,
            rotate: R,
          }));
      }
      let E = We();
      s
        ? (!E || n) &&
          ((e.position = "sticky"),
          (e.willChange = "transform"),
          (e.top = a),
          (e.right = c),
          (e.bottom = u),
          (e.left = l))
        : b.current() === b.canvas && (p || y) && (e.position = "absolute");
    }
    setElement = (e) => {
      (this.props.innerRef && (this.props.innerRef.current = e), this.setLayerElement(e));
    };
    get transformTemplate() {
      let { _usesDOMRect: e, widthType: n, heightType: r, __fromCanvasComponent: o } = this.props;
      if (this.props.transformTemplate) return this.props.transformTemplate;
      let i = this.frame,
        s = e && (ut(n) || ut(r));
      if (!i || !b.hasRestrictions() || o || s) return Ce(this.props.center);
    }
    renderMain = (e) => {
      let {
        font: n,
        visible: r,
        alignment: o,
        opacity: i,
        id: s,
        layoutId: a,
        className: c,
        transition: u,
        variants: l,
        name: d,
        __fromCanvasComponent: g,
        _initialStyle: f,
        widthType: p,
        heightType: y,
        _usesDOMRect: R,
        autoSize: v,
        style: E,
        fontLoadStatus: O,
        matchesCurrentRoute: k,
        preload: F,
        tabIndex: z,
        ...$
      } = this.props;
      if (!r) return null;
      let C = this.props.isEditable && this.props.environment() === b.canvas,
        h = {
          outline: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: Do(this.props.verticalAlignment),
          opacity: C ? 0 : i,
          flexShrink: 0,
        };
      if (f) for (let W in f) W.startsWith("--framer") && (B(h)[W] = B(f)[W]);
      let Q = {
        "data-framer-component-type": "Text",
        "data-framer-name": $["data-framer-name"] ?? d,
      };
      (v && (B(Q)["data-framer-component-text-autosized"] = "true"),
        this.collectLayout(h, e),
        be(this.props, h),
        je(this.props, h),
        (h.opacity === 1 || h.opacity === void 0) && delete h.opacity);
      let A = this.props.rawHTML,
        Z = this.getOverrideText() || this.props.text;
      (D(Z) && (A ? (A = Mo(A, Z)) : (A = `<p style="font: ${n}">${Z}</p>`)),
        this.props.style && Object.assign(h, this.props.style));
      let oe = this.transformTemplate;
      if ((Object.assign(Q, Re(oe ? this.props.center : void 0, this.props.style)), A)) {
        ((h.lineHeight = "1px"),
          (h.fontSize = "0px"),
          b.current() === b.canvas && O === "loading" && (h.visibility = "hidden"),
          b.current() === b.canvas &&
            O === "timeout" &&
            (h.backgroundColor = "rgba(255, 0, 0, 0.3)"),
          Object.assign(h, E),
          o && (B(h)["--framer-text-alignment"] = o));
        let W = Vo(z);
        return (0, Xe.jsx)(De.div, {
          layoutId: a,
          id: s,
          ...W,
          ...Q,
          ...Te(B($)),
          style: h,
          transformTemplate: oe,
          dangerouslySetInnerHTML: { __html: A },
          "data-center": this.props.center,
          className: Oe(c, k && "isCurrent"),
          transition: u,
          variants: l,
          ref: this.setElement,
        });
      }
    };
  },
  Ea = Se(So),
  Co = "(?:<a[^>]*>)?",
  xo = "(?:</a>)?",
  To = "<[^>]+>",
  wo = "</[^>]+>",
  vo = "<(?:div|span)[^>]*>",
  Eo = "</(?:div|span)>",
  ko = "<[^>]+>",
  Po = "</[^>]+>",
  Lo = new RegExp(`^(${Co}${To}${vo}${ko}).*?(${Po}).*?(${Eo}${wo}${xo})$`, "su");
function Mo(t, e) {
  return t.replace(Lo, (n, r, o, i) => r + e + o + "<br>" + i);
}
function Do(t) {
  switch (t) {
    case "top":
      return "flex-start";
    case "center":
      return "center";
    case "bottom":
      return "flex-end";
  }
}
function Vo(t) {
  return t === void 0 ? {} : { tabIndex: t };
}
var H = m(V(), 1),
  ve = m(S(), 1),
  rr = H.default.memo(function ({
    trackCount: e,
    rowGap: n,
    parentIsDataRepeater: r = !1,
    itemsOrder: o,
    children: i,
  }) {
    let s = Fo(i, r);
    o?.length && (s = Oo(s, o));
    let a = Ao(e, s),
      c = Go(n);
    return a.map((u, l) => (0, ve.jsx)("div", { style: c, children: u }, No(l)));
  });
function Io(t) {
  return H.default.isValidElement(t) ? t.props["data-framer-order-id"] : void 0;
}
function Oo(t, e) {
  let n = new Map(),
    r = [],
    o = new Set(e);
  for (let s of t) {
    let a = Io(s);
    a && o.has(a) ? n.set(a, s) : r.push(s);
  }
  let i = [];
  for (let s of e) {
    let a = n.get(s);
    a && i.push(a);
  }
  return [...i, ...r];
}
function Fo(t, e) {
  let n = H.default.Children.toArray(t);
  return e
    ? n.flatMap((r) =>
        H.default.isValidElement(r) && r.type === H.default.Fragment
          ? H.default.Children.toArray(r.props.children)
          : r
      )
    : n;
}
function Ao(t, e) {
  let n = Array.from({ length: t }, () => []);
  return (
    e.forEach((r, o) => {
      let i = Ho(t, o);
      n[i]?.push(r);
    }),
    n
  );
}
function Go(t) {
  return { display: "flex", flexDirection: "column", rowGap: t, width: "100%" };
}
function No(t) {
  return `masonry-stack-${t}`;
}
function Ho(t, e) {
  return t <= 0 ? 0 : e % t;
}
var Pa = (t) =>
  (0, H.forwardRef)(function (
    {
      columnMasonryLayoutEnabled: n,
      trackCount: r = 1,
      rowGap: o,
      parentIsDataRepeater: i,
      itemsOrder: s,
      children: a,
      style: c,
      ...u
    },
    l
  ) {
    if (!n) return (0, ve.jsx)(t, { ref: l, style: c, ...u, children: a });
    let d = { ...c, gridTemplateColumns: `repeat(${r}, 1fr)` },
      g = { trackCount: r, rowGap: o, parentIsDataRepeater: i, itemsOrder: s },
      f =
        typeof a == "function"
          ? (...p) => {
              let y = a(...p),
                R =
                  H.default.isValidElement(y) && y.type === H.default.Fragment
                    ? y.props.children
                    : y;
              return (0, ve.jsx)(rr, { ...g, children: R });
            }
          : (0, ve.jsx)(rr, { ...g, children: a });
    return (0, ve.jsx)(t, { ref: l, style: d, ...u, children: f });
  });
var or = m(V(), 1);
var ir = m(S(), 1),
  Da = (t) =>
    or.default.forwardRef((e, n) => {
      let r = zo(e);
      return (0, ir.jsx)(t, { ...r, ref: n });
    });
function zo(t) {
  let e = te(t),
    { layoutIdKey: n, duplicatedFrom: r, ...o } = t;
  return { layoutId: e, ...o };
}
var sr = m(V(), 1);
var j = m(S(), 1);
function Fa({
  title: t = "",
  description: e = "Click and drag the connector to any frame on the canvas \u2192",
  children: n,
  size: r,
  hide: o,
  insideUserCodeComponent: i = !1,
  position: s = "absolute",
}) {
  let { target: a } = Be,
    c = sr.default.Children.count(n);
  return i && c === 0
    ? (0, j.jsx)(ht, { ...r, "data-name": "placeholder" })
    : a !== b.canvas || o || c !== 0
      ? null
      : (0, j.jsx)(
          ht,
          {
            className: "framerInternalUI-canvasPlaceholder",
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            style: { position: s, ...r },
            children: (0, j.jsx)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                lineHeight: "1.4",
                height: "100%",
                width: "100%",
              },
              children: (0, j.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  width: "100%",
                  WebkitMaskImage: `linear-gradient(90deg, black, black calc(100% - 12px * ${$o}), transparent)`,
                },
                children: [(0, j.jsx)(Bo, { children: t }), (0, j.jsx)(_o, { children: e })],
              }),
            }),
          },
          "empty-state"
        );
}
var $o = "var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)";
function Bo({ children: t }) {
  return (0, j.jsx)("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      textAlign: "center",
      flexGrow: 1,
      flexShrink: 0,
      fontWeight: 600,
      marginBottom: "5px",
    },
    children: t,
  });
}
function _o({ children: t }) {
  return (0, j.jsx)("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      textAlign: "center",
      flexGrow: 1,
      flexShrink: 0,
      fontWeight: 400,
      maxWidth: "200px",
    },
    children: t,
  });
}
var Qe = m(V(), 1);
var Je = m(V(), 1);
var Pt = m(S(), 1);
function jo() {
  return (0, Pt.jsx)("div", {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: "<!-- Code boundary fallback rendered -->" },
  });
}
var kt = (0, Pt.jsx)(jo, {});
function ar(t, e) {
  if (!Me || Math.random() > 0.01) return;
  let n = t instanceof Error && typeof t.stack == "string" ? t.stack : null,
    r = e?.componentStack;
  wn("published_site_load_recoverable_error", {
    message: String(t),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function cr(...t) {
  console.error(...t);
}
function lr() {
  return b.current() !== b.canvas;
}
var Ge = m(S(), 1);
function ur({ getErrorMessage: t, fallback: e, children: n }) {
  return lr()
    ? (0, Ge.jsx)(Wo, {
        fallback: e,
        children: (0, Ge.jsx)(Lt, { fallback: e, getErrorMessage: t, children: n }),
      })
    : n;
}
var Lt = class extends Je.Component {
  state = { hasError: !1 };
  static getDerivedStateFromError() {
    return { hasError: !0 };
  }
  componentDidCatch(e, n) {
    (cr(this.props.getErrorMessage(), n?.componentStack), ar(e, n));
  }
  render() {
    let { children: e, fallback: n = kt } = this.props,
      { hasError: r } = this.state;
    return r ? n : e;
  }
};
function Wo({ children: t, fallback: e = kt }) {
  return typeof window > "u"
    ? (0, Ge.jsx)(Je.Suspense, { fallback: e, children: t })
    : (0, Ge.jsx)(Vn, { children: t });
}
var qe = m(S(), 1);
function Uo(t, e, n) {
  let r = se(t) ? t(e, n) : void 0;
  return L(r) ? r : {};
}
function dr(t, e, n, r) {
  let o = we(() => ({}));
  if (!n && !r) return { inputs: t, refs: o };
  let i = { ...t };
  for (let s of n ?? []) i[s] = e;
  for (let [s, a] of Object.entries(r ?? {})) i[s] = o[a] ??= Qe.default.createRef();
  return { inputs: i, refs: o };
}
function Yo({ hook: t, inputs: e, ownerRef: n, ownerRefInputs: r, refInputs: o, children: i }) {
  let s = Qe.default.useRef(null),
    a = n ?? s,
    c = dr(e, a, r, o);
  return i(Uo(t, c.inputs, a), a, c.refs);
}
function Ko({ inputs: t, ownerRef: e, ownerRefInputs: n, refInputs: r, children: o }) {
  let i = Qe.default.useRef(null),
    s = e ?? i;
  return o({}, s, dr(t, s, n, r).refs);
}
function ec({ scopeId: t, nodeId: e, ...n }) {
  return (0, qe.jsx)(ur, {
    getErrorMessage: () => An("hook", t, e),
    fallback: (0, qe.jsx)(Ko, {
      ownerRef: n.ownerRef,
      inputs: n.inputs,
      ownerRefInputs: n.ownerRefInputs,
      refInputs: n.refInputs,
      children: n.children,
    }),
    children: (0, qe.jsx)(Yo, { ...n }),
  });
}
function rc(t) {
  let e = [];
  for (let { id: n } of Xo(t)) n !== Tn && e.push(n);
  return e;
}
function* Xo(t) {
  let e = t;
  for (; e;) (yield e, (e = e.fallback));
}
var re = m(V(), 1);
var fr = new Map();
function Jo(t, e, n) {
  let o = [n, { numeric: e, style: t }],
    i = JSON.stringify(o),
    s = fr.get(i);
  if (s) return s;
  let a = new Intl.RelativeTimeFormat(...o);
  return (fr.set(i, a), a);
}
function yr(t, e, n, r, o, i, s) {
  let a = Qo(t, e, n),
    c = oi(t, e, a),
    u = Jo(r, o, s).format(c, a);
  return i ? qo(u) : u;
}
function qo(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Qo(t, e, n) {
  if (n !== "auto") return n;
  let r = hr(t, e);
  if (Math.abs(r) <= 7) return "day";
  let o = br(t, e);
  if (Math.abs(o) <= 4) return "week";
  let i = Sr(t, e);
  return Math.abs(i) <= 12 ? "month" : "year";
}
var Zo = 1e3,
  ei = 6e4,
  ti = 36e5,
  ni = 864e5,
  ri = 6048e5;
function oi(t, e, n) {
  let r = t.getTime() - e.getTime();
  switch (n) {
    case "second":
      return Math.trunc(r / Zo);
    case "minute":
      return Math.trunc(r / ei);
    case "hour":
      return Math.trunc(r / ti);
    case "day":
      return hr(t, e);
    case "week":
      return br(t, e);
    case "month":
      return Sr(t, e);
    case "quarter":
      return ii(t, e);
    case "year":
      return si(t, e);
  }
  let o = n;
}
function pr(t) {
  let e = new Date(t);
  return (e.setUTCHours(0, 0, 0, 0), e);
}
function hr(t, e) {
  let n = pr(t).getTime(),
    r = pr(e).getTime();
  return Math.round((n - r) / ni);
}
function mr(t) {
  let e = new Date(t),
    n = e.getUTCDay(),
    r = (n < 1 ? 7 : 0) + n - 1;
  return (e.setUTCDate(e.getUTCDate() - r), e.setUTCHours(0, 0, 0, 0), e);
}
function br(t, e) {
  let n = mr(t).getTime(),
    r = mr(e).getTime();
  return Math.round((n - r) / ri);
}
function Sr(t, e) {
  let n = t.getUTCFullYear() - e.getUTCFullYear(),
    r = t.getUTCMonth() - e.getUTCMonth();
  return n * 12 + r;
}
function gr(t) {
  let e = t.getUTCMonth();
  return Math.trunc(e / 3);
}
function ii(t, e) {
  let n = t.getUTCFullYear() - e.getUTCFullYear(),
    r = gr(t) - gr(e);
  return n * 4 + r;
}
function si(t, e) {
  return t.getUTCFullYear() - e.getUTCFullYear();
}
var Ze = m(S(), 1),
  lc = (0, re.memo)(function ({
    date: e,
    dateFormat: n = "auto",
    dateStyle: r = "long",
    dateNumeric: o = "auto",
    dateCapitalize: i = !1,
    locale: s,
    ...a
  }) {
    let c = vn(),
      u = s || c,
      l = e ? new Date(e) : null,
      [d, g] = (0, re.useState)(Rr),
      f = n === "second" ? 1e3 : 6e4;
    if (
      ((0, re.useEffect)(() => {
        let v = setInterval(() => {
          (0, re.startTransition)(() => {
            g(Rr);
          });
        }, f);
        return () => {
          clearInterval(v);
        };
      }, [f]),
      !Ht(l))
    )
      return null;
    let p = l.toLocaleString(u, {
        timeZone: "UTC",
        dateStyle: "long",
        timeStyle: n === "second" ? "medium" : n === "minute" || n === "hour" ? "short" : void 0,
      }),
      y = yr(l, d, n, r, o, i, u),
      R = l.toISOString();
    return (0, Ze.jsxs)("time", {
      suppressHydrationWarning: !0,
      dateTime: R,
      title: p,
      ...a,
      children: [
        Me ? y : p,
        Me
          ? null
          : (0, Ze.jsx)("script", {
              "data-relative-date-script": "inline",
              dangerouslySetInnerHTML: { __html: ai(l, n, r, o, i, u) },
            }),
      ],
    });
  });
function Rr() {
  let t = new Date();
  return new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
}
function ai(t, e, n, r, o, i) {
  let s = t.getTime(),
    a = JSON.stringify(e),
    c = JSON.stringify(n),
    u = JSON.stringify(r),
    l = JSON.stringify(o),
    d = JSON.stringify(i);
  return `document.currentScript.parentElement.textContent = window.__framer_formatRelativeDate(new Date(${s}), new Date(), ${a}, ${c}, ${u}, ${l}, ${d})`;
}
var Cr = m(V(), 1);
function yc() {
  return { selectorCache: new Map(), breakpointCache: new Map() };
}
function xr(t, e) {
  let n = e.get(t) ?? JSON.parse(t);
  return (e.set(t, n), n);
}
function ci(t, e, n) {
  return e ? (t ? (xr(t, n)[e] ?? []) : []) : [];
}
function hc(t, e) {
  if (!t) return [];
  let n = xr(t, e.selectorCache),
    r = new Set(Object.values(n).flat());
  return Array.from(r);
}
function li(t, e) {
  if (!t) return;
  let n = e.get(t) ?? JSON.parse(t);
  if (on(n)) return (e.set(t, n), n);
}
function bc(t, e, n, r) {
  let o = t.componentForIdentifier(e)?.annotations,
    i = o?.framerBreakpoints,
    s = o?.framerDefaultVariant,
    a = o?.framerHitTargets;
  return (0, Cr.useMemo)(() => ui(i, s, a, n, r), [i, a, s, n, r]);
}
function ui(t, e, n, r, o) {
  if (r === void 0) return;
  let i = li(t, o.breakpointCache),
    s = rn(i, r) ?? e;
  if (s)
    return {
      activeVariant: s,
      selectors: ci(n, s, o.selectorCache),
      className: i?.[s]?.canvasClassName,
      minHeight: i?.[s]?.minHeight ?? 1e3,
      rootFontSize: i?.[s]?.rootFontSize ?? sn,
    };
}
var Er = m(V(), 1);
var T = Symbol("invalid"),
  Tr = fn("sanitize-control-values");
function kr(t) {
  return (
    t.type === "fusednumber" ||
    t.type === "segmentedenum" ||
    t.type === "image" ||
    t.type === "componentinstance"
  );
}
function Pr(t) {
  return t == null || D(t) || M(t) || lt(t)
    ? !0
    : me(t)
      ? t.every(Pr)
      : L(t) && t.$$typeof === Symbol.for("react.portal")
        ? !0
        : Er.default.isValidElement(t);
}
function di(t) {
  return se(t)
    ? !0
    : L(t)
      ? t.$$typeof === Symbol.for("react.forward_ref") ||
        t.$$typeof === Symbol.for("react.memo") ||
        t.$$typeof === Symbol.for("react.lazy")
      : !1;
}
function fi(t, e) {
  return (M(e.min) && (t = Math.max(t, e.min)), M(e.max) && (t = Math.min(t, e.max)), t);
}
function pi(t, e) {
  if (!me(e)) return T;
  let n = t.control ?? t.propertyControl;
  if (!L(n)) return T;
  let r = e;
  if (kr(n)) return r;
  for (let o = 0; o < r.length; o++) {
    let i = r[o];
    if (i == null) continue;
    let s = et(n, i);
    if (s === T) return T;
    Object.is(s, i) || (r === e && (r = [...e]), (r[o] = s));
  }
  return r;
}
function et(t, e) {
  if (e === null && "optional" in t && t.optional === !0) return null;
  switch (t.type) {
    case "boolean":
      return lt(e) ? e : T;
    case "number":
      return typeof e == "number" && !Number.isNaN(e) ? e : T;
    case "string":
    case "boxshadow":
    case "dimension":
    case "color":
    case "date":
    case "link":
    case "cursor":
    case "customcursor":
    case "file":
    case "pagescope":
    case "trackingid":
    case "collectionreference":
      return D(e) ? e : T;
    case "padding":
    case "borderradius":
    case "gap":
      return D(e) ? e : M(e) ? `${e}px` : T;
    case "enum":
      return me(t.options) && t.options.includes(e) ? e : T;
    case "sharedtype":
      return !("definition" in t) || !an(t.definition) ? T : (t.definition.getValidValue(e) ?? T);
    case "responsiveimage":
      return D(e) ? { src: e } : L(e) && D(e.src) ? e : T;
    case "transition":
      return e === null || L(e) ? e : T;
    case "font":
    case "border":
    case "scrollsectionref":
    case "ref":
      return L(e) ? e : T;
    case "location":
      return L(e) && L(e.coordinate) && M(e.coordinate.latitude) && M(e.coordinate.longitude)
        ? e
        : T;
    case "linkrelvalues":
    case "multicollectionreference":
      return me(e) && e.every(D) ? e : T;
    case "array":
      return pi(t, e);
    case "object":
      return !L(e) || !L(t.controls) ? T : Mr(e, t.controls);
    case "eventhandler":
    case "changehandler":
      return se(e) ? e : T;
    case "richtext":
    case "slot":
      return Pr(e) ? e : T;
    case "vectorsetitem":
      return di(e) ? e : T;
    case "motionvalue":
      return bt(t, e) || (Wt(e) && bt(t, e.get())) ? e : T;
    default:
      return e;
  }
}
var wr = new WeakMap();
function Lr(t, e, n) {
  let r = n === void 0 ? void 0 : null;
  try {
    if (kr(t)) return e;
    if (e === void 0 && "optional" in t && t.optional === !0) return;
    let o = e === void 0 ? T : et(t, e);
    if (o !== T) return o;
    if (e === void 0) return vr(t, e, n, r);
    Tr.debug(`Using a fallback for a ${typeof e} value of a ${t.type} control`);
    let i = wr.get(t);
    if (i && Object.is(i.reactDefault, n)) return i.value;
    let s = vr(t, e, n, r);
    return (wr.set(t, { reactDefault: n, value: s }), s);
  } catch (o) {
    return (Tr.warn(`Could not check a value against its ${t.type} control`, o), r);
  }
}
function vr(t, e, n, r) {
  if ("defaultValue" in t && t.defaultValue !== void 0) {
    let o = et(t, t.defaultValue);
    if (o !== T) return o;
  }
  if (n !== void 0) {
    let o = et(t, n);
    if (o !== T) return o;
  }
  if ("optional" in t && t.optional === !0) return r;
  switch (t.type) {
    case "motionvalue":
      return un(t, void 0);
    case "eventhandler":
    case "changehandler":
      return e === void 0 && n === void 0 ? void 0 : zt;
    case "object":
      return L(t.controls) ? mi(t.controls) : r;
    case "array":
    case "slot":
      return [];
    case "enum":
      return !me(t.options) || t.options.length === 0 ? r : t.options[0];
    case "boolean":
      return !0;
    case "number":
      return fi(0, t);
    case "string":
    case "richtext":
    case "boxshadow":
      return "";
    case "dimension":
      return "0";
    case "color":
      return "#09F";
    case "cursor":
      return "default";
    case "padding":
    case "borderradius":
    case "gap":
      return "0px";
    default:
      return r;
  }
}
function mi(t) {
  let e = {};
  for (let n in t) {
    let r = t[n];
    if (!L(r)) continue;
    let o = Lr(r, void 0);
    o !== void 0 && (e[n] = o);
  }
  return e;
}
function Mr(t, e, n) {
  let r;
  for (let o in e) {
    let i = e[o];
    if (!L(i)) continue;
    let s = t[o],
      a = n?.[o],
      c = s === void 0 ? a : s;
    if (c === void 0) continue;
    let u = Lr(i, c, a);
    (s === void 0 && Object.is(u, a)) || Object.is(u, s) || ((r ??= { ...t }), (r[o] = u));
  }
  return r ?? t;
}
function Dr(t, e, n) {
  return L(e) ? Mr(t, e, n) : t;
}
function Vc(t, e, n) {
  if (!nn.isOn("sanitizeCodeComponentControlValues") || mn(n)) return e;
  let r = cn(t);
  return Dr(e, r, t.defaultProps);
}
var Vr = m(S(), 1);
function Oc() {
  return (0, Vr.jsx)("div", {
    style: {
      padding: "12px 16px",
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: "solid",
      borderColor: "rgba(149, 149, 149, 0.15)",
      backgroundColor: "rgba(149, 149, 149, 0.1)",
      fontSize: 12,
      color: "#a5a5a5",
    },
    children: "Code component disabled",
  });
}
function Nc(t, e) {
  let n = "Unknown error";
  (e !== void 0 && (n = e instanceof Error ? e.message : "" + e),
    t && "error" in t && (n = t.error));
  let r = gi(t),
    o = /^Unable to resolve specifier '(?<specifier>[^']*)'/u.exec(n);
  return (
    o?.groups?.specifier &&
      ((n = `Unable to resolve '${o.groups.specifier}'
You may need to reload your project`),
      (r = void 0)),
    { message: n, title: r }
  );
}
var Mt = "Error";
function gi(t) {
  if (!t) return Mt;
  let { identifier: e, file: n, name: r } = t,
    o = tn(e);
  return yi(o, n, r);
}
function yi(t, e, n) {
  return en(t) ? (t.type === "codeFile" ? `Error in ${hi(e)}` : n ? `Error in ${n}` : Mt) : Mt;
}
function hi(t) {
  return t.startsWith("./") ? t.replace("./", "") : t;
}
export {
  Ci as a,
  Nn as b,
  ki as c,
  Ar as d,
  Pi as e,
  Oc as f,
  jn as g,
  ss as h,
  oo as i,
  Kn as j,
  fs as k,
  q as l,
  Bs as m,
  Ea as n,
  Ho as o,
  Pa as p,
  yc as q,
  hc as r,
  bc as s,
  ui as t,
  Da as u,
  Nc as v,
  Fa as w,
  ar as x,
  cr as y,
  lr as z,
  ur as A,
  Uo as B,
  ec as C,
  rc as D,
  lc as E,
  Dr as F,
  Vc as G,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-PSQ7FS2W.mjs.map
