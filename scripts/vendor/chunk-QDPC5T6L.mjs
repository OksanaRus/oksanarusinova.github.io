import { F as Zr, H as en, I as tn, K as rn, w as qr, x as et } from "./chunk-BYLR57UX.mjs";
import { g as Qr } from "./chunk-H7OGX3E6.mjs";
import {
  Al as zr,
  Cl as Jr,
  Mi as Kr,
  Sg as Wr,
  Tg as $r,
  Ug as jr,
  Vg as Xr,
  d as Vr,
  dc as _r,
  dj as Yr,
  g as Ar,
  k as Mr,
  mh as qe,
  nh as Ze,
} from "./chunk-PRAQNHGP.mjs";
import {
  $i as Bt,
  Vi as ae,
  Wi as V,
  Xi as O,
  Yi as D,
  Zi as N,
  _i as Ur,
  ij as Nr,
  kj as Gr,
} from "./chunk-4PJ76OJM.mjs";
import {
  Aa as ze,
  Ba as Je,
  Fa as Dr,
  I as Fe,
  Jm as He,
  Km as Ft,
  R as Ke,
  U as Rr,
  X as wr,
  Y as kr,
  d as Lt,
  dg as Br,
  ea as ke,
  eg as Hr,
  fa as Lr,
  h as Sr,
  l as Re,
  o as Xe,
  oa as Ye,
  p as Tr,
  q as xr,
  za as Ir,
} from "./chunk-BCFF2FHF.mjs";
import { i as Or, r as Fr } from "./chunk-JXSHCXNA.mjs";
import { a as Be } from "./chunk-PR6TEORB.mjs";
import { a as w, c as je, g as ye } from "./chunk-WCKYYOJP.mjs";
import { c as ue } from "./chunk-AV3HSSQZ.mjs";
import { a as hr, b as yr } from "./chunk-SAYJ2K6I.mjs";
import {
  Ab as It,
  If as Qe,
  Kf as Dt,
  Mf as At,
  Tf as Pr,
  Wf as Ot,
  ef as Er,
  xf as Se,
  ya as $,
  za as we,
} from "./chunk-DPHJW6UJ.mjs";
import {
  A as z,
  b as br,
  d as Ce,
  e as wt,
  g as ve,
  h as kt,
  i as Vt,
  j as Cr,
  p as Oe,
  r as vr,
  z as he,
} from "./chunk-UZPM4XYH.mjs";
import { a as Do } from "./chunk-LUZ6ND5K.mjs";
import { a as J } from "./chunk-2FCXHKEL.mjs";
import { a as me } from "./chunk-SWYZG2NI.mjs";
import { k as gr, n as $e } from "./chunk-7TIAP3O4.mjs";
import { c as Io, e as k } from "./chunk-WLHSDIGQ.mjs";
var os = Io((El, or) => {
  "use strict";
  var rs = Object.prototype.hasOwnProperty,
    j = "~";
  function Ue() {}
  Object.create && ((Ue.prototype = Object.create(null)), new Ue().__proto__ || (j = !1));
  function ns(e, t, r) {
    ((this.fn = e), (this.context = t), (this.once = r || !1));
  }
  function mo(e, t, r, n, o) {
    if (typeof r != "function") throw new TypeError("The listener must be a function");
    var i = new ns(r, n || e, o),
      s = j ? j + t : t;
    return (
      e._events[s]
        ? e._events[s].fn
          ? (e._events[s] = [e._events[s], i])
          : e._events[s].push(i)
        : ((e._events[s] = i), e._eventsCount++),
      e
    );
  }
  function vt(e, t) {
    --e._eventsCount === 0 ? (e._events = new Ue()) : delete e._events[t];
  }
  function _() {
    ((this._events = new Ue()), (this._eventsCount = 0));
  }
  _.prototype.eventNames = function () {
    var t = [],
      r,
      n;
    if (this._eventsCount === 0) return t;
    for (n in (r = this._events)) rs.call(r, n) && t.push(j ? n.slice(1) : n);
    return Object.getOwnPropertySymbols ? t.concat(Object.getOwnPropertySymbols(r)) : t;
  };
  _.prototype.listeners = function (t) {
    var r = j ? j + t : t,
      n = this._events[r];
    if (!n) return [];
    if (n.fn) return [n.fn];
    for (var o = 0, i = n.length, s = new Array(i); o < i; o++) s[o] = n[o].fn;
    return s;
  };
  _.prototype.listenerCount = function (t) {
    var r = j ? j + t : t,
      n = this._events[r];
    return n ? (n.fn ? 1 : n.length) : 0;
  };
  _.prototype.emit = function (t, r, n, o, i, s) {
    var a = j ? j + t : t;
    if (!this._events[a]) return !1;
    var u = this._events[a],
      c = arguments.length,
      l,
      d;
    if (u.fn) {
      switch ((u.once && this.removeListener(t, u.fn, void 0, !0), c)) {
        case 1:
          return (u.fn.call(u.context), !0);
        case 2:
          return (u.fn.call(u.context, r), !0);
        case 3:
          return (u.fn.call(u.context, r, n), !0);
        case 4:
          return (u.fn.call(u.context, r, n, o), !0);
        case 5:
          return (u.fn.call(u.context, r, n, o, i), !0);
        case 6:
          return (u.fn.call(u.context, r, n, o, i, s), !0);
      }
      for (d = 1, l = new Array(c - 1); d < c; d++) l[d - 1] = arguments[d];
      u.fn.apply(u.context, l);
    } else {
      var f = u.length,
        g;
      for (d = 0; d < f; d++)
        switch ((u[d].once && this.removeListener(t, u[d].fn, void 0, !0), c)) {
          case 1:
            u[d].fn.call(u[d].context);
            break;
          case 2:
            u[d].fn.call(u[d].context, r);
            break;
          case 3:
            u[d].fn.call(u[d].context, r, n);
            break;
          case 4:
            u[d].fn.call(u[d].context, r, n, o);
            break;
          default:
            if (!l) for (g = 1, l = new Array(c - 1); g < c; g++) l[g - 1] = arguments[g];
            u[d].fn.apply(u[d].context, l);
        }
    }
    return !0;
  };
  _.prototype.on = function (t, r, n) {
    return mo(this, t, r, n, !1);
  };
  _.prototype.once = function (t, r, n) {
    return mo(this, t, r, n, !0);
  };
  _.prototype.removeListener = function (t, r, n, o) {
    var i = j ? j + t : t;
    if (!this._events[i]) return this;
    if (!r) return (vt(this, i), this);
    var s = this._events[i];
    if (s.fn) s.fn === r && (!o || s.once) && (!n || s.context === n) && vt(this, i);
    else {
      for (var a = 0, u = [], c = s.length; a < c; a++)
        (s[a].fn !== r || (o && !s[a].once) || (n && s[a].context !== n)) && u.push(s[a]);
      u.length ? (this._events[i] = u.length === 1 ? u[0] : u) : vt(this, i);
    }
    return this;
  };
  _.prototype.removeAllListeners = function (t) {
    var r;
    return (
      t
        ? ((r = j ? j + t : t), this._events[r] && vt(this, r))
        : ((this._events = new Ue()), (this._eventsCount = 0)),
      this
    );
  };
  _.prototype.off = _.prototype.removeListener;
  _.prototype.addListener = _.prototype.on;
  _.prefixed = j;
  _.EventEmitter = _;
  typeof or < "u" && (or.exports = _);
});
var tt = k(me(), 1);
var sn = k(J(), 1),
  rt = "default",
  Ao = new Set([rt]),
  Ht = class {
    entries = new Map();
    set(t, r, n, o) {
      switch (r) {
        case "transformTemplate": {
          (he(typeof n == "string", `transformTemplate must be a string, received: ${n}`),
            this.setHash(t, o, { transformTemplate: n, legacy: !0 }));
          break;
        }
        case "initial":
        case "animate": {
          (he(typeof n == "object", `${r} must be a valid object, received: ${n}`),
            this.setHash(t, o, { [r]: n, legacy: !0 }));
          break;
        }
        default:
          break;
      }
    }
    setHash(t, r = rt, n) {
      let o = this.entries.get(t) ?? {},
        i = o[r] ?? {};
      ((o[r] = n === null ? null : { ...i, ...n }), this.entries.set(t, o));
    }
    #e = {};
    variantHash(t, r) {
      if (t === r?.primaryVariantId) return rt;
      let n = this.#e[t];
      if (n) return n;
      let o = r?.variantClassNames[t];
      return o ? (this.#e[t] = rn(o)) : rt;
    }
    setAll(t, r = Ao, n, o) {
      if (n === null) {
        for (let c of r) this.setHash(t, this.variantHash(c, o), null);
        return;
      }
      let i = br(n.transformTemplate) ? n.transformTemplate?.({}, on) : void 0,
        s = n.__framer__presenceInitial ?? n.initial,
        a = n.__framer__presenceAnimate ?? n.animate,
        u = {
          initial: ve(s) ? s : void 0,
          animate: ve(a) ? a : void 0,
          transformTemplate: Ce(i) ? i : void 0,
        };
      for (let c of r) this.setHash(t, this.variantHash(c, o), u);
    }
    clear() {
      this.entries.clear();
    }
    toObject() {
      return Object.fromEntries(this.entries);
    }
  },
  Mt = new Ht();
function Ws(e) {
  return tt.default.forwardRef(({ optimized: t, ...r }, n) => {
    let o = tt.default.useContext(en),
      i = tt.default.useContext(tn)?.variants,
      s = r[Oo];
    s && !$e() && Mt.setAll(s, i, t ? r : null, o);
    let a = Fo(r);
    return (0, sn.jsx)(e, { ref: n, ...r, ...a });
  });
}
var $s = (e, t, r, n) => ($e() || Mt.set(t, e, r, n), r),
  on = "__Appear_Animation_Transform__",
  js = (e, t) => {
    if (!$e()) {
      let r = t?.({}, on);
      if (r === void 0) return t;
      Mt.set(e, "transformTemplate", r);
    }
    return t;
  },
  Oo = "data-framer-appear-id",
  Xs = "data-framer-appear-animation",
  Fo = (e) => {
    if (Lr())
      return {
        animate: nn(e.animate) ? e.animate : void 0,
        initial: nn(e.initial) ? e.initial : void 0,
        exit: void 0,
      };
  };
function nn(e) {
  return Ce(e) || Array.isArray(e);
}
var Ks = (() => {
  function e(t, r) {
    return { width: t, height: r };
  }
  return (
    (e.equals = (t, r) =>
      t === r ? !0 : !t || !r ? !1 : t.width === r.width && t.height === r.height),
    (e.update = (t, r, n = !1) => {
      let { width: o, height: i } = t,
        s = o / i;
      return (
        (o = r.width !== void 0 ? r.width : o),
        (i = r.height !== void 0 ? r.height : i),
        n &&
          (r.width === void 0 && r.height !== void 0 && (o = r.height * s),
          r.width !== void 0 && r.height === void 0 && s !== 0 && (i = r.width / s)),
        { width: o, height: i }
      );
    }),
    (e.subtract = (t, r) => ({
      width: Math.max(0, t.width - r.width),
      height: Math.max(0, t.height - r.height),
    })),
    (e.zero = e(0, 0)),
    (e.isZero = function (t) {
      return t === e.zero || (t.width === 0 && t.height === 0);
    }),
    (e.defaultIfZero = function (t, r, n) {
      return e.isZero(n) ? e(t, r) : n;
    }),
    e
  );
})();
var an = k(me(), 1);
var un = "--text-selection-color",
  ln = "--text-selection-background-color";
function Bo(e) {
  e &&
    $.read(() => {
      let t = document.getElementById(e);
      if (!t) return;
      let r = getComputedStyle(t),
        n = r.getPropertyValue("--selection-color").trim(),
        o = r.getPropertyValue("--selection-background-color").trim();
      $.render(() => {
        let i = document.querySelectorAll(`[data-framer-portal-id="${e}"]`);
        i.length !== 0 &&
          (n && i.forEach((s) => s.style.setProperty(un, n)),
          o && i.forEach((s) => s.style.setProperty(ln, o)));
      });
    });
}
function Ho(e) {
  return [
    `[data-framer-portal-id="${e}"] * ::selection {
    color: var(${un});
    background-color: var(${ln}, highlight);
}`,
  ];
}
function Mo({ triggerId: e, children: t }) {
  return (
    an.default.useLayoutEffect(() => {
      e && Bo(e);
    }, [e]),
    t
  );
}
var cn = Ye(Mo, (e, t) => Ho(t?.triggerId), "InjectSelectionStyle");
var ne = k(me(), 1),
  hn = k(Do(), 1);
function dn(e) {
  switch (e) {
    case "top":
      return "bottom";
    case "right":
      return "left";
    case "bottom":
      return "top";
    case "left":
      return "right";
    default:
      z(e);
  }
}
function fn(e, t, r, n = 0) {
  let o = Math.max(e, n);
  if (e < o) return o;
  let i = t + n;
  return o + i > r ? r - i : o;
}
function Uo(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return t.y < 0 || t.y + t.height > r.height ? "y" : void 0;
    case "left":
    case "right":
      return t.x < 0 || t.x + t.width > r.width ? "x" : void 0;
    default:
      z(e);
  }
}
function No(e, t, r, n) {
  switch (Uo(t, e, n)) {
    case "x":
      return { placement: dn(t), x: r.x * -1, y: r.y };
    case "y":
      return { placement: dn(t), x: r.x, y: r.y * -1 };
    default:
      return { placement: t, x: r.x, y: r.y };
  }
}
function mn(e, t, r, n, o, i, s) {
  let a = Re.rebaseRectOnto(t, e, r, n),
    u = { x: a.x + o.x, y: a.y + o.y, width: t.width, height: t.height };
  if (!i) return [r, u];
  let { x: c, y: l, placement: d } = No(u, r, o, i),
    f = Re.rebaseRectOnto(t, e, d, n);
  return [
    d,
    {
      x: fn(f.x + c, t.width, i.width, s),
      y: fn(f.y + l, t.height, i.height, s),
      width: t.width,
      height: t.height,
    },
  ];
}
function be(e, t, r) {
  return Mr.containsPoint([t, ...r], e) ? t : e;
}
var nt = 5;
function Go(e) {
  return {
    constrainX: (t) => Math.min(Math.max(t, e.x + nt), e.x + e.width - nt),
    constrainY: (t) => Math.min(Math.max(t, e.y + nt), e.y + e.height - nt),
  };
}
var ot = 4;
function _o({ x: e, y: t }, r, n, { constrainX: o, constrainY: i }) {
  let [s, a, u, c] = Re.points(n);
  switch (r) {
    case "left": {
      let l = { x: o(e - ot), y: t };
      return [l, be(c, a, [l, u]), be(u, s, [l, c])];
    }
    case "right": {
      let l = { x: o(e + ot), y: t };
      return [l, be(a, c, [l, s]), be(s, u, [l, a])];
    }
    case "top": {
      let l = { x: e, y: i(t - ot) };
      return [l, be(a, s, [l, c]), be(c, u, [l, a])];
    }
    case "bottom": {
      let l = { x: e, y: i(t + ot) };
      return [l, be(s, a, [l, u]), be(u, c, [l, s])];
    }
    default:
      z(r);
  }
}
function Wo(e, t) {
  switch (e) {
    case "left":
      return `${Math.min(t.y, 0)}px auto auto 0px`;
    case "right":
      return `${Math.min(t.y, 0)}px 0px auto auto`;
    case "top":
      return `0px auto auto ${Math.min(t.x, 0)}px`;
    case "bottom":
      return `auto auto 0px ${Math.min(t.x, 0)}px`;
    default:
      z(e);
  }
}
function pn(e, t, r, n, o) {
  let i = Math.min(o.x, n.x),
    s = Math.min(o.y, n.y),
    a = Re.merge(n, o),
    u = _o({ x: e, y: t }, r, o, Go(n))
      .map((c) => `${c.x - i}px ${c.y - s}px`)
      .join(", ");
  return {
    height: `${a.height}px`,
    width: `${a.width}px`,
    clipPath: `polygon(${u})`,
    inset: Wo(r, Re.delta(n, o)),
  };
}
function it(e) {
  switch (e) {
    case "start":
      return 0;
    case "center":
      return 0.5;
    case "end":
      return 1;
    default:
      z(e);
  }
}
function Ut(e = "bottom", t = "center") {
  switch (e) {
    case "top":
      return { originX: it(t), originY: 1 };
    case "right":
      return { originX: 0, originY: it(t) };
    case "bottom":
      return { originX: it(t), originY: 0 };
    case "left":
      return { originX: 1, originY: it(t) };
    default:
      z(e);
  }
}
var pe = k(J(), 1);
function $o(e) {
  let t = e.current,
    r = { position: "absolute", scrolls: !1 };
  for (; t;) {
    if (
      t?.tagName === "BODY" ||
      (getComputedStyle(t)?.position === "fixed" && (r.position = "fixed"),
      (t.scrollWidth > t.clientWidth || t.scrollHeight > t.clientHeight) && (r.scrolls = !0),
      r.scrolls && r.position === "fixed")
    )
      return r;
    t = t.parentElement;
  }
  return r;
}
function jo(e) {
  return ($.read(e, !0), () => we(e));
}
function Xo(e) {
  let t = 0,
    r = 0;
  return (n, o, i, s) => {
    e.current?.style &&
      ((t = s?.clientX ?? t),
      (r = s?.clientY ?? r),
      Object.assign(e.current.style, pn(t, r, i, n, o)));
  };
}
function gn(e, t, r, n, o) {
  e.current &&
    Object.assign(e.current.style, {
      position: t,
      visibility: "visible",
      left: (r?.x ?? 0) + n + "px",
      top: (r?.y ?? 0) + o + "px",
    });
}
var Nt = class {
    elements = new Set();
    onEmpty;
    get size() {
      return this.elements.size;
    }
    register(t) {
      return (
        this.elements.add(t),
        () => {
          this.elements.delete(t) && this.elements.size === 0 && this.onEmpty?.();
        }
      );
    }
  },
  yn = (() => {
    let e = ne.default.createContext(void 0);
    return ((e.displayName = "FloatingStackingContext"), e);
  })();
function Qo(e, t, r, { safeArea: n, onDismiss: o }) {
  let i = ue(() => new Nt()),
    s = ne.default.useContext(yn),
    [a, u] = Er();
  return (
    ne.default.useEffect(() => {
      if (a)
        return t.current ? ((t.current.style.pointerEvents = ""), s?.register(t.current)) : void 0;
      if (!t.current) return;
      ((t.current.style.pointerEvents = "none"), u());
    }, [a, u, t, s]),
    ne.default.useEffect(() => {
      if (!n) {
        let h = (E) => {
          E.key === "Escape" && o();
        };
        return (w.addEventListener("keyup", h), () => w.removeEventListener("keyup", h));
      }
      let c,
        l = !1;
      function d() {
        if (!(!c || i.size !== 0)) {
          l = !1;
          for (let h of document.elementsFromPoint(c.clientX, c.clientY))
            if (h === e.current || h === t.current || h === r.current) return;
          o();
        }
      }
      function f(h) {
        c = h;
      }
      function g() {
        $.read(d);
      }
      function p() {
        c && ((l = !0), g());
      }
      function m(h) {
        (f(h), g());
      }
      return (
        w.addEventListener("mousemove", m),
        w.addEventListener("wheel", f, { capture: !0, passive: !0 }),
        w.addEventListener("scroll", p, !0),
        (i.onEmpty = () => {
          l && g();
        }),
        () => {
          (w.removeEventListener("mousemove", m),
            w.removeEventListener("wheel", f, !0),
            w.removeEventListener("scroll", p, !0),
            (i.onEmpty = void 0),
            we(d));
        }
      );
    }, [o, n, e, r, t, i]),
    i
  );
}
function Ko({
  placement: e,
  alignment: t,
  offset: r,
  collisionDetectionSize: n,
  collisionDetectionPadding: o,
}) {
  return (i, s) => mn(i, s, e, t, r, n, o);
}
function Yo(e, t) {
  return ue(() => {
    let { originX: r, originY: n } = Ut(e, t),
      o = { x: It(r), y: It(n) };
    return [
      o,
      (i) => {
        let s = Ut(i, t);
        (o.x.set(s.originX), o.y.set(s.originY));
      },
    ];
  });
}
function zo(e, { x: t, y: r }) {
  if (!e || !xr(e) || !Tr(e) || (!ve(e.props.style) && !Vt(e.props.style))) return null;
  let n = { ...e.props.style, originX: t, originY: r };
  return ne.default.cloneElement(e, { style: n });
}
var Jo = "overlay",
  qo = "template-overlay";
function Zo(e, t) {
  if (t || Vt(e)) {
    let n = document.querySelector(`#${qo}`) ?? document.querySelector(`#${Jo}`);
    if (n) return n;
  }
  let r = Ce(e) ? document.querySelector(e) : void 0;
  return r || document.body;
}
function ma({
  alignment: e,
  placement: t,
  safeArea: r,
  offsetX: n,
  offsetY: o,
  anchorRef: i,
  className: s,
  children: a,
  portalSelector: u,
  zIndex: c,
  collisionDetection: l = !1,
  collisionDetectionPadding: d,
  onDismiss: f,
  ...g
}) {
  let p = ne.default.useRef(null),
    m = ne.default.useRef(null),
    h = ne.default.useRef(null),
    [E, C] = Yo(t, e);
  ne.default.useLayoutEffect(() => {
    if (!zr(i) || !h.current || !t || !e) return;
    let Q = { x: n ?? 0, y: o ?? 0 },
      P,
      T = !1,
      F = !1,
      U,
      Z,
      v,
      R,
      b,
      A = 0,
      B = 0,
      H = $o(i),
      W = H.position,
      K = h.current.getBoundingClientRect(),
      I = Ko({
        placement: t,
        alignment: e,
        offset: Q,
        collisionDetectionSize: l ? { width: w.innerWidth, height: w.innerHeight } : void 0,
        collisionDetectionPadding: d,
      }),
      ie = () => {
        T || (gn(p, W, v, A, B), r && b(U, v, Z, R), (R = void 0));
      },
      ce = () => {
        ((b = Xo(m)), R ? ie() : gn(p, W, v, A, B), (F = !0));
      },
      de = () => {
        T || C(Z);
      },
      se = () => {
        if (!I || T) return;
        (W === "fixed" ? ((A = 0), (B = 0)) : ((A = w.scrollX), (B = w.scrollY)),
          (U = i.current.getBoundingClientRect()));
        let ge = I(U, K);
        ((Z = ge[0]), (v = ge[1]));
      };
    if ((se(), de(), ce(), H.scrolls && (P = jo(se)), !r))
      return () => {
        (P?.(), (T = !0));
      };
    let Tt = (ge) => {
        ((R = ge), F && ($.read(se, !1, !0), $.update(de, !1, !0), $.render(ie, !1, !0)));
      },
      fe = i.current;
    return (
      fe.addEventListener("mousemove", Tt),
      () => {
        (fe.removeEventListener("mousemove", Tt), P?.(), (T = !0));
      }
    );
  }, [r, t, e, n, o, i, l, d, C]);
  let X = Qo(i, p, m, { safeArea: r, onDismiss: f }),
    q = (0, ne.useContext)(ze);
  return hn.default.createPortal(
    (0, pe.jsxs)(Se.div, {
      ref: p,
      className: s,
      style: {
        top: 0,
        left: 0,
        visibility: "hidden",
        width: "auto",
        height: "auto",
        position: "absolute",
        zIndex: c,
      },
      ...g,
      children: [
        r
          ? (0, pe.jsx)("div", { ref: m, style: { position: "absolute" }, "data-safearea": !0 })
          : (0, pe.jsx)("div", {
              style: { position: "fixed", inset: 0 },
              "aria-hidden": !0,
              onClick: f,
            }),
        (0, pe.jsx)(yn.Provider, {
          value: X,
          children: (0, pe.jsx)(Zr, {
            children: (0, pe.jsx)(cn, {
              triggerId: i.current?.id ?? void 0,
              children: (0, pe.jsx)("div", { ref: h, children: zo(a, E) }),
            }),
          }),
        }),
      ],
    }),
    Zo(u, q)
  );
}
var bn = k(me(), 1);
function Cn(e, t, r) {
  return bn.default.useCallback(
    (n) => (r ? (e ? (t ? Object.assign({}, r[e]?.[n], r[t]?.[n]) : r[e]?.[n] || {}) : {}) : {}),
    [e, t, r]
  );
}
var x = k(me(), 1);
var st = k(me(), 1);
var Ve,
  Gt = new Set();
function vn(e) {
  if (e !== Ve) {
    Ve = e;
    for (let t of Gt) t();
  }
}
function ei(e) {
  function t(r) {
    r.pointerType === "mouse" && (w.removeEventListener("pointermove", t, !0), e());
  }
  w.addEventListener("pointermove", t, !0);
}
function Sn() {
  if (Ve !== void 0 || typeof window > "u") return;
  let e = w.matchMedia("(any-hover: hover)");
  Ve = e.matches;
  let t = !1;
  (Ve ||
    ei(() => {
      ((t = !0), vn(!0));
    }),
    e.addEventListener("change", function (n) {
      vn(n.matches || t);
    }));
}
function Tn() {
  return (Sn(), xn());
}
function xn() {
  return Ve ?? !1;
}
function ti(e) {
  return (
    Gt.add(e),
    Sn(),
    () => {
      Gt.delete(e);
    }
  );
}
function En(e = !1) {
  let [t, r] = (0, st.useState)(e);
  return (
    Ir(function () {
      function o(s = !0) {
        let a = xn();
        s ? (0, st.startTransition)(() => r(a)) : r(a);
      }
      let i = ti(o);
      return (o(!1), i);
    }, []),
    t
  );
}
var at = k(me(), 1);
var _t = class {
    sharedIntersectionObserver;
    callbacks = new WeakMap();
    constructor(t) {
      this.sharedIntersectionObserver = new IntersectionObserver(
        this.intersectionObserverCallback.bind(this),
        t
      );
    }
    intersectionObserverCallback(t, r) {
      for (let n of t) {
        let o = this.callbacks.get(n.target);
        o && o(n, r);
      }
    }
    observeElementWithCallback(t, r) {
      this.sharedIntersectionObserver &&
        (this.sharedIntersectionObserver.observe(t), this.callbacks.set(t, r));
    }
    unobserve(t) {
      this.sharedIntersectionObserver &&
        (this.sharedIntersectionObserver.unobserve(t), this.callbacks.delete(t));
    }
    get root() {
      return this.sharedIntersectionObserver?.root;
    }
  },
  Wt = (0, at.createContext)(new Map());
function $t(e, t, r, n, o, i, s) {
  let a = e.get(t);
  return (
    (!a || a.root !== n?.current) &&
      ((a = new _t({ root: n?.current, rootMargin: i, threshold: s })), e.set(t, a)),
    a.observeElementWithCallback(r, o),
    () => {
      a.unobserve(r);
    }
  );
}
function ri(e, t, r) {
  let n = ue(() => `${r.rootMargin}`),
    o = (0, at.useContext)(Wt),
    { enabled: i, root: s, rootMargin: a, threshold: u } = r;
  Jr(
    e,
    (c) => {
      if (i && c !== null) return $t(o, n, c, s, t, a, u);
    },
    [i, t, s, a, u]
  );
}
var Ta = typeof IntersectionObserver > "u" ? Oe : ri;
function Pn(e, t) {
  return `${e}-${t}`;
}
function ni(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let o = e[n];
  return (he(o !== void 0, "nextVariant should be defined"), o);
}
function oi(e, t) {
  if (e) {
    if (t) {
      let r = e[t];
      if (r) return r;
    }
    return e.default;
  }
}
var ii = ((t) => ((t.Variant = "v"), t))(ii || {});
function Rn(e, t, r, n, o) {
  let { hover: i, pressed: s, loading: a, error: u } = e || {};
  if (u && o) return "error";
  if (a && n) return "loading";
  if (s && r) return "pressed";
  if (i && t) return "hover";
}
function si(e, t) {
  let r = t[e];
  return r || `framer-v-${e}`;
}
function wn(e, t, r) {
  return e && r.has(e) ? e : t;
}
var ai = Symbol("cycle");
function ui() {
  let e = (0, x.useRef)(),
    t = (0, x.useRef)(),
    r = (0, x.useCallback)(() => {
      e.current &&
        (document.removeEventListener("visibilitychange", e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    (0, x.useEffect)(
      () => () => {
        r();
      },
      [r]
    ),
    (0, x.useCallback)(
      (n) => {
        if (!document.hidden) {
          (n(), r());
          return;
        }
        if (((t.current = n), e.current)) return;
        let o = () => {
          document.hidden || (t.current?.(), r());
        };
        ((e.current = o), document.addEventListener("visibilitychange", o));
      },
      [r]
    )
  );
}
function li() {
  let e = (0, x.useRef)(),
    t = (0, x.useRef)(!1),
    r = (0, x.useRef)(),
    n = (0, x.useContext)(Wt);
  return (
    (0, x.useEffect)(
      () => () => {
        (e.current?.(), (r.current = void 0), (e.current = void 0));
      },
      []
    ),
    (0, x.useCallback)(
      (o, i) => {
        if (!i?.current || t.current) {
          o();
          return;
        }
        if (((r.current = o), e.current)) return;
        let s = !1,
          a = (u) => {
            ((t.current = u.isIntersecting),
              !s &&
                ((s = !0),
                queueMicrotask(() => {
                  ((s = !1), t.current && r.current?.());
                })));
          };
        e.current = $t(n, "undefined", i.current, null, a);
      },
      [n]
    )
  );
}
function ci(e) {
  let t = ui(),
    r = li();
  return (0, x.useCallback)(
    (n, o = !1) => {
      if (vr) {
        n();
        return;
      }
      t(o && e ? () => r(n, e) : n);
    },
    [t, r, e]
  );
}
var ut, jt;
async function di() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark("wait-for-click-fallback"), t());
    }, 150),
      (jt = () => {
        (e(), (t = void 0));
      }));
  });
}
function fi(e) {
  e.isTrusted && e.button === 0 && (performance.mark("pointerdown-listener"), (ut = di()));
}
function mi() {
  (performance.mark("click-received-listener"), (ut = void 0), jt?.(), (jt = void 0));
}
function pi(e = !1) {
  (0, x.useEffect)(() => {
    e &&
      (document.addEventListener("pointerup", fi, !0),
      document.__proto__.addEventListener.call(document, "click", mi, !0));
  }, [e]);
}
function Fa({
  variant: e,
  defaultVariant: t,
  transitions: r,
  enabledGestures: n,
  cycleOrder: o = [],
  variantProps: i = {},
  variantClassNames: s = {},
  ref: a,
}) {
  let u = Je(),
    c = Kr(),
    l = ue(() => new Set(o));
  pi(et().yieldOnTap);
  let d = ci(a),
    f = (0, x.useRef)({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: wn(e, t, l),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: n,
      cycleOrder: o,
      transitions: r,
    }),
    g = (0, x.useCallback)(
      (v) => {
        let {
            isHovered: R,
            isPressed: b,
            isError: A,
            enabledGestures: B,
            defaultVariant: H,
          } = f.current,
          W = wn(v, H, l),
          K = Rn(B?.[W], R, b, !1, A),
          I = K ? Pn(W, K) : void 0;
        return [W, I];
      },
      [l]
    ),
    p = (0, x.useCallback)(
      async (v, R, b, A, B = !1, H = !1) => {
        let [W, K] = g(A);
        if (W === v && K === R) return;
        (H && (f.current.isError = !1),
          (f.current.baseVariant = W || b),
          (f.current.gestureVariant = K));
        let I = et().yieldOnTap && f.current.isPressedHasUpdated;
        (I &&
          ut &&
          (performance.mark("wait-for-tap-start"),
          await ut,
          performance.measure("wait-for-tap", "wait-for-tap-start")),
          I &&
            (performance.mark("yield-on-tap-start"),
            await Yr({ priority: "user-blocking", continueAfter: "paint" }),
            performance.measure("yield-on-tap", "yield-on-tap-start")));
        let {
          isHovered: ie,
          isPressed: ce,
          isHoveredHasUpdated: de,
          isPressedHasUpdated: se,
        } = f.current;
        if (ie || de || ce || se) {
          (0, x.startTransition)(u);
          return;
        }
        d(() => (0, x.startTransition)(u), B);
      },
      [g, u, d]
    ),
    m = (0, x.useCallback)(
      ({ isHovered: v, isPressed: R, isError: b }) => {
        v && !c && et().disableHoverOnMobile && !Tn() && (v = !1);
        let A = R !== f.current.isPressed,
          B = v !== f.current.isHovered;
        (v !== void 0 && (f.current.isHovered = v),
          R !== void 0 && (f.current.isPressed = R),
          b !== void 0 && (f.current.isError = b));
        let { baseVariant: H, gestureVariant: W, defaultVariant: K } = f.current;
        ((f.current.isPressedHasUpdated = A),
          (f.current.isHoveredHasUpdated = B),
          p(H, W, K, H, !1));
      },
      [p, c]
    ),
    h = (0, x.useCallback)(
      (v, R = !1) => {
        let { defaultVariant: b, cycleOrder: A, baseVariant: B, gestureVariant: H } = f.current,
          W = v === ai ? ni(A || [], B || b) : v;
        p(B, H, b, W, R, !0);
      },
      [p]
    ),
    E = (0, x.useCallback)(() => {
      let { baseVariant: v } = f.current;
      ((f.current.loadedBaseVariant[v] = !0), d(() => (0, x.startTransition)(u), !0));
    }, [u, d]);
  if (e !== f.current.lastVariant) {
    let [v, R] = g(e);
    ((f.current.lastVariant = v),
      (v !== f.current.baseVariant || R !== f.current.gestureVariant) &&
        ((f.current.baseVariant = v), (f.current.gestureVariant = R)));
  }
  let {
      baseVariant: C,
      gestureVariant: X,
      defaultVariant: q,
      enabledGestures: Q,
      isHovered: P,
      isPressed: T,
      isError: F,
      loadedBaseVariant: U,
    } = f.current,
    Z = Cn(f.current.baseVariant, f.current.gestureVariant, i);
  return (0, x.useMemo)(() => {
    let v = [];
    C !== q && v.push(C);
    let R = Q?.[C]?.loading,
      b = !F && !c && !!R && !U[C],
      A = b ? Pn(C, "loading") : X;
    A && v.push(A);
    let B = Q?.[C],
      H = { onMouseEnter: () => m({ isHovered: !0 }), onMouseLeave: () => m({ isHovered: !1 }) };
    return (
      B?.pressed &&
        Object.assign(H, {
          onTapStart: () => m({ isPressed: !0 }),
          onTapCancel: () => m({ isPressed: !1 }),
          onTap: () => m({ isPressed: !1 }),
        }),
      {
        variants: v,
        baseVariant: C,
        gestureVariant: A,
        isLoading: b,
        transition: oi(f.current.transitions, C),
        setVariant: h,
        setGestureState: m,
        clearLoadingGesture: E,
        addVariantProps: Z,
        gestureHandlers: H,
        classNames: Qr(si(C, s), Rn(B, P, T, b, F)),
      }
    );
  }, [C, X, P, T, U, Z, h, q, Q, m, E, s]);
}
function Le(e) {
  return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement;
}
function Te(e) {
  if (typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
    e.close();
    return;
  }
  Le(e) && (e.pause(), e.removeAttribute("src"), e.load());
}
function Ha(e) {
  for (let t of Object.values(e)) t.type === "sampler2D" && Te(t.value);
}
var gi = 1e4;
function Ma(e, t) {
  return new Promise((r, n) => {
    let o = document.createElement("video");
    ((o.crossOrigin = "anonymous"),
      (o.muted = !0),
      (o.loop = !0),
      o.setAttribute("playsinline", ""),
      (o.preload = "auto"));
    let i = "Video texture load aborted";
    if (t?.aborted) {
      (Te(o), n(new Error(i)));
      return;
    }
    let s = () => l(i),
      a = () => l(`Failed to load video texture from "${e}"`),
      u = window.setTimeout(() => l(`Timed out loading video texture from "${e}"`), gi);
    function c() {
      (window.clearTimeout(u),
        t?.removeEventListener("abort", s),
        o.removeEventListener("error", a));
    }
    function l(d) {
      (c(), Te(o), n(new Error(d)));
    }
    (t?.addEventListener("abort", s, { once: !0 }),
      o.addEventListener(
        "loadeddata",
        () => {
          (c(), r(o));
        },
        { once: !0 }
      ),
      o.addEventListener("error", a, { once: !0 }),
      (o.src = e));
  });
}
var le = "u_",
  hi = ["rgba8", "r8", "rg16f", "rgba16f", "rgba32f"],
  Qt = new Set(hi),
  S = {
    time: { name: "u_time", glslType: "float" },
    resolution: { name: "u_resolution", glslType: "vec2" },
    deltaTime: { name: "u_deltaTime", glslType: "float" },
    pixelRatio: { name: "u_pixelRatio", glslType: "float" },
    mousePosition: { name: "u_mousePosition", glslType: "vec4" },
    mousePointerDown: { name: "u_mousePointerDown", glslType: "float" },
    mouseHover: { name: "u_mouseHover", glslType: "float" },
  },
  Xt = "webglcontextlost",
  On = "WebGL2 not supported";
function Ga(e) {
  return e instanceof Error && e.message === On;
}
var yi = () => {};
function kn(e) {
  return typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas;
}
var Vn = class {
  gl;
  canvas;
  contextLostHandler;
  disposed = !1;
  pixelRatio = typeof window < "u" ? window.devicePixelRatio : 1;
  resolutionScale;
  lastBufferWidth = 0;
  lastBufferHeight = 0;
  onContextLost;
  resources;
  textures = new Map();
  get customTextureUnitBase() {
    return this.resources.bufferPasses.length;
  }
  constructor(t, r, n, o, i = yi, s = []) {
    ((this.resolutionScale = o), (this.canvas = t), (this.onContextLost = i));
    let a = t.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !1,
      antialias: !1,
      powerPreference: "default",
      preserveDrawingBuffer: kn(t),
    });
    if (!a) throw new Error(On);
    ((this.gl = a),
      (this.contextLostHandler = (l) => {
        (l.preventDefault(), this.dispose(), this.onContextLost?.());
      }),
      t.addEventListener(Xt, this.contextLostHandler));
    try {
      this.resources = this.buildResources(r, n, s);
    } catch (l) {
      throw (t.removeEventListener(Xt, this.contextLostHandler), l);
    }
    let { mainPass: u, bufferPasses: c } = this.resources;
    (a.clearColor(0, 0, 0, 0),
      c.length === 0 && (a.useProgram(u.program), a.bindVertexArray(u.vao)));
  }
  buildResources(t, r, n) {
    let { gl: o, canvas: i } = this,
      s = n.find((m) => An(m.format));
    if (s && !o.getExtension("EXT_color_buffer_float"))
      throw new Error(
        `Shader buffer "${s.uniformName}" requested format "${s.format}" but the EXT_color_buffer_float extension is not available.`
      );
    let a = !s || !!o.getExtension("OES_texture_float_linear"),
      u = this.compileShader(o.VERTEX_SHADER, t),
      c,
      l = [],
      d,
      f,
      g,
      p = [];
    try {
      c = this.linkFragmentProgram(u, r);
      for (let m of n) l.push([this.linkFragmentProgram(u, m.fragment), m]);
      ((d = Ln(o, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]))),
        (f = Ln(o, new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]))),
        (g = this.buildPassState(c, n, d, f)));
      for (let m = 0; m < l.length; m++) {
        let h = l[m];
        if (!h) continue;
        let [E, C] = h;
        p.push(this.buildBufferPass(E, C, n, a, m, d, f));
      }
      return (
        this.allocateBufferPassStorages(p, i.width, i.height),
        this.bindStaticSamplerUnits(g, p),
        { positionBuffer: d, texCoordBuffer: f, mainPass: g, bufferPasses: p }
      );
    } catch (m) {
      for (let h of p) this.disposeBufferPass(h);
      for (let h = p.length; h < l.length; h++) {
        let E = l[h];
        E && o.deleteProgram(E[0]);
      }
      throw (
        g ? this.disposePass(g) : c && o.deleteProgram(c),
        f && o.deleteBuffer(f),
        d && o.deleteBuffer(d),
        m
      );
    } finally {
      o.deleteShader(u);
    }
  }
  render(t, r, n, o) {
    if (!this.disposed) {
      if (this.resources.bufferPasses.length === 0) {
        this.renderSinglePass(t, r, n, o);
        return;
      }
      this.renderMultiPass(t, r, n, o);
    }
  }
  renderSinglePass(t, r, n, o) {
    let {
      gl: i,
      canvas: s,
      resources: { mainPass: a },
    } = this;
    (this.updatePassBuiltIns(a, t, r, o, s.width, s.height),
      this.applyCustomUniforms(a, n, this.customTextureUnitBase),
      i.clear(i.COLOR_BUFFER_BIT),
      i.drawArrays(i.TRIANGLES, 0, 6));
  }
  renderMultiPass(t, r, n, o) {
    let {
      gl: i,
      canvas: s,
      resources: { mainPass: a, bufferPasses: u },
      customTextureUnitBase: c,
    } = this;
    for (let l of u)
      (i.activeTexture(i.TEXTURE0 + l.textureUnit),
        i.bindTexture(i.TEXTURE_2D, l.textures[l.writeIdx === 0 ? 1 : 0]));
    for (let l of u)
      (i.useProgram(l.program),
        i.bindVertexArray(l.vao),
        this.updatePassBuiltIns(l, t, r, o, l.width, l.height),
        this.applyCustomUniforms(l, n, c),
        i.bindFramebuffer(i.FRAMEBUFFER, l.fbos[l.writeIdx]),
        i.viewport(0, 0, l.width, l.height),
        i.clear(i.COLOR_BUFFER_BIT),
        i.drawArrays(i.TRIANGLES, 0, 6),
        i.activeTexture(i.TEXTURE0 + l.textureUnit),
        i.bindTexture(i.TEXTURE_2D, l.textures[l.writeIdx]),
        (l.writeIdx = l.writeIdx === 0 ? 1 : 0));
    (i.useProgram(a.program),
      i.bindVertexArray(a.vao),
      this.updatePassBuiltIns(a, t, r, o, s.width, s.height),
      this.applyCustomUniforms(a, n, c),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.viewport(0, 0, s.width, s.height),
      i.clear(i.COLOR_BUFFER_BIT),
      i.drawArrays(i.TRIANGLES, 0, 6));
  }
  resize() {
    if (this.disposed) return;
    let { canvas: t } = this;
    if (kn(t)) throw new Error("resize() is not supported for OffscreenCanvas.");
    let r = t.offsetWidth,
      n = t.offsetHeight,
      o = window.devicePixelRatio,
      i = Math.max(o * this.resolutionScale, 1);
    this.pixelRatio = i;
    let s = r * i,
      a = n * i;
    if (!(s === this.lastBufferWidth && a === this.lastBufferHeight)) {
      ((this.lastBufferWidth = s),
        (this.lastBufferHeight = a),
        (t.width = s),
        (t.height = a),
        this.gl.viewport(0, 0, s, a));
      try {
        this.allocateBufferPassStorages(this.resources.bufferPasses, s, a);
      } catch (u) {
        throw (this.dispose(), u);
      }
    }
  }
  resizeOffscreenCanvas(t, r, n) {
    if (!this.disposed) {
      (n !== void 0 && (this.pixelRatio = n), this.gl.viewport(0, 0, t, r));
      try {
        this.allocateBufferPassStorages(this.resources.bufferPasses, t, r);
      } catch (o) {
        throw (this.dispose(), o);
      }
    }
  }
  finish() {
    this.disposed || this.gl.finish();
  }
  dispose() {
    if (this.disposed) return;
    ((this.disposed = !0), this.canvas.removeEventListener(Xt, this.contextLostHandler));
    for (let [, n] of this.textures) n.source && !Le(n.source) && Te(n.source);
    if (this.gl.isContextLost()) return;
    let { gl: t, resources: r } = this;
    for (let n of r.bufferPasses) this.disposeBufferPass(n);
    (this.disposePass(r.mainPass),
      t.deleteBuffer(r.positionBuffer),
      t.deleteBuffer(r.texCoordBuffer));
    for (let [, n] of this.textures) t.deleteTexture(n.texture);
    this.textures.clear();
  }
  disposePass(t) {
    let { gl: r } = this;
    (r.deleteVertexArray(t.vao), r.deleteProgram(t.program));
  }
  disposeBufferPass(t) {
    let { gl: r } = this;
    this.disposePass(t);
    for (let n of t.textures) r.deleteTexture(n);
    for (let n of t.fbos) r.deleteFramebuffer(n);
  }
  buildPassState(t, r, n, o) {
    let { gl: i } = this,
      s = i.createVertexArray();
    if (!s) throw new Error("Failed to create vertex array object");
    (i.bindVertexArray(s), bi(i, t, n, o), i.bindVertexArray(null));
    let a = Ci(i, t),
      u = new Map();
    for (let c of r) u.set(c.uniformName, i.getUniformLocation(t, c.uniformName));
    return {
      program: t,
      vao: s,
      builtInLocations: a,
      customLocations: new Map(),
      bufferSamplerLocations: u,
    };
  }
  buildBufferPass(t, r, n, o, i, s, a) {
    let u = this.buildPassState(t, n, s, a),
      { gl: c } = this,
      l = Si(c, r.format),
      d = An(r.format) && !o ? c.NEAREST : c.LINEAR,
      f = In(c, d),
      g = In(c, d),
      p = Dn(c, f),
      m = Dn(c, g);
    return (
      c.bindFramebuffer(c.FRAMEBUFFER, null),
      c.bindTexture(c.TEXTURE_2D, null),
      {
        ...u,
        uniformName: r.uniformName,
        resolutionScale: r.resolutionScale,
        format: r.format,
        internalFormat: l.internalFormat,
        uploadFormat: l.uploadFormat,
        pixelType: l.pixelType,
        width: 0,
        height: 0,
        textures: [f, g],
        fbos: [p, m],
        writeIdx: 0,
        textureUnit: i,
      }
    );
  }
  bindStaticSamplerUnits(t, r) {
    let { gl: n } = this,
      o = [t, ...r];
    for (let i of o) {
      n.useProgram(i.program);
      for (let s of r) {
        let a = i.bufferSamplerLocations.get(s.uniformName);
        a && n.uniform1i(a, s.textureUnit);
      }
    }
  }
  allocateBufferPassStorages(t, r, n) {
    for (let o of t) this.allocateBufferPassStorage(o, r, n);
  }
  allocateBufferPassStorage(t, r, n) {
    let { gl: o } = this,
      i = Math.max(1, Math.floor(r * t.resolutionScale)),
      s = Math.max(1, Math.floor(n * t.resolutionScale));
    if (i === t.width && s === t.height) return;
    ((t.width = i), (t.height = s));
    for (let d of t.textures)
      (o.bindTexture(o.TEXTURE_2D, d),
        o.texImage2D(
          o.TEXTURE_2D,
          0,
          t.internalFormat,
          i,
          s,
          0,
          t.uploadFormat,
          t.pixelType,
          null
        ));
    o.bindTexture(o.TEXTURE_2D, null);
    let [a, u, c, l] = o.getParameter(o.VIEWPORT);
    for (let d of t.fbos)
      (o.bindFramebuffer(o.FRAMEBUFFER, d),
        vi(o, t.uniformName, t.format),
        o.viewport(0, 0, i, s),
        o.clear(o.COLOR_BUFFER_BIT));
    (o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(a, u, c, l));
  }
  compileShader(t, r) {
    let { gl: n } = this,
      o = n.createShader(t);
    if (!o) throw new Error("Failed to create shader");
    if ((n.shaderSource(o, r), n.compileShader(o), !n.getShaderParameter(o, n.COMPILE_STATUS))) {
      let i = n.getShaderInfoLog(o);
      n.deleteShader(o);
      let s = t === n.VERTEX_SHADER ? "Vertex" : "Fragment";
      throw new Error(`${s} shader compilation failed: ${i}`);
    }
    return o;
  }
  linkFragmentProgram(t, r) {
    let { gl: n } = this,
      o = this.compileShader(n.FRAGMENT_SHADER, r);
    try {
      let i = n.createProgram();
      if (!i) throw new Error("Failed to create program");
      if (
        (n.attachShader(i, t),
        n.attachShader(i, o),
        n.linkProgram(i),
        !n.getProgramParameter(i, n.LINK_STATUS))
      ) {
        let s = n.getProgramInfoLog(i);
        throw (n.deleteProgram(i), new Error(`Program linking failed: ${s}`));
      }
      return i;
    } finally {
      n.deleteShader(o);
    }
  }
  setUniform(t, r) {
    if (t !== null)
      switch (r.type) {
        case "boolean":
          this.gl.uniform1f(t, r.value ? 1 : 0);
          break;
        case "float":
          this.gl.uniform1f(t, r.value);
          break;
        case "int":
          this.gl.uniform1i(t, r.value);
          break;
        case "vec2":
          this.gl.uniform2fv(t, r.value);
          break;
        case "vec4":
          this.gl.uniform4fv(t, r.value);
          break;
        case "vec4[]":
          this.gl.uniform4fv(t, r.value.flat());
          break;
      }
  }
  bindTexture(t, r, n) {
    let { gl: o, textures: i } = this,
      s = i.get(t),
      a = !s;
    if (a) {
      let u = o.createTexture();
      if (!u) return;
      ((s = { texture: u, source: null }), i.set(t, s));
    }
    if (s) {
      if ((o.activeTexture(o.TEXTURE0 + n), o.bindTexture(o.TEXTURE_2D, s.texture), Le(r))) {
        this.uploadVideoFrame(s, r, a);
        return;
      }
      (a || s.source !== r) &&
        (s.source && !Le(s.source) && Te(s.source),
        (s.source = r),
        o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, o.RGBA, o.UNSIGNED_BYTE, r),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE),
        o.generateMipmap(o.TEXTURE_2D),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, o.LINEAR_MIPMAP_LINEAR),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR));
    }
  }
  uploadVideoFrame(t, r, n) {
    let { gl: o } = this;
    if (r.readyState < r.HAVE_CURRENT_DATA || r.seeking) return;
    let { videoWidth: i, videoHeight: s, currentTime: a } = r;
    if (i === 0 || s === 0) return;
    if (
      (t.source && t.source !== r && !Le(t.source) && Te(t.source),
      n || t.source !== r || t.videoWidth !== i || t.videoHeight !== s)
    ) {
      (o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, o.LINEAR),
        o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR),
        o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, o.RGBA, o.UNSIGNED_BYTE, r),
        (t.source = r),
        (t.videoWidth = i),
        (t.videoHeight = s),
        (t.videoTime = a));
      return;
    }
    t.videoTime !== a &&
      (o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, r), (t.videoTime = a));
  }
  applyCustomUniforms(t, r, n) {
    if (!r) return;
    let { gl: o } = this,
      i = n;
    for (let s in r) {
      let a = r[s];
      if (!a) continue;
      let u = t.customLocations.get(s);
      (u === void 0 && ((u = o.getUniformLocation(t.program, s)), t.customLocations.set(s, u)),
        a.type === "sampler2D"
          ? (this.bindTexture(s, a.value, i), u !== null && o.uniform1i(u, i), i++)
          : this.setUniform(u, a));
    }
  }
  updatePassBuiltIns(t, r, n, o, i, s) {
    let { gl: a, pixelRatio: u } = this,
      c = t.builtInLocations;
    (c[S.time.name] !== null && a.uniform1f(c[S.time.name], r),
      c[S.resolution.name] !== null && a.uniform2f(c[S.resolution.name], i, s),
      c[S.deltaTime.name] !== null && a.uniform1f(c[S.deltaTime.name], n),
      c[S.pixelRatio.name] !== null && a.uniform1f(c[S.pixelRatio.name], u),
      c[S.mousePosition.name] !== null && a.uniform4fv(c[S.mousePosition.name], o.position),
      c[S.mousePointerDown.name] !== null && a.uniform1f(c[S.mousePointerDown.name], o.pointerDown),
      c[S.mouseHover.name] !== null && a.uniform1f(c[S.mouseHover.name], o.hover));
  }
};
function Ln(e, t) {
  let r = e.createBuffer();
  if (!r) throw new Error("Failed to create buffer");
  return (e.bindBuffer(e.ARRAY_BUFFER, r), e.bufferData(e.ARRAY_BUFFER, t, e.STATIC_DRAW), r);
}
function bi(e, t, r, n) {
  let o = e.getAttribLocation(t, "a_position");
  o >= 0 &&
    (e.bindBuffer(e.ARRAY_BUFFER, r),
    e.enableVertexAttribArray(o),
    e.vertexAttribPointer(o, 2, e.FLOAT, !1, 0, 0));
  let i = e.getAttribLocation(t, "a_texCoord");
  i >= 0 &&
    (e.bindBuffer(e.ARRAY_BUFFER, n),
    e.enableVertexAttribArray(i),
    e.vertexAttribPointer(i, 2, e.FLOAT, !1, 0, 0));
}
function Ci(e, t) {
  return {
    [S.time.name]: e.getUniformLocation(t, S.time.name),
    [S.resolution.name]: e.getUniformLocation(t, S.resolution.name),
    [S.deltaTime.name]: e.getUniformLocation(t, S.deltaTime.name),
    [S.pixelRatio.name]: e.getUniformLocation(t, S.pixelRatio.name),
    [S.mousePosition.name]: e.getUniformLocation(t, S.mousePosition.name),
    [S.mousePointerDown.name]: e.getUniformLocation(t, S.mousePointerDown.name),
    [S.mouseHover.name]: e.getUniformLocation(t, S.mouseHover.name),
  };
}
function In(e, t) {
  let r = e.createTexture();
  if (!r) throw new Error("Failed to create buffer texture");
  return (
    e.bindTexture(e.TEXTURE_2D, r),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, t),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, t),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
    r
  );
}
function Dn(e, t) {
  let r = e.createFramebuffer();
  if (!r) throw new Error("Failed to create buffer framebuffer");
  return (
    e.bindFramebuffer(e.FRAMEBUFFER, r),
    e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0),
    r
  );
}
function vi(e, t, r) {
  let n = e.checkFramebufferStatus(e.FRAMEBUFFER);
  if (n !== e.FRAMEBUFFER_COMPLETE)
    throw new Error(
      `Shader buffer "${t}" framebuffer is incomplete (format: "${r}", status: 0x${n.toString(16)}).`
    );
}
function Si(e, t) {
  switch (t) {
    case "rgba8":
      return { internalFormat: e.RGBA8, uploadFormat: e.RGBA, pixelType: e.UNSIGNED_BYTE };
    case "r8":
      return { internalFormat: e.R8, uploadFormat: e.RED, pixelType: e.UNSIGNED_BYTE };
    case "rg16f":
      return { internalFormat: e.RG16F, uploadFormat: e.RG, pixelType: e.HALF_FLOAT };
    case "rgba16f":
      return { internalFormat: e.RGBA16F, uploadFormat: e.RGBA, pixelType: e.HALF_FLOAT };
    case "rgba32f":
      return { internalFormat: e.RGBA32F, uploadFormat: e.RGBA, pixelType: e.FLOAT };
  }
}
function An(e) {
  return e === "rg16f" || e === "rgba16f" || e === "rgba32f";
}
var Fn = "_heightmap",
  Bn = "_length",
  Hn = "_buffer",
  Ti = /\W/gu;
function Ie(e) {
  return e.startsWith(le) && e.length > le.length;
}
function Mn(e) {
  return Ie(e) && e.endsWith(Fn);
}
function Un(e) {
  return Ie(e) && e.endsWith(Bn);
}
function Nn(e) {
  return Ie(e) && e.endsWith(Hn);
}
function lt(e) {
  return e.replace(Ti, "_");
}
function ct(e) {
  return `${le}${lt(e)}`;
}
function Gn(e) {
  return `${e}${Bn}`;
}
function _n(e) {
  return `${le}${lt(e)}${Fn}`;
}
function dt(e) {
  return `${le}${lt(e)}${Hn}`;
}
function Kt(e) {
  return `NUM_${lt(e)
    .replace(/[a-z0-9](?=[A-Z])/gu, "$&_")
    .toUpperCase()}`;
}
function xi(e) {
  switch (e) {
    case "number":
    case "enum":
      return "float";
    case "boolean":
      return "float";
    case "color":
      return "vec4";
    case "responsiveimage":
    case "file":
      return "sampler2D";
    default:
      z(e);
  }
}
var Ei = "#version 300 es",
  Pi = "precision highp float;",
  Ri = "in vec2 v_uv;",
  wi = "out vec4 fragColor;";
function ki(e = {}) {
  let { propertyControls: t, heightmapSource: r, bufferNames: n } = e,
    o = [Ei, Pi, "", Ri, wi],
    i = t ? Object.values(t) : [];
  if (i.length > 0) {
    if (i.some((a) => a?.type === "array")) {
      o.push("");
      for (let a in t) {
        let u = t[a];
        if (!(!u || u.type !== "array")) {
          if (u.control?.type !== "color")
            throw new Error(
              `Shader array control "${a}" is not supported. Only color arrays may be defined.`
            );
          if (!wt(u.maxCount)) throw new Error(`Shader array control "${a}" must have a maxCount.`);
          o.push(`#define ${Kt(a)} ${u.maxCount}`);
        }
      }
    }
    o.push("");
    for (let a in t) {
      let u = t[a];
      if (u)
        if (u.type === "array") {
          let c = ct(a);
          (o.push(`uniform vec4 ${c}[${Kt(a)}];`), o.push(`uniform int ${Gn(c)};`));
        } else {
          let c = xi(u.type);
          o.push(`uniform ${c} ${ct(a)};`);
        }
    }
  }
  if ((r && o.push(`uniform sampler2D ${_n(r)};`), n && n.length > 0)) {
    o.push("");
    for (let s of n) o.push(`uniform sampler2D ${dt(s)};`);
  }
  o.push("");
  for (let s of Object.values(S)) o.push(`uniform ${s.glslType} ${s.name};`);
  return (
    o.push(""),
    o.join(`
`)
  );
}
function $n(e, t, r = {}) {
  let n = ki(r);
  return t
    ? `${n}${t}
${e}`
    : n + e;
}
var Vi = 0.5,
  Li = "rgba8";
function Ii(e, t, r) {
  if (e)
    return e.map((n) => ({
      uniformName: dt(n.name),
      fragment: $n(n.fragment, t, r),
      resolutionScale: n.resolutionScale ?? Vi,
      format: n.format ?? Li,
    }));
}
var jn = "__framer_shaderConfig__";
function za(e) {
  return ve(e) && jn in e;
}
var Di = { number: !0, boolean: !0, color: !0, responsiveimage: !0, file: !0, enum: !0, array: !0 };
function Ja(e) {
  return e.type in Di;
}
function qa(e) {
  Ai(e);
  let t = e.buffers ? e.buffers.map((o) => o.name) : void 0,
    r = $n(e.fragment, e.common, {
      propertyControls: e.propertyControls,
      heightmapSource: e.heightmapSource,
      bufferNames: t,
    }),
    n = Ii(e.buffers, e.common, {
      propertyControls: e.propertyControls,
      heightmapSource: e.heightmapSource,
      bufferNames: t,
    });
  return { ...e, fragment: r, buffers: n, [jn]: !0 };
}
function Ai(e) {
  let t = new Map();
  if (e.propertyControls)
    for (let r in e.propertyControls) {
      if (Ie(r) || r === le)
        throw new Error(`Property control key "${r}" must not start with "${le}".`);
      let n = ct(r);
      if (Mn(n)) throw new Error(`Property control key "${r}" must not end with "_heightmap".`);
      if (Un(n)) throw new Error(`Property control key "${r}" must not end with "_length".`);
      if (Nn(n)) throw new Error(`Property control key "${r}" must not end with "_buffer".`);
      let o = t.get(n);
      if (o !== void 0)
        throw new Error(
          `Property control keys "${o}" and "${r}" both resolve to the same uniform "${n}".`
        );
      t.set(n, r);
    }
  if (e.heightmapSource) {
    let r = e.propertyControls?.[e.heightmapSource];
    if (!r || r.type !== "responsiveimage")
      throw new Error(
        `heightmapSource "${e.heightmapSource}" must reference a ResponsiveImage property control.`
      );
  }
  if (e.buffers)
    for (let r of e.buffers) {
      if (Ie(r.name))
        throw new Error(`Shader buffer name "${r.name}" must not start with "${le}".`);
      let n = dt(r.name),
        o = t.get(n);
      if (o !== void 0)
        throw new Error(
          o === r.name
            ? `Duplicate shader buffer name "${r.name}".`
            : `Shader buffer names "${o}" and "${r.name}" both resolve to the same uniform "${n}".`
        );
      if (
        (t.set(n, r.name),
        r.resolutionScale !== void 0 &&
          (!wt(r.resolutionScale) || r.resolutionScale <= 0 || r.resolutionScale > 1))
      )
        throw new Error(
          `Shader buffer "${r.name}" has invalid resolutionScale ${r.resolutionScale}. Must be in the range (0, 1].`
        );
      if (r.format !== void 0 && !Qt.has(r.format))
        throw new Error(
          `Shader buffer "${r.name}" has invalid format "${r.format}". Must be one of: ${[...Qt].join(", ")}.`
        );
    }
}
var L = k(me(), 1);
var De = k(J(), 1),
  zt = (0, L.createContext)({ onRegisterCursors: () => () => {}, registerCursors: () => {} }),
  mt = "framer-cursor-none",
  Yt = "framer-pointer-events-none";
function Oi(e, t, r) {
  let n = {};
  for (let [, o] of e)
    for (let i of o) {
      let s = n[i] ?? t[i] ?? r[i];
      s && (n[i] = s);
    }
  return n;
}
var Fi = (0, L.memo)(function ({ children: t }) {
    let r = ue(() => {
        let o = new Set(),
          i = {},
          s = new Map();
        return {
          onRegisterCursors: (a) => (a(i), o.add(a), () => o.delete(a)),
          registerCursors: (a, u) => {
            (s.set(u, Object.keys(a)), (i = Oi(s, i, a)));
            for (let c of o) c(i);
            return () => {
              s.delete(u);
            };
          },
        };
      }),
      n = Pr();
    return (0, De.jsxs)(zt.Provider, { value: r, children: [t, !n && (0, De.jsx)(Gi, {})] });
  }),
  uu = Ye(
    Fi,
    [
      `.${mt}, .${mt} * { cursor: none !important; }`,
      `.${Yt}, .${Yt} * { pointer-events: none !important; }`,
    ],
    "framer-lib-cursors-host"
  ),
  Bi = { position: "fixed", top: 0, left: 0, zIndex: 13, pointerEvents: "none" };
function Hi(e) {
  return !(!e || e.placement || e.alignment);
}
function ft(e) {
  switch (e) {
    case "start":
      return "0%";
    case "center":
      return "-50%";
    case "end":
      return "-100%";
    default:
      z(e);
  }
}
function Mi(e, t = "center") {
  switch (e) {
    case "top":
      return `${ft(t)}, -100%`;
    case "right":
      return `0%, ${ft(t)}`;
    case "bottom":
      return `${ft(t)}, 0%`;
    case "left":
      return `-100%, ${ft(t)}`;
    default:
      return "-50%, -50%";
  }
}
var Ui = "data-framer-portal-id",
  Ni = "data-framer-lightbox-portal";
function Xn(e, t) {
  let r = document.elementFromPoint(e, t);
  for (; r;) {
    if (r === document.body) return;
    let n = r.getAttribute("data-framer-cursor");
    if (n) return n;
    r = Qn(r);
  }
}
function Qn(e) {
  let t = e.getAttribute(Ui),
    r = t ? document.getElementById(t) : null;
  return r ? (e.hasAttribute(Ni) ? r : Qn(r)) : e.parentElement;
}
var Gi = (0, L.memo)(function () {
  let { onRegisterCursors: t } = (0, L.useContext)(zt),
    r = En(!1),
    n = Qe(0),
    o = Qe(0),
    i = Qe(0),
    s = (0, L.useRef)(null),
    a = (0, L.useRef)({ cursors: {}, cursorHash: void 0 }),
    u = Je();
  ((0, L.useEffect)(() => {
    if (!r) return;
    let T = 0,
      F = 0;
    function U() {
      (n.set(T), o.set(F), Ot(i, 1, { type: "tween", duration: 0.2 }));
    }
    let Z = () => {
      if (kt(a.current.cursors)) return;
      let b = Xn(T, F);
      b !== a.current.cursorHash && ((a.current.cursorHash = b), $.update(() => u()));
    };
    function v(b) {
      if (b.pointerType === "touch") {
        we(Z);
        return;
      }
      ($.read(Z, !0), (T = b.clientX), (F = b.clientY), $.update(U));
    }
    function R(b) {
      if (b.target === s.current || !s.current) return;
      let A = new PointerEvent(b.type, {
        bubbles: !0,
        cancelable: b.cancelable,
        pointerType: b.pointerType,
        pointerId: b.pointerId,
        composed: b.composed,
        isPrimary: b.isPrimary,
        buttons: b.buttons,
        button: b.button,
      });
      $.update(() => {
        s.current?.dispatchEvent(A);
      });
    }
    return (
      w.addEventListener("pointermove", v),
      document.addEventListener("pointerdown", R),
      document.addEventListener("pointerup", R),
      $.read(Z, !0),
      () => {
        (w.removeEventListener("pointermove", v),
          document.removeEventListener("pointerdown", R),
          document.removeEventListener("pointerup", R),
          we(Z));
      }
    );
  }, [i, n, o, u, r]),
    (0, L.useEffect)(() => {
      if (!r) return;
      function T() {
        Ot(i, 0, { type: "tween", duration: 0.2 });
      }
      return (
        document.addEventListener("mouseleave", T),
        w.addEventListener("blur", T),
        () => {
          (document.removeEventListener("mouseleave", T), w.removeEventListener("blur", T));
        }
      );
    }, [i, r]),
    (0, L.useLayoutEffect)(() => {
      function T(U) {
        ((a.current.cursors = U),
          (a.current.cursorHash = kt(U) ? null : Xn(n.get(), o.get())),
          u());
      }
      let F = t(T);
      return () => {
        (F(), document.body.classList.toggle(mt, !1));
      };
    }, [n, o, t, u]));
  let { cursors: c, cursorHash: l } = a.current,
    d = l ? c[l] : null,
    f = Hi(d);
  (0, L.useLayoutEffect)(() => {
    r && document.body.classList.toggle(mt, f);
  }, [f, r]);
  let g = d?.component,
    p = d?.transition ?? { duration: 0 },
    m = p.duration !== void 0 ? { ...p, duration: p.duration * 1e3 } : p,
    h = At(n, m),
    E = At(o, m),
    C = Dt(() => h.get() + (d?.offset?.x ?? 0)),
    X = Dt(() => E.get() + (d?.offset?.y ?? 0)),
    q = d?.alignment,
    Q = d?.placement,
    P = (0, L.useCallback)((T, F) => `translate(${Mi(Q, q)}) ${F}`, [q, Q]);
  return !r || !d || !g
    ? null
    : (0, De.jsx)(L.Suspense, {
        children: (0, De.jsx)(g, {
          transformTemplate: P,
          style: { ...Bi, x: C, y: X, opacity: i },
          globalTapTarget: !0,
          variant: d?.variant,
          ref: s,
          className: Yt,
        }),
      });
});
function lu(e) {
  let { registerCursors: t } = (0, L.useContext)(zt),
    r = ue(() => e),
    n = (0, L.useId)();
  (0, L.useLayoutEffect)(() => t(r, n), [t, r, n]);
}
var Jt = new Map(),
  Me = class e {
    constructor(t) {
      this.id = t;
    }
    id;
    _link = null;
    _urllink = null;
    add(t) {
      return e.forKey(this.id + t);
    }
    toString() {
      return this.id;
    }
    get link() {
      let t = this._link;
      return t || (this._link = "#" + this.id);
    }
    get urlLink() {
      let t = this._urllink;
      return t || (this._urllink = "url(#" + this.id + ")");
    }
    static forKey(t) {
      let r = Jt.get(t);
      return r || ((r = new e("a" + (1e3 + Jt.size) + "z")), Jt.set(t, r), r);
    }
  };
function Kn(e) {
  return He(e) ? Ft(e) / 100 : e === "left" ? 0 : e === "right" ? 1 : 0.5;
}
function Yn(e) {
  return He(e) ? Ft(e) / 100 : e === "top" ? 0 : e === "bottom" ? 1 : 0.5;
}
function zn(e, t, r, n) {
  if (((e = Sr.get(e, "#09F")), !Fe.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let o = e.pixelWidth,
    i = e.pixelHeight,
    s,
    { fit: a } = e,
    u = 1,
    c = 1,
    l = 0,
    d = 0;
  if (a === "fill" || a === "fit" || a === "tile" || !a) {
    let g = 1,
      p = 1,
      m = o / i,
      h = t.height * m,
      E = t.width / m,
      C = h / t.width,
      X = E / t.height;
    if (a === "tile") {
      ((e.backgroundSize ??= 1),
        (u = Math.round(e.backgroundSize * (o / 2))),
        (c = Math.round(e.backgroundSize * (i / 2))));
      let q = t.x ?? 0,
        Q = t.y ?? 0,
        P = 0,
        T = 0;
      (n && ((P = q), (T = Q)),
        (l = (t.width - u) * Kn(e.positionX) + P),
        (d = (t.height - c) * Yn(e.positionY) + T),
        (s = `translate(${l + q}, ${d + Q})`));
    } else
      ((a === "fill" || !a ? X > C : X < C)
        ? ((p = X), (d = (1 - X) * Yn(e.positionY)))
        : ((g = C), (l = (1 - C) * Kn(e.positionX))),
        (s = `translate(${l}, ${d}) scale(${g}, ${p})`));
  }
  return {
    id: `id${r}g-fillImage`,
    path: e.src ?? "",
    transform: s,
    width: u,
    height: c,
    offsetX: l,
    offsetY: d,
  };
}
var _i = "framer/asset-reference,";
function Wi(e) {
  return e.startsWith(`data:${_i}`);
}
function Jn(e, t) {
  if (/^\w+:/u.test(e) && !Wi(e)) return e;
  typeof t != "number"
    ? (t = void 0)
    : t <= 512
      ? (t = 512)
      : t <= 1024
        ? (t = 1024)
        : t <= 2048
          ? (t = 2048)
          : (t = 4096);
  let r = ye.current() === ye.export;
  return yr.assetResolver(e, { pixelSize: t, isExport: r }) ?? "";
}
var pt = {
  stroke: "none",
  strokeWidth: 1,
  strokeLinecap: "butt",
  strokeLinejoin: "miter",
  strokeMiterlimit: 4,
  strokeDasharray: "0",
  strokeDashoffset: 0,
  strokeOpacity: 1,
  fill: "black",
  fillRule: "nonzero",
  fillOpacity: 1,
};
var qt = k(J(), 1),
  qn = ({
    id: e,
    path: t,
    transform: r,
    repeat: n,
    width: o,
    height: i,
    offsetX: s,
    offsetY: a,
  }) => {
    let u = Jn(t);
    return (0, qt.jsx)("pattern", {
      id: e,
      width: n ? o : "100%",
      height: n ? i : "100%",
      patternContentUnits: n ? void 0 : "objectBoundingBox",
      patternUnits: n ? "userSpaceOnUse" : void 0,
      x: n ? s : void 0,
      y: n ? a : void 0,
      children: (0, qt.jsx)(
        "image",
        {
          width: n ? o : 1,
          height: n ? i : 1,
          href: u,
          preserveAspectRatio: "none",
          transform: n ? void 0 : r,
          x: n ? 0 : void 0,
          y: n ? 0 : void 0,
        },
        u
      ),
    });
  };
var Zt = k(me(), 1);
function eo(e, t) {
  let r = Lt(e),
    n = Lt(t);
  return { hostLeft: r, hostTop: n, contentOffsetX: Zn(e - r), contentOffsetY: Zn(t - n) };
}
function Zn(e) {
  return Math.abs(e) < 1e-9 ? 0 : e;
}
var gt = k(J(), 1),
  ht = (e) => {
    let {
        id: t,
        children: r,
        left: n,
        width: o,
        height: i,
        top: s,
        style: a,
        _needsMeasure: u,
      } = e,
      c = Zt.default.useContext(ze),
      l = Zt.default.useRef(null);
    Dr({ id: t, visible: !0, _needsMeasure: u }, l);
    let { hostLeft: d, hostTop: f, contentOffsetX: g, contentOffsetY: p } = eo(n, s),
      m = {
        position: "absolute",
        width: o,
        height: i,
        left: d,
        top: f,
        overflow: "visible",
        display: "block",
        ...a,
      },
      h = { id: c ? void 0 : t, viewBox: `0 0 ${o} ${i}`, ref: l },
      E = gr() ? window.devicePixelRatio !== 1 : window.devicePixelRatio === 1,
      C = window.devicePixelRatio === 1;
    return !E && !C && !(g !== 0 || p !== 0)
      ? (0, gt.jsx)("svg", { role: "presentation", ...h, style: m, children: r })
      : (0, gt.jsx)("svg", {
          role: "presentation",
          ...h,
          style: { ...m, ...(E ? { transform: "scale(2)" } : void 0) },
          children: (0, gt.jsx)("g", {
            style: {
              transformOrigin: "center",
              transform: $i({
                needsScale: E,
                needsTranslate: C,
                hostLeft: d,
                hostTop: f,
                contentOffsetX: g,
                contentOffsetY: p,
              }),
            },
            children: r,
          }),
        });
  };
function $i({
  needsScale: e,
  needsTranslate: t,
  hostLeft: r,
  hostTop: n,
  contentOffsetX: o,
  contentOffsetY: i,
}) {
  let s = (t ? Math.floor(r) - r : 0) + o,
    a = (t ? Math.floor(n) - n : 0) + i,
    u = [];
  if ((e && u.push("scale(0.5)"), (s || a) && u.push(`translate(${s}px, ${a}px)`), !!u.length))
    return u.join(" ");
}
var G = k(J(), 1),
  zu = class to extends ke {
    static defaultVectorProps = {
      isRootVectorNode: !1,
      name: null,
      includeTransform: void 0,
      defaultFillColor: void 0,
      defaultStrokeColor: void 0,
      defaultStrokeWidth: void 0,
      defaultStrokeAlignment: "center",
      width: 100,
      height: 100,
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      rotation: 0,
      rotate: void 0,
      opacity: void 0,
      calculatedPath: [],
      calculatedPathBoundingBox: { x: 0, y: 0, width: 0, height: 0 },
      d: void 0,
      insideStroke: !1,
      strokeEnabled: !0,
      strokeClipId: void 0,
      strokeWidth: void 0,
      idAttribute: void 0,
      transition: void 0,
      shadows: [],
      strokeAlpha: 1,
      lineCap: "butt",
      strokeColor: "#0AF",
      lineJoin: "miter",
      strokeMiterLimit: 4,
      strokeDashArray: "0",
      strokeDashOffset: 0,
      fill: "rgba(0,170,255,0.5)",
      visible: void 0,
    };
    static defaultProps = { ...ke.defaultProps, ...to.defaultVectorProps };
    render() {
      let {
        opacity: t,
        calculatedPath: r,
        calculatedPathBoundingBox: n,
        d: o,
        insideStroke: i,
        strokeEnabled: s,
        strokeClipId: a,
        strokeWidth: u,
        idAttribute: c,
        shadows: l,
        name: d,
        includeTransform: f,
        isRootVectorNode: g,
        rotation: p,
        id: m,
        lineCap: h,
        lineJoin: E,
        strokeColor: C,
        strokeMiterLimit: X,
        strokeDashArray: q,
        strokeDashOffset: Q,
        fill: P,
        variants: T,
        transition: F,
        fillOpacity: U,
        visible: Z,
        x: v,
        y: R,
        width: b,
        height: A,
      } = this.props;
      if (!Z || !m || !a) return null;
      let B = this.props.rotate ?? p ?? 0,
        { target: H } = je,
        K = qe({ x: v, y: R, width: b, height: A }, B, g, f),
        I,
        ie = 0,
        ce,
        de,
        se;
      if (Ce(P) || Ke.isColorObject(P)) {
        let Pe = Ke.isColorObject(P) ? P.initialValue || Ke.toRgbString(P) : P;
        Pe !== "transparent" && ((I = Pe), (ie = Rr.getAlpha(I)));
      } else
        wr.isLinearGradient(P)
          ? ((de = jr(P, m)), (I = `url(#${de.id})`), (ie = 1))
          : kr.isRadialGradient(P)
            ? ((se = Xr(P, m)), (I = `url(#${se.id})`), (ie = 1))
            : Fe.isImageObject(P) &&
              ((ce = zn(P, K, m, f)), ce && ((I = `url(#${ce.id})`), (ie = 1)));
      (I === pt.fill && (I = void 0),
        I === void 0 && (I = "transparent"),
        !(I !== void 0 && I !== "transparent" && ie !== 0) && !s && (ie = 1));
      let fe,
        ge = null,
        xt = null,
        Et = null,
        Pt,
        fr,
        Lo = H === ye.export;
      K.rotation === 0 && Lo ? (Pt = K) : ((Pt = { x: 0, y: 0 }), (fr = Ze(K)));
      let Ae = { d: o ?? _r(r, Pt, H), transform: fr },
        Y = {};
      s &&
        u !== 0 &&
        ((Y.strokeWidth = u),
        (Y.stroke = C),
        (Y.strokeLinecap = h),
        (Y.strokeLinejoin = E),
        E === "miter" && (Y.strokeMiterlimit = X),
        (Y.strokeDasharray = q),
        Q !== 0 && (Y.strokeDashoffset = Q));
      for (let Pe in pt) Xe(Y)[Pe] === Xe(pt)[Pe] && (Xe(Y)[Pe] = void 0);
      let Ee = Me.forKey(m),
        Ge = Me.forKey(a),
        re = Vr(l, n, Ee, !!P, s, u, Ge, Y),
        _e = (H === ye.preview && d) || void 0;
      re.insetElement !== null || re.outsetElement !== null || i
        ? ((Ae.id = Ee.id),
          (xt = (0, G.jsx)(Se.path, { ...Ae, variants: T, transition: F })),
          (re.needsStrokeClip || i) &&
            (ge = (0, G.jsx)("clipPath", {
              id: Ge.id,
              children: (0, G.jsx)("use", { xlinkHref: Ee.link }),
            })),
          re.insetElement !== null && s && u && u > 0
            ? ((fe = (0, G.jsx)("use", {
                xlinkHref: Ee.link,
                fill: I,
                fillOpacity: U,
                strokeOpacity: "0",
                name: _e,
              })),
              (Et = (0, G.jsx)("use", {
                xlinkHref: Ee.link,
                clipPath: Ge.urlLink,
                fill: "transparent",
                ...Y,
                strokeWidth: u,
              })))
            : (fe = (0, G.jsx)("use", {
                xlinkHref: Ee.link,
                fill: I,
                fillOpacity: U,
                clipPath: Ge.urlLink,
                ...Y,
                strokeWidth: u,
                name: _e,
              })))
        : ((Ae.id = c),
          (fe = (0, G.jsx)(Se.path, {
            ...Ae,
            fill: I,
            ...Y,
            name: _e,
            fillOpacity: U,
            variants: T,
            transition: F,
          })));
      let mr = ce
          ? (0, G.jsx)(qn, { ...ce, repeat: Fe.isImageObject(P) && P.fit === "tile" })
          : void 0,
        We;
      de ? (We = (0, G.jsx)(Wr, { ...de })) : se && (We = (0, G.jsx)($r, { ...se }));
      let Rt = null;
      (xt || ge || (re.definition && re.definition.length) || We || mr) &&
        (Rt = (0, G.jsxs)("defs", { children: [xt, ge, re.definition, We, mr] }));
      let pr = t ?? (T ? 1 : void 0);
      return Rt === null && re.outsetElement === null && re.insetElement === null && Et === null
        ? ((fe = (0, G.jsx)(Se.path, {
            ...Ae,
            fill: I,
            ...Y,
            fillOpacity: U,
            opacity: pr,
            variants: T,
            transition: F,
            name: _e,
          })),
          this.renderElement(fe))
        : this.renderElement(
            (0, G.jsxs)(Se.g, {
              opacity: pr,
              variants: T,
              transition: F,
              children: [Rt, re.maskElement, re.outsetElement, fe, re.insetElement, Et],
            })
          );
    }
    renderElement(t) {
      let {
        id: r,
        isRootVectorNode: n,
        width: o,
        height: i,
        includeTransform: s,
        left: a,
        top: u,
        style: c,
        _needsMeasure: l,
      } = this.props;
      return !n || s
        ? t
        : (0, G.jsx)(ht, {
            id: r,
            width: o,
            height: i,
            left: a,
            top: u,
            style: c,
            _needsMeasure: l,
            children: t,
          });
    }
  };
var er = k(J(), 1),
  ol = class ro extends ke {
    static defaultVectorGroupProps = {
      name: void 0,
      opacity: void 0,
      visible: !0,
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      rotation: 0,
      width: 100,
      height: 100,
      targetName: void 0,
      defaultName: "",
      isRootVectorNode: !1,
      includeTransform: void 0,
    };
    static defaultProps = { ...ke.defaultProps, ...ro.defaultVectorGroupProps };
    render() {
      let {
        name: t,
        opacity: r,
        visible: n,
        targetName: o,
        defaultName: i,
        children: s,
        includeTransform: a,
        x: u,
        y: c,
        width: l,
        height: d,
        rotation: f,
        isRootVectorNode: g,
      } = this.props;
      if (!n) return null;
      let { target: p } = je,
        h = qe({ x: u, y: c, width: l, height: d }, f, g, a),
        E = p === ye.preview,
        C;
      return (
        E && (o ? (C = o) : t ? (C = t) : (C = i)),
        this.renderElement((0, er.jsx)("g", { transform: Ze(h), name: C, opacity: r, children: s }))
      );
    }
    renderElement(t) {
      let {
        id: r,
        isRootVectorNode: n,
        width: o,
        height: i,
        includeTransform: s,
        left: a,
        top: u,
        style: c,
        _needsMeasure: l,
      } = this.props;
      return !n || s
        ? t
        : (0, er.jsx)(ht, {
            id: r,
            left: a,
            top: u,
            width: o,
            height: i,
            style: c,
            _needsMeasure: l,
            children: t,
          });
    }
  };
function Xi(e) {
  return Math.min(e.pageSize, 5e3);
}
function sl(e, t, r) {
  let { startOffset: n = 0, maximumItemCount: o = 1 / 0 } = t,
    i = Xi(t),
    s = i * r,
    a = Math.max(0, o - s);
  return { ...e, offset: n + s, limit: Math.min(i + 1, a) };
}
function yt(e, t) {
  let r,
    n = (...i) => {
      (w.clearTimeout(r), (r = w.setTimeout(e, t, ...i)));
    },
    o = () => {
      w.clearTimeout(r);
    };
  return ((n.cancel = o), n);
}
var no = [
    "AT",
    "BE",
    "BG",
    "CZ",
    "DE",
    "DK",
    "EE",
    "ES",
    "FI",
    "FR",
    "GR",
    "HR",
    "HU",
    "IE",
    "IT",
    "LT",
    "LU",
    "LV",
    "MT",
    "NL",
    "PL",
    "PT",
    "RO",
    "SE",
    "SI",
    "SK",
  ],
  bt = {
    Africa: new Set([
      "AO",
      "BF",
      "BI",
      "BJ",
      "BW",
      "CD",
      "CF",
      "CG",
      "CI",
      "CM",
      "CV",
      "DJ",
      "DZ",
      "EG",
      "EH",
      "ER",
      "ET",
      "GA",
      "GH",
      "GM",
      "GN",
      "GQ",
      "GW",
      "IO",
      "KE",
      "KM",
      "LR",
      "LS",
      "LY",
      "MA",
      "MG",
      "ML",
      "MR",
      "MU",
      "MW",
      "MZ",
      "NA",
      "NE",
      "NG",
      "RE",
      "RW",
      "SC",
      "SD",
      "SH",
      "SL",
      "SN",
      "SO",
      "SS",
      "ST",
      "SZ",
      "TD",
      "TF",
      "TG",
      "TN",
      "TZ",
      "UG",
      "YT",
      "ZA",
      "ZM",
      "ZW",
    ]),
    Asia: new Set([
      "AE",
      "AF",
      "AM",
      "AZ",
      "BD",
      "BH",
      "BN",
      "BT",
      "CN",
      "CY",
      "GE",
      "HK",
      "ID",
      "IL",
      "IN",
      "IQ",
      "IR",
      "JO",
      "JP",
      "KG",
      "KH",
      "KP",
      "KR",
      "KW",
      "KZ",
      "LA",
      "LB",
      "LK",
      "MM",
      "MN",
      "MO",
      "MV",
      "MY",
      "NP",
      "OM",
      "PH",
      "PK",
      "PS",
      "QA",
      "SA",
      "SG",
      "SY",
      "TH",
      "TJ",
      "TL",
      "TM",
      "TR",
      "TW",
      "UZ",
      "VN",
      "YE",
    ]),
    Europe: new Set([
      ...no,
      "AD",
      "AL",
      "AX",
      "BA",
      "BY",
      "CH",
      "FO",
      "GB",
      "GG",
      "GI",
      "IM",
      "IS",
      "JE",
      "LI",
      "MC",
      "MD",
      "ME",
      "MK",
      "NO",
      "RS",
      "RU",
      "SJ",
      "SM",
      "UA",
      "VA",
    ]),
    "European Union": new Set([...no, "CY"]),
    "North America": new Set([
      "AG",
      "AI",
      "AW",
      "BB",
      "BL",
      "BM",
      "BQ",
      "BS",
      "BZ",
      "CA",
      "CR",
      "CU",
      "CW",
      "DM",
      "DO",
      "GD",
      "GL",
      "GP",
      "GT",
      "HN",
      "HT",
      "JM",
      "KN",
      "KY",
      "LC",
      "MF",
      "MQ",
      "MS",
      "MX",
      "NI",
      "PA",
      "PM",
      "PR",
      "SV",
      "SX",
      "TC",
      "TT",
      "US",
      "VC",
      "VG",
      "VI",
    ]),
    Oceania: new Set([
      "AS",
      "AU",
      "CC",
      "CK",
      "CX",
      "FJ",
      "FM",
      "GU",
      "HM",
      "KI",
      "MH",
      "MP",
      "NC",
      "NF",
      "NR",
      "NU",
      "NZ",
      "PF",
      "PG",
      "PN",
      "PW",
      "SB",
      "TK",
      "TO",
      "TV",
      "UM",
      "VU",
      "WF",
      "WS",
    ]),
    "South America": new Set([
      "AR",
      "BO",
      "BR",
      "BV",
      "CL",
      "CO",
      "EC",
      "FK",
      "GF",
      "GS",
      "GY",
      "PE",
      "PY",
      "SR",
      "UY",
      "VE",
    ]),
  },
  Qi = (() => {
    let e = new Set(["AQ"]);
    for (let t of Object.values(bt)) for (let r of t) e.add(r);
    return Array.from(e);
  })(),
  cl = new Set([...Object.keys(bt), ...Qi]),
  oo;
function dl(e) {
  oo ??= new Intl.DisplayNames(["en"], { type: "region" });
  try {
    return oo.of(e) ?? e;
  } catch {
    return e;
  }
}
var tr = "framer:trigger-history:v1",
  uo = 1,
  io = Symbol("TriggerStorage"),
  Ct = class {
    eventsToTrack = new Set();
    historyEvents = new Map();
    persistHistory = yt(() => this.flushHistoryToStorage(), 250);
    constructor() {
      typeof window > "u" ||
        !window.document ||
        ((this.eventsToTrack = Ki()),
        this.initializeHistoryListeners(),
        this.loadHistoryFromStorage());
    }
    initializeHistoryListeners() {
      typeof window > "u" ||
        !window.document ||
        (window.document.addEventListener("framer:click", this.onClickEvent),
        window.document.addEventListener("framer:formsubmit", this.onFormSubmitEvent),
        window.addEventListener("storage", this.onStorageEvent));
    }
    onClickEvent = (t) => {
      let r = t.detail;
      r?.trackingId && this.recordHistoryEvent("click", r.trackingId);
    };
    onFormSubmitEvent = (t) => {
      let r = t.detail;
      r?.trackingId && this.recordHistoryEvent("form_submit", r.trackingId);
    };
    onTriggerInvoke(t) {
      this.recordHistoryEvent("trigger_invoke", t);
    }
    onStorageEvent = (t) => {
      if (t.key !== tr) return;
      let r = so(t.newValue);
      r && ao(this.historyEvents, r);
    };
    recordHistoryEvent(t, r) {
      this.eventsToTrack.has(rr(t, r)) &&
        (this.historyEvents.set(rr(t, r), Date.now()), this.persistHistory());
    }
    loadHistoryFromStorage() {
      if (!(typeof window > "u"))
        try {
          let t = so(window.localStorage.getItem(tr));
          t && ao(this.historyEvents, t);
        } catch {}
    }
    flushHistoryToStorage() {
      if (!(typeof window > "u"))
        try {
          window.localStorage.setItem(
            tr,
            JSON.stringify({
              version: uo,
              events: Object.fromEntries(this.historyEvents.entries()),
            })
          );
        } catch {}
    }
    hasSeenEvent(t, r, n) {
      let o = rr(t, r),
        i = Date.now(),
        s = this.historyEvents.get(o);
      return s === void 0 ? !1 : n ? s + n >= i : !0;
    }
  };
function so(e) {
  if (e)
    try {
      let t = JSON.parse(e);
      return t?.version !== uo || !t.events ? void 0 : new Map(Object.entries(t.events));
    } catch {
      return;
    }
}
function ao(e, t) {
  for (let [r, n] of t.entries()) (e.get(r) ?? 0) >= n || e.set(r, n);
}
function rr(e, t) {
  return `${e}:${t}`;
}
function Ki() {
  if (typeof window > "u" || !window.document || !(io in window)) return new Set();
  let e = window;
  return new Set(e[io]);
}
var Yi = /^(?<key>[^=]*)=(?<value>.*)$/u,
  lo = class {
    triggers = new Map();
    events = new Map();
    initializedAtMs = Date.now();
    lastRouteChangeAtMs = Date.now();
    visitedPages;
    maxScrollPercentage = nr();
    serverTimingCountry;
    onTriggerListeners = new Set();
    delayTimeouts = new Map();
    resolveRoute;
    getCurrentRoutePath;
    sendTrackingEvent;
    storage = new Ct();
    constructor(t) {
      ((this.visitedPages = new Set(t.visitedPages)),
        (this.resolveRoute = t.resolveRoute),
        (this.getCurrentRoutePath = t.getCurrentRoutePath),
        t.setRouteChangeHandler(this.onRouteChange),
        (this.sendTrackingEvent = t.sendTrackingEvent));
    }
    get invokedTriggers() {
      return new Set(
        [...this.triggers.entries()].filter(([, t]) => t.status === "triggered").map(([t]) => t)
      );
    }
    addOnTriggerListener(t) {
      this.onTriggerListeners.add(t);
    }
    removeOnTriggerListener(t) {
      this.onTriggerListeners.delete(t);
    }
    subscribe(t, r, n, o) {
      if (fo(n)) return Oe;
      let i = this.triggers.get(t) ?? {
        status: "pending",
        targetId: r,
        trigger: n,
        unsubscribeHandlers: new Set(),
      };
      return i.status === "triggered"
        ? Oe
        : ((i.callback = o),
          (i.status = "pending"),
          this.triggers.set(t, i),
          this.evaluate(t) ? this.invoke(t) : this.register(t),
          () => {
            this.unsubscribe(t);
          });
    }
    unsubscribe(t) {
      let r = this.triggers.get(t);
      if (r && r.status !== "triggered") {
        ((r.callback = void 0),
          (r.status = "inactive"),
          clearTimeout(this.delayTimeouts.get(t)),
          this.delayTimeouts.delete(t));
        for (let n of r.unsubscribeHandlers) n();
      }
    }
    on(t, r, n) {
      let o = this.triggers.get(n);
      if (o?.status !== "pending") return;
      let i = (a) => {
          o?.status === "pending" && this.evaluateAndInvoke(n, a);
        },
        s = this.events.get(t);
      (s ||
        ((s = {
          handlers: new Set(),
          cleanup: r((a) => {
            this.events.get(t)?.handlers?.forEach((u) => u(a));
          }),
        }),
        this.events.set(t, s)),
        s.handlers.add(i),
        o.unsubscribeHandlers.add(() => {
          this.off(t, i);
        }));
    }
    off(t, r) {
      let n = this.events.get(t);
      n && (n.handlers.delete(r), n.handlers.size === 0 && (this.events.delete(t), n.cleanup?.()));
    }
    onRouteChange = (t) => {
      (this.visitedPages.add(t),
        (this.lastRouteChangeAtMs = Date.now()),
        this.reevaluatePendingTriggers());
    };
    reevaluatePendingTriggers() {
      for (let [t, r] of this.triggers.entries())
        r.status === "pending" && this.evaluateAndInvoke(t);
    }
    evaluate(t, r) {
      let n = this.triggers.get(t);
      if (
        (he(n, "Trigger should be available in triggers map before evaluation"),
        n?.status === "triggered")
      )
        return !0;
      if (!this.evaluateStaticRules(n)) return !1;
      let o = n.trigger.interactions[0];
      if (!o) return !0;
      let i = o.operator,
        s = this.evaluateCondition(o, r);
      for (let a = 1; a < n.trigger.interactions.length; a++) {
        let u = n.trigger.interactions[a];
        he(u, "Condition should be available in conditions array");
        let c = this.evaluateCondition(u, r);
        ((s = i === "or" ? s || c : s && c), (i = u.operator));
      }
      return s;
    }
    evaluateCondition(t, r) {
      switch (t.type) {
        case "delay": {
          let n = t.delayType === "site" ? this.initializedAtMs : this.lastRouteChangeAtMs;
          return Date.now() - n >= t.delayMs;
        }
        case "scrollPercentage":
          return (
            (this.maxScrollPercentage = Math.max(this.maxScrollPercentage, nr())),
            this.maxScrollPercentage >= t.scrollPercentage
          );
        case "exit":
          return r?.type !== "exit"
            ? !1
            : t.exitType === "all"
              ? !!r.exitType
              : r.exitType === t.exitType;
        default:
          z(t);
      }
    }
    evaluateStaticRules(t) {
      return !(
        (t.trigger.cookies && !this.evaluateCookies(t.trigger.cookies)) ||
        (t.trigger.urlParams && !this.evaluateUrlParams(t.trigger.urlParams)) ||
        (t.trigger.pageCount && this.visitedPages.size < t.trigger.pageCount) ||
        !this.evaluateRouteRules(t.trigger.includeRoutes, t.trigger.excludeRoutes) ||
        (t.trigger.schedule && !this.evaluateScheduleRules(t.trigger.schedule)) ||
        (t.trigger.eventHistory && !this.evaluateEventHistoryRules(t.trigger.eventHistory)) ||
        !this.evaluateLocationRules(t.trigger.includeLocations, t.trigger.excludeLocations)
      );
    }
    evaluateEventHistoryRules(t) {
      if (!t.length) return !0;
      for (let r of t) {
        let n = this.storage.hasSeenEvent(r.eventType, r.eventId, r.withinMs);
        if (r.ruleType === "seen" ? !n : n) return !1;
      }
      return !0;
    }
    evaluateCookies(t) {
      if (t.rules.length === 0) return !0;
      if (typeof window > "u" || !window.document) return !1;
      let r = (window.document.cookie ?? "")
          .split(";")
          .map((o) => o.trim())
          .filter(Boolean),
        n = t.operator === "and" ? "every" : "some";
      return t.rules[n]((o) => {
        if (!o.key) return !1;
        switch (o.type) {
          case "set":
            return r.some((i) => i.startsWith(`${o.key}=`));
          case "not-set":
            return !r.some((i) => i.startsWith(`${o.key}=`));
          case "equals":
            return (
              Yi.exec(r.find((s) => s.startsWith(`${o.key}=`)) ?? "")?.groups?.value === o.value
            );
        }
      });
    }
    evaluateUrlParams(t) {
      if (t.rules.length === 0) return !0;
      if (typeof window > "u" || !window.location) return !1;
      let r = new URLSearchParams(window.location.search ?? ""),
        n = t.operator === "and" ? "every" : "some";
      return t.rules[n]((o) => {
        if (!o.key) return !1;
        switch (o.type) {
          case "set":
            return r.has(o.key);
          case "not-set":
            return !r.has(o.key);
          case "equals":
            return r.get(o.key) === o.value;
        }
      });
    }
    evaluateRouteRules(t, r) {
      if (!t?.length && !r?.length) return !0;
      let n = this.getCurrentRoutePath();
      if (!n) return !1;
      for (let o of r ?? []) {
        if (!o.route) continue;
        let i = this.resolveRoute(o.route);
        if (o.wildcard ? n.startsWith(i) : n === i) return !1;
      }
      for (let o of t ?? []) {
        if (!o.route) continue;
        let i = this.resolveRoute(o.route);
        if (o.wildcard ? n.startsWith(i) : n === i) return !0;
      }
      return !t?.length;
    }
    evaluateLocationRules(t, r) {
      if (!t?.length && !r?.length) return !0;
      if (((this.serverTimingCountry ??= ts()), !this.serverTimingCountry)) return !t?.length;
      for (let n of r ?? []) if (n.location && co(this.serverTimingCountry, n.location)) return !1;
      for (let n of t ?? []) if (n.location && co(this.serverTimingCountry, n.location)) return !0;
      return !t?.length;
    }
    evaluateScheduleRules(t) {
      if (!t) return !0;
      let r = new Date();
      return !(
        (t.startAt && new Date(`${t.startAt}${t.startAtOffset ?? ""}`) > r) ||
        (t.endAt && new Date(`${t.endAt}${t.endAtOffset ?? ""}`) < r)
      );
    }
    evaluateAndInvoke(t, r) {
      this.evaluate(t, r) && this.invoke(t);
    }
    invoke(t, r = { callCallback: !0 }) {
      let n = this.triggers.get(t);
      if (n?.status === "pending") {
        n.status = "triggered";
        for (let o of this.onTriggerListeners) o(t);
        r.callCallback && (n.callback?.(), this.trackInvoke(n));
      }
    }
    trackInvoke(t) {
      (this.storage.onTriggerInvoke(t.targetId),
        setTimeout(() => {
          this.sendTrackingEvent({
            trackingId: t.trigger.trackingId,
            nodeId: es(t.targetId).nodeId ?? null,
          });
        }, 20));
    }
    register(t) {
      let r = this.triggers.get(t);
      if (r?.status === "pending")
        for (let n of r.trigger.interactions)
          switch (n.type) {
            case "delay":
              {
                let o = n.delayType === "site" ? this.initializedAtMs : this.lastRouteChangeAtMs;
                (clearTimeout(this.delayTimeouts.get(t)),
                  this.delayTimeouts.set(
                    t,
                    setTimeout(
                      () => {
                        this.evaluateAndInvoke(t);
                      },
                      o + n.delayMs - Date.now()
                    )
                  ));
              }
              break;
            case "scrollPercentage":
              this.on("scrollPercentage", Ji, t);
              break;
            case "exit":
              this.on("exit", zi, t);
              break;
            default:
              z(n);
          }
    }
  };
function zi(e) {
  if (typeof window > "u") return;
  let t = () => {
    document.hidden && e({ type: "exit", exitType: "visibilitychange" });
  };
  window.document.addEventListener("visibilitychange", t);
  let r = () => e({ type: "exit", exitType: "mouseleave" });
  return (
    window.document.documentElement.addEventListener("mouseleave", r),
    () => {
      (window.document.removeEventListener("visibilitychange", t),
        window.document.documentElement.removeEventListener("mouseleave", r));
    }
  );
}
function Ji(e) {
  if (typeof window > "u") return;
  let t = yt(() => e({ type: "scrollPercentage", scrollPercentage: nr() }), 100);
  return (
    window.document.addEventListener("scroll", t),
    () => {
      window.document.removeEventListener("scroll", t);
    }
  );
}
function nr() {
  return typeof window > "u" || !window.document
    ? 0
    : (window.scrollY / (window.document.documentElement.scrollHeight - window.innerHeight)) *
        100 || 0;
}
var qi = { delay: "Time", scrollPercentage: "Scroll", exit: "Exit" };
function Sl(e) {
  if (e.interactions?.length > 0) return e.interactions.map((n) => qi[n.type]).join(", ");
  let t = e.urlParams?.rules?.[0];
  if (t?.key && t.type !== "not-set")
    return `?${t.type === "equals" ? `${t.key}=${t.value}` : t.key}`;
  let r = e.cookies?.rules?.[0];
  return r?.key && r.type !== "not-set"
    ? r.type === "equals"
      ? `${r.key}=${r.value}`
      : r.key
    : e.pageCount
      ? e.pageCount === 1
        ? "1 page"
        : `${e.pageCount} pages`
      : e.includeLocations?.length
        ? e.includeLocations.map((n) => n.location).join(", ")
        : e.excludeLocations?.length
          ? `Not ${e.excludeLocations.map((n) => n.location).join(", ")}`
          : fo(e)
            ? "Empty"
            : "Condition";
}
function fo(e) {
  return (
    e.interactions.length === 0 &&
    !e.cookies?.rules.length &&
    !e.urlParams?.rules.length &&
    !e.pageCount &&
    !e.includeRoutes?.length &&
    !e.excludeRoutes?.length &&
    !e.schedule?.startAt &&
    !e.schedule?.endAt &&
    !e.includeLocations?.length &&
    !e.excludeLocations?.length &&
    !e.eventHistory?.some((t) => t.eventType !== "trigger_invoke")
  );
}
var Zi = { showOverlay: "ovl", setComponentVariant: "cv" };
function Tl(e, t) {
  return [e, Zi[t]].join("-");
}
function es(e) {
  let [t, r] = e.split("-");
  return { nodeId: t, actionSuffix: r };
}
function ts() {
  return qr("country")?.description;
}
function co(e, t) {
  return bt[t]?.has(e) ? !0 : e === t;
}
function is() {
  return () => {};
}
var ir = { type: "enum", variantId: "string", pauseOffscreen: "boolean" },
  po = { type: "set", variantId: void 0, pauseOffscreen: !0 },
  ss = {
    pauseOffscreen: {
      title: "Off Screen",
      type: ir.pauseOffscreen,
      enabledTitle: "Pause",
      disabledTitle: "Play",
      defaultValue: po.pauseOffscreen,
      hidden: (e, t) => t.eventKey !== "onAppear",
    },
    type: {
      title: "Transition",
      type: ir.type,
      options: ["set", "cycle"],
      optionTitles: ["Once", "Cycle"],
      displaySegmentedControl: !0,
      defaultValue: po.type,
    },
    variantId: { type: ir.variantId, hidden: (e) => e.type === "cycle" },
  };
Ar(is, "Set Variant", ss);
function sr(e, t, r) {
  let n = r ? `, use ${r} instead` : "",
    o = `Deprecation warning: ${e} will be removed in version ${t}${n}.`;
  hr(o);
}
var as = {
  boolean: !0,
  number: !0,
  motionvalue: !0,
  dimension: !0,
  string: !0,
  richtext: !0,
  fusednumber: !0,
  enum: !0,
  segmentedenum: !0,
  color: !0,
  image: !0,
  responsiveimage: !0,
  file: !0,
  componentinstance: !0,
  slot: !0,
  array: !0,
  eventhandler: !0,
  changehandler: !0,
  transition: !0,
  link: !0,
  linkrelvalues: !0,
  date: !0,
  object: !0,
  font: !0,
  pagescope: !0,
  scrollsectionref: !0,
  ref: !0,
  customcursor: !0,
  border: !0,
  cursor: !0,
  boxshadow: !0,
  padding: !0,
  borderradius: !0,
  gap: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  trackingid: !0,
  vectorsetitem: !0,
  location: !0,
  sharedtype: !0,
};
function lr(e) {
  return V(e) ? Object.hasOwn(as, e) : !1;
}
function xo(e) {
  return D(e) ? lr(e.type) : !1;
}
var cr = { allowsObjectEventHandlers: !1 },
  us = { allowsObjectEventHandlers: !0 };
function Ml(e, t) {
  return Eo(e, t, cr);
}
function Ul(e) {
  return Eo(e, void 0, us);
}
function Eo(e, t, r) {
  let n = {},
    o = D(t) ? t : {};
  for (let i in e) {
    let s = e[i],
      a = St(s);
    if (!a) continue;
    let u = o[i],
      c = Ne(a, u, 0, null, r);
    c && (n[i] = c);
  }
  return n;
}
var ls = {
  number: !0,
  enum: !0,
  boolean: !0,
  string: !0,
  richtext: !0,
  color: !0,
  fusednumber: !0,
  segmentedenum: !0,
  image: !0,
  responsiveimage: !0,
  file: !0,
  componentinstance: !0,
  transition: !0,
  slot: !0,
};
function cs(e) {
  return V(e) ? Object.hasOwn(ls, e) : !1;
}
function ds(e) {
  return e ? cs(e.type) : !1;
}
var fs = {
  boolean: !0,
  number: !0,
  string: !0,
  enum: !0,
  color: !0,
  date: !0,
  link: !0,
  image: !0,
  responsiveimage: !0,
  file: !0,
  object: !0,
  array: !0,
};
function ms(e) {
  return Object.hasOwn(fs, e.type);
}
function Po(e) {
  if (ms(e))
    switch (e.type) {
      case "array": {
        let t = Po(e.control);
        return !t || t.type === "array"
          ? void 0
          : { type: e.type, title: e.title, description: e.description, control: t };
      }
      case "object": {
        let t = Ro(e.controls);
        return t
          ? {
              type: e.type,
              title: e.title,
              description: e.description,
              optional: e.optional,
              controls: t,
            }
          : void 0;
      }
      default:
        return e;
    }
}
function Ro(e) {
  let t = {};
  for (let r in e) {
    if (r.includes(".")) continue;
    let n = e[r];
    if (!n) continue;
    let o = Po(n);
    o && (t[r] = o);
  }
  return Be(t) ? void 0 : t;
}
var ps = {
  hidden: !0,
  hiddenWhenUnset: !0,
  defaultValue: !0,
  section: !0,
  buttonTitle: !0,
  icon: !0,
  minCount: !0,
  maxCount: !0,
  displayGalleryAsArray: !0,
  propertyControl: !0,
};
function gs(e) {
  let t = St(e);
  if (!t) return;
  let r = ar(t);
  return xo(r) ? r : void 0;
}
function ar(e) {
  let t = {};
  for (let [r, n] of Object.entries(e)) Object.hasOwn(ps, r) || (t[r] = n);
  if (D(t.controls)) {
    let r = {};
    for (let [n, o] of Object.entries(t.controls)) r[n] = D(o) ? ar(o) : o;
    t.controls = r;
  }
  return (D(t.control) && (t.control = ar(t.control)), t);
}
function hs(e, t) {
  if (!D(e)) return;
  let r = {};
  for (let n in e) {
    let o = gs(e[n]);
    if (!o) continue;
    let i = Ne(o, void 0, t + 1, "eventhandler", cr);
    i && (r[n] = i);
  }
  return Ro(r);
}
function Nl(e) {
  let t = {};
  for (let r in e) {
    let n = e[r],
      o = St(n);
    if (!o) continue;
    let i = Ne(o, void 0, 0, null, cr);
    ds(i) && (t[r] = i);
  }
  return t;
}
function St(e) {
  if (V(e)) return lr(e) ? { type: e } : void 0;
  if (xo(e)) return e;
}
var go = 5;
function Ne(e, t, r, n, o) {
  let i = y(e.title),
    s = y(e.description),
    a = y(e.section),
    u = Rs(e.hidden),
    c = e.type;
  if (!lr(c)) return null;
  switch (c) {
    case "motionvalue": {
      if (n !== null) return null;
      let l = { title: i, description: s, section: a, hidden: u, type: c };
      switch (e.valueType) {
        case "number": {
          let d = M(e.min),
            f = M(e.max),
            g = O(e.defaultValue) && Number.isFinite(e.defaultValue) ? e.defaultValue : 0;
          return {
            ...l,
            valueType: "number",
            defaultValue: M(g, d, f),
            min: d,
            max: f,
            step: M(e.step),
            displayStepper: oe(e.displayStepper),
          };
        }
        case "boolean":
          return {
            ...l,
            valueType: "boolean",
            defaultValue: ae(e.defaultValue) ? e.defaultValue : !1,
          };
        default:
          return null;
      }
    }
    case "boolean": {
      let l = y(e.disabledTitle),
        d = y(e.enabledTitle),
        f = ae(e.defaultValue) ? e.defaultValue : oe(t),
        g = ee(n, e.optional),
        p = te(n, e.hiddenWhenUnset, u);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: f,
        type: c,
        disabledTitle: l,
        enabledTitle: d,
        optional: g,
        hiddenWhenUnset: p,
      };
    }
    case "number": {
      let l = M(e.min),
        d = M(e.max),
        f = y(e.unit),
        g = M(e.step),
        p = oe(e.displayStepper),
        m = O(e.defaultValue) ? M(e.defaultValue, l, d) : M(t, l, d),
        h = ee(n, e.optional),
        E = te(n, e.hiddenWhenUnset, u);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: m,
        type: c,
        min: l,
        max: d,
        unit: f,
        step: g,
        displayStepper: p,
        optional: h,
        hiddenWhenUnset: E,
      };
    }
    case "dimension": {
      let l = M(e.min),
        d = M(e.max),
        f = M(e.step),
        g = bo(e.units),
        p = bo(e.literals),
        m = y(e.defaultValue) ?? y(t),
        h = ee(n, e.optional),
        E = te(n, e.hiddenWhenUnset, u);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: m,
        type: c,
        min: l,
        max: d,
        step: f,
        units: g,
        literals: p,
        optional: h,
        hiddenWhenUnset: E,
      };
    }
    case "string": {
      let l = y(e.placeholder),
        d = oe(e.obscured),
        f = oe(e.displayTextArea),
        g = V(e.defaultValue) ? e.defaultValue : y(t),
        p = oe(e.preventLocalization),
        m = ee(n, e.optional),
        h = te(n, e.hiddenWhenUnset, u);
      return {
        type: c,
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: g,
        placeholder: l,
        obscured: d,
        displayTextArea: f,
        preventLocalization: p,
        maxLength: void 0,
        optional: m,
        hiddenWhenUnset: h,
      };
    }
    case "richtext": {
      let { defaultValue: l } = e,
        d = y(e.placeholder),
        f = oe(e.preventLocalization);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: y(l),
        type: c,
        placeholder: d,
        preventLocalization: f,
        maxLength: void 0,
      };
    }
    case "fusednumber": {
      let l = e,
        d = vo(l.valueKeys),
        f = vo(l.valueLabels),
        g = M(l.min),
        p = y(l.toggleKey),
        m = Co(l.toggleTitles);
      if (!p) {
        if (((p = y(l.splitKey)), !p)) return null;
        sr("splitKey option of FusedNumber control type", "1.0.0", "toggleKey");
      }
      if (!m) {
        if (((m = Co(l.splitLabels)), !m)) return null;
        sr("splitLabels option of FusedNumber control type", "1.0.0", "toggleTitles");
      }
      if (!p || !m || !d || !f) return null;
      let h = O(l.defaultValue) ? M(l.defaultValue, g) : M(t, g);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: h,
        type: c,
        toggleKey: p,
        toggleTitles: m,
        valueKeys: d,
        valueLabels: f,
        min: g,
      };
    }
    case "enum": {
      let {
          defaultValue: l,
          displaySegmentedControl: d,
          segmentedControlDirection: f,
          optional: g,
        } = e,
        p = Ps(e.options);
      if (!p) return null;
      let m = te(n, e.hiddenWhenUnset, u);
      return ys({
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: yo(l, p) ? l : xs(t),
        type: c,
        options: p,
        optionTitles: xe(e.optionTitles),
        optional: ee(n, g),
        displaySegmentedControl: oe(d),
        segmentedControlDirection: Ds(f),
        optionIcons: ks(e.optionIcons),
        hiddenWhenUnset: m,
      });
    }
    case "sharedtype": {
      let { definition: l, kind: d, moduleIdentifier: f } = e;
      if (d !== void 0 && d !== "enum") return null;
      let g = Hr(l),
        p = d === "enum";
      if (!g && !p) return null;
      let m = y(g ? l[Br] : f);
      return m
        ? {
            title: i,
            description: s,
            section: a,
            hidden: u,
            defaultValue: y(e.defaultValue),
            type: c,
            kind: "enum",
            moduleIdentifier: m,
            optional: ee(n, e.optional),
            hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
          }
        : null;
    }
    case "segmentedenum": {
      let { defaultValue: l } = e,
        d = xe(e.options);
      if (!d) return null;
      let f = xe(e.optionTitles);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: yo(l, d) ? y(l) : y(t),
        type: "enum",
        options: d,
        optionTitles: f,
        optional: void 0,
        displaySegmentedControl: !0,
        segmentedControlDirection: void 0,
        optionIcons: void 0,
        hiddenWhenUnset: void 0,
      };
    }
    case "color": {
      let { defaultValue: l, optional: d, hiddenWhenUnset: f } = e;
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        defaultValue: V(l) ? l : y(t),
        type: c,
        optional: ee(n, d),
        hiddenWhenUnset: te(n, f, u),
      };
    }
    case "image":
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        __defaultAssetReference: y(e.__defaultAssetReference),
      };
    case "pagescope":
      return { title: i, description: s, section: a, hidden: u, type: c };
    case "responsiveimage":
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        __defaultAssetReference: y(e.__defaultAssetReference),
        __vekterDefault: Ts(e),
      };
    case "file": {
      let l = xe(e.allowedFileTypes);
      return l
        ? {
            title: i,
            description: s,
            section: a,
            hidden: u,
            type: c,
            allowedFileTypes: l,
            __defaultAssetReference: y(e.__defaultAssetReference),
          }
        : null;
    }
    case "componentinstance":
      return { title: i, description: s, section: a, hidden: u, type: "slot", maxCount: 1 };
    case "slot":
      return { title: i, description: s, section: a, hidden: u, type: c, maxCount: e.maxCount };
    case "array": {
      if (r >= go) return null;
      let l = e.control ?? e.propertyControl;
      if (!D(l)) return null;
      let d = M(e.minCount, 1),
        f = M(e.maxCount, 1),
        g = oe(e.displayGalleryAsArray);
      if ((O(d) && O(f) && f < d && (f = d), l.type === "componentinstance"))
        return r > 0
          ? null
          : { title: i, description: s, section: a, hidden: u, type: "slot", maxCount: f };
      let p = Ne(l, void 0, r + 1, "array", o);
      if (!p) return null;
      switch (p.type) {
        case "array":
        case "eventhandler":
        case "changehandler":
        case "fusednumber":
        case "boxshadow":
        case "pagescope":
        case "font":
        case "padding":
        case "borderradius":
        case "gap":
        case "collectionreference":
        case "slot":
        case "multicollectionreference":
        case "trackingid":
        case "vectorsetitem":
        case "linkrelvalues":
        case "dimension":
        case "ref":
        case "motionvalue":
        case "sharedtype":
          return null;
      }
      let m;
      return (
        N(e.defaultValue) ? (m = So(e.defaultValue, p)) : N(t) && (m = So(t, p)),
        {
          title: i,
          description: s,
          section: a,
          hidden: u,
          type: c,
          control: p,
          minCount: d,
          maxCount: f,
          displayGalleryAsArray: g,
          defaultValue: m,
          __vekterDefault: Ss(e.__vekterDefault),
        }
      );
    }
    case "link": {
      let { defaultValue: l } = e;
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        defaultValue: V(l) ? l : y(t),
      };
    }
    case "linkrelvalues":
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        defaultValue: N(e.defaultValue) ? e.defaultValue : void 0,
      };
    case "font": {
      let { defaultFontType: l, displayFontSize: d, displayTextAlignment: f, defaultValue: g } = e,
        p = bs(e.controls);
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        controls: p,
        defaultFontType: Cs(l),
        displayFontSize: ae(d) ? d : p === "extended",
        displayTextAlignment: ae(f) ? f : p === "extended",
        defaultValue: D(g) ? g : void 0,
      };
    }
    case "object": {
      if (r >= go || !D(e.controls)) return null;
      let l = {};
      if (
        (Object.entries(e.controls).forEach(([f, g]) => {
          let p = St(g);
          if (!p) return;
          let m = Ne(p, void 0, r + 1, "object", o);
          if (m) {
            if (m.type === "eventhandler" && o.allowsObjectEventHandlers) {
              l[f] = m;
              return;
            }
            switch (m.type) {
              case "eventhandler":
              case "changehandler":
              case "slot":
              case "linkrelvalues":
              case "dimension":
              case "ref":
              case "motionvalue":
              case "sharedtype":
                return;
            }
            l[f] = m;
          }
        }),
        Be(l))
      )
        return null;
      let d;
      return (
        D(e.defaultValue) ? (d = ur(e.defaultValue, e.controls)) : D(t) && (d = ur(t, e.controls)),
        {
          title: i,
          description: s,
          section: a,
          hidden: u,
          type: c,
          controls: l,
          defaultValue: d,
          buttonTitle: y(e.buttonTitle),
          optional: ee(n, e.optional),
          hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
          icon: V(e.icon) ? e.icon : void 0,
          __vekterDefault: D(e.__vekterDefault) ? e.__vekterDefault : void 0,
        }
      );
    }
    case "date":
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: e.type,
        defaultValue: dr(e.defaultValue) ? e.defaultValue : vs(t),
        displayTime: oe(e.displayTime),
        optional: ee(n, e.optional),
        hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
      };
    case "eventhandler":
      return {
        title: i,
        description: s,
        section: a,
        hidden: u,
        type: c,
        payload: hs(e.payload, r),
      };
    case "changehandler": {
      let l = y(e.changes);
      return l ? { title: i, description: s, section: a, hidden: u, type: c, changes: l } : null;
    }
    case "transition": {
      let { defaultValue: l } = e,
        d = N(e.transitionTypes)
          ? e.transitionTypes.filter(
              (f) => f === !1 || f === "tween" || f === "spring" || f === "inertia"
            )
          : void 0;
      return (
        D(l) ? (l = { type: To(l), ...l }) : D(t) && (l = { type: To(t), ...t }),
        {
          title: i,
          description: s,
          section: a,
          hidden: u,
          type: c,
          defaultValue: l,
          transitionTypes: d,
        }
      );
    }
    case "ref":
    case "scrollsectionref":
      return { title: i, description: s, section: a, type: c, hidden: u };
    case "customcursor":
      return { title: i, description: s, section: a, type: c, hidden: u };
    case "border":
      return {
        title: i,
        hidden: u,
        description: s,
        section: a,
        type: c,
        defaultValue: Vo(e.defaultValue),
        optional: ee(n, e.optional),
        hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
      };
    case "cursor":
      return {
        title: i,
        description: s,
        section: a,
        type: c,
        hidden: u,
        defaultValue: y(e.defaultValue),
      };
    case "boxshadow": {
      let { defaultValue: l } = e;
      return {
        title: i,
        description: s,
        section: a,
        type: c,
        hidden: u,
        defaultValue: V(l) || N(l) ? l : void 0,
      };
    }
    case "padding":
    case "borderradius":
    case "gap":
      return {
        title: i,
        description: s,
        section: a,
        type: c,
        hidden: u,
        defaultValue: y(e.defaultValue),
      };
    case "collectionreference":
      return V(e.dataIdentifier)
        ? {
            title: i,
            description: s,
            section: a,
            type: c,
            hidden: u,
            dataIdentifier: e.dataIdentifier,
            defaultValue: y(e.defaultValue),
            optional: ee(n, e.optional),
            hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
          }
        : null;
    case "multicollectionreference":
      return V(e.dataIdentifier)
        ? {
            title: i,
            description: s,
            section: a,
            type: c,
            hidden: u,
            dataIdentifier: e.dataIdentifier,
            defaultValue: xe(e.defaultValue),
            optional: ee(n, e.optional),
            hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
          }
        : null;
    case "vectorsetitem":
      return V(e.setModuleId)
        ? {
            title: i,
            description: s,
            section: a,
            type: c,
            hidden: u,
            setModuleId: e.setModuleId,
            defaultValue: e.defaultValue,
          }
        : null;
    case "trackingid":
      return {
        title: i,
        description: s,
        section: a,
        type: c,
        hidden: u,
        defaultValue: y(e.defaultValue),
      };
    case "location":
      return {
        title: i,
        description: s,
        section: a,
        type: c,
        hidden: u,
        defaultValue: Bs(e.defaultValue),
        optional: ee(n, e.optional),
        hiddenWhenUnset: te(n, e.hiddenWhenUnset, u),
      };
  }
}
function ys(e) {
  return (
    e.optionTitles && e.optionTitles.length !== e.options.length && (e.optionTitles = void 0),
    e.options.includes(null) && e.optional && (e.optional = void 0),
    e.displaySegmentedControl && e.optional && (e.displaySegmentedControl = void 0),
    e
  );
}
function bs(e) {
  return e === "extended" ? e : "basic";
}
function Cs(e) {
  switch (e) {
    case "monospace":
    case "serif":
    case "sans-serif":
      return e;
    default:
      return;
  }
}
function ee(e, t) {
  if (e !== "array") return oe(t);
}
function te(e, t, r) {
  if (!(e === "array" || e === "object" || e === "eventhandler") && Bt(r)) return oe(t);
}
function oe(e) {
  return ae(e) ? e : void 0;
}
function M(e, t, r) {
  if (O(e)) return O(t) && e < t ? t : O(r) && e > r ? r : e;
}
function dr(e) {
  return V(e) && e.length > 0;
}
function y(e) {
  return V(e) ? e : void 0;
}
function vs(e) {
  return dr(e) ? e : void 0;
}
function ho(e) {
  return He(e) ? e : void 0;
}
function Ss(e) {
  return N(e) ? e : void 0;
}
function Ts(e) {
  if (!Gr(e) || !Nr(e.__vekterDefault)) return;
  let { assetReference: t, alt: r, positionX: n, positionY: o } = e.__vekterDefault;
  return { assetReference: t, alt: y(r), positionX: ho(n), positionY: ho(o) };
}
function wo(e) {
  return V(e) || O(e) || ae(e) || Cr(e);
}
function ko(e) {
  return wo(e) || Bt(e);
}
function yo(e, t) {
  return ko(e) && t.includes(e);
}
function xs(e) {
  return ko(e) ? e : null;
}
function xe(e) {
  if (N(e)) return e.map(y).filter(dr);
}
function bo(e) {
  if (!N(e)) return;
  let t = [];
  for (let r of e) V(r) && t.push(r);
  return t.length > 0 ? t : void 0;
}
function Es(e) {
  return wo(e) ? e : null;
}
function Ps(e) {
  if (N(e)) return e.map(Es);
}
function Co(e) {
  if (!N(e)) return;
  let t = y(e[0]),
    r = y(e[1]);
  if (!(!t || !r)) return [t, r];
}
function vo(e) {
  if (!N(e)) return;
  let t = y(e[0]),
    r = y(e[1]),
    n = y(e[2]),
    o = y(e[3]);
  if (!(!t || !r || !n || !o)) return [t, r, n, o];
}
function Rs(e) {
  if (ae(e)) return e;
  if (Ur(e)) return e;
}
function ws(e, t) {
  if (!D(e)) return !1;
  let r = Object.keys(e);
  if (r.length !== 1) return !1;
  let n = r[0];
  if (!n) return !1;
  let o = e[n];
  if (!D(o)) return !1;
  let i = Object.keys(o);
  if (i.length === 0) return !1;
  for (let s of i) {
    let a = o[s];
    if (!t(a)) return !1;
  }
  return !0;
}
function ks(e) {
  return N(e) ? xe(e) : ws(e, Is) ? e : void 0;
}
function So(e, t) {
  if (N(e))
    switch (t.type) {
      case "boolean":
        return e.filter(ae);
      case "number":
        return e.filter(O);
      case "string":
      case "enum":
      case "segmentedenum":
      case "color":
        return xe(e);
      case "object":
        return e.map((r) => ur(r, t.controls)).filter(Boolean);
      default:
        return;
    }
}
var Vs = {
  number: !0,
  enum: !0,
  boolean: !0,
  string: !0,
  richtext: !0,
  color: !0,
  segmentedenum: !0,
  image: !0,
  responsiveimage: !0,
  file: !0,
  transition: !0,
  boxshadow: !0,
  link: !0,
  date: !0,
  array: !0,
  object: !0,
  fusednumber: !0,
  font: !0,
  pagescope: !0,
  scrollsectionref: !0,
  customcursor: !0,
  border: !0,
  cursor: !0,
  padding: !0,
  borderradius: !0,
  gap: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  trackingid: !0,
  location: !0,
  vectorsetitem: !0,
  eventhandler: !0,
};
function Ls(e) {
  return V(e) && e in Vs;
}
function ur(e, t) {
  if (!D(e)) return;
  let r = {};
  for (let n in t) {
    let o = t[n];
    if (!D(o) || !Ls(o.type)) continue;
    let i = e[n];
    switch (o.type) {
      case "boolean":
        ae(i) && (r[n] = i);
        break;
      case "color":
      case "enum":
      case "segmentedenum":
      case "string":
      case "date":
      case "cursor":
      case "gap":
      case "padding":
      case "borderradius":
        V(i) && (r[n] = i);
        break;
      case "number":
        O(i) && (r[n] = i);
        break;
      case "transition":
        D(i) && (r[n] = i);
        break;
      case "boxshadow":
        (V(i) || N(i)) && (r[n] = i);
        break;
      case "border": {
        let s = Vo(i);
        s && (r[n] = s);
        break;
      }
      case "richtext":
      case "image":
      case "responsiveimage":
      case "file":
      case "link":
      case "array":
      case "object":
      case "fusednumber":
      case "font":
      case "pagescope":
      case "scrollsectionref":
      case "customcursor":
      case "collectionreference":
      case "multicollectionreference":
      case "trackingid":
      case "location":
      case "vectorsetitem":
      case "eventhandler":
        break;
      default:
    }
  }
  return Be(r) ? void 0 : r;
}
function To(e) {
  let t = new Set(Object.keys(e));
  switch (e.type) {
    case "spring":
    case "tween":
      return e.type;
    default:
      return t.has("duration") || t.has("ease") ? "tween" : "spring";
  }
}
function Is(e) {
  return N(e) && e.every(V);
}
function Ds(e) {
  if (!(e !== "horizontal" && e !== "vertical")) return e;
}
var As = { solid: !0, dashed: !0, dotted: !0, double: !0 };
function Os(e) {
  return V(e) && e in As;
}
function Fs(e) {
  if (D(e) && O(e.latitude) && O(e.longitude))
    return { latitude: e.latitude, longitude: e.longitude };
}
function Bs(e) {
  if (!D(e)) return;
  let t = Fs(e.coordinate);
  if (!t) return;
  let r = { coordinate: t };
  return (V(e.title) && (r.title = e.title), V(e.address) && (r.address = e.address), r);
}
function Vo(e) {
  if (!D(e)) return;
  let t = {};
  if (
    (V(e.borderColor) && (t.borderColor = e.borderColor),
    Os(e.borderStyle) && (t.borderStyle = e.borderStyle),
    O(e.borderTopWidth) && (t.borderTopWidth = e.borderTopWidth),
    O(e.borderRightWidth) && (t.borderRightWidth = e.borderRightWidth),
    O(e.borderBottomWidth) && (t.borderBottomWidth = e.borderBottomWidth),
    O(e.borderLeftWidth) && (t.borderLeftWidth = e.borderLeftWidth),
    O(e.borderWidth) && (t.borderWidth = e.borderWidth),
    !Be(t))
  )
    return t;
}
function $l(e) {
  let t = Fr(e);
  return t
    ? Or(t)
      ? t.type === "codeFile"
        ? "codeFile"
        : "generated"
      : "external"
    : "generated";
}
export {
  os as a,
  Ks as b,
  is as c,
  ir as d,
  po as e,
  Ml as f,
  Ul as g,
  Nl as h,
  cn as i,
  Jo as j,
  qo as k,
  ma as l,
  Cn as m,
  Wt as n,
  $t as o,
  Ta as p,
  ii as q,
  ai as r,
  Fa as s,
  Mt as t,
  Ws as u,
  $s as v,
  on as w,
  js as x,
  Oo as y,
  Xs as z,
  Fo as A,
  Le as B,
  Te as C,
  Ha as D,
  Ma as E,
  Ga as F,
  Vn as G,
  ct as H,
  Gn as I,
  _n as J,
  za as K,
  Ja as L,
  qa as M,
  uu as N,
  Ui as O,
  Ni as P,
  lu as Q,
  Me as R,
  zn as S,
  Jn as T,
  qn as U,
  eo as V,
  zu as W,
  ol as X,
  Xi as Y,
  sl as Z,
  yt as _,
  bt as $,
  Qi as aa,
  cl as ba,
  dl as ca,
  io as da,
  lo as ea,
  Sl as fa,
  fo as ga,
  Tl as ha,
  $l as ia,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-QDPC5T6L.mjs.map
