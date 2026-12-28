import { a as Eo } from "./chunk-UU4ORA4H.mjs";
import { a as Po } from "./chunk-4J3U53I2.mjs";
import { b as So, f as yo } from "./chunk-4MEBCNMU.mjs";
import { a as Bt } from "./chunk-BU5JPNVS.mjs";
import {
  a as so,
  b as O,
  c as io,
  d as uo,
  e as lo,
  f as co,
  g as fo,
  h as Rt,
  i as Oe,
  j as ye,
  k as $o,
  l as Pe,
  m as po,
  n as mo,
  o as Pa,
  p as Ea,
  q as Ta,
  r as se,
  s as Ra,
  t as Ee,
  v as bo,
  w as xo,
  x as Ft,
} from "./chunk-7QGUD5RV.mjs";
import { b as no } from "./chunk-FIJLBKPU.mjs";
import { Ua as Sa } from "./chunk-3GZKYRCF.mjs";
import { a as Do } from "./chunk-RDE44P4R.mjs";
import { j as ho } from "./chunk-QNW6ED2Z.mjs";
import { a as go } from "./chunk-DQD3G6GQ.mjs";
import { a as Co } from "./chunk-HQMZV6DP.mjs";
import { b as Fa } from "./chunk-MLLVM74B.mjs";
import { a as vo } from "./chunk-PWRZTSCR.mjs";
import { a as Me } from "./chunk-QD6AFLKE.mjs";
import { e as ya } from "./chunk-2VCLZHP2.mjs";
import { a as oo } from "./chunk-QFU6OGL3.mjs";
import { b as ro } from "./chunk-UF2F6AK6.mjs";
import { a as Fn } from "./chunk-LUZ6ND5K.mjs";
import { a as ao } from "./chunk-2FCXHKEL.mjs";
import { a as P } from "./chunk-SWYZG2NI.mjs";
import { b as nt } from "./chunk-4JY5UMT2.mjs";
import { e as y } from "./chunk-WLHSDIGQ.mjs";
var Tt = y(P(), 1);
var Te = y(P(), 1),
  Is = (0, Te.createContext)(null),
  Ms = (0, Te.createContext)(null),
  Os = (0, Te.createContext)(null),
  Ns = (0, Te.createContext)(null),
  Vs = (0, Te.createContext)(null),
  wt = (0, Te.createContext)({});
var To = y(P(), 1),
  j = typeof document < "u" ? To.default.useLayoutEffect : () => {};
var Lt = y(P(), 1);
function z(e) {
  let t = (0, Lt.useRef)(null);
  return (
    j(() => {
      t.current = e;
    }, [e]),
    (0, Lt.useCallback)((...a) => {
      let r = t.current;
      return r?.(...a);
    }, [])
  );
}
var kt = y(P(), 1);
function Ro(e) {
  let [t, a] = (0, kt.useState)(e),
    r = (0, kt.useRef)(null),
    o = z(() => {
      if (!r.current) return;
      let s = r.current.next();
      if (s.done) {
        r.current = null;
        return;
      }
      t === s.value ? o() : a(s.value);
    });
  j(() => {
    r.current && o();
  });
  let n = z((s) => {
    ((r.current = s(t)), o());
  });
  return [t, n];
}
var ie = y(P(), 1);
var H = y(P(), 1),
  At = { prefix: String(Math.round(Math.random() * 1e10)), current: 0 },
  Fo = H.default.createContext(At),
  Bn = H.default.createContext(!1);
var wn = !!(typeof window < "u" && window.document && window.document.createElement),
  Ba = new WeakMap();
function Ln(e = !1) {
  let t = (0, H.useContext)(Fo),
    a = (0, H.useRef)(null);
  if (a.current === null && !e) {
    var r, o;
    let n =
      (o = H.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) === null ||
      o === void 0 ||
      (r = o.ReactCurrentOwner) === null ||
      r === void 0
        ? void 0
        : r.current;
    if (n) {
      let s = Ba.get(n);
      s == null
        ? Ba.set(n, { id: t.current, state: n.memoizedState })
        : n.memoizedState !== s.state && ((t.current = s.id), Ba.delete(n));
    }
    a.current = ++t.current;
  }
  return a.current;
}
function kn(e) {
  let t = (0, H.useContext)(Fo),
    a = Ln(!!e),
    r = `react-aria${t.prefix}`;
  return e || `${r}-${a}`;
}
function An(e) {
  let t = H.default.useId(),
    [a] = (0, H.useState)(It()),
    r = a ? "react-aria" : `react-aria${At.prefix}`;
  return e || `${r}-${t}`;
}
var wa = typeof H.default.useId == "function" ? An : kn;
function In() {
  return !1;
}
function Mn() {
  return !0;
}
function On(e) {
  return () => {};
}
function It() {
  return typeof H.default.useSyncExternalStore == "function"
    ? H.default.useSyncExternalStore(On, In, Mn)
    : (0, H.useContext)(Bn);
}
var Vn = !!(typeof window < "u" && window.document && window.document.createElement),
  Ne = new Map(),
  st;
typeof FinalizationRegistry < "u" &&
  (st = new FinalizationRegistry((e) => {
    Ne.delete(e);
  }));
function me(e) {
  let [t, a] = (0, ie.useState)(e),
    r = (0, ie.useRef)(null),
    o = wa(t),
    n = (0, ie.useRef)(null);
  if ((st && st.register(n, o), Vn)) {
    let s = Ne.get(o);
    s && !s.includes(r) ? s.push(r) : Ne.set(o, [r]);
  }
  return (
    j(() => {
      let s = o;
      return () => {
        (st && st.unregister(n), Ne.delete(s));
      };
    }, [o]),
    (0, ie.useEffect)(() => {
      let s = r.current;
      return (
        s && a(s),
        () => {
          s && (r.current = null);
        }
      );
    }),
    o
  );
}
function La(e, t) {
  if (e === t) return e;
  let a = Ne.get(e);
  if (a) return (a.forEach((o) => (o.current = t)), t);
  let r = Ne.get(t);
  return r ? (r.forEach((o) => (o.current = e)), e) : t;
}
function ka(e = []) {
  let t = me(),
    [a, r] = Ro(t),
    o = (0, ie.useCallback)(() => {
      r(function* () {
        (yield t, yield document.getElementById(t) ? t : void 0);
      });
    }, [t, r]);
  return (j(o, [t, o, ...e]), a);
}
function Ve(...e) {
  return (...t) => {
    for (let a of e) typeof a == "function" && a(...t);
  };
}
var N = (e) => {
    var t;
    return (t = e?.ownerDocument) !== null && t !== void 0 ? t : document;
  },
  W = (e) => (e && "window" in e && e.window === e ? e : N(e).defaultView || window);
function Hn(e) {
  return e !== null && typeof e == "object" && "nodeType" in e && typeof e.nodeType == "number";
}
function Aa(e) {
  return Hn(e) && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
var Gn = !1;
function Mt() {
  return Gn;
}
function G(e, t) {
  if (!Mt()) return t && e ? e.contains(t) : !1;
  if (!e || !t) return !1;
  let a = t;
  for (; a !== null;) {
    if (a === e) return !0;
    a.tagName === "SLOT" && a.assignedSlot
      ? (a = a.assignedSlot.parentNode)
      : Aa(a)
        ? (a = a.host)
        : (a = a.parentNode);
  }
  return !1;
}
var ue = (e = document) => {
  var t;
  if (!Mt()) return e.activeElement;
  let a = e.activeElement;
  for (
    ;
    a && "shadowRoot" in a && !((t = a.shadowRoot) === null || t === void 0) && t.activeElement;
  )
    a = a.shadowRoot.activeElement;
  return a;
};
function V(e) {
  return Mt() && e.target.shadowRoot && e.composedPath ? e.composedPath()[0] : e.target;
}
function L(...e) {
  let t = { ...e[0] };
  for (let a = 1; a < e.length; a++) {
    let r = e[a];
    for (let o in r) {
      let n = t[o],
        s = r[o];
      typeof n == "function" &&
      typeof s == "function" &&
      o[0] === "o" &&
      o[1] === "n" &&
      o.charCodeAt(2) >= 65 &&
      o.charCodeAt(2) <= 90
        ? (t[o] = Ve(n, s))
        : (o === "className" || o === "UNSAFE_className") &&
            typeof n == "string" &&
            typeof s == "string"
          ? (t[o] = no(n, s))
          : o === "id" && n && s
            ? (t.id = La(n, s))
            : (t[o] = s !== void 0 ? s : n);
    }
  }
  return t;
}
function Ot(...e) {
  return e.length === 1 && e[0]
    ? e[0]
    : (t) => {
        let a = !1,
          r = e.map((o) => {
            let n = Bo(o, t);
            return (a || (a = typeof n == "function"), n);
          });
        if (a)
          return () => {
            r.forEach((o, n) => {
              typeof o == "function" ? o() : Bo(e[n], null);
            });
          };
      };
}
function Bo(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
var Kn = new Set(["id"]),
  jn = new Set(["aria-label", "aria-labelledby", "aria-describedby", "aria-details"]),
  Wn = new Set(["href", "hrefLang", "target", "rel", "download", "ping", "referrerPolicy"]),
  _n = /^(data-.*)$/;
function Y(e, t = {}) {
  let { labelable: a, isLink: r, propNames: o } = t,
    n = {};
  for (let s in e)
    Object.prototype.hasOwnProperty.call(e, s) &&
      (Kn.has(s) || (a && jn.has(s)) || (r && Wn.has(s)) || o?.has(s) || _n.test(s)) &&
      (n[s] = e[s]);
  return n;
}
function Z(e) {
  if (zn()) e.focus({ preventScroll: !0 });
  else {
    let t = Un(e);
    (e.focus(), Yn(t));
  }
}
var Nt = null;
function zn() {
  if (Nt == null) {
    Nt = !1;
    try {
      document.createElement("div").focus({
        get preventScroll() {
          return ((Nt = !0), !0);
        },
      });
    } catch {}
  }
  return Nt;
}
function Un(e) {
  let t = e.parentNode,
    a = [],
    r = document.scrollingElement || document.documentElement;
  for (; t instanceof HTMLElement && t !== r;)
    ((t.offsetHeight < t.scrollHeight || t.offsetWidth < t.scrollWidth) &&
      a.push({ element: t, scrollTop: t.scrollTop, scrollLeft: t.scrollLeft }),
      (t = t.parentNode));
  return (
    r instanceof HTMLElement &&
      a.push({ element: r, scrollTop: r.scrollTop, scrollLeft: r.scrollLeft }),
    a
  );
}
function Yn(e) {
  for (let { element: t, scrollTop: a, scrollLeft: r } of e)
    ((t.scrollTop = a), (t.scrollLeft = r));
}
function Vt(e) {
  var t;
  return typeof window > "u" || window.navigator == null
    ? !1
    : ((t = window.navigator.userAgentData) === null || t === void 0
        ? void 0
        : t.brands.some((a) => e.test(a.brand))) || e.test(window.navigator.userAgent);
}
function Ia(e) {
  var t;
  return typeof window < "u" && window.navigator != null
    ? e.test(
        ((t = window.navigator.userAgentData) === null || t === void 0 ? void 0 : t.platform) ||
          window.navigator.platform
      )
    : !1;
}
function de(e) {
  let t = null;
  return () => (t == null && (t = e()), t);
}
var te = de(function () {
    return Ia(/^Mac/i);
  }),
  wo = de(function () {
    return Ia(/^iPhone/i);
  }),
  Ht = de(function () {
    return Ia(/^iPad/i) || (te() && navigator.maxTouchPoints > 1);
  }),
  it = de(function () {
    return wo() || Ht();
  }),
  Zn = de(function () {
    return te() || it();
  }),
  Ma = de(function () {
    return Vt(/AppleWebKit/i) && !Lo();
  }),
  Lo = de(function () {
    return Vt(/Chrome/i);
  }),
  Gt = de(function () {
    return Vt(/Android/i);
  }),
  Oa = de(function () {
    return Vt(/Firefox/i);
  });
var Kt = y(P(), 1);
function Re(e, t, a = !0) {
  var r, o;
  let { metaKey: n, ctrlKey: s, altKey: i, shiftKey: d } = t;
  Oa() &&
    !((o = window.event) === null || o === void 0 || (r = o.type) === null || r === void 0) &&
    r.startsWith("key") &&
    e.target === "_blank" &&
    (te() ? (n = !0) : (s = !0));
  let l =
    Ma() && te() && !Ht()
      ? new KeyboardEvent("keydown", {
          keyIdentifier: "Enter",
          metaKey: n,
          ctrlKey: s,
          altKey: i,
          shiftKey: d,
        })
      : new MouseEvent("click", {
          metaKey: n,
          ctrlKey: s,
          altKey: i,
          shiftKey: d,
          bubbles: !0,
          cancelable: !0,
        });
  ((Re.isOpening = a), Z(e), e.dispatchEvent(l), (Re.isOpening = !1));
}
Re.isOpening = !1;
var be = new Map(),
  Na = new Set();
function ko() {
  if (typeof window > "u") return;
  function e(r) {
    return "propertyName" in r;
  }
  let t = (r) => {
      if (!e(r) || !r.target) return;
      let o = be.get(r.target);
      (o ||
        ((o = new Set()),
        be.set(r.target, o),
        r.target.addEventListener("transitioncancel", a, { once: !0 })),
        o.add(r.propertyName));
    },
    a = (r) => {
      if (!e(r) || !r.target) return;
      let o = be.get(r.target);
      if (
        o &&
        (o.delete(r.propertyName),
        o.size === 0 && (r.target.removeEventListener("transitioncancel", a), be.delete(r.target)),
        be.size === 0)
      ) {
        for (let n of Na) n();
        Na.clear();
      }
    };
  (document.body.addEventListener("transitionrun", t),
    document.body.addEventListener("transitionend", a));
}
typeof document < "u" &&
  (document.readyState !== "loading" ? ko() : document.addEventListener("DOMContentLoaded", ko));
function qn() {
  for (let [e] of be) "isConnected" in e && !e.isConnected && be.delete(e);
}
function ut(e) {
  requestAnimationFrame(() => {
    (qn(), be.size === 0 ? e() : Na.add(e));
  });
}
var xe = y(P(), 1);
function Fe() {
  let e = (0, xe.useRef)(new Map()),
    t = (0, xe.useCallback)((o, n, s, i) => {
      let d = i?.once
        ? (...l) => {
            (e.current.delete(s), s(...l));
          }
        : s;
      (e.current.set(s, { type: n, eventTarget: o, fn: d, options: i }),
        o.addEventListener(n, d, i));
    }, []),
    a = (0, xe.useCallback)((o, n, s, i) => {
      var d;
      let l = ((d = e.current.get(s)) === null || d === void 0 ? void 0 : d.fn) || s;
      (o.removeEventListener(n, l, i), e.current.delete(s));
    }, []),
    r = (0, xe.useCallback)(() => {
      e.current.forEach((o, n) => {
        a(o.eventTarget, o.type, n, o.options);
      });
    }, [a]);
  return (
    (0, xe.useEffect)(() => r, [r]),
    { addGlobalListener: t, removeGlobalListener: a, removeAllGlobalListeners: r }
  );
}
function dt(e, t) {
  let { id: a, "aria-label": r, "aria-labelledby": o } = e;
  return (
    (a = me(a)),
    o && r
      ? (o = [...new Set([a, ...o.trim().split(/\s+/)])].join(" "))
      : o && (o = o.trim().split(/\s+/).join(" ")),
    !r && !o && t && (r = t),
    { id: a, "aria-label": r, "aria-labelledby": o }
  );
}
var Be = y(P(), 1);
function lt(e) {
  let t = (0, Be.useRef)(null),
    a = (0, Be.useRef)(void 0),
    r = (0, Be.useCallback)(
      (o) => {
        if (typeof e == "function") {
          let n = e,
            s = n(o);
          return () => {
            typeof s == "function" ? s() : n(null);
          };
        } else if (e)
          return (
            (e.current = o),
            () => {
              e.current = null;
            }
          );
      },
      [e]
    );
  return (0, Be.useMemo)(
    () => ({
      get current() {
        return t.current;
      },
      set current(o) {
        ((t.current = o),
          a.current && (a.current(), (a.current = void 0)),
          o != null && (a.current = r(o)));
      },
    }),
    [r]
  );
}
var He = y(P(), 1);
function jt(e, t) {
  let a = (0, He.useRef)(!0),
    r = (0, He.useRef)(null);
  ((0, He.useEffect)(
    () => (
      (a.current = !0),
      () => {
        a.current = !1;
      }
    ),
    []
  ),
    (0, He.useEffect)(() => {
      let o = r.current;
      (a.current ? (a.current = !1) : (!o || t.some((n, s) => !Object.is(n, o[s]))) && e(),
        (r.current = t));
    }, t));
}
function ct(e, t) {
  j(() => {
    if (e && e.ref && t)
      return (
        (e.ref.current = t.current),
        () => {
          e.ref && (e.ref.current = null);
        }
      );
  });
}
function ft(e, t) {
  if (!e) return !1;
  let a = window.getComputedStyle(e),
    r = /(auto|scroll)/.test(a.overflow + a.overflowX + a.overflowY);
  return (r && t && (r = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), r);
}
function Va(e, t) {
  let a = e;
  for (ft(a, t) && (a = a.parentElement); a && !ft(a, t);) a = a.parentElement;
  return a || document.scrollingElement || document.documentElement;
}
function Ao(e, t) {
  let a = [];
  for (; e && e !== document.documentElement;) (ft(e, t) && a.push(e), (e = e.parentElement));
  return a;
}
var Io = y(P(), 1),
  Qn = 0,
  Ha = new Map();
function Ga(e) {
  let [t, a] = (0, Io.useState)();
  return (
    j(() => {
      if (!e) return;
      let r = Ha.get(e);
      if (r) a(r.element.id);
      else {
        let o = `react-aria-description-${Qn++}`;
        a(o);
        let n = document.createElement("div");
        ((n.id = o),
          (n.style.display = "none"),
          (n.textContent = e),
          document.body.appendChild(n),
          (r = { refCount: 0, element: n }),
          Ha.set(e, r));
      }
      return (
        r.refCount++,
        () => {
          r && --r.refCount === 0 && (r.element.remove(), Ha.delete(e));
        }
      );
    }, [e]),
    { "aria-describedby": e ? t : void 0 }
  );
}
function Oo(e, t) {
  let a = Mo(e, t, "left"),
    r = Mo(e, t, "top"),
    o = t.offsetWidth,
    n = t.offsetHeight,
    s = e.scrollLeft,
    i = e.scrollTop,
    {
      borderTopWidth: d,
      borderLeftWidth: l,
      scrollPaddingTop: f,
      scrollPaddingRight: b,
      scrollPaddingBottom: m,
      scrollPaddingLeft: h,
    } = getComputedStyle(e),
    v = s + parseInt(l, 10),
    $ = i + parseInt(d, 10),
    g = v + e.clientWidth,
    E = $ + e.clientHeight,
    F = parseInt(f, 10) || 0,
    k = parseInt(m, 10) || 0,
    x = parseInt(b, 10) || 0,
    A = parseInt(h, 10) || 0;
  (a <= s + A ? (s = a - parseInt(l, 10) - A) : a + o > g - x && (s += a + o - g + x),
    r <= $ + F ? (i = r - parseInt(d, 10) - F) : r + n > E - k && (i += r + n - E + k),
    (e.scrollLeft = s),
    (e.scrollTop = i));
}
function Mo(e, t, a) {
  let r = a === "left" ? "offsetLeft" : "offsetTop",
    o = 0;
  for (; t.offsetParent && ((o += t[r]), t.offsetParent !== e);) {
    if (t.offsetParent.contains(e)) {
      o -= e[r];
      break;
    }
    t = t.offsetParent;
  }
  return o;
}
function Ka(e, t) {
  if (e && document.contains(e)) {
    let s = document.scrollingElement || document.documentElement;
    if (window.getComputedStyle(s).overflow === "hidden") {
      let d = Ao(e);
      for (let l of d) Oo(l, e);
    } else {
      var a;
      let { left: d, top: l } = e.getBoundingClientRect();
      e == null ||
        (a = e.scrollIntoView) === null ||
        a === void 0 ||
        a.call(e, { block: "nearest" });
      let { left: f, top: b } = e.getBoundingClientRect();
      if (Math.abs(d - f) > 1 || Math.abs(l - b) > 1) {
        var r, o, n;
        (t == null ||
          (o = t.containingElement) === null ||
          o === void 0 ||
          (r = o.scrollIntoView) === null ||
          r === void 0 ||
          r.call(o, { block: "center", inline: "center" }),
          (n = e.scrollIntoView) === null || n === void 0 || n.call(e, { block: "nearest" }));
      }
    }
  }
}
function $t(e) {
  return e.mozInputSource === 0 && e.isTrusted
    ? !0
    : Gt() && e.pointerType
      ? e.type === "click" && e.buttons === 1
      : e.detail === 0 && !e.pointerType;
}
function ja(e) {
  return (
    (!Gt() && e.width === 0 && e.height === 0) ||
    (e.width === 1 &&
      e.height === 1 &&
      e.pressure === 0 &&
      e.detail === 0 &&
      e.pointerType === "mouse")
  );
}
var No = y(P(), 1);
function pt(e, t) {
  let a = (0, No.useRef)(null);
  return (e && a.current && t(e, a.current) && (e = a.current), (a.current = e), e);
}
var Wa = [
    "input:not([disabled]):not([type=hidden])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "button:not([disabled])",
    "a[href]",
    "area[href]",
    "summary",
    "iframe",
    "object",
    "embed",
    "audio[controls]",
    "video[controls]",
    '[contenteditable]:not([contenteditable^="false"])',
  ],
  Xn = Wa.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
Wa.push('[tabindex]:not([tabindex="-1"]):not([disabled])');
var Oi = Wa.join(':not([hidden]):not([tabindex="-1"]),');
function Wt(e) {
  return e.matches(Xn);
}
var ge = y(P(), 1);
function _t(e, t, a) {
  let [r, o] = (0, ge.useState)(e || t),
    n = (0, ge.useRef)(e !== void 0),
    s = e !== void 0;
  (0, ge.useEffect)(() => {
    let l = n.current;
    n.current = s;
  }, [s]);
  let i = s ? e : r,
    d = (0, ge.useCallback)(
      (l, ...f) => {
        let b = (m, ...h) => {
          (a && (Object.is(i, m) || a(m, ...h)), s || (i = m));
        };
        typeof l == "function"
          ? o((h, ...v) => {
              let $ = l(s ? i : h, ...v);
              return (b($, ...f), s ? h : $);
            })
          : (s || o(l), b(l, ...f));
      },
      [s, i, a]
    );
  return [i, d];
}
var ae = y(P(), 1),
  Jn = Symbol("default");
function Ho({ values: e, children: t }) {
  for (let [a, r] of e) t = ae.default.createElement(a.Provider, { value: r }, t);
  return t;
}
function mt(e) {
  let {
    className: t,
    style: a,
    children: r,
    defaultClassName: o,
    defaultChildren: n,
    defaultStyle: s,
    values: i,
  } = e;
  return (0, ae.useMemo)(() => {
    let d, l, f;
    return (
      typeof t == "function" ? (d = t({ ...i, defaultClassName: o })) : (d = t),
      typeof a == "function" ? (l = a({ ...i, defaultStyle: s || {} })) : (l = a),
      typeof r == "function"
        ? (f = r({ ...i, defaultChildren: n }))
        : r == null
          ? (f = n)
          : (f = r),
      {
        className: d ?? o,
        style: l || s ? { ...s, ...l } : void 0,
        children: f ?? n,
        "data-rac": "",
      }
    );
  }, [t, a, r, o, n, s, i]);
}
function zt(e, t) {
  let a = (0, ae.useContext)(e);
  if (t === null) return null;
  if (a && typeof a == "object" && "slots" in a && a.slots) {
    let r = t || Jn;
    if (!a.slots[r]) {
      let o = new Intl.ListFormat().format(Object.keys(a.slots).map((s) => `"${s}"`)),
        n = t ? `Invalid slot "${t}".` : "A slot prop is required.";
      throw new Error(`${n} Valid slot names are ${o}.`);
    }
    return a.slots[r];
  }
  return a;
}
function Ge(e, t, a) {
  let r = zt(a, e.slot) || {},
    { ref: o, ...n } = r,
    s = lt((0, ae.useMemo)(() => Ot(t, o), [t, o])),
    i = L(n, e);
  return (
    "style" in n &&
      n.style &&
      "style" in e &&
      e.style &&
      (typeof n.style == "function" || typeof e.style == "function"
        ? (i.style = (d) => {
            let l = typeof n.style == "function" ? n.style(d) : n.style,
              f = { ...d.defaultStyle, ...l },
              b = typeof e.style == "function" ? e.style({ ...d, defaultStyle: f }) : e.style;
            return { ...f, ...b };
          })
        : (i.style = { ...n.style, ...e.style })),
    [i, s]
  );
}
var we = y(P(), 1);
if (typeof HTMLTemplateElement < "u") {
  let e = Object.getOwnPropertyDescriptor(Node.prototype, "firstChild").get;
  Object.defineProperty(HTMLTemplateElement.prototype, "firstChild", {
    configurable: !0,
    enumerable: !0,
    get: function () {
      return this.dataset.reactAriaHidden ? this.content.firstChild : e.call(this);
    },
  });
}
var es = (0, we.createContext)(!1);
function _a(e) {
  let t = (a, r) => ((0, we.useContext)(es) ? null : e(a, r));
  return ((t.displayName = e.displayName || e.name), (0, we.forwardRef)(t));
}
var Ut = y(P(), 1);
function xt(e) {
  let t = e;
  return (
    (t.nativeEvent = e),
    (t.isDefaultPrevented = () => t.defaultPrevented),
    (t.isPropagationStopped = () => t.cancelBubble),
    (t.persist = () => {}),
    t
  );
}
function Yt(e, t) {
  (Object.defineProperty(e, "target", { value: t }),
    Object.defineProperty(e, "currentTarget", { value: t }));
}
function Zt(e) {
  let t = (0, Ut.useRef)({ isFocused: !1, observer: null });
  j(() => {
    let r = t.current;
    return () => {
      r.observer && (r.observer.disconnect(), (r.observer = null));
    };
  }, []);
  let a = z((r) => {
    e?.(r);
  });
  return (0, Ut.useCallback)(
    (r) => {
      if (
        r.target instanceof HTMLButtonElement ||
        r.target instanceof HTMLInputElement ||
        r.target instanceof HTMLTextAreaElement ||
        r.target instanceof HTMLSelectElement
      ) {
        t.current.isFocused = !0;
        let o = r.target,
          n = (s) => {
            if (((t.current.isFocused = !1), o.disabled)) {
              let i = xt(s);
              a(i);
            }
            t.current.observer && (t.current.observer.disconnect(), (t.current.observer = null));
          };
        (o.addEventListener("focusout", n, { once: !0 }),
          (t.current.observer = new MutationObserver(() => {
            if (t.current.isFocused && o.disabled) {
              var s;
              (s = t.current.observer) === null || s === void 0 || s.disconnect();
              let i = o === document.activeElement ? null : document.activeElement;
              (o.dispatchEvent(new FocusEvent("blur", { relatedTarget: i })),
                o.dispatchEvent(new FocusEvent("focusout", { bubbles: !0, relatedTarget: i })));
            }
          })),
          t.current.observer.observe(o, { attributes: !0, attributeFilter: ["disabled"] }));
      }
    },
    [a]
  );
}
var bt = !1;
function Go(e) {
  for (; e && !Wt(e);) e = e.parentElement;
  let t = W(e),
    a = t.document.activeElement;
  if (!a || a === e) return;
  bt = !0;
  let r = !1,
    o = (f) => {
      (f.target === a || r) && f.stopImmediatePropagation();
    },
    n = (f) => {
      (f.target === a || r) && (f.stopImmediatePropagation(), !e && !r && ((r = !0), Z(a), d()));
    },
    s = (f) => {
      (f.target === e || r) && f.stopImmediatePropagation();
    },
    i = (f) => {
      (f.target === e || r) && (f.stopImmediatePropagation(), r || ((r = !0), Z(a), d()));
    };
  (t.addEventListener("blur", o, !0),
    t.addEventListener("focusout", n, !0),
    t.addEventListener("focusin", i, !0),
    t.addEventListener("focus", s, !0));
  let d = () => {
      (cancelAnimationFrame(l),
        t.removeEventListener("blur", o, !0),
        t.removeEventListener("focusout", n, !0),
        t.removeEventListener("focusin", i, !0),
        t.removeEventListener("focus", s, !0),
        (bt = !1),
        (r = !1));
    },
    l = requestAnimationFrame(d);
  return d;
}
var Ke = "default",
  za = "",
  qt = new WeakMap();
function Ko(e) {
  if (it()) {
    if (Ke === "default") {
      let t = N(e);
      ((za = t.documentElement.style.webkitUserSelect),
        (t.documentElement.style.webkitUserSelect = "none"));
    }
    Ke = "disabled";
  } else if (e instanceof HTMLElement || e instanceof SVGElement) {
    let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
    (qt.set(e, e.style[t]), (e.style[t] = "none"));
  }
}
function Ua(e) {
  if (it()) {
    if (Ke !== "disabled") return;
    ((Ke = "restoring"),
      setTimeout(() => {
        ut(() => {
          if (Ke === "restoring") {
            let t = N(e);
            (t.documentElement.style.webkitUserSelect === "none" &&
              (t.documentElement.style.webkitUserSelect = za || ""),
              (za = ""),
              (Ke = "default"));
          }
        });
      }, 300));
  } else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && qt.has(e)) {
    let t = qt.get(e),
      a = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
    (e.style[a] === "none" && (e.style[a] = t),
      e.getAttribute("style") === "" && e.removeAttribute("style"),
      qt.delete(e));
  }
}
var jo = y(P(), 1),
  Ya = jo.default.createContext({ register: () => {} });
Ya.displayName = "PressResponderContext";
function Wo(e, t) {
  return t.get ? t.get.call(e) : t.value;
}
function Qt(e, t, a) {
  if (!t.has(e)) throw new TypeError("attempted to " + a + " private field on non-instance");
  return t.get(e);
}
function _o(e, t) {
  var a = Qt(e, t, "get");
  return Wo(e, a);
}
function zo(e, t, a) {
  if (t.set) t.set.call(e, a);
  else {
    if (!t.writable) throw new TypeError("attempted to set read only private field");
    t.value = a;
  }
}
function Za(e, t, a) {
  var r = Qt(e, t, "set");
  return (zo(e, r, a), a);
}
var ju = y(Fn(), 1),
  X = y(P(), 1);
function ts(e) {
  let t = (0, X.useContext)(Ya);
  if (t) {
    let { register: a, ...r } = t;
    ((e = L(r, e)), a());
  }
  return (ct(t, e.ref), e);
}
var Xt = new WeakMap(),
  je = class {
    continuePropagation() {
      Za(this, Xt, !1);
    }
    get shouldStopPropagation() {
      return _o(this, Xt);
    }
    constructor(t, a, r, o) {
      (bo(this, Xt, { writable: !0, value: void 0 }), Za(this, Xt, !0));
      var n;
      let s = (n = o?.target) !== null && n !== void 0 ? n : r.currentTarget,
        i = s?.getBoundingClientRect(),
        d,
        l = 0,
        f,
        b = null;
      (r.clientX != null && r.clientY != null && ((f = r.clientX), (b = r.clientY)),
        i &&
          (f != null && b != null
            ? ((d = f - i.left), (l = b - i.top))
            : ((d = i.width / 2), (l = i.height / 2))),
        (this.type = t),
        (this.pointerType = a),
        (this.target = r.currentTarget),
        (this.shiftKey = r.shiftKey),
        (this.metaKey = r.metaKey),
        (this.ctrlKey = r.ctrlKey),
        (this.altKey = r.altKey),
        (this.x = d),
        (this.y = l));
    }
  },
  Uo = Symbol("linkClicked"),
  Yo = "react-aria-pressable-style",
  Zo = "data-react-aria-pressable";
function We(e) {
  let {
      onPress: t,
      onPressChange: a,
      onPressStart: r,
      onPressEnd: o,
      onPressUp: n,
      onClick: s,
      isDisabled: i,
      isPressed: d,
      preventFocusOnPress: l,
      shouldCancelOnPointerExit: f,
      allowTextSelectionOnPress: b,
      ref: m,
      ...h
    } = ts(e),
    [v, $] = (0, X.useState)(!1),
    g = (0, X.useRef)({
      isPressed: !1,
      ignoreEmulatedMouseEvents: !1,
      didFirePressStart: !1,
      isTriggeringEvent: !1,
      activePointerId: null,
      target: null,
      isOverTarget: !1,
      pointerType: null,
      disposables: [],
    }),
    { addGlobalListener: E, removeAllGlobalListeners: F } = Fe(),
    k = z((u, C) => {
      let T = g.current;
      if (i || T.didFirePressStart) return !1;
      let p = !0;
      if (((T.isTriggeringEvent = !0), r)) {
        let M = new je("pressstart", C, u);
        (r(M), (p = M.shouldStopPropagation));
      }
      return (a && a(!0), (T.isTriggeringEvent = !1), (T.didFirePressStart = !0), $(!0), p);
    }),
    x = z((u, C, T = !0) => {
      let p = g.current;
      if (!p.didFirePressStart) return !1;
      ((p.didFirePressStart = !1), (p.isTriggeringEvent = !0));
      let M = !0;
      if (o) {
        let c = new je("pressend", C, u);
        (o(c), (M = c.shouldStopPropagation));
      }
      if ((a && a(!1), $(!1), t && T && !i)) {
        let c = new je("press", C, u);
        (t(c), M && (M = c.shouldStopPropagation));
      }
      return ((p.isTriggeringEvent = !1), M);
    }),
    A = z((u, C) => {
      let T = g.current;
      if (i) return !1;
      if (n) {
        T.isTriggeringEvent = !0;
        let p = new je("pressup", C, u);
        return (n(p), (T.isTriggeringEvent = !1), p.shouldStopPropagation);
      }
      return !0;
    }),
    I = z((u) => {
      let C = g.current;
      if (C.isPressed && C.target) {
        (C.didFirePressStart && C.pointerType != null && x(Le(C.target, u), C.pointerType, !1),
          (C.isPressed = !1),
          (C.isOverTarget = !1),
          (C.activePointerId = null),
          (C.pointerType = null),
          F(),
          b || Ua(C.target));
        for (let T of C.disposables) T();
        C.disposables = [];
      }
    }),
    K = z((u) => {
      f && I(u);
    }),
    ne = z((u) => {
      s?.(u);
    }),
    pe = z((u, C) => {
      if (s) {
        let T = new MouseEvent("click", u);
        (Yt(T, C), s(xt(T)));
      }
    }),
    ee = (0, X.useMemo)(() => {
      let u = g.current,
        C = {
          onKeyDown(p) {
            if (qa(p.nativeEvent, p.currentTarget) && G(p.currentTarget, V(p.nativeEvent))) {
              var M;
              qo(V(p.nativeEvent), p.key) && p.preventDefault();
              let c = !0;
              if (!u.isPressed && !p.repeat) {
                ((u.target = p.currentTarget),
                  (u.isPressed = !0),
                  (u.pointerType = "keyboard"),
                  (c = k(p, "keyboard")));
                let B = p.currentTarget,
                  w = (U) => {
                    qa(U, B) &&
                      !U.repeat &&
                      G(B, V(U)) &&
                      u.target &&
                      A(Le(u.target, U), "keyboard");
                  };
                E(N(p.currentTarget), "keyup", Ve(w, T), !0);
              }
              (c && p.stopPropagation(),
                p.metaKey &&
                  te() &&
                  ((M = u.metaKeyEvents) === null || M === void 0 || M.set(p.key, p.nativeEvent)));
            } else p.key === "Meta" && (u.metaKeyEvents = new Map());
          },
          onClick(p) {
            if (
              !(p && !G(p.currentTarget, V(p.nativeEvent))) &&
              p &&
              p.button === 0 &&
              !u.isTriggeringEvent &&
              !Re.isOpening
            ) {
              let M = !0;
              if (
                (i && p.preventDefault(),
                !u.ignoreEmulatedMouseEvents &&
                  !u.isPressed &&
                  (u.pointerType === "virtual" || $t(p.nativeEvent)))
              ) {
                let c = k(p, "virtual"),
                  B = A(p, "virtual"),
                  w = x(p, "virtual");
                (ne(p), (M = c && B && w));
              } else if (u.isPressed && u.pointerType !== "keyboard") {
                let c = u.pointerType || p.nativeEvent.pointerType || "virtual",
                  B = A(Le(p.currentTarget, p), c),
                  w = x(Le(p.currentTarget, p), c, !0);
                ((M = B && w), (u.isOverTarget = !1), ne(p), I(p));
              }
              ((u.ignoreEmulatedMouseEvents = !1), M && p.stopPropagation());
            }
          },
        },
        T = (p) => {
          var M;
          if (u.isPressed && u.target && qa(p, u.target)) {
            var c;
            qo(V(p), p.key) && p.preventDefault();
            let w = V(p),
              U = G(u.target, V(p));
            (x(Le(u.target, p), "keyboard", U),
              U && pe(p, u.target),
              F(),
              p.key !== "Enter" &&
                Qa(u.target) &&
                G(u.target, w) &&
                !p[Uo] &&
                ((p[Uo] = !0), Re(u.target, p, !1)),
              (u.isPressed = !1),
              (c = u.metaKeyEvents) === null || c === void 0 || c.delete(p.key));
          } else if (
            p.key === "Meta" &&
            !((M = u.metaKeyEvents) === null || M === void 0) &&
            M.size
          ) {
            var B;
            let w = u.metaKeyEvents;
            u.metaKeyEvents = void 0;
            for (let U of w.values())
              (B = u.target) === null ||
                B === void 0 ||
                B.dispatchEvent(new KeyboardEvent("keyup", U));
          }
        };
      if (typeof PointerEvent < "u") {
        ((C.onPointerDown = (c) => {
          if (c.button !== 0 || !G(c.currentTarget, V(c.nativeEvent))) return;
          if (ja(c.nativeEvent)) {
            u.pointerType = "virtual";
            return;
          }
          u.pointerType = c.pointerType;
          let B = !0;
          if (!u.isPressed) {
            ((u.isPressed = !0),
              (u.isOverTarget = !0),
              (u.activePointerId = c.pointerId),
              (u.target = c.currentTarget),
              b || Ko(u.target),
              (B = k(c, u.pointerType)));
            let w = V(c.nativeEvent);
            ("releasePointerCapture" in w && w.releasePointerCapture(c.pointerId),
              E(N(c.currentTarget), "pointerup", p, !1),
              E(N(c.currentTarget), "pointercancel", M, !1));
          }
          B && c.stopPropagation();
        }),
          (C.onMouseDown = (c) => {
            if (G(c.currentTarget, V(c.nativeEvent)) && c.button === 0) {
              if (l) {
                let B = Go(c.target);
                B && u.disposables.push(B);
              }
              c.stopPropagation();
            }
          }),
          (C.onPointerUp = (c) => {
            !G(c.currentTarget, V(c.nativeEvent)) ||
              u.pointerType === "virtual" ||
              (c.button === 0 && !u.isPressed && A(c, u.pointerType || c.pointerType));
          }),
          (C.onPointerEnter = (c) => {
            c.pointerId === u.activePointerId &&
              u.target &&
              !u.isOverTarget &&
              u.pointerType != null &&
              ((u.isOverTarget = !0), k(Le(u.target, c), u.pointerType));
          }),
          (C.onPointerLeave = (c) => {
            c.pointerId === u.activePointerId &&
              u.target &&
              u.isOverTarget &&
              u.pointerType != null &&
              ((u.isOverTarget = !1), x(Le(u.target, c), u.pointerType, !1), K(c));
          }));
        let p = (c) => {
            if (c.pointerId === u.activePointerId && u.isPressed && c.button === 0 && u.target) {
              if (G(u.target, V(c)) && u.pointerType != null) {
                let B = !1,
                  w = setTimeout(() => {
                    u.isPressed &&
                      u.target instanceof HTMLElement &&
                      (B ? I(c) : (Z(u.target), u.target.click()));
                  }, 80);
                (E(c.currentTarget, "click", () => (B = !0), !0),
                  u.disposables.push(() => clearTimeout(w)));
              } else I(c);
              u.isOverTarget = !1;
            }
          },
          M = (c) => {
            I(c);
          };
        C.onDragStart = (c) => {
          G(c.currentTarget, V(c.nativeEvent)) && I(c);
        };
      }
      return C;
    }, [E, i, l, F, b, I, K, x, k, A, ne, pe]);
  return (
    (0, X.useEffect)(() => {
      if (!m) return;
      let u = N(m.current);
      if (!u || !u.head || u.getElementById(Yo)) return;
      let C = u.createElement("style");
      ((C.id = Yo),
        (C.textContent = `
@layer {
  [${Zo}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim()),
        u.head.prepend(C));
    }, [m]),
    (0, X.useEffect)(() => {
      let u = g.current;
      return () => {
        var C;
        b || Ua((C = u.target) !== null && C !== void 0 ? C : void 0);
        for (let T of u.disposables) T();
        u.disposables = [];
      };
    }, [b]),
    { isPressed: d || v, pressProps: L(h, ee, { [Zo]: !0 }) }
  );
}
function Qa(e) {
  return e.tagName === "A" && e.hasAttribute("href");
}
function qa(e, t) {
  let { key: a, code: r } = e,
    o = t,
    n = o.getAttribute("role");
  return (
    (a === "Enter" || a === " " || a === "Spacebar" || r === "Space") &&
    !(
      (o instanceof W(o).HTMLInputElement && !Qo(o, a)) ||
      o instanceof W(o).HTMLTextAreaElement ||
      o.isContentEditable
    ) &&
    !((n === "link" || (!n && Qa(o))) && a !== "Enter")
  );
}
function Le(e, t) {
  let a = t.clientX,
    r = t.clientY;
  return {
    currentTarget: e,
    shiftKey: t.shiftKey,
    ctrlKey: t.ctrlKey,
    metaKey: t.metaKey,
    altKey: t.altKey,
    clientX: a,
    clientY: r,
  };
}
function as(e) {
  return e instanceof HTMLInputElement
    ? !1
    : e instanceof HTMLButtonElement
      ? e.type !== "submit" && e.type !== "reset"
      : !Qa(e);
}
function qo(e, t) {
  return e instanceof HTMLInputElement ? !Qo(e, t) : as(e);
}
var rs = new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset",
]);
function Qo(e, t) {
  return e.type === "checkbox" || e.type === "radio" ? t === " " : rs.has(e.type);
}
var tr = y(P(), 1);
var ze = null,
  Xa = new Set(),
  gt = new Map(),
  ke = !1,
  Ja = !1,
  os = { Tab: !0, Escape: !0 };
function ar(e, t) {
  for (let a of Xa) a(e, t);
}
function ns(e) {
  return !(
    e.metaKey ||
    (!te() && e.altKey) ||
    e.ctrlKey ||
    e.key === "Control" ||
    e.key === "Shift" ||
    e.key === "Meta"
  );
}
function Jt(e) {
  ((ke = !0), ns(e) && ((ze = "keyboard"), ar("keyboard", e)));
}
function _e(e) {
  ((ze = "pointer"),
    (e.type === "mousedown" || e.type === "pointerdown") && ((ke = !0), ar("pointer", e)));
}
function Xo(e) {
  $t(e) && ((ke = !0), (ze = "virtual"));
}
function Jo(e) {
  e.target === window ||
    e.target === document ||
    bt ||
    !e.isTrusted ||
    (!ke && !Ja && ((ze = "virtual"), ar("virtual", e)), (ke = !1), (Ja = !1));
}
function en() {
  bt || ((ke = !1), (Ja = !0));
}
function er(e) {
  if (typeof window > "u" || typeof document > "u" || gt.get(W(e))) return;
  let t = W(e),
    a = N(e),
    r = t.HTMLElement.prototype.focus;
  ((t.HTMLElement.prototype.focus = function () {
    ((ke = !0), r.apply(this, arguments));
  }),
    a.addEventListener("keydown", Jt, !0),
    a.addEventListener("keyup", Jt, !0),
    a.addEventListener("click", Xo, !0),
    t.addEventListener("focus", Jo, !0),
    t.addEventListener("blur", en, !1),
    typeof PointerEvent < "u" &&
      (a.addEventListener("pointerdown", _e, !0),
      a.addEventListener("pointermove", _e, !0),
      a.addEventListener("pointerup", _e, !0)),
    t.addEventListener(
      "beforeunload",
      () => {
        tn(e);
      },
      { once: !0 }
    ),
    gt.set(t, { focus: r }));
}
var tn = (e, t) => {
  let a = W(e),
    r = N(e);
  (t && r.removeEventListener("DOMContentLoaded", t),
    gt.has(a) &&
      ((a.HTMLElement.prototype.focus = gt.get(a).focus),
      r.removeEventListener("keydown", Jt, !0),
      r.removeEventListener("keyup", Jt, !0),
      r.removeEventListener("click", Xo, !0),
      a.removeEventListener("focus", Jo, !0),
      a.removeEventListener("blur", en, !1),
      typeof PointerEvent < "u" &&
        (r.removeEventListener("pointerdown", _e, !0),
        r.removeEventListener("pointermove", _e, !0),
        r.removeEventListener("pointerup", _e, !0)),
      gt.delete(a)));
};
function an(e) {
  let t = N(e),
    a;
  return (
    t.readyState !== "loading"
      ? er(e)
      : ((a = () => {
          er(e);
        }),
        t.addEventListener("DOMContentLoaded", a)),
    () => tn(e, a)
  );
}
typeof document < "u" && an();
function ea() {
  return ze !== "pointer";
}
function vt() {
  return ze;
}
var ss = new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset",
]);
function is(e, t, a) {
  let r = N(a?.target),
    o = typeof window < "u" ? W(a?.target).HTMLInputElement : HTMLInputElement,
    n = typeof window < "u" ? W(a?.target).HTMLTextAreaElement : HTMLTextAreaElement,
    s = typeof window < "u" ? W(a?.target).HTMLElement : HTMLElement,
    i = typeof window < "u" ? W(a?.target).KeyboardEvent : KeyboardEvent;
  return (
    (e =
      e ||
      (r.activeElement instanceof o && !ss.has(r.activeElement.type)) ||
      r.activeElement instanceof n ||
      (r.activeElement instanceof s && r.activeElement.isContentEditable)),
    !(e && t === "keyboard" && a instanceof i && !os[a.key])
  );
}
function rr(e, t, a) {
  (er(),
    (0, tr.useEffect)(() => {
      let r = (o, n) => {
        is(!!a?.isTextInput, o, n) && e(ea());
      };
      return (
        Xa.add(r),
        () => {
          Xa.delete(r);
        }
      );
    }, t));
}
function rn(e) {
  let t = N(e),
    a = ue(t);
  if (vt() === "virtual") {
    let r = a;
    ut(() => {
      ue(t) === r && e.isConnected && Z(e);
    });
  } else Z(e);
}
var or = y(P(), 1);
function Ue(e) {
  let { isDisabled: t, onFocus: a, onBlur: r, onFocusChange: o } = e,
    n = (0, or.useCallback)(
      (d) => {
        if (d.target === d.currentTarget) return (r && r(d), o && o(!1), !0);
      },
      [r, o]
    ),
    s = Zt(n),
    i = (0, or.useCallback)(
      (d) => {
        let l = N(d.target),
          f = l ? ue(l) : ue();
        d.target === d.currentTarget && f === V(d.nativeEvent) && (a && a(d), o && o(!0), s(d));
      },
      [o, a, s]
    );
  return {
    focusProps: { onFocus: !t && (a || o || r) ? i : void 0, onBlur: !t && (r || o) ? n : void 0 },
  };
}
function nr(e) {
  if (!e) return;
  let t = !0;
  return (a) => {
    let r = {
      ...a,
      preventDefault() {
        a.preventDefault();
      },
      isDefaultPrevented() {
        return a.isDefaultPrevented();
      },
      stopPropagation() {
        t = !0;
      },
      continuePropagation() {
        t = !1;
      },
      isPropagationStopped() {
        return t;
      },
    };
    (e(r), t && a.stopPropagation());
  };
}
function sr(e) {
  return {
    keyboardProps: e.isDisabled ? {} : { onKeyDown: nr(e.onKeyDown), onKeyUp: nr(e.onKeyUp) },
  };
}
var le = y(P(), 1),
  on = le.default.createContext(null);
function us(e) {
  let t = (0, le.useContext)(on) || {};
  ct(t, e);
  let { ref: a, ...r } = t;
  return r;
}
function ta(e, t) {
  let { focusProps: a } = Ue(e),
    { keyboardProps: r } = sr(e),
    o = L(a, r),
    n = us(t),
    s = e.isDisabled ? {} : n,
    i = (0, le.useRef)(e.autoFocus);
  (0, le.useEffect)(() => {
    (i.current && t.current && rn(t.current), (i.current = !1));
  }, [t]);
  let d = e.excludeFromTabOrder ? -1 : 0;
  return (e.isDisabled && (d = void 0), { focusableProps: L({ ...o, tabIndex: d }, s) });
}
var Dt = y(P(), 1);
function Ye(e) {
  let { isDisabled: t, onBlurWithin: a, onFocusWithin: r, onFocusWithinChange: o } = e,
    n = (0, Dt.useRef)({ isFocusWithin: !1 }),
    { addGlobalListener: s, removeAllGlobalListeners: i } = Fe(),
    d = (0, Dt.useCallback)(
      (b) => {
        b.currentTarget.contains(b.target) &&
          n.current.isFocusWithin &&
          !b.currentTarget.contains(b.relatedTarget) &&
          ((n.current.isFocusWithin = !1), i(), a && a(b), o && o(!1));
      },
      [a, o, n, i]
    ),
    l = Zt(d),
    f = (0, Dt.useCallback)(
      (b) => {
        if (!b.currentTarget.contains(b.target)) return;
        let m = N(b.target),
          h = ue(m);
        if (!n.current.isFocusWithin && h === V(b.nativeEvent)) {
          (r && r(b), o && o(!0), (n.current.isFocusWithin = !0), l(b));
          let v = b.currentTarget;
          s(
            m,
            "focus",
            ($) => {
              if (n.current.isFocusWithin && !G(v, $.target)) {
                let g = new m.defaultView.FocusEvent("blur", { relatedTarget: $.target });
                Yt(g, v);
                let E = xt(g);
                d(E);
              }
            },
            { capture: !0 }
          );
        }
      },
      [r, o, l, s, d]
    );
  return t
    ? { focusWithinProps: { onFocus: void 0, onBlur: void 0 } }
    : { focusWithinProps: { onFocus: f, onBlur: d } };
}
var ce = y(P(), 1),
  ur = !1,
  ir = 0;
function ds() {
  ((ur = !0),
    setTimeout(() => {
      ur = !1;
    }, 50));
}
function nn(e) {
  e.pointerType === "touch" && ds();
}
function ls() {
  if (!(typeof document > "u"))
    return (
      typeof PointerEvent < "u" && document.addEventListener("pointerup", nn),
      ir++,
      () => {
        (ir--,
          !(ir > 0) && typeof PointerEvent < "u" && document.removeEventListener("pointerup", nn));
      }
    );
}
function Ze(e) {
  let { onHoverStart: t, onHoverChange: a, onHoverEnd: r, isDisabled: o } = e,
    [n, s] = (0, ce.useState)(!1),
    i = (0, ce.useRef)({
      isHovered: !1,
      ignoreEmulatedMouseEvents: !1,
      pointerType: "",
      target: null,
    }).current;
  (0, ce.useEffect)(ls, []);
  let { addGlobalListener: d, removeAllGlobalListeners: l } = Fe(),
    { hoverProps: f, triggerHoverEnd: b } = (0, ce.useMemo)(() => {
      let m = ($, g) => {
          if (
            ((i.pointerType = g),
            o || g === "touch" || i.isHovered || !$.currentTarget.contains($.target))
          )
            return;
          i.isHovered = !0;
          let E = $.currentTarget;
          ((i.target = E),
            d(
              N($.target),
              "pointerover",
              (F) => {
                i.isHovered && i.target && !G(i.target, F.target) && h(F, F.pointerType);
              },
              { capture: !0 }
            ),
            t && t({ type: "hoverstart", target: E, pointerType: g }),
            a && a(!0),
            s(!0));
        },
        h = ($, g) => {
          let E = i.target;
          ((i.pointerType = ""),
            (i.target = null),
            !(g === "touch" || !i.isHovered || !E) &&
              ((i.isHovered = !1),
              l(),
              r && r({ type: "hoverend", target: E, pointerType: g }),
              a && a(!1),
              s(!1)));
        },
        v = {};
      return (
        typeof PointerEvent < "u" &&
          ((v.onPointerEnter = ($) => {
            (ur && $.pointerType === "mouse") || m($, $.pointerType);
          }),
          (v.onPointerLeave = ($) => {
            !o && $.currentTarget.contains($.target) && h($, $.pointerType);
          })),
        { hoverProps: v, triggerHoverEnd: h }
      );
    }, [t, a, r, o, i, d, l]);
  return (
    (0, ce.useEffect)(() => {
      o && b({ currentTarget: i.target }, i.pointerType);
    }, [o]),
    { hoverProps: f, isHovered: n }
  );
}
var fs = new Set(["Arab", "Syrc", "Samr", "Mand", "Thaa", "Mend", "Nkoo", "Adlm", "Rohg", "Hebr"]),
  $s = new Set([
    "ae",
    "ar",
    "arc",
    "bcc",
    "bqi",
    "ckb",
    "dv",
    "fa",
    "glk",
    "he",
    "ku",
    "mzn",
    "nqo",
    "pnb",
    "ps",
    "sd",
    "ug",
    "ur",
    "yi",
  ]);
function aa(e) {
  if (Intl.Locale) {
    let a = new Intl.Locale(e).maximize(),
      r = typeof a.getTextInfo == "function" ? a.getTextInfo() : a.textInfo;
    if (r) return r.direction === "rtl";
    if (a.script) return fs.has(a.script);
  }
  let t = e.split("-")[0];
  return $s.has(t);
}
var ra = y(P(), 1);
var ps = Symbol.for("react-aria.i18n.locale");
function dn() {
  let e =
    (typeof window < "u" && window[ps]) ||
    (typeof navigator < "u" && (navigator.language || navigator.userLanguage)) ||
    "en-US";
  try {
    Intl.DateTimeFormat.supportedLocalesOf([e]);
  } catch {
    e = "en-US";
  }
  return { locale: e, direction: aa(e) ? "rtl" : "ltr" };
}
var dr = dn(),
  ht = new Set();
function un() {
  dr = dn();
  for (let e of ht) e(dr);
}
function lr() {
  let e = It(),
    [t, a] = (0, ra.useState)(dr);
  return (
    (0, ra.useEffect)(
      () => (
        ht.size === 0 && window.addEventListener("languagechange", un),
        ht.add(a),
        () => {
          (ht.delete(a), ht.size === 0 && window.removeEventListener("languagechange", un));
        }
      ),
      []
    ),
    e ? { locale: "en-US", direction: "ltr" } : t
  );
}
var qe = y(P(), 1),
  ln = qe.default.createContext(null);
function Ct(e) {
  let { locale: t, children: a } = e,
    r = lr(),
    o = qe.default.useMemo(() => (t ? { locale: t, direction: aa(t) ? "rtl" : "ltr" } : r), [r, t]);
  return qe.default.createElement(ln.Provider, { value: o }, a);
}
function Q() {
  let e = lr();
  return (0, qe.useContext)(ln) || e;
}
var ms = Symbol.for("react-aria.i18n.locale"),
  bs = Symbol.for("react-aria.i18n.strings"),
  Qe,
  Xe = class e {
    getStringForLocale(t, a) {
      let o = this.getStringsForLocale(a)[t];
      if (!o) throw new Error(`Could not find intl message ${t} in ${a} locale`);
      return o;
    }
    getStringsForLocale(t) {
      let a = this.strings[t];
      return (a || ((a = xs(t, this.strings, this.defaultLocale)), (this.strings[t] = a)), a);
    }
    static getGlobalDictionaryForPackage(t) {
      if (typeof window > "u") return null;
      let a = window[ms];
      if (Qe === void 0) {
        let o = window[bs];
        if (!o) return null;
        Qe = {};
        for (let n in o) Qe[n] = new e({ [a]: o[n] }, a);
      }
      let r = Qe?.[t];
      if (!r)
        throw new Error(
          `Strings for package "${t}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`
        );
      return r;
    }
    constructor(t, a = "en-US") {
      ((this.strings = Object.fromEntries(Object.entries(t).filter(([, r]) => r))),
        (this.defaultLocale = a));
    }
  };
function xs(e, t, a = "en-US") {
  if (t[e]) return t[e];
  let r = gs(e);
  if (t[r]) return t[r];
  for (let o in t) if (o.startsWith(r + "-")) return t[o];
  return t[a];
}
function gs(e) {
  return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
}
var cn = new Map(),
  fn = new Map(),
  St = class {
    format(t, a) {
      let r = this.strings.getStringForLocale(t, this.locale);
      return typeof r == "function" ? r(a, this) : r;
    }
    plural(t, a, r = "cardinal") {
      let o = a["=" + t];
      if (o) return typeof o == "function" ? o() : o;
      let n = this.locale + ":" + r,
        s = cn.get(n);
      s || ((s = new Intl.PluralRules(this.locale, { type: r })), cn.set(n, s));
      let i = s.select(t);
      return ((o = a[i] || a.other), typeof o == "function" ? o() : o);
    }
    number(t) {
      let a = fn.get(this.locale);
      return (a || ((a = new Intl.NumberFormat(this.locale)), fn.set(this.locale, a)), a.format(t));
    }
    select(t, a) {
      let r = t[a] || t.other;
      return typeof r == "function" ? r() : r;
    }
    constructor(t, a) {
      ((this.locale = t), (this.strings = a));
    }
  };
var pn = y(P(), 1),
  $n = new WeakMap();
function vs(e) {
  let t = $n.get(e);
  return (t || ((t = new Xe(e)), $n.set(e, t)), t);
}
function mn(e, t) {
  return (t && Xe.getGlobalDictionaryForPackage(t)) || vs(e);
}
function fe(e, t) {
  let { locale: a } = Q(),
    r = mn(e, t);
  return (0, pn.useMemo)(() => new St(a, r), [a, r]);
}
var bn = y(P(), 1);
function J(e) {
  e = pt(e ?? {}, Ds);
  let { locale: t } = Q();
  return (0, bn.useMemo)(() => new Ft(t, e), [t, e]);
}
function Ds(e, t) {
  if (e === t) return !0;
  let a = Object.keys(e),
    r = Object.keys(t);
  if (a.length !== r.length) return !1;
  for (let o of a) if (t[o] !== e[o]) return !1;
  return !0;
}
function oa(e, t) {
  let {
      elementType: a = "button",
      isDisabled: r,
      onPress: o,
      onPressStart: n,
      onPressEnd: s,
      onPressUp: i,
      onPressChange: d,
      preventFocusOnPress: l,
      allowFocusWhenDisabled: f,
      onClick: b,
      href: m,
      target: h,
      rel: v,
      type: $ = "button",
    } = e,
    g;
  a === "button"
    ? (g = { type: $, disabled: r })
    : (g = {
        role: "button",
        href: a === "a" && !r ? m : void 0,
        target: a === "a" ? h : void 0,
        type: a === "input" ? $ : void 0,
        disabled: a === "input" ? r : void 0,
        "aria-disabled": !r || a === "input" ? void 0 : r,
        rel: a === "a" ? v : void 0,
      });
  let { pressProps: E, isPressed: F } = We({
      onPressStart: n,
      onPressEnd: s,
      onPressChange: d,
      onPress: o,
      onPressUp: i,
      onClick: b,
      isDisabled: r,
      preventFocusOnPress: l,
      ref: t,
    }),
    { focusableProps: k } = ta(e, t);
  f && (k.tabIndex = r ? -1 : k.tabIndex);
  let x = L(k, E, Y(e, { labelable: !0 }));
  return {
    isPressed: F,
    buttonProps: L(g, x, {
      "aria-haspopup": e["aria-haspopup"],
      "aria-expanded": e["aria-expanded"],
      "aria-controls": e["aria-controls"],
      "aria-pressed": e["aria-pressed"],
      "aria-current": e["aria-current"],
    }),
  };
}
var ve = y(P(), 1);
function Je(e = {}) {
  let { autoFocus: t = !1, isTextInput: a, within: r } = e,
    o = (0, ve.useRef)({ isFocused: !1, isFocusVisible: t || ea() }),
    [n, s] = (0, ve.useState)(!1),
    [i, d] = (0, ve.useState)(() => o.current.isFocused && o.current.isFocusVisible),
    l = (0, ve.useCallback)(() => d(o.current.isFocused && o.current.isFocusVisible), []),
    f = (0, ve.useCallback)(
      (h) => {
        ((o.current.isFocused = h), s(h), l());
      },
      [l]
    );
  rr(
    (h) => {
      ((o.current.isFocusVisible = h), l());
    },
    [],
    { isTextInput: a }
  );
  let { focusProps: b } = Ue({ isDisabled: r, onFocusChange: f }),
    { focusWithinProps: m } = Ye({ isDisabled: !r, onFocusWithinChange: f });
  return { isFocused: n, isFocusVisible: i, focusProps: r ? m : b };
}
var cr = {};
cr = {
  dateRange: (e) => `${e.startDate} \u0625\u0644\u0649 ${e.endDate}`,
  dateSelected: (e) => `${e.date} \u0627\u0644\u0645\u062D\u062F\u062F`,
  finishRangeSelectionPrompt:
    "\u0627\u0646\u0642\u0631 \u0644\u0625\u0646\u0647\u0627\u0621 \u0639\u0645\u0644\u064A\u0629 \u062A\u062D\u062F\u064A\u062F \u0646\u0637\u0627\u0642 \u0627\u0644\u062A\u0627\u0631\u064A\u062E",
  maximumDate: "\u0622\u062E\u0631 \u062A\u0627\u0631\u064A\u062E \u0645\u062A\u0627\u062D",
  minimumDate: "\u0623\u0648\u0644 \u062A\u0627\u0631\u064A\u062E \u0645\u062A\u0627\u062D",
  next: "\u0627\u0644\u062A\u0627\u0644\u064A",
  previous: "\u0627\u0644\u0633\u0627\u0628\u0642",
  selectedDateDescription: (e) =>
    `\u062A\u0627\u0631\u064A\u062E \u0645\u062D\u062F\u062F: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u0627\u0644\u0645\u062F\u0649 \u0627\u0644\u0632\u0645\u0646\u064A \u0627\u0644\u0645\u062D\u062F\u062F: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u0627\u0646\u0642\u0631 \u0644\u0628\u062F\u0621 \u0639\u0645\u0644\u064A\u0629 \u062A\u062D\u062F\u064A\u062F \u0646\u0637\u0627\u0642 \u0627\u0644\u062A\u0627\u0631\u064A\u062E",
  todayDate: (e) => `\u0627\u0644\u064A\u0648\u0645\u060C ${e.date}`,
  todayDateSelected: (e) =>
    `\u0627\u0644\u064A\u0648\u0645\u060C ${e.date} \u0645\u062D\u062F\u062F`,
};
var fr = {};
fr = {
  dateRange: (e) => `${e.startDate} \u0434\u043E ${e.endDate}`,
  dateSelected: (e) => `\u0418\u0437\u0431\u0440\u0430\u043D\u043E \u0435 ${e.date}`,
  finishRangeSelectionPrompt:
    "\u041D\u0430\u0442\u0438\u0441\u043D\u0435\u0442\u0435, \u0437\u0430 \u0434\u0430 \u0434\u043E\u0432\u044A\u0440\u0448\u0438\u0442\u0435 \u0438\u0437\u0431\u043E\u0440\u0430 \u043D\u0430 \u0432\u0440\u0435\u043C\u0435\u0432\u0438 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B",
  maximumDate:
    "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0430 \u043D\u0430\u043B\u0438\u0447\u043D\u0430 \u0434\u0430\u0442\u0430",
  minimumDate:
    "\u041F\u044A\u0440\u0432\u0430 \u043D\u0430\u043B\u0438\u0447\u043D\u0430 \u0434\u0430\u0442\u0430",
  next: "\u041D\u0430\u043F\u0440\u0435\u0434",
  previous: "\u041D\u0430\u0437\u0430\u0434",
  selectedDateDescription: (e) =>
    `\u0418\u0437\u0431\u0440\u0430\u043D\u0430 \u0434\u0430\u0442\u0430: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u0418\u0437\u0431\u0440\u0430\u043D \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u041D\u0430\u0442\u0438\u0441\u043D\u0435\u0442\u0435, \u0437\u0430 \u0434\u0430 \u043F\u0440\u0438\u0441\u0442\u044A\u043F\u0438\u0442\u0435 \u043A\u044A\u043C \u0438\u0437\u0431\u043E\u0440\u0430 \u043D\u0430 \u0432\u0440\u0435\u043C\u0435\u0432\u0438 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B",
  todayDate: (e) => `\u0414\u043D\u0435\u0441, ${e.date}`,
  todayDateSelected: (e) =>
    `\u0414\u043D\u0435\u0441, ${e.date} \u0441\u0430 \u0438\u0437\u0431\u0440\u0430\u043D\u0438`,
};
var $r = {};
$r = {
  dateRange: (e) => `${e.startDate} a\u017E ${e.endDate}`,
  dateSelected: (e) => `Vybr\xE1no ${e.date}`,
  finishRangeSelectionPrompt: "Kliknut\xEDm dokon\u010D\xEDte v\xFDb\u011Br rozsahu dat",
  maximumDate: "Posledn\xED dostupn\xE9 datum",
  minimumDate: "Prvn\xED dostupn\xE9 datum",
  next: "Dal\u0161\xED",
  previous: "P\u0159edchoz\xED",
  selectedDateDescription: (e) => `Vybran\xE9 datum: ${e.date}`,
  selectedRangeDescription: (e) => `Vybran\xE9 obdob\xED: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknut\xEDm zah\xE1j\xEDte v\xFDb\u011Br rozsahu dat",
  todayDate: (e) => `Dnes, ${e.date}`,
  todayDateSelected: (e) => `Dnes, vybr\xE1no ${e.date}`,
};
var pr = {};
pr = {
  dateRange: (e) => `${e.startDate} til ${e.endDate}`,
  dateSelected: (e) => `${e.date} valgt`,
  finishRangeSelectionPrompt: "Klik for at fuldf\xF8re valg af datoomr\xE5de",
  maximumDate: "Sidste ledige dato",
  minimumDate: "F\xF8rste ledige dato",
  next: "N\xE6ste",
  previous: "Forrige",
  selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
  selectedRangeDescription: (e) => `Valgt interval: ${e.dateRange}`,
  startRangeSelectionPrompt: "Klik for at starte valg af datoomr\xE5de",
  todayDate: (e) => `I dag, ${e.date}`,
  todayDateSelected: (e) => `I dag, ${e.date} valgt`,
};
var mr = {};
mr = {
  dateRange: (e) => `${e.startDate} bis ${e.endDate}`,
  dateSelected: (e) => `${e.date} ausgew\xE4hlt`,
  finishRangeSelectionPrompt: "Klicken, um die Auswahl des Datumsbereichs zu beenden",
  maximumDate: "Letztes verf\xFCgbares Datum",
  minimumDate: "Erstes verf\xFCgbares Datum",
  next: "Weiter",
  previous: "Zur\xFCck",
  selectedDateDescription: (e) => `Ausgew\xE4hltes Datum: ${e.date}`,
  selectedRangeDescription: (e) => `Ausgew\xE4hlter Bereich: ${e.dateRange}`,
  startRangeSelectionPrompt: "Klicken, um die Auswahl des Datumsbereichs zu beginnen",
  todayDate: (e) => `Heute, ${e.date}`,
  todayDateSelected: (e) => `Heute, ${e.date} ausgew\xE4hlt`,
};
var br = {};
br = {
  dateRange: (e) => `${e.startDate} \u03AD\u03C9\u03C2 ${e.endDate}`,
  dateSelected: (e) => `\u0395\u03C0\u03B9\u03BB\u03AD\u03C7\u03B8\u03B7\u03BA\u03B5 ${e.date}`,
  finishRangeSelectionPrompt:
    "\u039A\u03AC\u03BD\u03C4\u03B5 \u03BA\u03BB\u03B9\u03BA \u03B3\u03B9\u03B1 \u03BD\u03B1 \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03C3\u03B5\u03C4\u03B5 \u03C4\u03B7\u03BD \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE \u03B5\u03CD\u03C1\u03BF\u03C5\u03C2 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03B9\u03CE\u03BD",
  maximumDate:
    "\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B1 \u03B4\u03B9\u03B1\u03B8\u03AD\u03C3\u03B9\u03BC\u03B7 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1",
  minimumDate:
    "\u03A0\u03C1\u03CE\u03C4\u03B7 \u03B4\u03B9\u03B1\u03B8\u03AD\u03C3\u03B9\u03BC\u03B7 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1",
  next: "\u0395\u03C0\u03CC\u03BC\u03B5\u03BD\u03BF",
  previous: "\u03A0\u03C1\u03BF\u03B7\u03B3\u03BF\u03CD\u03BC\u03B5\u03BD\u03BF",
  selectedDateDescription: (e) =>
    `\u0395\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03B7 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u0395\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03BF \u03B5\u03CD\u03C1\u03BF\u03C2: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u039A\u03AC\u03BD\u03C4\u03B5 \u03BA\u03BB\u03B9\u03BA \u03B3\u03B9\u03B1 \u03BD\u03B1 \u03BE\u03B5\u03BA\u03B9\u03BD\u03AE\u03C3\u03B5\u03C4\u03B5 \u03C4\u03B7\u03BD \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE \u03B5\u03CD\u03C1\u03BF\u03C5\u03C2 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03B9\u03CE\u03BD",
  todayDate: (e) => `\u03A3\u03AE\u03BC\u03B5\u03C1\u03B1, ${e.date}`,
  todayDateSelected: (e) =>
    `\u03A3\u03AE\u03BC\u03B5\u03C1\u03B1, \u03B5\u03C0\u03B9\u03BB\u03AD\u03C7\u03C4\u03B7\u03BA\u03B5 ${e.date}`,
};
var xr = {};
xr = {
  previous: "Previous",
  next: "Next",
  selectedDateDescription: (e) => `Selected Date: ${e.date}`,
  selectedRangeDescription: (e) => `Selected Range: ${e.dateRange}`,
  todayDate: (e) => `Today, ${e.date}`,
  todayDateSelected: (e) => `Today, ${e.date} selected`,
  dateSelected: (e) => `${e.date} selected`,
  startRangeSelectionPrompt: "Click to start selecting date range",
  finishRangeSelectionPrompt: "Click to finish selecting date range",
  minimumDate: "First available date",
  maximumDate: "Last available date",
  dateRange: (e) => `${e.startDate} to ${e.endDate}`,
};
var gr = {};
gr = {
  dateRange: (e) => `${e.startDate} a ${e.endDate}`,
  dateSelected: (e) => `${e.date} seleccionado`,
  finishRangeSelectionPrompt: "Haga clic para terminar de seleccionar rango de fechas",
  maximumDate: "\xDAltima fecha disponible",
  minimumDate: "Primera fecha disponible",
  next: "Siguiente",
  previous: "Anterior",
  selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
  selectedRangeDescription: (e) => `Intervalo seleccionado: ${e.dateRange}`,
  startRangeSelectionPrompt: "Haga clic para comenzar a seleccionar un rango de fechas",
  todayDate: (e) => `Hoy, ${e.date}`,
  todayDateSelected: (e) => `Hoy, ${e.date} seleccionado`,
};
var vr = {};
vr = {
  dateRange: (e) => `${e.startDate} kuni ${e.endDate}`,
  dateSelected: (e) => `${e.date} valitud`,
  finishRangeSelectionPrompt: "Kl\xF5psake kuup\xE4evavahemiku valimise l\xF5petamiseks",
  maximumDate: "Viimane saadaolev kuup\xE4ev",
  minimumDate: "Esimene saadaolev kuup\xE4ev",
  next: "J\xE4rgmine",
  previous: "Eelmine",
  selectedDateDescription: (e) => `Valitud kuup\xE4ev: ${e.date}`,
  selectedRangeDescription: (e) => `Valitud vahemik: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kl\xF5psake kuup\xE4evavahemiku valimiseks",
  todayDate: (e) => `T\xE4na, ${e.date}`,
  todayDateSelected: (e) => `T\xE4na, ${e.date} valitud`,
};
var Dr = {};
Dr = {
  dateRange: (e) => `${e.startDate} \u2013 ${e.endDate}`,
  dateSelected: (e) => `${e.date} valittu`,
  finishRangeSelectionPrompt:
    "Lopeta p\xE4iv\xE4m\xE4\xE4r\xE4alueen valinta napsauttamalla t\xE4t\xE4.",
  maximumDate: "Viimeinen varattavissa oleva p\xE4iv\xE4m\xE4\xE4r\xE4",
  minimumDate: "Ensimm\xE4inen varattavissa oleva p\xE4iv\xE4m\xE4\xE4r\xE4",
  next: "Seuraava",
  previous: "Edellinen",
  selectedDateDescription: (e) => `Valittu p\xE4iv\xE4m\xE4\xE4r\xE4: ${e.date}`,
  selectedRangeDescription: (e) => `Valittu aikav\xE4li: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "Aloita p\xE4iv\xE4m\xE4\xE4r\xE4alueen valinta napsauttamalla t\xE4t\xE4.",
  todayDate: (e) => `T\xE4n\xE4\xE4n, ${e.date}`,
  todayDateSelected: (e) => `T\xE4n\xE4\xE4n, ${e.date} valittu`,
};
var hr = {};
hr = {
  dateRange: (e) => `${e.startDate} \xE0 ${e.endDate}`,
  dateSelected: (e) => `${e.date} s\xE9lectionn\xE9`,
  finishRangeSelectionPrompt: "Cliquer pour finir de s\xE9lectionner la plage de dates",
  maximumDate: "Derni\xE8re date disponible",
  minimumDate: "Premi\xE8re date disponible",
  next: "Suivant",
  previous: "Pr\xE9c\xE9dent",
  selectedDateDescription: (e) => `Date s\xE9lectionn\xE9e\xA0: ${e.date}`,
  selectedRangeDescription: (e) => `Plage s\xE9lectionn\xE9e\xA0: ${e.dateRange}`,
  startRangeSelectionPrompt: "Cliquer pour commencer \xE0 s\xE9lectionner la plage de dates",
  todayDate: (e) => `Aujourd'hui, ${e.date}`,
  todayDateSelected: (e) => `Aujourd\u2019hui, ${e.date} s\xE9lectionn\xE9`,
};
var Cr = {};
Cr = {
  dateRange: (e) => `${e.startDate} \u05E2\u05D3 ${e.endDate}`,
  dateSelected: (e) => `${e.date} \u05E0\u05D1\u05D7\u05E8`,
  finishRangeSelectionPrompt:
    "\u05D7\u05E5 \u05DB\u05D3\u05D9 \u05DC\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D1\u05D7\u05D9\u05E8\u05EA \u05D8\u05D5\u05D5\u05D7 \u05D4\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD",
  maximumDate:
    "\u05EA\u05D0\u05E8\u05D9\u05DA \u05E4\u05E0\u05D5\u05D9 \u05D0\u05D7\u05E8\u05D5\u05DF",
  minimumDate:
    "\u05EA\u05D0\u05E8\u05D9\u05DA \u05E4\u05E0\u05D5\u05D9 \u05E8\u05D0\u05E9\u05D5\u05DF",
  next: "\u05D4\u05D1\u05D0",
  previous: "\u05D4\u05E7\u05D5\u05D3\u05DD",
  selectedDateDescription: (e) =>
    `\u05EA\u05D0\u05E8\u05D9\u05DA \u05E0\u05D1\u05D7\u05E8: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u05D8\u05D5\u05D5\u05D7 \u05E0\u05D1\u05D7\u05E8: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u05DC\u05D7\u05E5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1\u05D1\u05D7\u05D9\u05E8\u05EA \u05D8\u05D5\u05D5\u05D7 \u05D4\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD",
  todayDate: (e) => `\u05D4\u05D9\u05D5\u05DD, ${e.date}`,
  todayDateSelected: (e) => `\u05D4\u05D9\u05D5\u05DD, ${e.date} \u05E0\u05D1\u05D7\u05E8`,
};
var Sr = {};
Sr = {
  dateRange: (e) => `${e.startDate} do ${e.endDate}`,
  dateSelected: (e) => `${e.date} odabran`,
  finishRangeSelectionPrompt: "Kliknite da dovr\u0161ite raspon odabranih datuma",
  maximumDate: "Posljednji raspolo\u017Eivi datum",
  minimumDate: "Prvi raspolo\u017Eivi datum",
  next: "Sljede\u0107i",
  previous: "Prethodni",
  selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
  selectedRangeDescription: (e) => `Odabrani raspon: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknite da zapo\u010Dnete raspon odabranih datuma",
  todayDate: (e) => `Danas, ${e.date}`,
  todayDateSelected: (e) => `Danas, odabran ${e.date}`,
};
var yr = {};
yr = {
  dateRange: (e) => `${e.startDate}\u2013${e.endDate}`,
  dateSelected: (e) => `${e.date} kiv\xE1lasztva`,
  finishRangeSelectionPrompt:
    "Kattintson a d\xE1tumtartom\xE1ny kijel\xF6l\xE9s\xE9nek befejez\xE9s\xE9hez",
  maximumDate: "Utols\xF3 el\xE9rhet\u0151 d\xE1tum",
  minimumDate: "Az els\u0151 el\xE9rhet\u0151 d\xE1tum",
  next: "K\xF6vetkez\u0151",
  previous: "El\u0151z\u0151",
  selectedDateDescription: (e) => `Kijel\xF6lt d\xE1tum: ${e.date}`,
  selectedRangeDescription: (e) => `Kijel\xF6lt tartom\xE1ny: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "Kattintson a d\xE1tumtartom\xE1ny kijel\xF6l\xE9s\xE9nek ind\xEDt\xE1s\xE1hoz",
  todayDate: (e) => `Ma, ${e.date}`,
  todayDateSelected: (e) => `Ma, ${e.date} kijel\xF6lve`,
};
var Pr = {};
Pr = {
  dateRange: (e) => `Da ${e.startDate} a ${e.endDate}`,
  dateSelected: (e) => `${e.date} selezionata`,
  finishRangeSelectionPrompt: "Fai clic per completare la selezione dell\u2019intervallo di date",
  maximumDate: "Ultima data disponibile",
  minimumDate: "Prima data disponibile",
  next: "Successivo",
  previous: "Precedente",
  selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
  selectedRangeDescription: (e) => `Intervallo selezionato: ${e.dateRange}`,
  startRangeSelectionPrompt: "Fai clic per selezionare l\u2019intervallo di date",
  todayDate: (e) => `Oggi, ${e.date}`,
  todayDateSelected: (e) => `Oggi, ${e.date} selezionata`,
};
var Er = {};
Er = {
  dateRange: (e) => `${e.startDate} \u304B\u3089 ${e.endDate}`,
  dateSelected: (e) => `${e.date} \u3092\u9078\u629E`,
  finishRangeSelectionPrompt:
    "\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u65E5\u4ED8\u7BC4\u56F2\u306E\u9078\u629E\u3092\u7D42\u4E86",
  maximumDate: "\u6700\u7D42\u5229\u7528\u53EF\u80FD\u65E5",
  minimumDate: "\u6700\u521D\u306E\u5229\u7528\u53EF\u80FD\u65E5",
  next: "\u6B21\u3078",
  previous: "\u524D\u3078",
  selectedDateDescription: (e) => `\u9078\u629E\u3057\u305F\u65E5\u4ED8 : ${e.date}`,
  selectedRangeDescription: (e) => `\u9078\u629E\u7BC4\u56F2 : ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u65E5\u4ED8\u7BC4\u56F2\u306E\u9078\u629E\u3092\u958B\u59CB",
  todayDate: (e) => `\u672C\u65E5\u3001${e.date}`,
  todayDateSelected: (e) => `\u672C\u65E5\u3001${e.date} \u3092\u9078\u629E`,
};
var Tr = {};
Tr = {
  dateRange: (e) => `${e.startDate} ~ ${e.endDate}`,
  dateSelected: (e) => `${e.date} \uC120\uD0DD\uB428`,
  finishRangeSelectionPrompt:
    "\uB0A0\uC9DC \uBC94\uC704 \uC120\uD0DD\uC744 \uC644\uB8CC\uD558\uB824\uBA74 \uD074\uB9AD\uD558\uC2ED\uC2DC\uC624.",
  maximumDate: "\uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uC77C\uC790",
  minimumDate: "\uCC98\uC74C\uC73C\uB85C \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uC77C\uC790",
  next: "\uB2E4\uC74C",
  previous: "\uC774\uC804",
  selectedDateDescription: (e) => `\uC120\uD0DD \uC77C\uC790: ${e.date}`,
  selectedRangeDescription: (e) => `\uC120\uD0DD \uBC94\uC704: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\uB0A0\uC9DC \uBC94\uC704 \uC120\uD0DD\uC744 \uC2DC\uC791\uD558\uB824\uBA74 \uD074\uB9AD\uD558\uC2ED\uC2DC\uC624.",
  todayDate: (e) => `\uC624\uB298, ${e.date}`,
  todayDateSelected: (e) => `\uC624\uB298, ${e.date} \uC120\uD0DD\uB428`,
};
var Rr = {};
Rr = {
  dateRange: (e) => `Nuo ${e.startDate} iki ${e.endDate}`,
  dateSelected: (e) => `Pasirinkta ${e.date}`,
  finishRangeSelectionPrompt:
    "Spustel\u0117kite, kad baigtum\u0117te pasirinkti dat\u0173 interval\u0105",
  maximumDate: "Paskutin\u0117 galima data",
  minimumDate: "Pirmoji galima data",
  next: "Paskesnis",
  previous: "Ankstesnis",
  selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
  selectedRangeDescription: (e) => `Pasirinktas intervalas: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "Spustel\u0117kite, kad prad\u0117tum\u0117te pasirinkti dat\u0173 interval\u0105",
  todayDate: (e) => `\u0160iandien, ${e.date}`,
  todayDateSelected: (e) => `\u0160iandien, pasirinkta ${e.date}`,
};
var Fr = {};
Fr = {
  dateRange: (e) => `No ${e.startDate} l\u012Bdz ${e.endDate}`,
  dateSelected: (e) => `Atlas\u012Bts: ${e.date}`,
  finishRangeSelectionPrompt: "Noklik\u0161\u0137iniet, lai pabeigtu datumu diapazona atlasi",
  maximumDate: "P\u0113d\u0113jais pieejamais datums",
  minimumDate: "Pirmais pieejamais datums",
  next: "T\u0101l\u0101k",
  previous: "Atpaka\u013C",
  selectedDateDescription: (e) => `Atlas\u012Btais datums: ${e.date}`,
  selectedRangeDescription: (e) => `Atlas\u012Btais diapazons: ${e.dateRange}`,
  startRangeSelectionPrompt: "Noklik\u0161\u0137iniet, lai s\u0101ktu datumu diapazona atlasi",
  todayDate: (e) => `\u0160odien, ${e.date}`,
  todayDateSelected: (e) => `Atlas\u012Bta \u0161odiena, ${e.date}`,
};
var Br = {};
Br = {
  dateRange: (e) => `${e.startDate} til ${e.endDate}`,
  dateSelected: (e) => `${e.date} valgt`,
  finishRangeSelectionPrompt: "Klikk for \xE5 fullf\xF8re valg av datoomr\xE5de",
  maximumDate: "Siste tilgjengelige dato",
  minimumDate: "F\xF8rste tilgjengelige dato",
  next: "Neste",
  previous: "Forrige",
  selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
  selectedRangeDescription: (e) => `Valgt omr\xE5de: ${e.dateRange}`,
  startRangeSelectionPrompt: "Klikk for \xE5 starte valg av datoomr\xE5de",
  todayDate: (e) => `I dag, ${e.date}`,
  todayDateSelected: (e) => `I dag, ${e.date} valgt`,
};
var wr = {};
wr = {
  dateRange: (e) => `${e.startDate} tot ${e.endDate}`,
  dateSelected: (e) => `${e.date} geselecteerd`,
  finishRangeSelectionPrompt: "Klik om de selectie van het datumbereik te voltooien",
  maximumDate: "Laatste beschikbare datum",
  minimumDate: "Eerste beschikbare datum",
  next: "Volgende",
  previous: "Vorige",
  selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
  selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.dateRange}`,
  startRangeSelectionPrompt: "Klik om het datumbereik te selecteren",
  todayDate: (e) => `Vandaag, ${e.date}`,
  todayDateSelected: (e) => `Vandaag, ${e.date} geselecteerd`,
};
var Lr = {};
Lr = {
  dateRange: (e) => `${e.startDate} do ${e.endDate}`,
  dateSelected: (e) => `Wybrano ${e.date}`,
  finishRangeSelectionPrompt: "Kliknij, aby zako\u0144czy\u0107 wyb\xF3r zakresu dat",
  maximumDate: "Ostatnia dost\u0119pna data",
  minimumDate: "Pierwsza dost\u0119pna data",
  next: "Dalej",
  previous: "Wstecz",
  selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
  selectedRangeDescription: (e) => `Wybrany zakres: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknij, aby rozpocz\u0105\u0107 wyb\xF3r zakresu dat",
  todayDate: (e) => `Dzisiaj, ${e.date}`,
  todayDateSelected: (e) => `Dzisiaj wybrano ${e.date}`,
};
var kr = {};
kr = {
  dateRange: (e) => `${e.startDate} a ${e.endDate}`,
  dateSelected: (e) => `${e.date} selecionado`,
  finishRangeSelectionPrompt: "Clique para concluir a sele\xE7\xE3o do intervalo de datas",
  maximumDate: "\xDAltima data dispon\xEDvel",
  minimumDate: "Primeira data dispon\xEDvel",
  next: "Pr\xF3ximo",
  previous: "Anterior",
  selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
  selectedRangeDescription: (e) => `Intervalo selecionado: ${e.dateRange}`,
  startRangeSelectionPrompt: "Clique para iniciar a sele\xE7\xE3o do intervalo de datas",
  todayDate: (e) => `Hoje, ${e.date}`,
  todayDateSelected: (e) => `Hoje, ${e.date} selecionado`,
};
var Ar = {};
Ar = {
  dateRange: (e) => `${e.startDate} a ${e.endDate}`,
  dateSelected: (e) => `${e.date} selecionado`,
  finishRangeSelectionPrompt: "Clique para terminar de selecionar o intervalo de datas",
  maximumDate: "\xDAltima data dispon\xEDvel",
  minimumDate: "Primeira data dispon\xEDvel",
  next: "Pr\xF3ximo",
  previous: "Anterior",
  selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
  selectedRangeDescription: (e) => `Intervalo selecionado: ${e.dateRange}`,
  startRangeSelectionPrompt: "Clique para come\xE7ar a selecionar o intervalo de datas",
  todayDate: (e) => `Hoje, ${e.date}`,
  todayDateSelected: (e) => `Hoje, ${e.date} selecionado`,
};
var Ir = {};
Ir = {
  dateRange: (e) => `De la ${e.startDate} p\xE2n\u0103 la ${e.endDate}`,
  dateSelected: (e) => `${e.date} selectat\u0103`,
  finishRangeSelectionPrompt:
    "Ap\u0103sa\u0163i pentru a finaliza selec\u0163ia razei pentru dat\u0103",
  maximumDate: "Ultima dat\u0103 disponibil\u0103",
  minimumDate: "Prima dat\u0103 disponibil\u0103",
  next: "Urm\u0103torul",
  previous: "\xCEnainte",
  selectedDateDescription: (e) => `Dat\u0103 selectat\u0103: ${e.date}`,
  selectedRangeDescription: (e) => `Interval selectat: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "Ap\u0103sa\u0163i pentru a \xEEncepe selec\u0163ia razei pentru dat\u0103",
  todayDate: (e) => `Ast\u0103zi, ${e.date}`,
  todayDateSelected: (e) => `Azi, ${e.date} selectat\u0103`,
};
var Mr = {};
Mr = {
  dateRange: (e) => `\u0421 ${e.startDate} \u043F\u043E ${e.endDate}`,
  dateSelected: (e) => `\u0412\u044B\u0431\u0440\u0430\u043D\u043E ${e.date}`,
  finishRangeSelectionPrompt:
    "\u0429\u0435\u043B\u043A\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0432\u044B\u0431\u043E\u0440 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0434\u0430\u0442",
  maximumDate:
    "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u0434\u0430\u0442\u0430",
  minimumDate:
    "\u041F\u0435\u0440\u0432\u0430\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u0434\u0430\u0442\u0430",
  next: "\u0414\u0430\u043B\u0435\u0435",
  previous: "\u041D\u0430\u0437\u0430\u0434",
  selectedDateDescription: (e) =>
    `\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u0430\u044F \u0434\u0430\u0442\u0430: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u0429\u0435\u043B\u043A\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C \u0432\u044B\u0431\u043E\u0440 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0434\u0430\u0442",
  todayDate: (e) => `\u0421\u0435\u0433\u043E\u0434\u043D\u044F, ${e.date}`,
  todayDateSelected: (e) =>
    `\u0421\u0435\u0433\u043E\u0434\u043D\u044F, \u0432\u044B\u0431\u0440\u0430\u043D\u043E ${e.date}`,
};
var Or = {};
Or = {
  dateRange: (e) => `Od ${e.startDate} do ${e.endDate}`,
  dateSelected: (e) => `Vybrat\xFD d\xE1tum ${e.date}`,
  finishRangeSelectionPrompt: "Kliknut\xEDm dokon\u010D\xEDte v\xFDber rozsahu d\xE1tumov",
  maximumDate: "Posledn\xFD dostupn\xFD d\xE1tum",
  minimumDate: "Prv\xFD dostupn\xFD d\xE1tum",
  next: "Nasleduj\xFAce",
  previous: "Predch\xE1dzaj\xFAce",
  selectedDateDescription: (e) => `Vybrat\xFD d\xE1tum: ${e.date}`,
  selectedRangeDescription: (e) => `Vybrat\xFD rozsah: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknut\xEDm spust\xEDte v\xFDber rozsahu d\xE1tumov",
  todayDate: (e) => `Dnes ${e.date}`,
  todayDateSelected: (e) => `Vybrat\xFD dne\u0161n\xFD d\xE1tum ${e.date}`,
};
var Nr = {};
Nr = {
  dateRange: (e) => `${e.startDate} do ${e.endDate}`,
  dateSelected: (e) => `${e.date} izbrano`,
  finishRangeSelectionPrompt: "Kliknite za dokon\u010Danje izbire datumskega obsega",
  maximumDate: "Zadnji razpolo\u017Eljivi datum",
  minimumDate: "Prvi razpolo\u017Eljivi datum",
  next: "Naprej",
  previous: "Nazaj",
  selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
  selectedRangeDescription: (e) => `Izbrano obmo\u010Dje: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknite za za\u010Detek izbire datumskega obsega",
  todayDate: (e) => `Danes, ${e.date}`,
  todayDateSelected: (e) => `Danes, ${e.date} izbrano`,
};
var Vr = {};
Vr = {
  dateRange: (e) => `${e.startDate} do ${e.endDate}`,
  dateSelected: (e) => `${e.date} izabran`,
  finishRangeSelectionPrompt: "Kliknite da dovr\u0161ite opseg izabranih datuma",
  maximumDate: "Zadnji raspolo\u017Eivi datum",
  minimumDate: "Prvi raspolo\u017Eivi datum",
  next: "Slede\u0107i",
  previous: "Prethodni",
  selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
  selectedRangeDescription: (e) => `Izabrani period: ${e.dateRange}`,
  startRangeSelectionPrompt: "Kliknite da zapo\u010Dnete opseg izabranih datuma",
  todayDate: (e) => `Danas, ${e.date}`,
  todayDateSelected: (e) => `Danas, izabran ${e.date}`,
};
var Hr = {};
Hr = {
  dateRange: (e) => `${e.startDate} till ${e.endDate}`,
  dateSelected: (e) => `${e.date} har valts`,
  finishRangeSelectionPrompt: "Klicka f\xF6r att avsluta val av datumintervall",
  maximumDate: "Sista tillg\xE4ngliga datum",
  minimumDate: "F\xF6rsta tillg\xE4ngliga datum",
  next: "N\xE4sta",
  previous: "F\xF6reg\xE5ende",
  selectedDateDescription: (e) => `Valt datum: ${e.date}`,
  selectedRangeDescription: (e) => `Valt intervall: ${e.dateRange}`,
  startRangeSelectionPrompt: "Klicka f\xF6r att v\xE4lja datumintervall",
  todayDate: (e) => `Idag, ${e.date}`,
  todayDateSelected: (e) => `Idag, ${e.date} har valts`,
};
var Gr = {};
Gr = {
  dateRange: (e) => `${e.startDate} - ${e.endDate}`,
  dateSelected: (e) => `${e.date} se\xE7ildi`,
  finishRangeSelectionPrompt:
    "Tarih aral\u0131\u011F\u0131 se\xE7imini tamamlamak i\xE7in t\u0131klay\u0131n",
  maximumDate: "Son m\xFCsait tarih",
  minimumDate: "\u0130lk m\xFCsait tarih",
  next: "Sonraki",
  previous: "\xD6nceki",
  selectedDateDescription: (e) => `Se\xE7ilen Tarih: ${e.date}`,
  selectedRangeDescription: (e) => `Se\xE7ilen Aral\u0131k: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "Tarih aral\u0131\u011F\u0131 se\xE7imini ba\u015Flatmak i\xE7in t\u0131klay\u0131n",
  todayDate: (e) => `Bug\xFCn, ${e.date}`,
  todayDateSelected: (e) => `Bug\xFCn, ${e.date} se\xE7ildi`,
};
var Kr = {};
Kr = {
  dateRange: (e) => `${e.startDate} \u2014 ${e.endDate}`,
  dateSelected: (e) => `\u0412\u0438\u0431\u0440\u0430\u043D\u043E ${e.date}`,
  finishRangeSelectionPrompt:
    "\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C, \u0449\u043E\u0431 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0438 \u0432\u0438\u0431\u0456\u0440 \u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u0443 \u0434\u0430\u0442",
  maximumDate:
    "\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u0430\u0442\u0430",
  minimumDate:
    "\u041F\u0435\u0440\u0448\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u0430\u0442\u0430",
  next: "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439",
  previous: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439",
  selectedDateDescription: (e) =>
    `\u0412\u0438\u0431\u0440\u0430\u043D\u0430 \u0434\u0430\u0442\u0430: ${e.date}`,
  selectedRangeDescription: (e) =>
    `\u0412\u0438\u0431\u0440\u0430\u043D\u0438\u0439 \u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D: ${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C, \u0449\u043E\u0431 \u043F\u043E\u0447\u0430\u0442\u0438 \u0432\u0438\u0431\u0456\u0440 \u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u0443 \u0434\u0430\u0442",
  todayDate: (e) => `\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456, ${e.date}`,
  todayDateSelected: (e) =>
    `\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456, \u0432\u0438\u0431\u0440\u0430\u043D\u043E ${e.date}`,
};
var jr = {};
jr = {
  dateRange: (e) => `${e.startDate} \u81F3 ${e.endDate}`,
  dateSelected: (e) => `\u5DF2\u9009\u62E9 ${e.date}`,
  finishRangeSelectionPrompt: "\u5355\u51FB\u4EE5\u5B8C\u6210\u9009\u62E9\u65E5\u671F\u8303\u56F4",
  maximumDate: "\u6700\u540E\u4E00\u4E2A\u53EF\u7528\u65E5\u671F",
  minimumDate: "\u7B2C\u4E00\u4E2A\u53EF\u7528\u65E5\u671F",
  next: "\u4E0B\u4E00\u9875",
  previous: "\u4E0A\u4E00\u9875",
  selectedDateDescription: (e) => `\u9009\u5B9A\u7684\u65E5\u671F\uFF1A${e.date}`,
  selectedRangeDescription: (e) => `\u9009\u5B9A\u7684\u8303\u56F4\uFF1A${e.dateRange}`,
  startRangeSelectionPrompt: "\u5355\u51FB\u4EE5\u5F00\u59CB\u9009\u62E9\u65E5\u671F\u8303\u56F4",
  todayDate: (e) => `\u4ECA\u5929\uFF0C\u5373 ${e.date}`,
  todayDateSelected: (e) => `\u5DF2\u9009\u62E9\u4ECA\u5929\uFF0C\u5373 ${e.date}`,
};
var Wr = {};
Wr = {
  dateRange: (e) => `${e.startDate} \u81F3 ${e.endDate}`,
  dateSelected: (e) => `\u5DF2\u9078\u53D6 ${e.date}`,
  finishRangeSelectionPrompt:
    "\u6309\u4E00\u4E0B\u4EE5\u5B8C\u6210\u9078\u53D6\u65E5\u671F\u7BC4\u570D",
  maximumDate: "\u6700\u5F8C\u4E00\u500B\u53EF\u7528\u65E5\u671F",
  minimumDate: "\u7B2C\u4E00\u500B\u53EF\u7528\u65E5\u671F",
  next: "\u4E0B\u4E00\u9801",
  previous: "\u4E0A\u4E00\u9801",
  selectedDateDescription: (e) => `\u9078\u5B9A\u7684\u65E5\u671F\uFF1A${e.date}`,
  selectedRangeDescription: (e) => `\u9078\u5B9A\u7684\u7BC4\u570D\uFF1A${e.dateRange}`,
  startRangeSelectionPrompt:
    "\u6309\u4E00\u4E0B\u4EE5\u958B\u59CB\u9078\u53D6\u65E5\u671F\u7BC4\u570D",
  todayDate: (e) => `\u4ECA\u5929\uFF0C${e.date}`,
  todayDateSelected: (e) => `\u5DF2\u9078\u53D6\u4ECA\u5929\uFF0C${e.date}`,
};
var De = {};
De = {
  "ar-AE": cr,
  "bg-BG": fr,
  "cs-CZ": $r,
  "da-DK": pr,
  "de-DE": mr,
  "el-GR": br,
  "en-US": xr,
  "es-ES": gr,
  "et-EE": vr,
  "fi-FI": Dr,
  "fr-FR": hr,
  "he-IL": Cr,
  "hr-HR": Sr,
  "hu-HU": yr,
  "it-IT": Pr,
  "ja-JP": Er,
  "ko-KR": Tr,
  "lt-LT": Rr,
  "lv-LV": Fr,
  "nb-NO": Br,
  "nl-NL": wr,
  "pl-PL": Lr,
  "pt-BR": kr,
  "pt-PT": Ar,
  "ro-RO": Ir,
  "ru-RU": Mr,
  "sk-SK": Or,
  "sl-SI": Nr,
  "sr-SP": Vr,
  "sv-SE": Hr,
  "tr-TR": Gr,
  "uk-UA": Kr,
  "zh-CN": jr,
  "zh-TW": Wr,
};
var zr = y(P(), 1);
function xn(e) {
  return e && e.__esModule ? e.default : e;
}
var tt = new WeakMap();
function et(e) {
  return e?.calendar.identifier === "gregory" && e.era === "BC" ? "short" : void 0;
}
function gn(e) {
  let t = fe(xn(De), "@react-aria/calendar"),
    a,
    r;
  var o;
  "highlightedRange" in e
    ? ({ start: a, end: r } = e.highlightedRange || {})
    : (a = r = (o = e.value) !== null && o !== void 0 ? o : void 0);
  let n = J({
      weekday: "long",
      month: "long",
      year: "numeric",
      day: "numeric",
      era: et(a) || et(r),
      timeZone: e.timeZone,
    }),
    s = "anchorDate" in e ? e.anchorDate : null;
  return (0, zr.useMemo)(() => {
    if (!s && a && r)
      if (O(a, r)) {
        let i = n.format(a.toDate(e.timeZone));
        return t.format("selectedDateDescription", { date: i });
      } else {
        let i = _r(n, t, a, r, e.timeZone);
        return t.format("selectedRangeDescription", { dateRange: i });
      }
    return "";
  }, [a, r, s, e.timeZone, t, n]);
}
function yt(e, t, a, r) {
  let o = fe(xn(De), "@react-aria/calendar"),
    n = et(e) || et(t),
    s = J({ month: "long", year: "numeric", era: n, calendar: e.calendar.identifier, timeZone: a }),
    i = J({
      month: "long",
      year: "numeric",
      day: "numeric",
      era: n,
      calendar: e.calendar.identifier,
      timeZone: a,
    });
  return (0, zr.useMemo)(() => {
    if (O(e, Oe(e))) {
      let d = e,
        l = t;
      if (
        (e.calendar.getFormattableMonth && (d = e.calendar.getFormattableMonth(e)),
        t.calendar.getFormattableMonth && (l = t.calendar.getFormattableMonth(t)),
        O(t, ye(e)))
      )
        return s.format(d.toDate(a));
      if (O(t, ye(t))) return r ? _r(s, o, d, l, a) : s.formatRange(d.toDate(a), l.toDate(a));
    }
    return r ? _r(i, o, e, t, a) : i.formatRange(e.toDate(a), t.toDate(a));
  }, [e, t, s, i, o, a, r]);
}
function _r(e, t, a, r, o) {
  let n = e.formatRangeToParts(a.toDate(o), r.toDate(o)),
    s = -1;
  for (let l = 0; l < n.length; l++) {
    let f = n[l];
    if (f.source === "shared" && f.type === "literal") s = l;
    else if (f.source === "endRange") break;
  }
  let i = "",
    d = "";
  for (let l = 0; l < n.length; l++) l < s ? (i += n[l].value) : l > s && (d += n[l].value);
  return t.format("dateRange", { startDate: i, endDate: d });
}
var re = null;
function Ae(e, t = "assertive", a = 7e3) {
  re
    ? re.announce(e, t, a)
    : ((re = new Ur()),
      (typeof IS_REACT_ACT_ENVIRONMENT == "boolean" ? IS_REACT_ACT_ENVIRONMENT : typeof jest < "u")
        ? re.announce(e, t, a)
        : setTimeout(() => {
            re?.isAttached() && re?.announce(e, t, a);
          }, 100));
}
var Ur = class {
  isAttached() {
    var t;
    return (t = this.node) === null || t === void 0 ? void 0 : t.isConnected;
  }
  createLog(t) {
    let a = document.createElement("div");
    return (
      a.setAttribute("role", "log"),
      a.setAttribute("aria-live", t),
      a.setAttribute("aria-relevant", "additions"),
      a
    );
  }
  destroy() {
    this.node && (document.body.removeChild(this.node), (this.node = null));
  }
  announce(t, a = "assertive", r = 7e3) {
    var o, n;
    if (!this.node) return;
    let s = document.createElement("div");
    (typeof t == "object"
      ? (s.setAttribute("role", "img"), s.setAttribute("aria-labelledby", t["aria-labelledby"]))
      : (s.textContent = t),
      a === "assertive"
        ? (o = this.assertiveLog) === null || o === void 0 || o.appendChild(s)
        : (n = this.politeLog) === null || n === void 0 || n.appendChild(s),
      t !== "" &&
        setTimeout(() => {
          s.remove();
        }, r));
  }
  clear(t) {
    this.node &&
      ((!t || t === "assertive") && this.assertiveLog && (this.assertiveLog.innerHTML = ""),
      (!t || t === "polite") && this.politeLog && (this.politeLog.innerHTML = ""));
  }
  constructor() {
    ((this.node = null),
      (this.assertiveLog = null),
      (this.politeLog = null),
      typeof document < "u" &&
        ((this.node = document.createElement("div")),
        (this.node.dataset.liveAnnouncer = "true"),
        Object.assign(this.node.style, {
          border: 0,
          clip: "rect(0 0 0 0)",
          clipPath: "inset(50%)",
          height: "1px",
          margin: "-1px",
          overflow: "hidden",
          padding: 0,
          position: "absolute",
          width: "1px",
          whiteSpace: "nowrap",
        }),
        (this.assertiveLog = this.createLog("assertive")),
        this.node.appendChild(this.assertiveLog),
        (this.politeLog = this.createLog("polite")),
        this.node.appendChild(this.politeLog),
        document.body.prepend(this.node)));
  }
};
var Yr = y(P(), 1);
function hs(e) {
  return e && e.__esModule ? e.default : e;
}
function vn(e, t) {
  let a = fe(hs(De), "@react-aria/calendar"),
    r = Y(e),
    o = yt(t.visibleRange.start, t.visibleRange.end, t.timeZone, !1),
    n = yt(t.visibleRange.start, t.visibleRange.end, t.timeZone, !0);
  jt(() => {
    t.isFocused || Ae(n);
  }, [n]);
  let s = gn(t);
  jt(() => {
    s && Ae(s, "polite", 4e3);
  }, [s]);
  let i = ka([!!e.errorMessage, e.isInvalid, e.validationState]);
  tt.set(t, {
    ariaLabel: e["aria-label"],
    ariaLabelledBy: e["aria-labelledby"],
    errorMessageId: i,
    selectedDateDescription: s,
  });
  let [d, l] = (0, Yr.useState)(!1),
    f = e.isDisabled || t.isNextVisibleRangeInvalid();
  f && d && (l(!1), t.setFocused(!0));
  let [b, m] = (0, Yr.useState)(!1),
    h = e.isDisabled || t.isPreviousVisibleRangeInvalid();
  h && b && (m(!1), t.setFocused(!0));
  let v = dt({
    id: e.id,
    "aria-label": [e["aria-label"], n].filter(Boolean).join(", "),
    "aria-labelledby": e["aria-labelledby"],
  });
  return {
    calendarProps: L(r, v, {
      role: "application",
      "aria-details": e["aria-details"] || void 0,
      "aria-describedby": e["aria-describedby"] || void 0,
    }),
    nextButtonProps: {
      onPress: () => t.focusNextPage(),
      "aria-label": a.format("next"),
      isDisabled: f,
      onFocusChange: l,
    },
    prevButtonProps: {
      onPress: () => t.focusPreviousPage(),
      "aria-label": a.format("previous"),
      isDisabled: h,
      onFocusChange: m,
    },
    errorMessageProps: { id: i },
    title: o,
  };
}
function na(e, t) {
  return vn(e, t);
}
var Dn = y(P(), 1);
function sa(e, t) {
  let {
      startDate: a = t.visibleRange.start,
      endDate: r = t.visibleRange.end,
      firstDayOfWeek: o,
    } = e,
    { direction: n } = Q(),
    s = ($) => {
      switch ($.key) {
        case "Enter":
        case " ":
          ($.preventDefault(), t.selectFocusedDate());
          break;
        case "PageUp":
          ($.preventDefault(), $.stopPropagation(), t.focusPreviousSection($.shiftKey));
          break;
        case "PageDown":
          ($.preventDefault(), $.stopPropagation(), t.focusNextSection($.shiftKey));
          break;
        case "End":
          ($.preventDefault(), $.stopPropagation(), t.focusSectionEnd());
          break;
        case "Home":
          ($.preventDefault(), $.stopPropagation(), t.focusSectionStart());
          break;
        case "ArrowLeft":
          ($.preventDefault(),
            $.stopPropagation(),
            n === "rtl" ? t.focusNextDay() : t.focusPreviousDay());
          break;
        case "ArrowUp":
          ($.preventDefault(), $.stopPropagation(), t.focusPreviousRow());
          break;
        case "ArrowRight":
          ($.preventDefault(),
            $.stopPropagation(),
            n === "rtl" ? t.focusPreviousDay() : t.focusNextDay());
          break;
        case "ArrowDown":
          ($.preventDefault(), $.stopPropagation(), t.focusNextRow());
          break;
        case "Escape":
          "setAnchorDate" in t && ($.preventDefault(), t.setAnchorDate(null));
          break;
      }
    },
    i = yt(a, r, t.timeZone, !0),
    { ariaLabel: d, ariaLabelledBy: l } = tt.get(t),
    f = dt({ "aria-label": [d, i].filter(Boolean).join(", "), "aria-labelledby": l }),
    b = J({ weekday: e.weekdayStyle || "narrow", timeZone: t.timeZone }),
    { locale: m } = Q(),
    h = (0, Dn.useMemo)(() => {
      let $ = Pe(Rt(t.timeZone), m, o);
      return [...new Array(7).keys()].map((g) => {
        let F = $.add({ days: g }).toDate(t.timeZone);
        return b.format(F);
      });
    }, [m, t.timeZone, b, o]),
    v = mo(a, m, o);
  return {
    gridProps: L(f, {
      role: "grid",
      "aria-readonly": t.isReadOnly || void 0,
      "aria-disabled": t.isDisabled || void 0,
      "aria-multiselectable": "highlightedRange" in t || void 0,
      onKeyDown: s,
      onFocus: () => t.setFocused(!0),
      onBlur: () => t.setFocused(!1),
    }),
    headerProps: { "aria-hidden": !0 },
    weekDays: h,
    weeksInMonth: v,
  };
}
var oe = y(P(), 1);
function Cs(e) {
  return e && e.__esModule ? e.default : e;
}
function ia(e, t, a) {
  let { date: r, isDisabled: o } = e,
    { errorMessageId: n, selectedDateDescription: s } = tt.get(t),
    i = fe(Cs(De), "@react-aria/calendar"),
    d = J({
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      era: et(r),
      timeZone: t.timeZone,
    }),
    l = t.isSelected(r),
    f = t.isCellFocused(r);
  o = o || t.isCellDisabled(r);
  let b = t.isCellUnavailable(r),
    m = !o && !b,
    h =
      t.isValueInvalid &&
      !!("highlightedRange" in t
        ? !t.anchorDate &&
          t.highlightedRange &&
          r.compare(t.highlightedRange.start) >= 0 &&
          r.compare(t.highlightedRange.end) <= 0
        : t.value && O(t.value, r));
  (h && (l = !0), (r = pt(r, uo)));
  let v = (0, oe.useMemo)(() => r.toDate(t.timeZone), [r, t.timeZone]),
    $ = co(r, t.timeZone),
    g = (0, oe.useMemo)(() => {
      let u = "";
      return (
        "highlightedRange" in t &&
          t.value &&
          !t.anchorDate &&
          (O(r, t.value.start) || O(r, t.value.end)) &&
          (u = s + ", "),
        (u += d.format(v)),
        $
          ? (u = i.format(l ? "todayDateSelected" : "todayDate", { date: u }))
          : l && (u = i.format("dateSelected", { date: u })),
        t.minValue && O(r, t.minValue)
          ? (u += ", " + i.format("minimumDate"))
          : t.maxValue && O(r, t.maxValue) && (u += ", " + i.format("maximumDate")),
        u
      );
    }, [d, v, i, l, $, r, t, s]),
    E = "";
  "anchorDate" in t &&
    f &&
    !t.isReadOnly &&
    m &&
    (t.anchorDate
      ? (E = i.format("finishRangeSelectionPrompt"))
      : (E = i.format("startRangeSelectionPrompt")));
  let F = Ga(E),
    k = (0, oe.useRef)(!1),
    x = (0, oe.useRef)(!1),
    A = (0, oe.useRef)(void 0),
    { pressProps: I, isPressed: K } = We({
      shouldCancelOnPointerExit: "anchorDate" in t && !!t.anchorDate,
      preventFocusOnPress: !0,
      isDisabled: !m || t.isReadOnly,
      onPressStart(u) {
        if (t.isReadOnly) {
          t.setFocusedDate(r);
          return;
        }
        if (
          "highlightedRange" in t &&
          !t.anchorDate &&
          (u.pointerType === "mouse" || u.pointerType === "touch")
        ) {
          if (t.highlightedRange && !h) {
            if (O(r, t.highlightedRange.start)) {
              (t.setAnchorDate(t.highlightedRange.end),
                t.setFocusedDate(r),
                t.setDragging(!0),
                (x.current = !0));
              return;
            } else if (O(r, t.highlightedRange.end)) {
              (t.setAnchorDate(t.highlightedRange.start),
                t.setFocusedDate(r),
                t.setDragging(!0),
                (x.current = !0));
              return;
            }
          }
          let C = () => {
            (t.setDragging(!0),
              (A.current = void 0),
              t.selectDate(r),
              t.setFocusedDate(r),
              (k.current = !0));
          };
          u.pointerType === "touch" ? (A.current = setTimeout(C, 200)) : C();
        }
      },
      onPressEnd() {
        ((x.current = !1), (k.current = !1), clearTimeout(A.current), (A.current = void 0));
      },
      onPress() {
        !("anchorDate" in t) && !t.isReadOnly && (t.selectDate(r), t.setFocusedDate(r));
      },
      onPressUp(u) {
        if (
          !t.isReadOnly &&
          ("anchorDate" in t && A.current && (t.selectDate(r), t.setFocusedDate(r)),
          "anchorDate" in t)
        )
          if (x.current) t.setAnchorDate(r);
          else if (t.anchorDate && !k.current) (t.selectDate(r), t.setFocusedDate(r));
          else if (u.pointerType === "keyboard" && !t.anchorDate) {
            t.selectDate(r);
            let C = r.add({ days: 1 });
            (t.isInvalid(C) && (C = r.subtract({ days: 1 })),
              t.isInvalid(C) || t.setFocusedDate(C));
          } else u.pointerType === "virtual" && (t.selectDate(r), t.setFocusedDate(r));
      },
    }),
    ne;
  (o || (ne = O(r, t.focusedDate) ? 0 : -1),
    (0, oe.useEffect)(() => {
      f &&
        a.current &&
        (Z(a.current),
        vt() !== "pointer" &&
          document.activeElement === a.current &&
          Ka(a.current, { containingElement: Va(a.current) }));
    }, [f, a]));
  let pe = J({ day: "numeric", timeZone: t.timeZone, calendar: r.calendar.identifier }),
    ee = (0, oe.useMemo)(() => pe.formatToParts(v).find((u) => u.type === "day").value, [pe, v]);
  return {
    cellProps: {
      role: "gridcell",
      "aria-disabled": !m || void 0,
      "aria-selected": l || void 0,
      "aria-invalid": h || void 0,
    },
    buttonProps: L(I, {
      onFocus() {
        o || t.setFocusedDate(r);
      },
      tabIndex: ne,
      role: "button",
      "aria-disabled": !m || void 0,
      "aria-label": g,
      "aria-invalid": h || void 0,
      "aria-describedby":
        [h ? n : void 0, F["aria-describedby"]].filter(Boolean).join(" ") || void 0,
      onPointerEnter(u) {
        "highlightDate" in t &&
          (u.pointerType !== "touch" || t.isDragging) &&
          m &&
          t.highlightDate(r);
      },
      onPointerDown(u) {
        "releasePointerCapture" in u.target && u.target.releasePointerCapture(u.pointerId);
      },
      onContextMenu(u) {
        u.preventDefault();
      },
    }),
    isPressed: K,
    isFocused: f,
    isSelected: l,
    isDisabled: o,
    isUnavailable: b,
    isOutsideVisibleRange: r.compare(t.visibleRange.start) < 0 || r.compare(t.visibleRange.end) > 0,
    isInvalid: h,
    formattedDate: ee,
  };
}
var at = y(P(), 1);
var hn = {
  border: 0,
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  width: "1px",
  whiteSpace: "nowrap",
};
function Zr(e = {}) {
  let { style: t, isFocusable: a } = e,
    [r, o] = (0, at.useState)(!1),
    { focusWithinProps: n } = Ye({ isDisabled: !a, onFocusWithinChange: (i) => o(i) }),
    s = (0, at.useMemo)(() => (r ? t : t ? { ...hn, ...t } : hn), [r]);
  return { visuallyHiddenProps: { ...n, style: s } };
}
function Pt(e) {
  let { children: t, elementType: a = "div", isFocusable: r, style: o, ...n } = e,
    { visuallyHiddenProps: s } = Zr(e);
  return at.default.createElement(a, L(n, s), t);
}
var ua = y(P(), 1),
  Cn = (0, ua.createContext)(null);
var $e = y(P(), 1),
  Es = new Set([
    "form",
    "formAction",
    "formEncType",
    "formMethod",
    "formNoValidate",
    "formTarget",
    "name",
    "value",
  ]),
  da = (0, $e.createContext)({}),
  la = _a(function (t, a) {
    (([t, a] = Ge(t, a, da)), (t = Ts(t)));
    let r = t,
      { isPending: o } = r,
      { buttonProps: n, isPressed: s } = oa(t, a),
      { focusProps: i, isFocused: d, isFocusVisible: l } = Je(t),
      { hoverProps: f, isHovered: b } = Ze({ ...t, isDisabled: t.isDisabled || o }),
      m = {
        isHovered: b,
        isPressed: (r.isPressed || s) && !o,
        isFocused: d,
        isFocusVisible: l,
        isDisabled: t.isDisabled || !1,
        isPending: o ?? !1,
      },
      h = mt({ ...t, values: m, defaultClassName: "react-aria-Button" }),
      v = me(n.id),
      $ = me(),
      g = n["aria-labelledby"];
    o && (g ? (g = `${g} ${$}`) : n["aria-label"] && (g = `${v} ${$}`));
    let E = (0, $e.useRef)(o);
    return (
      (0, $e.useEffect)(() => {
        let F = { "aria-labelledby": g || v };
        (!E.current && d && o ? Ae(F, "assertive") : E.current && d && !o && Ae(F, "assertive"),
          (E.current = o));
      }, [o, d, g, v]),
      $e.default.createElement(
        "button",
        {
          ...Y(t, { propNames: Es }),
          ...L(n, i, f),
          ...h,
          type: n.type === "submit" && o ? "button" : n.type,
          id: v,
          ref: a,
          "aria-labelledby": g,
          slot: t.slot || void 0,
          "aria-disabled": o ? "true" : n["aria-disabled"],
          "data-disabled": t.isDisabled || void 0,
          "data-pressed": m.isPressed || void 0,
          "data-hovered": b || void 0,
          "data-focused": d || void 0,
          "data-pending": o || void 0,
          "data-focus-visible": l || void 0,
        },
        $e.default.createElement(Cn.Provider, { value: { id: $ } }, h.children)
      )
    );
  });
function Ts(e) {
  return (
    e.isPending &&
      ((e.onPress = void 0),
      (e.onPressStart = void 0),
      (e.onPressEnd = void 0),
      (e.onPressChange = void 0),
      (e.onPressUp = void 0),
      (e.onKeyDown = void 0),
      (e.onKeyUp = void 0),
      (e.onClick = void 0),
      (e.href = void 0)),
    e
  );
}
var ca = y(P(), 1),
  Sn = (0, ca.createContext)({});
function fa(e, t, a) {
  return (t != null && e.compare(t) < 0) || (a != null && e.compare(a) > 0);
}
function qr(e, t, a, r, o) {
  let n = {};
  for (let i in t) ((n[i] = Math.floor(t[i] / 2)), n[i] > 0 && t[i] % 2 === 0 && n[i]--);
  let s = he(e, t, a).subtract(n);
  return rt(e, s, t, a, r, o);
}
function he(e, t, a, r, o) {
  let n = e;
  return (
    t.years ? (n = $o(e)) : t.months ? (n = Oe(e)) : t.weeks && (n = Pe(e, a)),
    rt(e, n, t, a, r, o)
  );
}
function $a(e, t, a, r, o) {
  let n = { ...t };
  n.days ? n.days-- : n.weeks ? n.weeks-- : n.months ? n.months-- : n.years && n.years--;
  let s = he(e, t, a).subtract(n);
  return rt(e, s, t, a, r, o);
}
function rt(e, t, a, r, o, n) {
  if (o && e.compare(o) >= 0) {
    let s = Ea(t, he(se(o), a, r));
    s && (t = s);
  }
  if (n && e.compare(n) <= 0) {
    let s = Pa(t, $a(se(n), a, r));
    s && (t = s);
  }
  return t;
}
function Ce(e, t, a) {
  if (t) {
    let r = Ea(e, se(t));
    r && (e = r);
  }
  if (a) {
    let r = Pa(e, se(a));
    r && (e = r);
  }
  return e;
}
function yn(e, t, a) {
  if (!a) return e;
  for (; e.compare(t) >= 0 && a(e);) e = e.subtract({ days: 1 });
  return e.compare(t) >= 0 ? e : null;
}
var _ = y(P(), 1);
function pa(e) {
  let t = (0, _.useMemo)(() => new Ft(e.locale), [e.locale]),
    a = (0, _.useMemo)(() => t.resolvedOptions(), [t]),
    {
      locale: r,
      createCalendar: o,
      visibleDuration: n = { months: 1 },
      minValue: s,
      maxValue: i,
      selectionAlignment: d,
      isDateUnavailable: l,
      pageBehavior: f = "visible",
      firstDayOfWeek: b,
    } = e,
    m = (0, _.useMemo)(() => o(a.calendar), [o, a.calendar]);
  var h;
  let [v, $] = _t(e.value, (h = e.defaultValue) !== null && h !== void 0 ? h : null, e.onChange),
    g = (0, _.useMemo)(() => (v ? Ee(se(v), m) : null), [v, m]),
    E = (0, _.useMemo)(() => (v && "timeZone" in v ? v.timeZone : a.timeZone), [v, a.timeZone]),
    F = (0, _.useMemo)(
      () => (e.focusedValue ? Ce(Ee(se(e.focusedValue), m), s, i) : void 0),
      [e.focusedValue, m, s, i]
    ),
    k = (0, _.useMemo)(
      () => Ce(e.defaultFocusedValue ? Ee(se(e.defaultFocusedValue), m) : g || Ee(Rt(E), m), s, i),
      [e.defaultFocusedValue, g, E, m, s, i]
    ),
    [x, A] = _t(F, k, e.onFocusChange),
    [I, K] = (0, _.useState)(() => {
      switch (d) {
        case "start":
          return he(x, n, r, s, i);
        case "end":
          return $a(x, n, r, s, i);
        default:
          return qr(x, n, r, s, i);
      }
    }),
    [ne, pe] = (0, _.useState)(e.autoFocus || !1),
    ee = (0, _.useMemo)(() => {
      let S = { ...n };
      return (S.days ? S.days-- : (S.days = -1), I.add(S));
    }, [I, n]),
    [u, C] = (0, _.useState)(m);
  if (!lo(m, u)) {
    let S = Ee(x, m);
    (K(qr(S, n, r, s, i)), A(S), C(m));
  }
  fa(x, s, i)
    ? A(Ce(x, s, i))
    : x.compare(I) < 0
      ? K($a(x, n, r, s, i))
      : x.compare(ee) > 0 && K(he(x, n, r, s, i));
  function T(S) {
    ((S = Ce(S, s, i)), A(S));
  }
  function p(S) {
    if (!e.isDisabled && !e.isReadOnly) {
      let q = S;
      if (q === null) {
        $(null);
        return;
      }
      if (((q = Ce(q, s, i)), (q = yn(q, I, l)), !q)) return;
      ((q = Ee(q, v?.calendar || new so())), v && "hour" in v ? $(v.set(q)) : $(q));
    }
  }
  let M = (0, _.useMemo)(() => (g ? (l && l(g) ? !0 : fa(g, s, i)) : !1), [g, l, s, i]),
    c = e.isInvalid || e.validationState === "invalid" || M,
    B = c ? "invalid" : null,
    w = (0, _.useMemo)(() => (f === "visible" ? n : Qr(n)), [f, n]);
  var U, Ca;
  return {
    isDisabled: (U = e.isDisabled) !== null && U !== void 0 ? U : !1,
    isReadOnly: (Ca = e.isReadOnly) !== null && Ca !== void 0 ? Ca : !1,
    value: g,
    setValue: p,
    visibleRange: { start: I, end: ee },
    minValue: s,
    maxValue: i,
    focusedDate: x,
    timeZone: E,
    validationState: B,
    isValueInvalid: c,
    setFocusedDate(S) {
      (T(S), pe(!0));
    },
    focusNextDay() {
      T(x.add({ days: 1 }));
    },
    focusPreviousDay() {
      T(x.subtract({ days: 1 }));
    },
    focusNextRow() {
      n.days ? this.focusNextPage() : (n.weeks || n.months || n.years) && T(x.add({ weeks: 1 }));
    },
    focusPreviousRow() {
      n.days
        ? this.focusPreviousPage()
        : (n.weeks || n.months || n.years) && T(x.subtract({ weeks: 1 }));
    },
    focusNextPage() {
      let S = I.add(w);
      (A(Ce(x.add(w), s, i)), K(he(rt(x, S, w, r, s, i), w, r)));
    },
    focusPreviousPage() {
      let S = I.subtract(w);
      (A(Ce(x.subtract(w), s, i)), K(he(rt(x, S, w, r, s, i), w, r)));
    },
    focusSectionStart() {
      n.days ? T(I) : n.weeks ? T(Pe(x, r)) : (n.months || n.years) && T(Oe(x));
    },
    focusSectionEnd() {
      n.days ? T(ee) : n.weeks ? T(po(x, r)) : (n.months || n.years) && T(ye(x));
    },
    focusNextSection(S) {
      if (!S && !n.days) {
        T(x.add(Qr(n)));
        return;
      }
      n.days
        ? this.focusNextPage()
        : n.weeks
          ? T(x.add({ months: 1 }))
          : (n.months || n.years) && T(x.add({ years: 1 }));
    },
    focusPreviousSection(S) {
      if (!S && !n.days) {
        T(x.subtract(Qr(n)));
        return;
      }
      n.days
        ? this.focusPreviousPage()
        : n.weeks
          ? T(x.subtract({ months: 1 }))
          : (n.months || n.years) && T(x.subtract({ years: 1 }));
    },
    selectFocusedDate() {
      (l && l(x)) || p(x);
    },
    selectDate(S) {
      p(S);
    },
    isFocused: ne,
    setFocused: pe,
    isInvalid(S) {
      return fa(S, s, i);
    },
    isSelected(S) {
      return g != null && O(S, g) && !this.isCellDisabled(S) && !this.isCellUnavailable(S);
    },
    isCellFocused(S) {
      return ne && x && O(S, x);
    },
    isCellDisabled(S) {
      return e.isDisabled || S.compare(I) < 0 || S.compare(ee) > 0 || this.isInvalid(S);
    },
    isCellUnavailable(S) {
      return e.isDateUnavailable ? e.isDateUnavailable(S) : !1;
    },
    isPreviousVisibleRangeInvalid() {
      let S = I.subtract({ days: 1 });
      return O(S, I) || this.isInvalid(S);
    },
    isNextVisibleRangeInvalid() {
      let S = ee.add({ days: 1 });
      return O(S, ee) || this.isInvalid(S);
    },
    getDatesInWeek(S, q = I) {
      let Se = q.add({ weeks: S }),
        Ie = [];
      Se = Pe(Se, r, b);
      let Rn = fo(Se, r, b);
      for (let ot = 0; ot < Rn; ot++) Ie.push(null);
      for (; Ie.length < 7;) {
        Ie.push(Se);
        let ot = Se.add({ days: 1 });
        if (O(Se, ot)) break;
        Se = ot;
      }
      for (; Ie.length < 7;) Ie.push(null);
      return Ie;
    },
  };
}
function Qr(e) {
  let t = { ...e };
  for (let a in e) t[a] = 1;
  return t;
}
var D = y(P(), 1),
  ma = (0, D.createContext)(null),
  Pn = (0, D.createContext)(null),
  Et = (0, D.createContext)(null),
  ba = (0, D.createContext)(null),
  Xr = (0, D.forwardRef)(function (t, a) {
    [t, a] = Ge(t, a, ma);
    let { locale: r } = Q(),
      o = pa({ ...t, locale: r, createCalendar: t.createCalendar || xo }),
      {
        calendarProps: n,
        prevButtonProps: s,
        nextButtonProps: i,
        errorMessageProps: d,
        title: l,
      } = na(t, o),
      f = mt({
        ...t,
        values: { state: o, isDisabled: t.isDisabled || !1, isInvalid: o.isValueInvalid },
        defaultClassName: "react-aria-Calendar",
      });
    return D.default.createElement(
      "div",
      {
        ...f,
        ...n,
        ref: a,
        slot: t.slot || void 0,
        "data-disabled": t.isDisabled || void 0,
        "data-invalid": o.isValueInvalid || void 0,
      },
      D.default.createElement(
        Ho,
        {
          values: [
            [da, { slots: { previous: s, next: i } }],
            [wt, { "aria-hidden": !0, level: 2, children: l }],
            [Et, o],
            [ma, t],
            [Sn, { slots: { errorMessage: d } }],
          ],
        },
        D.default.createElement(Pt, null, D.default.createElement("h2", null, n["aria-label"])),
        f.children,
        D.default.createElement(
          Pt,
          null,
          D.default.createElement("button", {
            "aria-label": i["aria-label"],
            disabled: i.isDisabled,
            onClick: () => o.focusNextPage(),
            tabIndex: -1,
          })
        )
      )
    );
  });
var xa = (0, D.createContext)(null),
  Jr = (0, D.forwardRef)(function (t, a) {
    let r = (0, D.useContext)(Et),
      o = (0, D.useContext)(ba),
      n = zt(ma),
      s = zt(Pn),
      i = r ?? o,
      d = i.visibleRange.start;
    t.offset && (d = d.add(t.offset));
    var l;
    let f = (l = n?.firstDayOfWeek) !== null && l !== void 0 ? l : s?.firstDayOfWeek,
      {
        gridProps: b,
        headerProps: m,
        weekDays: h,
        weeksInMonth: v,
      } = sa({ startDate: d, endDate: ye(d), weekdayStyle: t.weekdayStyle, firstDayOfWeek: f }, i);
    var $;
    return D.default.createElement(
      xa.Provider,
      { value: { headerProps: m, weekDays: h, startDate: d, weeksInMonth: v } },
      D.default.createElement(
        "table",
        {
          ...Y(t),
          ...b,
          ref: a,
          style: t.style,
          className: ($ = t.className) !== null && $ !== void 0 ? $ : "react-aria-CalendarGrid",
        },
        typeof t.children != "function"
          ? t.children
          : D.default.createElement(
              D.default.Fragment,
              null,
              D.default.createElement(ga, null, (g) => D.default.createElement(va, null, g)),
              D.default.createElement(Da, null, t.children)
            )
      )
    );
  });
function Fs(e, t) {
  let { children: a, style: r, className: o } = e,
    { headerProps: n, weekDays: s } = (0, D.useContext)(xa);
  return D.default.createElement(
    "thead",
    { ...Y(e), ...n, ref: t, style: r, className: o || "react-aria-CalendarGridHeader" },
    D.default.createElement(
      "tr",
      null,
      s.map((i, d) => D.default.cloneElement(a(i), { key: d }))
    )
  );
}
var ga = (0, D.forwardRef)(Fs);
function Bs(e, t) {
  let { children: a, style: r, className: o } = e;
  return D.default.createElement(
    "th",
    { ...Y(e), ref: t, style: r, className: o || "react-aria-CalendarHeaderCell" },
    a
  );
}
var va = (0, D.forwardRef)(Bs);
function ws(e, t) {
  let { children: a, style: r, className: o } = e,
    n = (0, D.useContext)(Et),
    s = (0, D.useContext)(ba),
    i = n ?? s,
    { startDate: d, weeksInMonth: l } = (0, D.useContext)(xa);
  return D.default.createElement(
    "tbody",
    { ...Y(e), ref: t, style: r, className: o || "react-aria-CalendarGridBody" },
    [...new Array(l).keys()].map((f) =>
      D.default.createElement(
        "tr",
        { key: f },
        i
          .getDatesInWeek(f, d)
          .map((b, m) =>
            b ? D.default.cloneElement(a(b), { key: m }) : D.default.createElement("td", { key: m })
          )
      )
    )
  );
}
var Da = (0, D.forwardRef)(ws),
  eo = (0, D.forwardRef)(function ({ date: t, ...a }, r) {
    let o = (0, D.useContext)(Et),
      n = (0, D.useContext)(ba),
      s = o ?? n;
    var i;
    let { startDate: d } =
        (i = (0, D.useContext)(xa)) !== null && i !== void 0
          ? i
          : { startDate: s.visibleRange.start },
      l = (0, D.useRef)(null),
      { cellProps: f, buttonProps: b, ...m } = ia({ date: t }, s, l),
      { hoverProps: h, isHovered: v } = Ze({ ...a, isDisabled: m.isDisabled }),
      { focusProps: $, isFocusVisible: g } = Je();
    g && (g = m.isFocused);
    let E = !io(d, t),
      F = !1,
      k = !1;
    "highlightedRange" in s &&
      s.highlightedRange &&
      ((F = O(t, s.highlightedRange.start)), (k = O(t, s.highlightedRange.end)));
    let x = mt({
        ...a,
        defaultChildren: m.formattedDate,
        defaultClassName: "react-aria-CalendarCell",
        values: {
          date: t,
          isHovered: v,
          isOutsideMonth: E,
          isFocusVisible: g,
          isSelectionStart: F,
          isSelectionEnd: k,
          ...m,
        },
      }),
      A = {
        "data-focused": m.isFocused || void 0,
        "data-hovered": v || void 0,
        "data-pressed": m.isPressed || void 0,
        "data-unavailable": m.isUnavailable || void 0,
        "data-disabled": m.isDisabled || void 0,
        "data-focus-visible": g || void 0,
        "data-outside-visible-range": m.isOutsideVisibleRange || void 0,
        "data-outside-month": E || void 0,
        "data-selected": m.isSelected || void 0,
        "data-selection-start": F || void 0,
        "data-selection-end": k || void 0,
        "data-invalid": m.isInvalid || void 0,
      };
    return D.default.createElement(
      "td",
      { ...f, ref: r },
      D.default.createElement("div", { ...L(Y(a), b, $, h, A, x), ref: l })
    );
  });
var ha = y(P(), 1),
  to = (0, ha.forwardRef)(function (t, a) {
    [t, a] = Ge(t, a, wt);
    let { children: r, level: o = 3, className: n, ...s } = t,
      i = `h${o}`;
    return ha.default.createElement(i, { ...s, ref: a, className: n ?? "react-aria-Heading" }, r);
  });
var En = "p1lr6xzx",
  Tn = "clr68rj";
var R = y(ao(), 1),
  Ls = ["bottom", "top"];
function V$({ tool: e, scopeNode: t, node: a, renderId: r, hidden: o, backdropEnabled: n = !0 }) {
  let s = e.getVariableInfo(),
    i = s?.variableDefinition?.required === !0,
    d = ro(),
    l = So(a, r),
    f = yo({
      scopeNode: t,
      node: a,
      rect: l,
      zoom: 1,
      variant: "selectionBox",
      hasValidationWarning: !1,
    }),
    [b, m] = (0, Tt.useState)(null),
    h = e.getControlProp();
  nt(h, "Control prop must exist");
  let v = h?.value;
  nt(!Sa(v), "Value must not be a dynamic value");
  let $ = v ? Ta(new Date(v), "UTC") : void 0,
    g = $ ? Ra($) : void 0,
    E = Bt(
      (K) => {
        (nt(!Sa(K.value), "Value must not be a dynamic value"), e.changeValue(K.value));
      },
      [e]
    ),
    F = Bt(
      (K) => {
        (e.changeValue(K.toDate("UTC").toISOString()), d.exitTool());
      },
      [e]
    ),
    k = Bt(() => {
      (e.changeValue(void 0), d.exitTool());
    }, [e]),
    x = () => d.exitTool(),
    A = (0, Tt.useMemo)(
      () => ({
        width: l.width,
        height: l.height,
        cursor: "pointer",
        top: 0,
        left: 0,
        opacity: 0,
        pointerEvents: "auto",
      }),
      [l]
    ),
    I = s?.variableDefinition.options?.displayTime === !0;
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)("div", { ref: m, style: f, children: (0, R.jsx)("div", { style: A }) }),
      (0, R.jsx)(ho, {
        className: En,
        style: { opacity: o ? 0 : 1 },
        anchor: b,
        alignSelf: "center",
        backdropEnabled: n,
        attachTo: Ls,
        offset: { x: 0, y: Me.values.inputSpacing },
        onClose: x,
        children: I
          ? (0, R.jsx)(ks, { variableInfo: s, controlProp: h, onChange: E, onClose: x })
          : (0, R.jsx)(As, { onChange: F, onClear: i ? void 0 : k, defaultValue: g }),
      }),
    ],
  });
}
function ks({ variableInfo: e, controlProp: t, onChange: a, onClose: r }) {
  let o = (0, Tt.useMemo)(
    () => (
      nt(e.controlDescription.type === "date", "Control description must be a date"),
      { ...e.controlDescription, title: "Date" }
    ),
    [e.controlDescription]
  );
  return (0, R.jsx)(Eo, {
    displayDivider: !0,
    title: e.variableDefinition.name,
    onClose: r,
    children: (0, R.jsx)(vo, {
      gap: 0,
      paddingTop: Me.css.inputSpacing,
      paddingBottom: Me.css.inputSpacing,
      paddingLeft: Me.css.panelPadding,
      paddingRight: Me.css.panelPadding,
      children: (0, R.jsx)(Po, {
        controlKey: e.variableDefinition.id,
        control: o,
        controlProp: t,
        onChange: a,
        timeRowTitle: "Time",
      }),
    }),
  });
}
function As({ onChange: e, onClear: t, defaultValue: a }) {
  return (0, R.jsx)(Ct, {
    locale: "en-EN",
    children: (0, R.jsxs)(Xr, {
      className: oo(Tn, Co),
      onChange: e,
      defaultValue: a,
      firstDayOfWeek: "mon",
      children: [
        (0, R.jsxs)("header", {
          children: [
            (0, R.jsx)(la, {
              slot: "previous",
              className: "calendarButton",
              children: (0, R.jsx)(Fa, { children: (0, R.jsx)(Do, {}) }),
            }),
            (0, R.jsx)(to, { className: "calendarHeading" }),
            (0, R.jsx)(la, {
              slot: "next",
              className: "calendarButton",
              children: (0, R.jsx)(Fa, { children: (0, R.jsx)(go, {}) }),
            }),
          ],
        }),
        (0, R.jsxs)(Jr, {
          className: "calendarGrid",
          children: [
            (0, R.jsx)(ga, {
              children: (r) => (0, R.jsx)(va, { className: "headerCell", children: r }),
            }),
            (0, R.jsx)(Da, {
              className: "calendarGridBody",
              children: (r) => (0, R.jsx)(eo, { date: r, className: "calendarCell" }),
            }),
          ],
        }),
        (0, R.jsxs)("footer", {
          children: [
            (0, R.jsx)(ya, { onClick: t, enabled: !!t, children: "Clear" }),
            (0, R.jsx)(ya, {
              onClick: () => {
                e(Ra(Ta(new Date(), "UTC")));
              },
              children: "Today",
            }),
          ],
        }),
      ],
    }),
  });
}
export { V$ as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-VCYX75DC.mjs.map
