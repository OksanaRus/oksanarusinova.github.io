import { a as co } from "./chunk-7AXRIJCH.mjs";
import { a as pn, ia as uo } from "./chunk-QDPC5T6L.mjs";
import { P as ie, Q as lo } from "./chunk-BYLR57UX.mjs";
import { b as qi, c as Gi } from "./chunk-H7OGX3E6.mjs";
import {
  Ji as Zi,
  Ni as eo,
  Ui as to,
  Vi as ro,
  Wi as io,
  Xi as oo,
  Yi as qe,
  b as Hi,
  c as Bi,
  dj as ao,
} from "./chunk-PRAQNHGP.mjs";
import {
  Pi as Ft,
  Qi as Ui,
  Ri as Ki,
  Si as Ot,
  Ti as Yi,
  Ui as Xi,
  Xm as nt,
  aj as _i,
  fj as Ji,
} from "./chunk-4PJ76OJM.mjs";
import {
  B as Ti,
  C as Ii,
  D as Ni,
  E as zi,
  H as ki,
  I as Mi,
  Ia as Wi,
  J as Li,
  R as ot,
  Z as Ai,
  e as Oi,
  ea as xt,
  g as Pi,
  h as F,
  i as P,
  ig as $i,
  l as rt,
  m as de,
  o as pe,
  r as Vi,
  u as Ei,
  x as xr,
} from "./chunk-BCFF2FHF.mjs";
import { a as Le } from "./chunk-AYYBTPZU.mjs";
import { g as Cr, i as Re, j as Ct, r as Fr } from "./chunk-JXSHCXNA.mjs";
import { a as Me, c as ue, g as ce } from "./chunk-WCKYYOJP.mjs";
import { d as Ae } from "./chunk-72INWGMI.mjs";
import { a as Ri } from "./chunk-SAYJ2K6I.mjs";
import { c as Pt, d as no } from "./chunk-NKK6CAK4.mjs";
import { Ne as it } from "./chunk-DPHJW6UJ.mjs";
import {
  A as L,
  b as wi,
  c as xi,
  d as le,
  e as Ci,
  f as wt,
  g as G,
  i as te,
  j as K,
  k as Fi,
  l as tt,
  m as Dr,
  n as Rr,
  o as wr,
  z as f,
} from "./chunk-UZPM4XYH.mjs";
import { a as mn } from "./chunk-EYMNQYLM.mjs";
import { b as so } from "./chunk-AP5M2FJ2.mjs";
import { a as ji } from "./chunk-NCNMTHT5.mjs";
import { a as Y } from "./chunk-2FCXHKEL.mjs";
import { a as Qi } from "./chunk-JZYECHIP.mjs";
import { a as ge } from "./chunk-SWYZG2NI.mjs";
import { j as Rt } from "./chunk-ZXPZRVKN.mjs";
import { v as bi } from "./chunk-7TIAP3O4.mjs";
import { a as Sr, b as ee, f as vi, g as re, i as Si, n as Di } from "./chunk-ARJ7WQTJ.mjs";
import { b as se, c as De } from "./chunk-4JY5UMT2.mjs";
import { e as N, p as Ze, q as et } from "./chunk-WLHSDIGQ.mjs";
var fn = pn().EventEmitter,
  Vt = class {
    _emitter = new fn();
    eventNames() {
      return this._emitter.eventNames();
    }
    eventListeners() {
      let t = {};
      for (let e of this._emitter.eventNames()) t[e] = this._emitter.listeners(e);
      return t;
    }
    on(t, e) {
      this.addEventListener(t, e, !1, !1, this);
    }
    off(t, e) {
      this.removeEventListeners(t, e);
    }
    once(t, e) {
      this.addEventListener(t, e, !0, !1, this);
    }
    unique(t, e) {
      this.addEventListener(t, e, !1, !0, this);
    }
    addEventListener(t, e, r, o, n) {
      if (o) {
        for (let a of this._emitter.eventNames()) if (e === this._emitter.listeners(a)) return;
      }
      r === !0 ? this._emitter.once(t, e, n) : this._emitter.addListener(t, e, n);
    }
    removeEventListeners(t, e) {
      t ? this._emitter.removeListener(t, e) : this.removeAllEventListeners();
    }
    removeAllEventListeners() {
      this._emitter.removeAllListeners();
    }
    countEventListeners(t) {
      if (t) return this._emitter.listeners(t).length;
      {
        let e = 0;
        for (let r of this._emitter.eventNames()) e += this._emitter.listeners(r).length;
        return e;
      }
    }
    emit(t, ...e) {
      this._emitter.emit(t, ...e);
    }
  };
var hn = (i) => {
    setTimeout(i, 1 / 60);
  },
  yn = Me.requestAnimationFrame || hn,
  Or = (i) => yn(i);
var at = 1 / 60,
  Pr = class extends Vt {
    _started = !1;
    _frame = 0;
    _frameTasks = [];
    addFrameTask(t) {
      this._frameTasks.push(t);
    }
    _processFrameTasks() {
      let t = this._frameTasks,
        e = t.length;
      if (e !== 0) {
        for (let r = 0; r < e; r++) t[r]?.();
        t.length = 0;
      }
    }
    static set TimeStep(t) {
      at = t;
    }
    static get TimeStep() {
      return at;
    }
    constructor(t = !1) {
      (super(), t && this.start());
    }
    start() {
      return this._started ? this : ((this._frame = 0), (this._started = !0), Or(this.tick), this);
    }
    stop() {
      return ((this._started = !1), this);
    }
    get frame() {
      return this._frame;
    }
    get time() {
      return this._frame * at;
    }
    tick = () => {
      this._started &&
        (Or(this.tick),
        this.emit("update", this._frame, at),
        this.emit("render", this._frame, at),
        this._processFrameTasks(),
        this._frame++);
    };
  },
  He = new Pr();
function Vr(i, t = null) {
  let e;
  if (
    (t instanceof HTMLElement && (e = t),
    !e && i.target instanceof HTMLElement && (e = i.target),
    !e)
  )
    return { x: i.pageX, y: i.pageY };
  if (typeof Me.webkitConvertPointFromPageToNode == "function") {
    let l = new Me.WebKitPoint(i.pageX, i.pageY);
    return ((l = Me.webkitConvertPointFromPageToNode(e, l)), { x: l.x, y: l.y });
  }
  let r = e.getBoundingClientRect(),
    o = parseFloat(e.style.width),
    n = parseFloat(e.style.height),
    a = { x: o ? o / r.width : 1, y: n ? n / r.height : 1 };
  return {
    x: a.x * (i.pageX - r.left - e.clientLeft + e.scrollLeft),
    y: a.y * (i.pageY - r.top - e.clientTop + e.scrollTop),
  };
}
var Et = class i {
  constructor(t, e) {
    this.originalEvent = t;
    this.session = e;
    let r = e?.startEvent?.target || t.target,
      o = i.eventLikeFromOriginalEvent(t);
    this.point = Vr(o, r);
    let n = e?.originElement ? e.originElement : document.body;
    ((this.devicePoint = Vr(o, n)), (this.target = t.target || null));
    let a = e?.lastEvent;
    t instanceof WheelEvent
      ? (this.delta = { x: t.deltaX, y: t.deltaY })
      : a && this.devicePoint && a.devicePoint
        ? (this.delta = Oi.subtract(this.devicePoint, a.devicePoint))
        : (this.delta = { x: 0, y: 0 });
  }
  originalEvent;
  session;
  time = Date.now();
  loopTime = He.time;
  point;
  devicePoint;
  target;
  delta;
  static eventLikeFromOriginalEvent(t) {
    if ("touches" in t) {
      let e = t.touches;
      e?.length || (t.changedTouches && t.changedTouches.length && (e = t.changedTouches));
      let r = e[0];
      if (!e || !r) return { pageX: 0, pageY: 0, target: null };
      let o = r.clientX || r.screenX || r.pageX,
        n = r.clientY || r.screenY || r.pageY;
      return { pageX: o, pageY: n, target: t.target };
    }
    return t;
  }
  velocity(t) {
    return this.session ? this.session.velocity(t) : { x: 0, y: 0 };
  }
  get offset() {
    return this.session ? this.session.offset(this) : { x: 0, y: 0 };
  }
  get isLeftMouseClick() {
    if (!bi())
      return "button" in this.originalEvent &&
        "buttons" in this.originalEvent &&
        "ctrlKey" in this.originalEvent
        ? (this.originalEvent.button === 0 || this.originalEvent.buttons === 1) &&
            !this.originalEvent.ctrlKey
        : !1;
  }
};
var Be = class {
  accelerationForState;
  constructor(t) {
    this.accelerationForState = t;
  }
  integrateState(t, e) {
    let r = this.evaluateState(t),
      o = this.evaluateStateWithDerivative(t, e * 0.5, r),
      n = this.evaluateStateWithDerivative(t, e * 0.5, o),
      a = this.evaluateStateWithDerivative(t, e, n),
      s = (1 / 6) * (r.dx + 2 * (o.dx + n.dx) + a.dx),
      l = (1 / 6) * (r.dv + 2 * (o.dv + n.dv) + a.dv);
    return ((t.x = t.x + s * e), (t.v = t.v + l * e), t);
  }
  evaluateState(t) {
    let e = this.accelerationForState(t);
    return { dx: t.v, dv: e };
  }
  evaluateStateWithDerivative(t, e, r) {
    let o = { x: t.x + r.dx * e, v: t.v + r.dv * e };
    return { dx: o.v, dv: this.accelerationForState(o) };
  }
};
var bn = Number.MIN_VALUE,
  vn = 1;
function Sn(i, t, e, r = 12) {
  let o = e;
  for (let n = 1, a = r, s = 1 <= a; s ? n < a : n > a; s ? n++ : n--) o = o - i(o) / t(o);
  return o;
}
function po(i, t) {
  return i * Math.sqrt(1 - t ** 2);
}
var Er = {
  computeDampingRatio: (i, t, e = 1) => t / (2 * Math.sqrt(e * i)),
  computeDuration: (i, t, e = 0, r = 1) => {
    let o,
      n = Er.computeDampingRatio(i, t),
      a = Math.sqrt(i / r);
    if (n < 1) {
      let s = Math.sqrt(1 - n ** 2),
        l = e / (s * a),
        u = n / s,
        c = -((l - u) / 0.001);
      if (c <= 0) return null;
      o = Math.log(c) / (n * a);
    } else return null;
    return o;
  },
  computeDerivedCurveOptions: (i, t, e = 0, r = 1) => {
    let o, n;
    ((i = Math.max(Math.min(i, vn), bn)),
      (t = Math.max(Math.min(t, 10), 0.01)),
      i < 1
        ? ((n = function (u) {
            let c = u * i,
              d = c * t,
              m = c - e,
              g = po(u, i),
              S = Math.exp(-d);
            return 0.001 - (m / g) * S;
          }),
          (o = function (u) {
            let d = u * i * t,
              m = d * e + e,
              g = i ** 2 * u ** 2 * t,
              S = Math.exp(-d),
              R = po(u ** 2, i);
            return ((-n(u) + 0.001 > 0 ? -1 : 1) * ((m - g) * S)) / R;
          }))
        : ((n = function (u) {
            let c = Math.exp(-u * t),
              d = (u - e) * t + 1;
            return -0.001 + c * d;
          }),
          (o = function (u) {
            let c = Math.exp(-u * t),
              d = (e - u) * t ** 2;
            return c * d;
          })));
    let a = { tension: 100, friction: 10, velocity: e },
      s = 5 / t,
      l = Sn(n, o, s);
    return (
      Number.isNaN(l) ||
        ((a.tension = l ** 2 * r), (a.friction = i * 2 * Math.sqrt(r * a.tension))),
      a
    );
  },
};
var Dn = { tension: 500, friction: 10, tolerance: 1 / 1e4, velocity: 0 },
  Rn = { dampingRatio: 1, duration: 1, velocity: 0, mass: 1 };
function wn(i) {
  return i
    ? typeof i.dampingRatio == "number" ||
        typeof i.duration == "number" ||
        typeof i.mass == "number"
    : !1;
}
var Tt = class {
  constructor(t, e) {
    this.interpolation = e;
    let r;
    if (wn(t)) {
      let o = { ...Rn, ...t };
      r = Er.computeDerivedCurveOptions(o.dampingRatio, o.duration, o.velocity, o.mass);
    } else r = t;
    ((this.options = { ...Dn, ...r }),
      (this.state = { x: 0, v: this.options.velocity }),
      (this.integrator = new Be((o) => -this.options.tension * o.x - this.options.friction * o.v)));
  }
  interpolation;
  options;
  current;
  destination;
  difference;
  state;
  integrator;
  interpolator;
  isReady() {
    return this.interpolator !== void 0 && this.difference !== void 0;
  }
  next(t) {
    return (
      (this.state = this.integrator.integrateState(this.state, t)),
      f(this.interpolator !== void 0, "setFrom() or setTo() must be called before next()"),
      this.interpolator(this.progress())
    );
  }
  isFinished() {
    let t = Math.abs(this.state.x) < this.options.tolerance,
      e = Math.abs(this.state.v) < this.options.tolerance;
    return t && e;
  }
  setFrom(t) {
    ((this.current = t), this.updateInterpolator());
  }
  setVelocity(t) {
    this.state.v = t;
  }
  progress() {
    return (
      f(this.difference !== void 0, "setTo() must be called before progress()"),
      1 - this.state.x / this.difference
    );
  }
  setTo(t) {
    (f(this.current !== void 0, "setFrom() must be called before setTo()"),
      (this.destination = t),
      (this.difference = this.interpolation.difference(this.destination, this.current)),
      (this.state.x = this.difference),
      this.updateInterpolator());
  }
  getState() {
    return this.state;
  }
  updateInterpolator() {
    this.current === void 0 ||
      this.destination === void 0 ||
      (this.interpolator = this.interpolation.interpolate(this.current, this.destination));
  }
};
var mo = (i, t) => Object.prototype.hasOwnProperty.call(i, t),
  me = Symbol("private"),
  oe = (() => {
    function i(t = {}, e = !1, r = !0) {
      let o = {
          [me]: {
            makeAnimatables: e,
            observeAnimatables: r,
            observers: new Pi(),
            reset() {
              for (let a in n)
                if (mo(n, a)) {
                  let s = mo(t, a) ? pe(t)[a] : void 0;
                  s !== void 0 ? (n[a] = s) : delete n[a];
                }
            },
            transactions: new Set(),
          },
        },
        n = new Proxy(o, xn);
      return (Object.assign(n, t), n);
    }
    return (
      (i.resetObject = (t) => t[me].reset()),
      (i.addObserver = (t, e) => t[me].observers.add(e)),
      i
    );
  })(),
  Tr = class {
    set = (t, e, r, o) => {
      if (e === me) return !1;
      let n = t[me],
        a,
        s;
      if (
        (P(r) ? ((a = r), (s = a.get())) : (s = r),
        n.makeAnimatables && typeof r != "function" && typeof r != "object" && !a && (a = F(r)),
        n.observeAnimatables && a)
      ) {
        let d = n.transactions;
        a.onUpdate({
          update: (m, g) => {
            (g && d.add(g), n.observers.notify({ value: o }, g));
          },
          finish: (m) => {
            d.delete(m) && n.observers.finishTransaction(m);
          },
        });
      }
      let l = !1,
        u = !0,
        c = pe(t)[e];
      if (c !== void 0) {
        P(c) ? ((u = c.get() !== s), c.set(s)) : ((u = c !== s), (pe(t)[e] = s));
        let d = s !== null && typeof s == "object";
        ((Array.isArray(s) || d) && (u = !0), (l = !0));
      } else (a && (r = a), (l = Reflect.set(t, e, r)));
      return (u && n.observers.notify({ value: o }), l);
    };
    get = (t, e, r) => {
      if (e === me) return pe(t)[e];
      let o = Reflect.get(t, e, r);
      return typeof o == "function" ? o.bind(r) : o;
    };
    deleteProperty(t, e) {
      let r = Reflect.deleteProperty(t, e);
      return (t[me].observers.notify({ value: t }), r);
    }
    ownKeys(t) {
      let e = Reflect.ownKeys(t),
        r = e.indexOf(me);
      return (r !== -1 && e.splice(r, 1), e);
    }
    getOwnPropertyDescriptor(t, e) {
      if (e !== me) return Reflect.getOwnPropertyDescriptor(t, e);
    }
  },
  xn = new Tr();
function fo(i, t) {
  !i.blendingMode || i.blendingMode === "normal" || (t.mixBlendMode = i.blendingMode);
}
function ho(i, t) {
  i.overflow && (t.overflow = i.overflow);
}
var Cn = "radius";
function Fn(i) {
  return Cn in i;
}
function st(i) {
  let t = Number(i);
  return typeof i == "string" && Number.isNaN(t)
    ? i
    : (P(i) && (t = F.getNumber(i)), t ? `${t}px` : "0");
}
function lt(i) {
  return i && i !== "0";
}
function yo(i, t) {
  if (!Fn(i)) return;
  let { radius: e } = i;
  if (typeof e == "string" || P(e) || de(e)) {
    let r = st(e);
    lt(r) &&
      (t.borderTopLeftRadius =
        t.borderTopRightRadius =
        t.borderBottomRightRadius =
        t.borderBottomLeftRadius =
          r);
  } else if (e) {
    let r = st(e.topLeft),
      o = st(e.topRight),
      n = st(e.bottomRight),
      a = st(e.bottomLeft);
    (lt(r) || lt(o) || lt(n) || lt(a)) &&
      ((t.borderTopLeftRadius = r),
      (t.borderTopRightRadius = o),
      (t.borderBottomRightRadius = n),
      (t.borderBottomLeftRadius = a));
  }
}
function go(i, t) {
  let { color: e } = i;
  typeof e == "string"
    ? (t.color = e)
    : ot.isColorObject(e) && (t.color = e.initialValue || ot.toRgbString(e));
}
function bo(i, t, e = !1) {
  (Ai(i, t), yo(i, t), Gi(i, t), fo(i, t), ho(i, t), qi(i, t), go(i, t), e ? Hi(i, t) : Bi(i, t));
}
var Nt = N(ge(), 1);
var X = F.getNumber,
  vo = {
    z: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    rotationZ: 0,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    scaleZ: 1,
    skew: 0,
    skewX: 0,
    skewY: 0,
    originX: 0.5,
    originY: 0.5,
    originZ: 0,
  };
function It(i, t) {
  return (typeof t == "string" && (t = parseFloat(t)), de(t) ? t : X(i));
}
function So(i, t, e) {
  let r = e,
    o = typeof t.x == "number" ? `${t.x}px` : t.x,
    n = typeof t.y == "number" ? `${t.y}px` : t.y,
    a = X(i.z),
    s = X(i.scaleZ),
    l = X(i.originZ),
    u = It(i.rotationZ, it(r.rotateZ)),
    c = It(i.rotationX, it(r.rotateX)),
    d = It(i.rotationY, it(r.rotateY)),
    m = X(i.scale),
    g = X(i.scaleX),
    S = X(i.scaleY),
    R = X(i.skew),
    E = X(i.skewX),
    w = X(i.skewY),
    I = It(i.rotation, it(r.rotate));
  ue.target === ce.export || a !== 0 || s !== 1 || l !== 0 || u !== 0 || c !== 0 || d !== 0
    ? (e.transform = `
            ${`translate3d(${o}, ${n}, ${a}px)`}
            scale3d(${g * m}, ${S * m}, ${s})
            skew(${R}deg,${R}deg)
            skewX(${E}deg)
            skewY(${w}deg)
            translateZ(${l}px)
            rotateX(${c}deg)
            rotateY(${d}deg)
            rotateZ(${(I + u).toFixed(4)}deg)
            translateZ(${-l}px)`)
    : (e.transform = `
            ${`translate(${o}, ${n})`}
            scale(${g * m}, ${S * m})
            skew(${R}deg,${R}deg)
            skewX(${E}deg)
            skewY(${w}deg)
            rotate(${I.toFixed(4)}deg)`);
  let q = `${X(i.originX) * 100}% ${X(i.originY) * 100}%`;
  ((e.transformOrigin = q), (e.WebkitTransformOrigin = q));
}
var we = N(Y(), 1);
function On(i) {
  switch (i) {
    case "fit":
      return "contain";
    case "stretch":
      return "100% 100%";
    default:
      return "cover";
  }
}
function Pn(i, t) {
  let e = Li(i);
  e &&
    ((t.backgroundImage = `url("${e.src}")`),
    (t.backgroundSize = On(e.fit)),
    (t.backgroundRepeat = "no-repeat"),
    (t.backgroundPosition = "center"));
}
function ut(i) {
  return de(i) ? `${i}px` : i;
}
function Do(i, t, e) {
  if (t[e] !== void 0) {
    let r = F.get(t[e], void 0);
    pe(i)[e] = ut(r);
  }
}
var Ro = (() => {
  class i extends xt {
    static supportsConstraints = !0;
    static defaultFrameSpecificProps = {
      ...Vi,
      ...vo,
      opacity: 1,
      background: ot("rgba(0, 170, 255, 0.3)"),
      visible: !0,
      borderWidth: 0,
      borderColor: "#222",
      borderStyle: "solid",
    };
    static defaultProps = { ...xt.defaultProps, ...i.defaultFrameSpecificProps };
    static rect(e) {
      let r = xr.fromProperties(e),
        o = e.parentSize
          ? { sizing: e.parentSize, positioning: e.parentSize, viewport: null }
          : null;
      return xr.toRect(r, o, null, !0);
    }
    get rect() {
      return i.rect(this.props);
    }
    element = null;
    imageDidChange = !1;
    state = { size: null };
    static getDerivedStateFromProps(e, r) {
      let o = i.updatedSize(e, r),
        { target: n } = ue;
      return (e.background && Mi.isImageObject(e.background) ? e.background.src : null)
        ? { size: o }
        : r.size && (n === ce.preview || (r.size.width === o.width && r.size.height === o.height))
          ? null
          : { size: o };
    }
    static updatedSize(e, r) {
      let o = i.rect(e),
        n = r.size,
        a = { width: o.width, height: o.height },
        { target: s } = ue;
      return (
        n
          ? P(n.width) && P(n.height)
            ? (n.width.set(a.width), n.height.set(a.height))
            : (n = a)
          : s === ce.preview
            ? (n = oe(a, !0))
            : (n = a),
        n
      );
    }
    getStyle() {
      let e = this.rect,
        r = {
          display: "block",
          position: "absolute",
          width: `${e.width}px`,
          height: `${e.height}px`,
          pointerEvents: void 0,
          userSelect: "none",
        },
        o = F.get(this.props.left, void 0),
        n = F.get(this.props.top, void 0);
      Object.assign(r, this.props._initialStyle);
      let a = this.context.parentSize !== 1,
        s = F.get(this.props.perspective, void 0);
      ((r.perspective = s), (r.WebkitPerspective = s));
      let l,
        u = F.get(this.props.backfaceVisible, void 0);
      (u === !0 ? (l = "visible") : u === !1 && (l = "hidden"),
        (r.backfaceVisibility = l),
        (r.WebkitBackfaceVisibility = l));
      let c = F.get(this.props.preserve3d, void 0);
      if (
        (c === !0 ? (r.transformStyle = "preserve-3d") : c === !1 && (r.transformStyle = "flat"),
        !a)
      ) {
        (Do(r, this.props, "right"), Do(r, this.props, "bottom"));
        let m = F.get(this.props.width, void 0),
          g = ut(m),
          S = F.get(this.props.height, void 0),
          R = ut(S);
        (typeof o == "string" &&
          o.endsWith("%") &&
          this.props.right === null &&
          ((o = `calc(${o} - calc(${g}} / 2))`), (r.width = g)),
          typeof n == "string" &&
            n.endsWith("%") &&
            this.props.bottom === null &&
            ((n = `calc(${n} - calc(${R} / 2))`), (r.height = R)),
          n !== void 0 && r.bottom !== void 0
            ? ((r.height = void 0), (n = ut(F.get(this.props.top, void 0))))
            : (r.height = R),
          o !== void 0 && r.right !== void 0
            ? ((r.width = void 0), (o = ut(F.get(this.props.left, void 0))))
            : (r.width = g));
      }
      let d = { ...e };
      return (
        typeof o < "u" && (d.x = o),
        typeof n < "u" && (d.y = n),
        So(this.props, d, r),
        bo(this.props, r),
        Pn(this.props, r),
        xt.applyWillChange(this.props, r, !1),
        this.props.style && Object.assign(r, this.props.style),
        r
      );
    }
    updateStyle = () => {
      this.element && Object.assign(this.element.style, this.getStyle());
    };
    setElement = (e) => {
      ((this.element = e), this.setLayerElement(e));
    };
    propsObserver;
    propsObserverCancel;
    sizeObserver;
    sizeObserverCancel;
    componentDidMount() {
      let { target: e } = ue;
      e === ce.preview &&
        ((this.propsObserver = oe(this.props, !0)),
        (this.propsObserverCancel = oe.addObserver(this.propsObserver, this.onPropsChange)),
        this.props.parentSize &&
          P(this.props.parentSize.width) &&
          P(this.props.parentSize.height) &&
          ((this.sizeObserver = oe(this.props.parentSize, !0)),
          (this.sizeObserverCancel = oe.addObserver(this.sizeObserver, this.onSizeChange))));
    }
    componentDidUpdate() {
      let { target: e } = ue;
      (this.propsObserverCancel?.(),
        this.sizeObserverCancel?.(),
        e === ce.preview &&
          ((this.propsObserver = oe(this.props, !0)),
          (this.propsObserverCancel = oe.addObserver(this.propsObserver, this.onPropsChange)),
          this.props.parentSize &&
            P(this.props.parentSize.width) &&
            P(this.props.parentSize.height) &&
            ((this.sizeObserver = oe(this.props.parentSize, !0)),
            (this.sizeObserverCancel = oe.addObserver(this.sizeObserver, this.onSizeChange)))));
    }
    onPropsChange = (e) => {
      let r = i.rect(F.objectToValues(e.value));
      (this.state.size &&
        P(this.state.size.width) &&
        P(e.value.width) &&
        this.state.size.width.set(r.width),
        this.state.size &&
          P(this.state.size.height) &&
          P(e.value.height) &&
          this.state.size.height.set(r.height),
        this.updateStyle());
    };
    onSizeChange = () => {
      this.updateStyle();
    };
    componentWillUnmount() {
      (this.propsObserverCancel?.(),
        (this.propsObserverCancel = void 0),
        this.sizeObserverCancel?.(),
        (this.sizeObserverCancel = void 0));
    }
    render() {
      let { visible: e, id: r, className: o } = this.props;
      if (!e) return null;
      let n = this.getStyle(),
        a = this.rect,
        s = { width: a.width, height: a.height };
      return (0, we.jsxs)("div", {
        id: r,
        style: n,
        ref: this.setElement,
        className: o,
        children: [
          (0, we.jsx)(zi, { parentSize: s, children: this.layoutChildren() }),
          (0, we.jsx)(ki, { ...this.props }),
        ],
      });
    }
    layoutChildren() {
      let e = this.props._forwardedOverrides,
        r = Nt.default.Children.map(this.props.children, (o) =>
          Ei(o)
            ? Nt.default.cloneElement(o, { parentSize: this.state.size, _forwardedOverrides: e })
            : e && o
              ? Nt.default.cloneElement(o, { _forwardedOverrides: e })
              : o
        );
      return (
        r?.length === 1 && typeof r[0] == "string" && (r = [(0, we.jsx)(Vn, { children: r }, "0")]),
        r
      );
    }
  }
  return ((i.contextType = Ti), i);
})();
function Vn(i) {
  let t = Object.assign(
    {},
    {
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Helvetica",
    },
    i.style || {}
  );
  return (0, we.jsx)("div", { style: t, children: i.children });
}
var Oo = N(ge(), 1);
var Mr = N(ge(), 1);
var Nr = N(ge(), 1);
function fl(i) {
  return (
    typeof i == "function" && "interpolationFor" in i && typeof i.interpolationFor == "function"
  );
}
var wo = { handleUndefined: (i, t) => (i === void 0 && (i = t), t === void 0 && (t = i), [i, t]) };
var xo = {
  interpolate(i, t) {
    [i, t] = wo.handleUndefined(i, t);
    let e = i,
      r = t - e;
    return (o) => e + r * o;
  },
  difference(i, t) {
    return t - i;
  },
};
var zt = class {
  options;
  state;
  integrator;
  constructor(t) {
    ((this.options = { velocity: 0, friction: 2, tolerance: 1 / 10 }),
      Object.assign(this.options, t),
      (this.state = { x: 0, v: this.options.velocity }),
      (this.integrator = new Be((e) => -(this.options.friction * e.v))));
  }
  setFrom(t) {
    this.state.x = t;
  }
  setTo(t) {}
  setVelocity(t) {
    this.state.v = t;
  }
  getState() {
    return this.state;
  }
  isReady() {
    return !0;
  }
  next(t) {
    return ((this.state = this.integrator.integrateState(this.state, t)), this.state.x);
  }
  isFinished() {
    return Math.abs(this.state.v) < this.options.tolerance;
  }
};
var En = {
    velocity: 0,
    min: 0,
    max: 0,
    momentum: { friction: 2, tolerance: 10 },
    bounce: { tension: 500, friction: 10, tolerance: 1 },
  },
  kt = class {
    options;
    current;
    frictionAnimator;
    springAnimator;
    useSpring;
    constructor(t) {
      ((this.options = Object.assign({ ...En }, t)),
        (this.frictionAnimator = new zt({
          friction: this.options.momentum.friction,
          tolerance: this.options.momentum.tolerance,
          velocity: this.options.velocity,
        })),
        (this.springAnimator = new Tt(
          {
            tension: this.options.bounce.tension,
            friction: this.options.bounce.friction,
            tolerance: this.options.bounce.tolerance,
            velocity: this.options.velocity,
          },
          xo
        )),
        (this.useSpring = !1));
    }
    isReady() {
      return !0;
    }
    next(t) {
      return (
        (this.current = this.currentAnimator.next(t)),
        this.useSpring || this.tryTransitionToSpring(),
        this.current
      );
    }
    get currentAnimator() {
      return this.useSpring ? this.springAnimator : this.frictionAnimator;
    }
    isFinished() {
      return this.currentAnimator.isFinished();
    }
    get state() {
      return this.currentAnimator.getState();
    }
    setFrom(t) {
      this.setState({ x: t, v: this.state.v });
    }
    setState(t) {
      if (
        (this.frictionAnimator.setFrom(t.x),
        this.frictionAnimator.setVelocity(t.v),
        this.isValidState())
      )
        return this.tryTransitionToSpring();
      {
        let e = 0;
        return (
          this.state.x <= this.options.min && (e = this.options.min),
          this.state.x >= this.options.max && (e = this.options.max),
          this.transitionToSpring(e)
        );
      }
    }
    setTo(t) {
      (this.frictionAnimator.setTo(t), this.springAnimator.setTo(t));
    }
    setLimits(t, e) {
      ((this.options.min = t), (this.options.max = e));
    }
    tryTransitionToSpring() {
      let t = this.state.x < this.options.min && this.state.v <= 0,
        e = this.state.x > this.options.max && this.state.v >= 0;
      if (t || e) {
        let r;
        (t ? (r = this.options.min) : (r = this.options.max), this.transitionToSpring(r));
      } else this.useSpring = !1;
    }
    transitionToSpring(t) {
      (this.springAnimator.setFrom(this.state.x),
        this.springAnimator.setVelocity(this.state.v),
        this.springAnimator.setTo(t),
        (this.useSpring = !0));
    }
    isValidState() {
      let t = this.state.x < this.options.min && this.state.v > 0,
        e = this.state.x > this.options.max && this.state.v < 0;
      if (t || e) {
        let r;
        return (
          t ? (r = this.options.min) : (r = this.options.max),
          1 - (this.frictionAnimator.options.friction * (r - this.state.x)) / this.state.v > 0
        );
      }
      return !0;
    }
  };
var Mt = class {
  constructor(t, e, r) {
    this.animator = t;
    this.updateCallback = e;
    this.finishedCallback = r;
    this.animator.isReady() ||
      console.warn("AnimationDriver initialized with animator that isn't ready");
  }
  animator;
  updateCallback;
  finishedCallback;
  update = (t, e) => {
    if (this.animator.isFinished()) this.finish();
    else {
      let r = this.animator.next(e);
      this.updateCallback(r);
    }
  };
  finish() {
    this.finishedCallback && this.finishedCallback(this.animator.isFinished());
  }
  isFinished() {
    return this.animator.isFinished();
  }
};
var Lt = class extends Mt {
  play() {
    if (ue.target !== ce.preview) {
      this.finishedCallback?.(!1);
      return;
    }
    He.on("update", this.update);
  }
  cancel() {
    He.off("update", this.update);
  }
  finish() {
    (He.off("update", this.update), super.finish());
  }
};
var At = mn();
var Ir = N(Y(), 1),
  zr = Nr.default.createContext({ dragging: !1 });
function ql(i) {
  class t extends Nr.default.Component {
    static draggingDefaultProps = {
      momentum: !0,
      momentumOptions: { friction: 2.1, tolerance: 1 },
      momentumVelocityMultiplier: 800,
      speedX: 1,
      speedY: 1,
      bounce: !0,
      bounceOptions: { friction: 40, tension: 200, tolerance: 1 },
      directionLock: !1,
      directionLockThreshold: { x: 10, y: 10 },
      overdrag: !0,
      overdragScale: 0.5,
      pixelAlign: !0,
      velocityTimeout: 100,
      velocityScale: 890,
      horizontal: !0,
      vertical: !0,
      enabled: !0,
      constraints: {},
      mouseWheel: !1,
    };
    static defaultProps = Object.assign({}, i.defaultProps, t.draggingDefaultProps);
    state = { isDragging: !1 };
    x = F(0);
    y = F(0);
    constructor(o, n) {
      super(o, n);
      let a = this.props.left,
        s = this.props.top;
      (a ? (P(a) ? (this.x = a) : (this.x = F(a))) : (this.x = F(0)),
        s ? (P(s) ? (this.y = s) : (this.y = F(s))) : (this.y = F(0)),
        this.x.onUpdate(this.onChangePosition),
        this.y.onUpdate(this.onChangePosition));
      let l = this.props.constraints;
      l && (this.constraints = l);
    }
    UNSAFE_componentWillReceiveProps(o) {
      (this.props.left !== o.left && de(o.left) && this.x.set(o.left),
        this.props.top !== o.top && de(o.top) && this.y.set(o.top));
      let n = o.constraints;
      n && (this.constraints = n);
    }
    onChangePosition = (o, n) => {
      o.value !== o.oldValue && this.props.onMove && this.props.onMove(this.point, this);
    };
    get point() {
      return { x: this.x.get(), y: this.y.get() };
    }
    setPoint(o, n = null) {
      switch (n) {
        case "x":
          this.x.set(o.x);
          break;
        case "y":
          this.y.set(o.y);
          break;
        case null:
          (this.x.set(o.x), this.y.set(o.y));
          break;
      }
    }
    getValue(o) {
      switch (o) {
        case "x":
          return this.x.get();
        case "y":
          return this.y.get();
      }
    }
    get width() {
      let o = this.props.width;
      return o ? (P(o) ? o.get() : typeof o == "string" ? parseFloat(o) : o) : 100;
    }
    get height() {
      let o = this.props.height;
      return o ? (P(o) ? o.get() : typeof o == "string" ? parseFloat(o) : o) : 100;
    }
    isMoving = !1;
    isAnimating = !1;
    directionLockAxis = null;
    layerStartPoint = null;
    correctedLayerStartPoint = null;
    previousPoint = null;
    _constraints = null;
    animation = null;
    get constraints() {
      return this._constraints;
    }
    set constraints(o) {
      (o !== null && typeof o == "object"
        ? (this._constraints = {
            x: o.x || 0,
            y: o.y || 0,
            width: o.width || 0,
            height: o.height || 0,
          })
        : (this._constraints = null),
        this._constraints && this.updateAnimationConstraints(this._constraints));
    }
    get constraintsOffset() {
      if (!this.constraints) return { x: 0, y: 0 };
      let { minX: o, minY: n, maxX: a, maxY: s } = this.calculateConstraints(this._constraints),
        l = this.point,
        u = { x: Le(l.x, o, a), y: Le(l.y, n, s) };
      return { x: l.x - u.x, y: l.y - u.y };
    }
    get isBeyondConstraints() {
      let o = this.constraintsOffset;
      return o.x !== 0 || o.y !== 0;
    }
    panStart = (o) => {
      this.props.enabled &&
        ((this.isMoving = this.isAnimating),
        this.stopAnimation(),
        this.resetdirectionLock(),
        (this.layerStartPoint = this.point),
        (this.correctedLayerStartPoint = this.point),
        this._constraints &&
          this.props.bounce &&
          (this.correctedLayerStartPoint = this.constrainPosition(
            this.correctedLayerStartPoint,
            this._constraints,
            1 / this.props.overdragScale
          )),
        (this.previousPoint = this.correctedLayerStartPoint),
        this.state.isDragging || this.setState({ isDragging: !0 }),
        this.props.onDragSessionStart && this.props.onDragSessionStart(o, this));
    };
    pan = (o) => {
      let {
        enabled: n,
        speedX: a,
        speedY: s,
        directionLock: l,
        overdragScale: u,
        vertical: c,
        horizontal: d,
        pixelAlign: m,
        onDragStart: g,
        onDragWillMove: S,
        onDragDidMove: R,
        onDragSessionMove: E,
      } = this.props;
      if (!n) return;
      f(this.previousPoint !== null, "previousPoint must be set in panStart()");
      let w = { ...this.previousPoint };
      if (
        ((w.x += o.delta.x * a),
        (w.y += o.delta.y * s),
        (this.previousPoint = { ...w }),
        this._constraints && (w = this.constrainPosition(w, this._constraints, u)),
        l)
      )
        if (this.directionLockAxis === null) {
          let T = o.offset;
          ((T.x = T.x * a), (T.y = T.y * s), this.updatedirectionLock(T));
          return;
        } else
          (f(this.layerStartPoint !== null, "layerStartPoint must be set in panStart()"),
            this.directionLockAxis === "y" && (w.x = this.layerStartPoint.x),
            this.directionLockAxis === "x" && (w.y = this.layerStartPoint.y));
      if (
        (this.state.isDragging ||
          (this.setState({ isDragging: !0 }), (this.isMoving = !0), g && g(o, this)),
        S && S(o, this),
        m && ((w.x = Math.round(w.x)), (w.y = Math.round(w.y))),
        !d && !c)
      )
        return;
      let I = null;
      (d && !c ? (I = "x") : c && !d && (I = "y"),
        this.setPoint(w, I),
        R && R(o, this),
        E && E(o, this));
    };
    panEnd = (o) => {
      if (!this.props.enabled) return;
      this.startAnimation(o);
      let { onDragSessionEnd: n, onDragEnd: a } = this.props;
      (this.state.isDragging && a && a(o, this),
        n && n(o, this),
        this.state.isDragging && this.setState({ isDragging: !1 }),
        (this.isMoving = this.isAnimating));
    };
    mouseWheelStart = (o) => {
      ((this.correctedLayerStartPoint = this.point),
        (this.previousPoint = this.correctedLayerStartPoint),
        this.stopAnimation());
    };
    mouseWheel = (o) => {
      let {
        enabled: n,
        speedX: a,
        speedY: s,
        vertical: l,
        horizontal: u,
        pixelAlign: c,
        onDragWillMove: d,
        onDragDidMove: m,
        mouseWheel: g,
      } = this.props;
      if (!g || !n) return;
      let S = { ...this.point };
      if (
        ((S.x -= o.delta.x * a),
        (S.y -= o.delta.y * s),
        this._constraints && (S = this.constrainPosition(S, this._constraints, 0, !1)),
        d && d(o, this),
        c && ((S.x = Math.round(S.x)), (S.y = Math.round(S.y))),
        !u && !l)
      )
        return;
      let R = null;
      (u && !l ? (R = "x") : l && !u && (R = "y"), this.setPoint(S, R), m && m(o, this));
    };
    mouseWheelEnd = (o) => {};
    clampAndScale(o, n, a, s, l) {
      return l ? (o < n && (o = n + (o - n) * s), o > a && (o = a + (o - a) * s), o) : Le(o, n, a);
    }
    calculateConstraints(o) {
      if (!o) return { minX: 1 / 0, maxX: 1 / 0, minY: 1 / 0, maxY: 1 / 0 };
      (o.width < this.width && (o.width = this.width),
        o.height < this.height && (o.height = this.height));
      let n = { minX: rt.minX(o), maxX: rt.maxX(o), minY: rt.minY(o), maxY: rt.maxY(o) };
      return ((n.maxX -= this.width), (n.maxY -= this.height), n);
    }
    constrainPosition(o, n, a, s = this.props.overdrag) {
      let { maxX: l, maxY: u, minX: c, minY: d } = this.calculateConstraints(this._constraints),
        m = { x: this.clampAndScale(o.x, c, l, a, s), y: this.clampAndScale(o.y, d, u, a, s) };
      return (
        (this.props.speedX === 0 || this.props.horizontal === !1) && (m.x = o.x),
        (this.props.speedY === 0 || this.props.vertical === !1) && (m.y = o.y),
        m
      );
    }
    updatedirectionLock(o) {
      (Math.abs(o.y) > this.props.directionLockThreshold.y
        ? (this.directionLockAxis = "y")
        : Math.abs(o.x) > this.props.directionLockThreshold.x && (this.directionLockAxis = "x"),
        this.directionLockAxis !== null &&
          this.props.onDragDirectionLockStart &&
          this.props.onDragDirectionLockStart(this.directionLockAxis, this));
    }
    resetdirectionLock() {
      this.directionLockAxis = null;
    }
    setupAnimation() {
      this.animation ||
        ((this.animation = {
          x: this.setupAnimationForAxis("x"),
          y: this.setupAnimationForAxis("y"),
        }),
        this.updateAnimationConstraints(this._constraints));
    }
    setupAnimationForAxis(o) {
      let n = new kt({ momentum: this.props.momentumOptions, bounce: this.props.bounceOptions }),
        a = (l) => {
          this.onAnimationStep(o, l);
        },
        s = () => {
          this.onAnimationStop(o);
        };
      return new Lt(n, a, s);
    }
    updateAnimationConstraints(o) {
      if (this.animation)
        if (o) {
          let { minX: n, minY: a, maxX: s, maxY: l } = this.calculateConstraints(o);
          (this.animation.x.animator.setLimits(n, s), this.animation.y.animator.setLimits(a, l));
        } else
          (this.animation.x.animator.setLimits(-1 / 0, 1 / 0),
            this.animation.y.animator.setLimits(-1 / 0, 1 / 0));
    }
    onAnimationStep = (o, n) => {
      if ((o === "x" && this.props.horizontal === !1) || (o === "y" && this.props.vertical === !1))
        return;
      let a = 0;
      if (this.constraints)
        if (this.props.bounce) a = n - this.getValue(o);
        else {
          let { minX: l, minY: u, maxX: c, maxY: d } = this.calculateConstraints(this._constraints);
          (o === "x" && (a = Le(n, l, c) - this.getValue(o)),
            o === "y" && (a = Le(n, u, d) - this.getValue(o)));
        }
      else a = n - this.getValue(o);
      let s = this.point;
      (o === "x" && (s[o] = s[o] + a), o === "y" && (s[o] = s[o] + a), this.setPoint(s, o));
    };
    onAnimationStop = (o) => {
      if (
        !(o === "x" && this.props.horizontal === !1) &&
        !(o === "y" && this.props.vertical === !1) &&
        this.animation
      ) {
        if (this.props.pixelAlign) {
          let n = this.point;
          ((n.x = Math.round(n.x)), (n.y = Math.round(n.y)), this.setPoint(n, o));
        }
        if (this.animation.x.isFinished() && this.animation.y.isFinished())
          return this.stopAnimation();
      }
    };
    startAnimation(o) {
      let {
        momentum: n,
        bounce: a,
        momentumVelocityMultiplier: s,
        speedX: l,
        speedY: u,
        overdrag: c,
        onDragAnimationStart: d,
      } = this.props;
      if (
        !(n || a) ||
        (this.isBeyondConstraints === !1 && n === !1) ||
        (this.isBeyondConstraints === !1 && this.state.isDragging === !1)
      )
        return;
      let { minX: m, minY: g, maxX: S, maxY: R } = this.calculateConstraints(this._constraints),
        E = c === !0 || (this.point.x > m && this.point.x < S),
        w = c === !0 || (this.point.y > g && this.point.y < R);
      if (E === w && w === !1) return;
      let I = o.velocity(0.1),
        T = I.x * s * l,
        q = I.y * s * u;
      (this.directionLockAxis === "x" && (q = 0),
        this.directionLockAxis === "y" && (T = 0),
        this.setupAnimation(),
        (this.isAnimating = !0),
        (this.isMoving = !0),
        this.animation &&
          (this.animation.x.animator.setState({ x: this.point.x, v: T }),
          E && this.animation.x.play(),
          this.animation.y.animator.setState({ x: this.point.y, v: q }),
          w && this.animation.y.play(),
          d && d(this.animation, this)));
    }
    stopAnimation = () => {
      ((this.isAnimating = !1),
        (this.isMoving = !1),
        this.animation &&
          (this.animation.x.cancel(),
          this.animation.y.cancel(),
          this.props.onDragAnimationEnd && this.props.onDragAnimationEnd(this.animation, this),
          (this.animation = null)));
    };
    wrapHandler(o, n) {
      return n
        ? (a) => {
            (o(a), n(a));
          }
        : o;
    }
    render() {
      let o = { ...this.props };
      return (
        Object.keys(t.draggingDefaultProps).forEach((n) => {
          delete pe(o)[n];
        }),
        (o.onPanStart = this.wrapHandler(this.panStart, o.onPanStart)),
        (o.onPan = this.wrapHandler(this.pan, o.onPan)),
        (o.onPanEnd = this.wrapHandler(this.panEnd, o.onPanEnd)),
        (o.onMouseWheelStart = this.wrapHandler(this.mouseWheelStart, o.onMouseWheelStart)),
        (o.onMouseWheel = this.wrapHandler(this.mouseWheel, o.onMouseWheel)),
        (o.onMouseWheelEnd = this.wrapHandler(this.mouseWheelEnd, o.onMouseWheelEnd)),
        (o.left = this.x),
        (o.top = this.y),
        (0, Ir.jsx)(zr.Provider, {
          value: { dragging: this.state.isDragging },
          children: (0, Ir.jsx)(i, { ...o }),
        })
      );
    }
  }
  let e = t;
  return (At(e, i), e);
}
var Ar = N(Y(), 1),
  Lr = { onMouseEnter: "mouseenter", onMouseLeave: "mouseleave" },
  kr = Object.keys(Lr),
  Tn = {
    panstart: ["onPanStart"],
    pan: ["onPan"],
    panend: ["onPanEnd"],
    tapstart: ["onTapStart", "onMouseDown"],
    tap: ["onTap", "onClick"],
    tapend: ["onTapEnd", "onMouseUp"],
    mousewheelstart: ["onMouseWheelStart"],
    mousewheel: ["onMouseWheel"],
    mousewheelend: ["onMouseWheelEnd"],
  },
  In = new Set(["tapstart", "tap", "tapend"]);
function Co(i) {
  let t = class extends Mr.default.Component {
    static defaultProps = Object.assign({}, i.defaultProps);
    shouldCancelTap = !1;
    activeEventListeners = new Map();
    get element() {
      return this.component.current && this.component.current.element;
    }
    hasFramerEventListener = !1;
    component = Mr.default.createRef();
    componentDidMount() {
      this.addEventListeners();
    }
    componentDidUpdate(r) {
      this.addEventListeners(r);
    }
    componentWillUnmount() {
      this.removeEventListeners();
    }
    addEventListeners(r) {
      this.element && !this.hasFramerEventListener
        ? (this.element.addEventListener("FramerEvent", ({ detail: o }) => {
            let n = o.type,
              a = o.event;
            this.handleEvent(n, a);
          }),
          kr.forEach((o) => this.addHoverEvent(o)),
          (this.hasFramerEventListener = !0))
        : this.element && r
          ? kr.forEach((o) => this.checkHoverEvent(o, r))
          : this.element || (this.hasFramerEventListener = !1);
    }
    removeEventListeners() {
      kr.forEach((r) => this.removeHoverEvent(r));
    }
    addHoverEvent(r) {
      let o = this.props[r];
      if (this.element && o) {
        let n = (s) => {
          let l = new Et(s);
          o(l);
        };
        this.activeEventListeners.set(r, n);
        let a = Lr[r];
        this.element.addEventListener(a, n);
      }
    }
    removeHoverEvent(r) {
      let o = this.activeEventListeners.get(r);
      if (this.element && o) {
        let n = Lr[r];
        (this.element.removeEventListener(n, o), this.activeEventListeners.delete(r));
      }
    }
    checkHoverEvent(r, o) {
      o[r] !== this.props[r] && (this.removeHoverEvent(r), this.addHoverEvent(r));
    }
    handleEvent(r, o) {
      let n = Tn[r];
      n &&
        n.forEach((a) => {
          let s = this.props[a],
            l = this.shouldCancelTap && In.has(a);
          s && !l && s(o);
        });
    }
    render() {
      return (0, Ar.jsx)(zr.Consumer, {
        children: (r) => (
          (this.shouldCancelTap = r.dragging),
          (0, Ar.jsx)(i, { ...this.props, ref: this.component })
        ),
      });
    }
  };
  return (At(t, i), t);
}
var Nn = [
    "_border",
    "_constraints",
    "animate",
    "initial",
    "variants",
    "transition",
    "inherit",
    "center",
    "initial",
    "transformTemplate",
    "animate",
    "variants",
    "transition",
    "onUpdate",
    "onAnimationComplete",
    "onPanSessionStart",
    "onTapCancel",
    "whileTap",
    "whileHover",
    "onHoverStart",
    "onHoverEnd",
    "drag",
    "dragDirectionLock",
    "dragPropagation",
    "dragConstraints",
    "dragElastic",
    "dragMomentum",
    "dragTransition",
    "onDragStart",
    "onDragEnd",
    "onDrag",
    "onDirectionLock",
    "onDragTransitionEnd",
    "x",
    "y",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "position",
    "border",
    "borderRadius",
    "cornerShape",
    "shadow",
    "size",
  ],
  zn = [
    "autoSize",
    "aspectRatio",
    "borderWidth",
    "borderStyle",
    "borderColor",
    "centerX",
    "centerY",
  ];
function Fo(i) {
  for (let t in i) if (P(i[t])) return !0;
  for (let t of Nn) if (i.hasOwnProperty(t)) return !1;
  for (let t of zn) if (i.hasOwnProperty(t)) return !0;
  return !1;
}
var qr = N(Y(), 1),
  kn = Co(Ro),
  Po = (() => {
    let i = (0, Oo.forwardRef)(function (e, r) {
      let o = Ni();
      if (Fo(e)) {
        let n = e.parentSize || Ii(o);
        return (0, qr.jsx)(kn, { ...e, parentSize: n });
      }
      return (0, qr.jsx)(Wi, { ...e, ref: r });
    });
    return ((i.displayName = "Frame"), i);
  })();
var Hr = Rt("task-queue"),
  Br = class {
    constructor(t, e) {
      this.atTime = t;
      this.task = e;
    }
    atTime;
    task;
    isCancelled = !1;
    cancel() {
      this.isCancelled = !0;
    }
  },
  Gr = class {
    constructor(t, e, r) {
      this.runner = t;
      this.name = e;
      this.options = r;
      ((this.delay = r?.delay ?? 0),
        (this.priority = r?.priority ?? 0),
        (this.maxBatchSize = r?.maxBatchSize ?? 0),
        (this.useAnimationFrame = r?.useAnimationFrame ?? !1));
    }
    runner;
    name;
    options;
    delay = 0;
    priority = 0;
    maxBatchSize = 0;
    useAnimationFrame = !1;
    incoming = [];
    scheduled = [];
    add(t) {
      let e = new Br(-1, t);
      return (this.incoming.push(e), this.runner.taskAdded(), e);
    }
    scheduleNewTasks(t) {
      if (this.incoming.length === 0) return;
      Hr.debug("scheduling:", this.name, this.incoming.length);
      let e = t + this.delay;
      for (let r of this.incoming) ((r.atTime = e), this.scheduled.push(r));
      this.incoming.length = 0;
    }
    millisUntilNextTask(t) {
      return this.scheduled[0]
        ? this.useAnimationFrame
          ? -1
          : Math.max(0, this.scheduled[0].atTime - t)
        : 1 / 0;
    }
    run(t) {
      let e = this.scheduled.length;
      if (e === 0) return;
      if (this.delay > 0) {
        let o = this.scheduled[e - 1];
        o && o.atTime > t && (e = this.scheduled.findIndex((n) => n.atTime > t));
      }
      this.maxBatchSize > 0 && e > this.maxBatchSize && (e = this.maxBatchSize);
      let r = this.scheduled.splice(0, e);
      Hr.debug("running:", this.name, r.length);
      for (let o = 0, n = r.length; o < n; o++) {
        let a = r[o];
        a?.isCancelled || a?.task();
      }
    }
  },
  qt = class {
    wrapper = (t) => t();
    queues = [];
    currentPriority = 0;
    setTaskWrapper(t) {
      return ((this.wrapper = t), this);
    }
    setPriority(t) {
      return t === this.currentPriority
        ? this
        : (Hr.debug("set priority:", this.currentPriority, "->", t),
          (this.currentPriority = t),
          this.taskAdded(),
          this);
    }
    getPriority() {
      return this.currentPriority;
    }
    hasImmediateTasksToRun() {
      return this.millisUntilNextTask(performance.now()) <= 0;
    }
    getTaskQueue(t, e) {
      let r = this.queues.find((n) => n.name === t);
      if (r) {
        let n =
          r.options?.delay === e?.delay &&
          r.options?.priority === e?.priority &&
          r.options?.maxBatchSize === e?.maxBatchSize &&
          r.options?.useAnimationFrame === e?.useAnimationFrame;
        return (se(n, () => `queue ${t} with different options already exists`), r);
      }
      let o = new Gr(this, t, e);
      return (this.queues.push(o), this.queues.sort((n, a) => n.priority - a.priority), o);
    }
    microTask = !1;
    taskAdded() {
      this.microTask || ((this.microTask = !0), queueMicrotask(this.scheduleNewTasks));
    }
    scheduleNewTasks = () => {
      this.microTask = !1;
      let t = performance.now();
      (this.queues.forEach((e) => {
        e.scheduleNewTasks(t);
      }),
        this.rescheduleRun());
    };
    millisUntilNextTask(t) {
      let e = 1 / 0;
      return (
        this.queues.forEach((r) => {
          r.priority < this.currentPriority || (e = Math.min(e, r.millisUntilNextTask(t)));
        }),
        e
      );
    }
    atTime = 1 / 0;
    timer;
    rescheduleRun() {
      let t = performance.now(),
        e = this.millisUntilNextTask(t);
      !Number.isFinite(e) ||
        t + e > this.atTime ||
        (this.timer && clearTimeout(this.timer),
        e < 0
          ? ((this.atTime = t), requestAnimationFrame(this.run))
          : ((this.atTime = t + e), (this.timer = setTimeout(this.run, e))));
    }
    run = () => {
      ((this.atTime = 1 / 0), (this.timer = void 0));
      let t = performance.now();
      (this.wrapper(() => {
        this.queues.forEach((e) => {
          e.priority < this.currentPriority || e.run(t);
        });
      }),
        this.rescheduleRun());
    };
  };
var Vo = new qt();
var dt = N(ge());
var pt = N(Y()),
  Mn = Vo.getTaskQueue("placeholders", { delay: 1e3, priority: 2, maxBatchSize: 500 });
var Ln = {
    background: void 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    lineHeight: "1.4em",
    textOverflow: "ellipsis",
    overflow: "hidden",
    minHeight: 0,
  },
  To = {
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
    maxWidth: "100%",
    flexShrink: 0,
    padding: "0 10px",
  },
  An = { ...To, fontWeight: 500 },
  qn = {
    ...To,
    whiteSpace: "pre",
    maxHeight:
      "calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))",
    WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
  },
  ct = 0,
  Wr = Promise.resolve(),
  jr;
function Eo(i) {
  let t = ct;
  if (((ct += i), t > 0 && ct === 0)) {
    let e = jr;
    e &&
      requestAnimationFrame(() => {
        ct > 0 && e !== jr ? Wr.then(e) : e();
      });
  } else
    t === 0 &&
      ct > 0 &&
      (Wr = new Promise((e) => {
        jr = e;
      }));
}
function uu() {
  return Wr;
}
function cu(i) {
  let t = 0,
    e,
    r;
  i.error && ((t = 1), (e = i.error.title), (r = i.error.message));
  let [o, n] = (0, dt.useState)(!1);
  return (
    (0, dt.useEffect)(() => {
      let a = Mn.add(() => n(!0));
      return () => a.cancel();
    }, [t]),
    (0, dt.useEffect)(() => {
      if (!o)
        return (
          Eo(1),
          () => {
            Eo(-1);
          }
        );
    }, [o]),
    (0, pt.jsxs)(Po, {
      className: Hn(t),
      style: { ...Ln, ...i.style },
      width: "100%",
      height: "100%",
      children: [
        (0, pt.jsx)("div", {
          className: o ? "text" : "pending text",
          style: An,
          children: Bn(t, e),
        }),
        r && (0, pt.jsx)("div", { className: o ? "text" : "pending text", style: qn, children: r }),
      ],
    })
  );
}
function Hn(i) {
  switch (i) {
    case 1:
      return "framerInternalUI-errorPlaceholder";
    case 0:
      return "framerInternalUI-componentPlaceholder";
    default:
      De(i);
  }
}
function Bn(i, t) {
  switch (i) {
    case 0:
      return "Loading";
    case 1:
      return t ?? "Error";
    default:
      De(i);
  }
}
var Io = new Map(),
  No = new WeakMap(),
  zo = "$r_";
function Qr(i) {
  return i.includes(zo);
}
function Gn(i) {
  if (!Xi(i) || !i.id) return;
  let t = Io.get(i.id);
  if (!t) return (Io.set(i.id, new WeakRef(i)), i.id);
  if (t.deref() === i) return i.id;
}
function be(i) {
  let t = Gn(i);
  if (t) return t;
  let e = No.get(i);
  if (e) return e;
  let r = `${zo}${Math.random().toString(16).slice(2)}`;
  return (No.set(i, r), r);
}
function ko(i) {
  if (i === void 0) return;
  if (typeof i != "function") return i;
  let t = i();
  return () => i() ?? t;
}
function $r(i) {
  if (i !== void 0) return Pt(i);
}
var Ur = to.QueryCache,
  jn = Ae("query-cache"),
  Ge;
function Ao() {
  return Ge;
}
function xu(i) {
  return (
    (Ge = i),
    () => {
      Ge === i && (Ge = void 0);
    }
  );
}
function Wn(i) {
  return G(i) && i.type === "Collection";
}
var Mo = class {
  constructor(t, e = 1 / 0) {
    this.queryEngine = t;
    this.maxSize = e;
  }
  queryEngine;
  maxSize;
  cache = new Map();
  serializedCache = qe !== void 0 ? new Map() : void 0;
  clear() {
    for (let t of this.cache.values()) (clearTimeout(t.eviction), t.unsubscribe?.());
    (this.cache.clear(), this.serializedCache?.clear());
  }
  async scheduleEviction(t, e) {
    (await e.value.preload(),
      clearTimeout(e.eviction),
      (e.eviction = setTimeout(() => {
        this.cache.get(t) !== e ||
          e.listeners?.size ||
          (e.unsubscribe?.(), this.cache.delete(t), this.serializedCache?.delete(t));
      }, 1e3)));
  }
  prune() {
    if (!(this.cache.size <= this.maxSize))
      for (let [t, e] of this.cache) {
        if (this.cache.size <= this.maxSize) break;
        e.value.state === "pending" ||
          e.listeners?.size ||
          (clearTimeout(e.eviction), this.cache.delete(t), this.serializedCache?.delete(t));
      }
  }
  get(t, e, r) {
    return this.getEntry(t, e, Lo(t, e), r).value;
  }
  getEntry(t, e, r, o) {
    let n = this.cache.get(r);
    if (n) {
      let c = $r(o) ?? "user-visible",
        d = $r(n.priority);
      if (d === void 0 && o !== void 0 && n.value.state === "pending")
        return (this.cache.delete(r), this.getEntry(t, e, r, o));
      if (d !== void 0 && no(c, d) && n.value.state === "pending")
        return (this.cache.delete(r), this.getEntry(t, e, r, c));
      if (
        (this.cache.delete(r),
        this.cache.set(r, n),
        qe !== void 0 && this.serializedCache !== void 0 && !Qr(r) && n.value.state === "fulfilled")
      ) {
        let m = this.serializedCache.get(r);
        m !== void 0 && qe.set(Ur, r, m);
      }
      return n;
    }
    let a = Qr(r),
      s = () => {
        let c = a ? void 0 : oo(Ur, r);
        if (c)
          try {
            return this.queryEngine.resolveSerializableQueryResult(c, t, e);
          } catch (d) {
            io(d, r);
          }
        return (
          (u.rows = Ge ? new WeakMap() : void 0),
          u.rows && Promise.resolve().then(() => this.scheduleEviction(r, u)),
          qe !== void 0 && !a
            ? this.queryEngine
                .serializeableQuery(t, e, o)
                .then(([d, m]) => (this.serializedCache?.set(r, m), qe.set(Ur, r, m), d))
            : this.queryEngine.query(t, e, o, u.rows)
        );
      },
      u = { value: new nt(() => (a ? s() : ro(s))), priority: o };
    return (this.cache.set(r, u), this.prune(), u);
  }
  getStore(t, e) {
    let r = Lo(t, e),
      o = this.getEntry(t, e, r);
    return (o.store ??= {
      getSnapshot: () => o.value,
      subscribe: (n) => {
        let a = Ge;
        if (!a) return () => {};
        let s = this.cache.get(r) ?? o;
        ((o = s), this.cache.set(r, s), clearTimeout(s.eviction));
        let l = (s.listeners ??= new Set());
        if ((l.add(n), l.size === 1)) {
          let u = async () => {
            let c = (s.revision = (s.revision ?? 0) + 1),
              d;
            try {
              d = await this.queryEngine.query(t, e, void 0, s.rows);
            } catch (g) {
              jn.error(g);
              return;
            }
            if (this.cache.get(r) !== s || s.revision !== c || !l.size) return;
            let m = new nt(() => d);
            (m.preload(), (s.value = m), this.serializedCache?.delete(r));
            for (let g of l) g();
          };
          s.unsubscribe = a.subscribe(t, e, () => {
            u();
          });
        }
        return () => {
          (l.delete(n),
            l.size ||
              ((s.revision = (s.revision ?? 0) + 1),
              s.unsubscribe?.(),
              (s.unsubscribe = void 0),
              this.scheduleEviction(r, s)));
        };
      },
    });
  }
};
function Qn(i, t) {
  return Wn(t) && Ft(t.data) ? be(t.data) : t;
}
function Lo(i, t) {
  let e = t?.id ?? "default";
  return JSON.stringify(i, Qn) + e;
}
function $n(i, t, e) {
  let r = i.value.length,
    o = t.value.length;
  if (r < o) return -1;
  if (r > o) return 1;
  for (let n = 0; n < r; n++) {
    let a = i.value[n],
      s = t.value[n],
      l = xe(a, s, e);
    if (l !== 0) return l;
  }
  return 0;
}
function Kr(i, t) {
  switch (t.type) {
    case "array":
      return Un(i, t);
    case "boolean":
      return qo(i);
    case "color":
      return Xn(i);
    case "date":
      return Jn(i);
    case "enum":
      return ea(i);
    case "file":
      return ra(i);
    case "link":
      return oa(i);
    case "number":
      return Ho(i);
    case "object":
      return sa(i, t);
    case "responsiveimage":
      return ua(i);
    case "richtext":
      return da(i);
    case "string":
      return Bo(i);
    case "vectorsetitem":
      return ma(i);
    case "unknown":
      return i;
    default:
      L(t, "Unsupported cast");
  }
}
function Un(i, t) {
  if (i?.type === "array") {
    let e = i.value.map((r) => Kr(r, t.definition));
    return { type: "array", value: e };
  }
  return null;
}
function Kn(i, t) {
  return i.value < t.value ? -1 : i.value > t.value ? 1 : 0;
}
function qo(i) {
  switch (i?.type) {
    case "boolean":
      return i;
    case "number":
    case "string":
      return { type: "boolean", value: !!i.value };
  }
  return null;
}
function j(i) {
  return qo(i)?.value ?? !1;
}
function Yn(i, t) {
  return i.value < t.value ? -1 : i.value > t.value ? 1 : 0;
}
function Xn(i) {
  return i?.type === "color" ? i : null;
}
function _n(i, t) {
  let e = new Date(i.value),
    r = new Date(t.value);
  return e < r ? -1 : e > r ? 1 : 0;
}
function Jn(i) {
  switch (i?.type) {
    case "date":
      return i;
    case "number":
    case "string": {
      let t = new Date(i.value);
      return tt(t) ? { type: "date", value: t.toISOString() } : null;
    }
  }
  return null;
}
function Zn(i, t) {
  return i.value < t.value ? -1 : i.value > t.value ? 1 : 0;
}
function ea(i) {
  switch (i?.type) {
    case "enum":
      return i;
    case "string":
      return { type: "enum", value: i.value };
  }
  return null;
}
function ta(i, t) {
  return i.value < t.value ? -1 : i.value > t.value ? 1 : 0;
}
function ra(i) {
  return i?.type === "file" ? i : null;
}
function ia(i, t) {
  let e = JSON.stringify(i.value),
    r = JSON.stringify(t.value);
  return e < r ? -1 : e > r ? 1 : 0;
}
function oa(i) {
  switch (i?.type) {
    case "link":
      return i;
    case "string":
      try {
        let { protocol: t } = new URL(i.value);
        return t === "http:" || t === "https:" ? { type: "link", value: i.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function na(i, t) {
  return i.value < t.value ? -1 : i.value > t.value ? 1 : 0;
}
function Ho(i) {
  switch (i?.type) {
    case "number":
    case "string": {
      let t = Number(i.value);
      return Number.isFinite(t) ? { type: "number", value: t } : null;
    }
  }
  return null;
}
function Ht(i) {
  return Ho(i)?.value ?? null;
}
function aa(i, t, e) {
  let r = Object.keys(i.value).sort(),
    o = Object.keys(t.value).sort();
  if (r.length < o.length) return -1;
  if (r.length > o.length) return 1;
  for (let n = 0; n < r.length; n++) {
    let a = r[n],
      s = o[n];
    if (a < s) return -1;
    if (a > s) return 1;
    let l = i.value[a] ?? null,
      u = t.value[s] ?? null,
      c = xe(l, u, e);
    if (c !== 0) return c;
  }
  return 0;
}
function sa(i, t) {
  switch (i?.type) {
    case "object": {
      let e = {},
        r = Object.entries(t.definitions);
      for (let [o, n] of r) {
        let a = i.value[o] ?? null;
        e[o] = Kr(a, n);
      }
      return { type: "object", value: e };
    }
  }
  return null;
}
function la(i, t) {
  let e = JSON.stringify(i.value),
    r = JSON.stringify(t.value);
  return e < r ? -1 : e > r ? 1 : 0;
}
function ua(i) {
  return i?.type === "responsiveimage" ? i : null;
}
function ca(i, t) {
  let e = i.value,
    r = t.value;
  return e < r ? -1 : e > r ? 1 : 0;
}
function da(i) {
  return i?.type === "richtext" ? i : null;
}
function pa(i, t) {
  let e = i.value,
    r = t.value;
  return e < r ? -1 : e > r ? 1 : 0;
}
function ma(i) {
  return i?.type === "vectorsetitem" ? i : null;
}
function fa(i, t, e) {
  let r = i.value,
    o = t.value;
  return (
    e.type === 0 && ((r = i.value.toLowerCase()), (o = t.value.toLowerCase())),
    r < o ? -1 : r > o ? 1 : 0
  );
}
function Bo(i) {
  switch (i?.type) {
    case "string":
      return i;
    case "number":
      return { type: "string", value: String(i.value) };
  }
  return null;
}
function je(i) {
  return Bo(i)?.value ?? null;
}
var D = {
  cast: Kr,
  parse(i) {
    return xi(i)
      ? { type: "boolean", value: i }
      : tt(i)
        ? { type: "date", value: i.toISOString() }
        : Ci(i)
          ? { type: "number", value: i }
          : le(i)
            ? { type: "string", value: i }
            : wt(i)
              ? { type: "array", value: i.map(D.parse) }
              : null;
  },
  equal(i, t, e) {
    return i?.type !== t?.type ? !1 : xe(i, t, e) === 0;
  },
  lessThan(i, t, e) {
    return i?.type !== t?.type ? !1 : xe(i, t, e) < 0;
  },
  lessThanOrEqual(i, t, e) {
    return i?.type !== t?.type ? !1 : xe(i, t, e) <= 0;
  },
  greaterThan(i, t, e) {
    return i?.type !== t?.type ? !1 : xe(i, t, e) > 0;
  },
  greaterThanOrEqual(i, t, e) {
    return i?.type !== t?.type ? !1 : xe(i, t, e) >= 0;
  },
  in(i, t, e) {
    return t?.type !== "array" ? !1 : t.value.some((r) => D.equal(r, i, e));
  },
  indexOf(i, t, e) {
    return i?.type !== "array" ? -1 : i.value.findIndex((r) => D.equal(r, t, e));
  },
  contains(i, t, e) {
    let r = je(i),
      o = je(t);
    return K(r) || K(o)
      ? !1
      : (e.type === 0 && ((r = r.toLowerCase()), (o = o.toLowerCase())), r.includes(o));
  },
  startsWith(i, t, e) {
    let r = je(i),
      o = je(t);
    return K(r) || K(o)
      ? !1
      : (e.type === 0 && ((r = r.toLowerCase()), (o = o.toLowerCase())), r.startsWith(o));
  },
  endsWith(i, t, e) {
    let r = je(i),
      o = je(t);
    return K(r) || K(o)
      ? !1
      : (e.type === 0 && ((r = r.toLowerCase()), (o = o.toLowerCase())), r.endsWith(o));
  },
  length(i) {
    return i?.type === "array" ? i.value.length : 0;
  },
  stringify(i) {
    if (i === null) return "null";
    switch (i.type) {
      case "array":
        return `[${i.value.map(D.stringify).join(", ")}]`;
      case "boolean":
      case "number":
        return String(i.value);
      case "string":
        return `'${i.value}'`;
      case "enum":
        return `'${i.value}' /* Enum */`;
      case "color":
        return `'${i.value}' /* Color */`;
      case "date":
        return `'${i.value}' /* Date */`;
      case "richtext":
        return "RichText";
      case "vectorsetitem":
        return "VectorSetItem";
      case "responsiveimage":
        return "ResponsiveImage";
      case "file":
        return "File";
      case "link":
        return le(i.value) ? `'${i.value}' /* Link */` : "Link";
      case "object":
        return "Object";
      default:
        L(i);
    }
  },
};
function xe(i, t, e) {
  if (K(i) || K(t)) return (f(i === t), 0);
  switch (i.type) {
    case "array":
      return (f(i.type === t.type), $n(i, t, e));
    case "boolean":
      return (f(i.type === t.type), Kn(i, t));
    case "color":
      return (f(i.type === t.type), Yn(i, t));
    case "date":
      return (f(i.type === t.type), _n(i, t));
    case "enum":
      return (f(i.type === t.type), Zn(i, t));
    case "file":
      return (f(i.type === t.type), ta(i, t));
    case "link":
      return (f(i.type === t.type), ia(i, t));
    case "number":
      return (f(i.type === t.type), na(i, t));
    case "object":
      return (f(i.type === t.type), aa(i, t, e));
    case "responsiveimage":
      return (f(i.type === t.type), la(i, t));
    case "richtext":
      return (f(i.type === t.type), ca(i, t));
    case "vectorsetitem":
      return (f(i.type === t.type), pa(i, t));
    case "string":
      return (f(i.type === t.type), fa(i, t, e));
    default:
      L(i);
  }
}
var Q = { priority: void 0, canYield: !0 };
function fe() {
  return Q.priority;
}
function Bt(i) {
  let t = Q;
  return (
    (Q = i),
    {
      [Qi()]() {
        Q = t;
      },
    }
  );
}
function k(i = Q.priority, t = Q.canYield) {
  if (!t || i === void 0) return;
  let e = Pt(i);
  return ao({ batch: !0, priority: e });
}
function Gt(i) {
  var r = [];
  try {
    let t = Ze(r, Bt({ priority: Q.priority, canYield: !1 }));
    let e = i.next();
    f(e.done, "Generator must not yield");
    return e.value;
  } catch (o) {
    var n = o,
      a = !0;
  } finally {
    et(r, n, a);
  }
}
async function Ce(i, t, e = Q.priority, r = Q.canYield) {
  let o = { priority: e, canYield: r },
    n = t;
  if (n === void 0) {
    var a = [];
    try {
      let S = Ze(a, Bt(o));
      n = i.next();
    } catch (s) {
      var l = s,
        u = !0;
    } finally {
      et(a, l, u);
    }
  }
  for (; !n.done;) {
    var c = [];
    try {
      let S = await n.value;
      let R = k(e, r);
      R && (await R);
      let E = Ze(c, Bt(o));
      n = i.next(S);
    } catch (d) {
      var m = d,
        g = !0;
    } finally {
      et(c, m, g);
    }
  }
  return n.value;
}
function Yr(i, t = Q.priority, e = Q.canYield) {
  var n = [];
  try {
    let r = Ze(n, Bt({ priority: t, canYield: e }));
    let o = i.next();
    if (o.done) return o.value;
    return Ce(i, o, t, e);
  } catch (a) {
    var s = a,
      l = !0;
  } finally {
    et(n, s, l);
  }
}
function* b(i, t = Q.priority) {
  let e = {},
    r = Object.keys(i),
    o = [];
  for (let n of r) {
    let a = i[n];
    if (Dr(a)) {
      let s = a.next();
      s.done
        ? (e[n] = s.value)
        : o.push(
            Ce(a, s, t).then((l) => {
              e[n] = l;
            })
          );
    } else e[n] = a;
  }
  return (o.length > 0 && (yield Promise.all(o)), e);
}
function* _(i, t = Q.priority) {
  let e = [],
    r = i.keys(),
    o = [];
  for (let n of r) {
    let a = k(t);
    a && (yield a);
    let s = i[n];
    if (Dr(s)) {
      let l = s.next();
      l.done
        ? (e[n] = l.value)
        : o.push(
            Ce(s, l, t).then((u) => {
              e[n] = u;
            })
          );
    } else e[n] = s;
  }
  return (o.length > 0 && (yield Promise.all(o)), e);
}
var mt = { type: "unknown", isNullable: !0 };
async function Xr(i, t) {
  return Ui(i) ? (await i.preload(t), i.read(t)) : i;
}
var jt = class {
  constructor(t, e) {
    this.collection = t;
    this.locale = e;
    let r = $i(t);
    f(r, "Collection does not have properties");
    let o = { id: { type: "string", isNullable: !1 } },
      n = Object.entries(r);
    for (let [a, s] of n) {
      if (!s) continue;
      let l = s.type;
      (f(l !== "array", "Array properties are not supported"),
        f(l !== "object", "Object properties are not supported"),
        (o[a] = { type: l, isNullable: !0 }));
    }
    this.schema = o;
  }
  collection;
  locale;
  schema;
  indexes = [];
  getDatabaseItem(t, e) {
    let r = {},
      o = Number(e);
    for (let n in this.schema) {
      let a = t[n];
      if (Fi(a)) continue;
      let s = this.schema[n];
      if (!te(s)) {
        if ((f(s.type !== "unknown", "Invalid definition type"), s.type === "richtext")) {
          r[n] = { type: s.type, value: { itemIndex: o, key: n } };
          continue;
        }
        r[n] = { type: s.type, value: a };
      }
    }
    return { pointer: e, data: r };
  }
  async resolveRichText(t) {
    let { itemIndex: e, key: r } = t,
      n = (await Xr(this.collection, this.locale))[e]?.[r];
    return nt.is(n) ? n.readMaybeAsync() : n;
  }
  async scanItems(t) {
    let e = await Xr(this.collection, this.locale),
      r = [];
    for (let o = 0; o < e.length; o++) {
      let n = k(t);
      n && (await n);
      let a = e[o];
      f(a, "Can't find collection item");
      let s = String(o);
      r.push(this.getDatabaseItem(a, s));
    }
    return r;
  }
  async resolveItems(t, e) {
    let r = await Xr(this.collection, this.locale),
      o = [];
    for (let n of t) {
      let a = k(e);
      a && (await a);
      let s = Number(n),
        l = r[s];
      (f(l, "Can't find collection item"), o.push(this.getDatabaseItem(l, n)));
    }
    return o;
  }
  compareItems(t, e) {
    return Number(t.pointer) - Number(e.pointer);
  }
};
var Go = new Map();
function Wt(i, t) {
  if (Ki(i)) {
    let e = be(i),
      r = t?.id ?? eo,
      o = e + r,
      n = Go.get(o);
    if (n) return n;
    let a = new jt(i, t);
    return (Go.set(o, a), a);
  }
  if (Ot(i)) return i;
  if (Yi(i)) {
    for (; t;) {
      let e = i.collectionByLocaleId[t.id];
      if (e) return e;
      t = t.fallback;
    }
    return i.collectionByLocaleId.default;
  }
  L(i, "Unsupported collection type");
}
function ha(i) {
  return wi(i.getHash);
}
function h(i, ...t) {
  let e = `${i}(`;
  for (let r = 0; r < t.length; r++) {
    r > 0 && (e += ", ");
    let o = t[r];
    if (G(o) && ha(o)) {
      e += o.getHash();
      continue;
    }
    e += JSON.stringify(o) ?? "";
  }
  return `${e})`;
}
function jo(i, t) {
  return { collectionId: be(i), pointer: t };
}
function ya(i) {
  return G(i) && le(i.collectionId);
}
function Wo(i, t) {
  return { collectionId: be(i), pointer: t };
}
function ga(i) {
  return G(i) && le(i.collectionId);
}
var ft = class {
  collections;
  priority;
  constructor(t, e, r) {
    ((this.collections = ba(t, e)), (this.priority = ko(r)));
  }
  *resolveArrayValue(t) {
    return yield* _(t.value.map((e) => this.resolveValue(e)));
  }
  *resolveObjectValue(t) {
    let e = {};
    for (let r in t.value) {
      let o = t.value[r];
      e[r] = this.resolveValue(o);
    }
    return yield* b(e);
  }
  richTextCache = new WeakMap();
  loadRichTextValue(t) {
    let e = t.value;
    f(ya(e), "Rich text pointer must be wrapped");
    let r = this.collections.get(e.collectionId);
    f(r, "Can't find collection for rich text pointer");
    let o = this.richTextCache.get(r) ?? new Map();
    this.richTextCache.set(r, o);
    let n = o.get(e.pointer);
    if (n) return n;
    let a = r.resolveRichText(e.pointer);
    return (o.set(e.pointer, a), a);
  }
  preloadRichTextValue(t) {
    this.loadRichTextValue(t);
  }
  *resolveRichTextValue(t) {
    let e = this.loadRichTextValue(t);
    return Rr(e) ? yield e : e;
  }
  vectorSetItemCache = new WeakMap();
  loadVectorSetItemValue(t) {
    let e = t.value;
    f(ga(e), "Vector set item pointer must be wrapped");
    let r = this.collections.get(e.collectionId);
    (f(r, "Can't find collection for vector set item pointer"),
      f(r.resolveVectorSetItem, "Can't resolve vector set item pointer"));
    let o = this.vectorSetItemCache.get(r) ?? new Map();
    this.vectorSetItemCache.set(r, o);
    let n = o.get(e.pointer);
    if (n) return n;
    let a = r.resolveVectorSetItem(e.pointer);
    return (o.set(e.pointer, a), a);
  }
  preloadVectorSetItemValue(t) {
    this.loadVectorSetItemValue(t);
  }
  *resolveVectorSetItemValue(t) {
    let e = this.loadVectorSetItemValue(t);
    return Rr(e) ? yield e : e;
  }
  *resolveValue(t) {
    switch (t?.type) {
      case "array":
        return yield* this.resolveArrayValue(t);
      case "object":
        return yield* this.resolveObjectValue(t);
      case "richtext":
        return yield* this.resolveRichTextValue(t);
      case "vectorsetitem":
        return yield* this.resolveVectorSetItemValue(t);
    }
    return t?.value ?? null;
  }
};
function ba(i, t) {
  let e = new Map();
  function r(o) {
    if (G(o))
      if (o.type === "Collection" && Ft(o.data)) {
        let n = Wt(o.data, t),
          a = be(n);
        e.set(a, n);
      } else
        for (let n in o) {
          let a = o[n];
          r(a);
        }
    else if (wt(o)) for (let n of o) r(n);
  }
  return (r(i), e);
}
var ae = "index",
  Qt = class extends Set {
    merge(t) {
      for (let e of t) this.add(e);
    }
    equals(t) {
      if (this === t) return !0;
      if (this.size !== t.size) return !1;
      for (let e of this) if (!t.has(e)) return !1;
      return !0;
    }
    subsetOf(t) {
      if (this === t) return !0;
      if (this.size > t.size) return !1;
      for (let e of this) if (!t.has(e)) return !1;
      return !0;
    }
    getHash() {
      let t = [];
      for (let e of this) t.push(e.id);
      return (t.sort((e, r) => e - r), h(this.name, ...t));
    }
  };
var _r = class extends Qt {
    name = "Indexes";
  },
  p = class extends Qt {
    name = "Fields";
  },
  $t = class {
    constructor(t, e, r) {
      this.id = t;
      this.name = e;
      this.data = r;
    }
    id;
    name;
    data;
    indexes = new _r();
    fields = new p();
    fieldByName = new Map();
    addNamedField(t, e) {
      (this.fields.add(e), this.fieldByName.set(t, e));
    }
    getFieldByName(t) {
      return this.fieldByName.get(t);
    }
  };
var Ut = class {
  constructor(t, e, r, o, n, a) {
    this.id = t;
    this.data = e;
    this.collection = r;
    this.lookupNodes = o;
    this.constraint = n;
    this.ordering = a;
    for (let s in e.schema) {
      let l = r.getFieldByName(s);
      l && this.resolvedFields.add(l);
    }
  }
  id;
  data;
  collection;
  lookupNodes;
  constraint;
  ordering;
  resolvedFields = new p();
};
var ve = class {
  constructor(t, e, r, o) {
    this.id = t;
    this.name = e;
    this.definition = r;
    this.collection = o;
  }
  id;
  name;
  definition;
  collection;
  isProvidedByScan() {
    let t = this.collection?.data.scannedFields;
    return !t || (this.name !== void 0 && this.name in t);
  }
  getValue(t) {
    f(this.name, "Can only get value of field with a name");
    let e = t.data[this.name];
    return e ? this.wrapPointers(e) : null;
  }
  wrapPointers(t) {
    switch (t?.type) {
      case "array":
        return { type: "array", value: t.value.map((e) => this.wrapPointers(e)) };
      case "object": {
        let e = {};
        for (let r in t.value) e[r] = this.wrapPointers(t.value[r]);
        return { type: "object", value: e };
      }
      case "richtext":
        return (
          f(this.collection, "Rich text field must have a collection"),
          { type: "richtext", value: jo(this.collection.data, t.value) }
        );
      case "vectorsetitem":
        return (
          f(this.collection, "Vector set item field must have a collection"),
          { type: "vectorsetitem", value: Wo(this.collection.data, t.value) }
        );
    }
    return t;
  }
};
var We = class {
    constructor(t, e = "asc") {
      this.field = t;
      this.direction = e;
    }
    field;
    direction;
    getHash() {
      return h("OrderingField", this.field.id, this.direction);
    }
  },
  M = class {
    fields = [];
    constructor(t) {
      t && this.merge(t);
    }
    get length() {
      return this.fields.length;
    }
    getHash() {
      return h("Ordering", ...this.fields);
    }
    push(t) {
      this.fields.push(t);
    }
    merge(t) {
      this.fields.push(...t.fields);
    }
    equals(t) {
      return this === t ? !0 : this.length !== t.length ? !1 : this.getHash() === t.getHash();
    }
    providedByFields(t) {
      for (let { field: e } of this.fields) if (!t.has(e) && e.name !== ae) return !1;
      return !0;
    }
  };
var C = class {
  constructor(t, e) {
    this.ordering = t;
    this.resolvedFields = e;
  }
  ordering;
  resolvedFields;
  getHash() {
    return h("RequiredProps", this.ordering, this.resolvedFields);
  }
  get isMinimal() {
    return this.ordering.length === 0 && this.resolvedFields.size === 0;
  }
  canProvide(t) {
    return this.canProvideOrdering(t) && this.canProvideResolvedFields(t);
  }
  canProvideOrdering(t) {
    return this.ordering.length === 0 ? !0 : t.canProvideOrdering(this.ordering);
  }
  canProvideResolvedFields(t) {
    return this.resolvedFields.size === 0 ? !0 : t.canProvideResolvedFields(this.resolvedFields);
  }
};
var Kt = class i {
  constructor(t) {
    this.parent = t;
  }
  parent;
  node;
  takeNode() {
    let t = this.node;
    return (f(t, "Node is missing"), (this.node = void 0), t);
  }
  setNode(t) {
    (f(!this.node, "Node already set"), (this.node = t));
  }
  ordering;
  setOrdering(t) {
    this.ordering = t;
  }
  fields = [];
  fieldsByName = new Map();
  push() {
    return new i(this);
  }
  replace() {
    return new i(this.parent);
  }
  addField(t) {
    this.fields.push(t);
    let e = this.fieldsByName.get(t.name);
    e ? e.push(t) : this.fieldsByName.set(t.name, [t]);
  }
  addFieldsFromScope(t) {
    for (let e of t.fields) this.fields.push(e);
    for (let [e, r] of t.fieldsByName) {
      let o = this.fieldsByName.get(e);
      o ? o.push(...r) : this.fieldsByName.set(e, r.slice());
    }
  }
  resolveField(t, e) {
    let r = this.fieldsByName.get(t);
    if (r) {
      let o;
      for (let n of r)
        if (!(e && n.collectionName !== e)) {
          if (o) throw new Error("Ambiguous fields");
          o = n;
        }
      if (o) return o;
    }
    return this.parent?.resolveField(t, e);
  }
  has(t) {
    return this.fieldsByName.get(t.name)?.includes(t) ? !0 : (this.parent?.has(t) ?? !1);
  }
  getRequiredOrdering() {
    return this.ordering ?? new M();
  }
  getRequiredResolvedFields() {
    let t = new p();
    for (let { field: e } of this.fields) e.collection && t.add(e);
    return t;
  }
  getRequiredProps() {
    let t = this.getRequiredOrdering(),
      e = this.getRequiredResolvedFields();
    return new C(t, e);
  }
  getNamedFields() {
    let t = {};
    for (let { name: e, field: r } of this.fields) t[e] = r;
    return t;
  }
  getSingleField() {
    f(this.fields.length === 1, "Scope must contain exactly one field");
    let t = this.fields[0];
    return (f(t, "Field must exist"), t.field);
  }
};
function va() {
  return 25;
}
function Sa() {
  return 12500;
}
var he = 1e3,
  y = class i {
    constructor(t) {
      this.network = t;
    }
    network;
    static estimate(t, e) {
      let r = va(),
        o = Sa(),
        n = t * r + e / o;
      return new i(n);
    }
    static max(t, e) {
      let r = Math.max(t.network, e.network);
      return new i(r);
    }
    static compare(t, e) {
      return t.network < e.network ? -1 : t.network > e.network ? 1 : 0;
    }
    add(t) {
      return ((this.network += t.network), this);
    }
    toString() {
      return `${this.network}ms`;
    }
  };
var z = class i {
    pointers = new Map();
    values = new Map();
    static fromItem(t, e, r) {
      let o = new i();
      for (let n of r) {
        let a = n.getValue(e);
        (o.addPointer(t, e.pointer), o.addValue(n, a));
      }
      return o;
    }
    getKey() {
      let t = [];
      for (let [e, r] of this.pointers) t.push(`${e.id}-${r}`);
      return t.sort().join("-");
    }
    addValue(t, e) {
      this.values.set(t, e);
    }
    getValue(t) {
      return this.values.get(t) ?? null;
    }
    mergeValues(t) {
      for (let [e, r] of t.values) this.addValue(e, r);
    }
    addPointer(t, e) {
      this.pointers.set(t, e);
    }
    getPointer(t) {
      return this.pointers.get(t);
    }
    mergePointers(t) {
      for (let [e, r] of t.pointers) this.addPointer(e, r);
    }
    merge(t) {
      (this.mergeValues(t), this.mergePointers(t));
    }
  },
  J = class i {
    constructor(t, e = []) {
      this.fields = t;
      this.tuples = e;
    }
    fields;
    tuples;
    push(t) {
      this.tuples.push(t);
    }
    filter(t) {
      let e = this.tuples.filter(t);
      return new i(this.fields, e);
    }
    map(t, e) {
      let r = this.tuples.map(e);
      return new i(t, r);
    }
    sort(t) {
      let e = Array.from(this.tuples).sort(t);
      return new i(this.fields, e);
    }
    slice(t, e) {
      let r = this.tuples.slice(t, e);
      return new i(this.fields, r);
    }
    union(t) {
      let e = new p();
      for (let n of this.fields) t.fields.has(n) && e.add(n);
      let r = new Set(),
        o = new i(e);
      for (let n of this.tuples) {
        let a = n.getKey();
        (r.add(a), o.push(n));
      }
      for (let n of t.tuples) {
        let a = n.getKey();
        r.has(a) || o.push(n);
      }
      return o;
    }
    intersection(t) {
      let e = new p();
      for (let n of this.fields) t.fields.has(n) && e.add(n);
      let r = new Set(),
        o = new i(e);
      for (let n of this.tuples) {
        let a = n.getKey();
        r.add(a);
      }
      for (let n of t.tuples) {
        let a = n.getKey();
        r.has(a) && o.push(n);
      }
      return o;
    }
  };
var Qe = class {
  constructor(t) {
    this.isSynchronous = t;
  }
  isSynchronous;
};
var O = class extends Qe {
  group;
  getGroup() {
    return (f(this.group, "Node must be in a group"), this.group);
  }
  setGroup(t) {
    (f(!this.group, "Node is already in a group"), (this.group = t));
  }
  evaluateSync() {
    let t = this.evaluate(void 0);
    return Gt(t);
  }
  evaluateAsync(t) {
    let e = this.evaluate(void 0);
    return Ce(e, void 0, t);
  }
};
var $e = class {
    constructor(t, e) {
      this.input = t;
      this.field = e;
    }
    input;
    field;
    getHash() {
      return h("ProjectionField", this.input, this.field.id);
    }
  },
  ht = class i extends O {
    constructor(e, r, o) {
      let n = e.isSynchronous;
      for (let a of r) n &&= a.input.isSynchronous;
      super(n);
      this.input = e;
      this.projections = r;
      this.passthrough = o;
      this.inputGroup = e.getGroup();
    }
    input;
    projections;
    passthrough;
    inputGroup;
    getHash() {
      return h("RelationalProject", this.inputGroup.id, ...this.projections, this.passthrough);
    }
    getOutputFields() {
      let e = new p();
      e.merge(this.passthrough);
      for (let r of this.projections) e.add(r.field);
      return e;
    }
    canProvideOrdering(e) {
      let r = new p();
      for (let o of this.projections) r.add(o.field);
      for (let { field: o } of e.fields) if (r.has(o)) return !1;
      return !0;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e) {
      let r = new p(e.resolvedFields);
      for (let o of this.projections) (r.merge(o.input.referencedFields), r.delete(o.field));
      return new C(e.ordering, r);
    }
    optimize(e, r) {
      let o = this.getInputRequiredProps(r),
        n = e.optimizeGroup(this.inputGroup, o),
        a = new y(0);
      for (let s of this.projections) {
        let l = s.input.optimize(e);
        a = y.max(a, l);
      }
      return new y(0).add(y.max(n, a));
    }
    getOptimized(e) {
      let r = this.getInputRequiredProps(e),
        o = this.inputGroup.getOptimized(r),
        n = this.projections.map((a) => {
          let s = a.input.getOptimized();
          return new $e(s, a.field);
        });
      return new i(o, n, this.passthrough);
    }
    *evaluate(e) {
      let r = this.getOutputFields(),
        o = yield* this.input.evaluate(e),
        n = yield* _(
          o.tuples.map((a) =>
            _(this.projections.map((s) => b({ field: s.field, value: s.input.evaluate(e, a) })))
          )
        );
      return o.map(r, (a, s) => {
        let l = new z();
        l.mergePointers(a);
        for (let c of this.passthrough) {
          let d = a.getValue(c);
          l.addValue(c, d);
        }
        let u = n[s];
        f(u, "Projections must exist");
        for (let { field: c, value: d } of u) l.addValue(c, d);
        return l;
      });
    }
  };
var Z = { type: 0 },
  v = class extends Qe {
    constructor(e, r, o) {
      super(o);
      this.referencedFields = e;
      this.referencedOuterFields = r;
      this.isSynchronous = o;
    }
    referencedFields;
    referencedOuterFields;
    isSynchronous;
    evaluateSync() {
      let e = this.evaluate(void 0, void 0);
      return Gt(e);
    }
    evaluateAsync() {
      let e = this.evaluate(void 0, void 0);
      return Ce(e);
    }
  };
var Da = { type: 0 },
  Fe = class {
    constructor(t, e) {
      this.when = t;
      this.then = e;
    }
    when;
    then;
    getHash() {
      return h("CaseCondition", this.when, this.then);
    }
  },
  Yt = class i extends v {
    constructor(e, r, o) {
      let n = new p(),
        a = new p(),
        s = !0;
      e && (n.merge(e.referencedFields), a.merge(e.referencedOuterFields), (s &&= e.isSynchronous));
      for (let { when: l, then: u } of r)
        (n.merge(l.referencedFields),
          a.merge(l.referencedOuterFields),
          (s &&= l.isSynchronous),
          n.merge(u.referencedFields),
          a.merge(u.referencedOuterFields),
          (s &&= u.isSynchronous));
      o && (n.merge(o.referencedFields), a.merge(o.referencedOuterFields), (s &&= o.isSynchronous));
      super(n, a, s);
      this.input = e;
      this.conditions = r;
      this.otherwise = o;
    }
    input;
    conditions;
    otherwise;
    definition = { type: "unknown", isNullable: !0 };
    getHash() {
      return h("ScalarCase", this.input, ...this.conditions, this.otherwise);
    }
    optimize(e) {
      this.input?.optimize(e);
      for (let r of this.conditions) (r.when.optimize(e), r.then.optimize(e));
      return (this.otherwise?.optimize(e), new y(0));
    }
    getOptimized() {
      let e = this.input?.getOptimized(),
        r = this.conditions.map((n) => {
          let a = n.when.getOptimized(),
            s = n.then.getOptimized();
          return new Fe(a, s);
        }),
        o = this.otherwise?.getOptimized();
      return new i(e, r, o);
    }
    *evaluate(e, r) {
      let {
        input: o,
        conditions: n,
        otherwise: a,
      } = yield* b({
        input: this.input?.evaluate(e, r) ?? null,
        conditions: _(
          this.conditions.map((s) =>
            b({ when: s.when.evaluate(e, r), then: s.then.evaluate(e, r) })
          )
        ),
        otherwise: this.otherwise?.evaluate(e, r) ?? null,
      });
      if (this.input) {
        for (let { when: s, then: l } of n) if (D.equal(o, s, Da)) return l;
      } else for (let { when: s, then: l } of n) if (j(s)) return l;
      return a;
    }
  };
var Xt = class {
    constructor(t, e, r) {
      this.normalizer = t;
      this.query = e;
      this.locale = r;
    }
    normalizer;
    query;
    locale;
    collectionId = 0;
    indexId = 0;
    fieldId = 0;
    subqueries = [];
    build() {
      let t = new Kt();
      return this.buildQuery(t, this.query);
    }
    buildQuery(t, e) {
      let r = { type: "Select", ...e };
      return this.buildSelect(t, r);
    }
    buildSelect(t, e) {
      let r = this.buildFrom(t, e.from),
        o = r.getRequiredOrdering();
      if (e.where) {
        let u = r.takeNode(),
          c = this.buildExpression(r, e.where),
          d = this.normalizer.newRelationalFilter(u, c);
        r.setNode(d);
      }
      let n = [],
        a = new p(),
        s;
      if (e.orderBy) {
        s = new M();
        for (let u of e.orderBy)
          if (u.type === "Identifier") {
            let c = r.resolveField(u.name, u.collection);
            if (te(c)) continue;
            a.add(c.field);
            let d = new We(c.field, u.direction);
            s.push(d);
          } else {
            let c = this.buildExpression(r, u),
              d = this.fieldId++,
              m = new ve(d, void 0, c.definition, void 0),
              g = new $e(c, m);
            n.push(g);
            let S = new We(m, u.direction);
            s.push(S);
          }
        s.merge(o);
      } else s = o;
      let l = this.buildSelectList(r, e.select, a, n);
      if ((l.setOrdering(s), e.offset)) {
        let u = l.takeNode(),
          c = this.buildExpression(t, e.offset),
          d = this.normalizer.newRelationalOffset(u, c, s);
        l.setNode(d);
      }
      if (e.limit) {
        let u = l.takeNode(),
          c = this.buildExpression(t, e.limit),
          d = this.normalizer.newRelationalLimit(u, c, s);
        l.setNode(d);
      }
      return l;
    }
    buildSelectList(t, e, r, o) {
      let n = t.push(),
        a = new p(r),
        s = [...o];
      for (let c of e)
        if (c.type === "Identifier") {
          let d = t.resolveField(c.name, c.collection);
          if (te(d)) continue;
          (a.add(d.field), n.addField({ ...d, name: c.alias ?? d.name }));
        } else {
          let d = this.buildExpression(t, c);
          f(c.alias, "Subqueries should have an alias");
          let m = this.fieldId++,
            g = c.alias,
            S = new ve(m, g, d.definition, void 0),
            R = new $e(d, S);
          (s.push(R), n.addField({ field: S, name: g }));
        }
      let l = t.takeNode(),
        u = this.normalizer.newRelationalProject(l, s, a);
      return (n.setNode(u), n);
    }
    buildFrom(t, e) {
      switch (e.type) {
        case "Collection":
          return this.buildCollection(t, e);
        case "LeftJoin":
          return this.buildJoin(t, e);
        default:
          L(e, "Unsupported from type");
      }
    }
    buildCollection(t, e) {
      let r = t.push(),
        o = Wt(e.data, this.locale),
        n = e.alias,
        a = this.collectionId++,
        s = new $t(a, n, o);
      for (let [u, c] of Object.entries(o.schema)) {
        let d = this.fieldId++,
          m = new ve(d, u, c, s);
        (r.addField({ field: m, name: u, collectionName: n }), s.addNamedField(u, m));
      }
      {
        let u = { type: "number", isNullable: !1 },
          c = this.fieldId++,
          d = new ve(c, ae, u, s);
        r.addField({ field: d, name: ae, collectionName: n });
        let m = new M(),
          g = new We(d);
        (m.push(g), r.setOrdering(m));
      }
      for (let u of o.indexes) {
        let c = [];
        for (let R of u.fields) {
          let E = this.buildExpression(r, R);
          c.push(E);
        }
        let d;
        u.where && (d = this.buildExpression(r, u.where));
        let m = new M(),
          g = this.indexId++,
          S = new Ut(g, u, s, c, d, m);
        s.indexes.add(S);
      }
      let l = this.normalizer.newRelationalScan(s);
      return (r.setNode(l), r);
    }
    buildJoin(t, e) {
      let r = this.buildFrom(t, e.left),
        o = this.buildFrom(t, e.right),
        n = new M(),
        a = r.getRequiredOrdering();
      n.merge(a);
      let s = o.getRequiredOrdering();
      n.merge(s);
      let l = t.push();
      (l.addFieldsFromScope(r), l.addFieldsFromScope(o), l.setOrdering(n));
      let u = this.buildExpression(l, e.constraint),
        c = r.takeNode(),
        d = o.takeNode(),
        m;
      return (
        e.type === "LeftJoin"
          ? (m = this.normalizer.newRelationalLeftJoin(c, d, u))
          : L(e.type, "Unsupported join type"),
        l.setNode(m),
        l
      );
    }
    buildExpression(t, e) {
      switch (e.type) {
        case "Identifier":
          return this.buildIdentifier(t, e);
        case "LiteralValue":
          return this.buildLiteralValue(e);
        case "FunctionCall":
          return this.buildFunctionCall(t, e);
        case "Case":
          return this.buildCase(t, e);
        case "UnaryOperation":
          return this.buildUnaryOperation(t, e);
        case "BinaryOperation":
          return this.buildBinaryOperation(t, e);
        case "TypeCast":
          return this.buildTypeCast(t, e);
        case "Select":
          throw new Error("Subqueries are only supported inside subquery function calls");
        default:
          L(e, "Unsupported expression");
      }
    }
    buildIdentifier(t, e) {
      let r = t.resolveField(e.name, e.collection);
      if (r) {
        let o = !1;
        for (let n of this.subqueries)
          o
            ? n.referencedOuterFields.add(r.field)
            : ((o = n.inScope.has(r)), o && n.referencedFields.add(r.field));
        return this.normalizer.newScalarVariable(r.field, o);
      }
      return this.normalizer.newScalarConstant(mt, null);
    }
    buildLiteralValue(t) {
      let e = D.parse(t.value);
      return this.normalizer.newScalarConstant(mt, e);
    }
    buildFunctionCall(t, e) {
      let r = (n) => {
          let a = e.arguments[n];
          return (f(a, "Missing argument"), this.buildExpression(t, a));
        },
        o = e.functionName;
      switch (o) {
        case "CONTAINS": {
          let n = r(0),
            a = r(1);
          return this.normalizer.newScalarContains(n, a);
        }
        case "STARTS_WITH": {
          let n = r(0),
            a = r(1);
          return this.normalizer.newScalarStartsWith(n, a);
        }
        case "ENDS_WITH": {
          let n = r(0),
            a = r(1);
          return this.normalizer.newScalarEndsWith(n, a);
        }
        case "LENGTH": {
          let n = r(0);
          return this.normalizer.newScalarLength(n);
        }
        case "INDEX_OF": {
          let n = r(0),
            a = r(1);
          return this.normalizer.newScalarIndexOf(n, a);
        }
        case "ARRAY": {
          let n = e.arguments[0];
          return (
            f(n, "Missing argument"),
            f(n.type === "Select", "Subqueries require a select expression"),
            this.buildSubqueryArray(t, n)
          );
        }
        case "FLAT_ARRAY": {
          let n = e.arguments[0];
          return (
            f(n, "Missing argument"),
            f(n.type === "Select", "Subqueries require a select expression"),
            this.buildSubqueryFlatArray(t, n)
          );
        }
        case "INTERSECT": {
          let n = r(0),
            a = r(1);
          return this.normalizer.newScalarIntersection(n, a);
        }
        default:
          L(o, "Unsupported function name");
      }
    }
    buildSubqueryArray(t, e) {
      try {
        let r = new _t(t);
        this.subqueries.push(r);
        let o = this.buildSelect(t, e),
          n = o.takeNode(),
          a = o.getNamedFields(),
          s = o.getRequiredOrdering(),
          l = r.referencedFields,
          u = r.referencedOuterFields;
        return this.normalizer.newScalarArray(n, a, s, l, u);
      } finally {
        this.subqueries.pop();
      }
    }
    buildSubqueryFlatArray(t, e) {
      try {
        let r = new _t(t);
        this.subqueries.push(r);
        let o = this.buildSelect(t, e),
          n = o.takeNode(),
          a = o.getSingleField(),
          s = o.getRequiredOrdering(),
          l = r.referencedFields,
          u = r.referencedOuterFields;
        return this.normalizer.newScalarFlatArray(n, a, s, l, u);
      } finally {
        this.subqueries.pop();
      }
    }
    buildCase(t, e) {
      let r;
      e.value && (r = this.buildExpression(t, e.value));
      let o = e.conditions.map((a) => {
          let s = this.buildExpression(t, a.when),
            l = this.buildExpression(t, a.then);
          return new Fe(s, l);
        }),
        n;
      return (
        e.else && (n = this.buildExpression(t, e.else)),
        this.normalizer.newScalarCase(r, o, n)
      );
    }
    buildUnaryOperation(t, e) {
      let r = this.buildExpression(t, e.value);
      if (e.operator === "not") return this.normalizer.newScalarNot(r);
      L(e.operator, "Unsupported unary operator");
    }
    buildBinaryOperation(t, e) {
      let r = this.buildExpression(t, e.left),
        o = this.buildExpression(t, e.right);
      switch (e.operator) {
        case "and":
          return this.normalizer.newScalarAnd(r, o);
        case "or":
          return this.normalizer.newScalarOr(r, o);
        case "==":
          return this.normalizer.newScalarEquals(r, o);
        case "!=":
          return this.normalizer.newScalarNotEquals(r, o);
        case "<":
          return this.normalizer.newScalarLessThan(r, o);
        case "<=":
          return this.normalizer.newScalarLessThanOrEqual(r, o);
        case ">":
          return this.normalizer.newScalarGreaterThan(r, o);
        case ">=":
          return this.normalizer.newScalarGreaterThanOrEqual(r, o);
        case "in":
          return this.normalizer.newScalarIn(r, o);
        default:
          L(e.operator, "Unsupported binary operator");
      }
    }
    buildTypeCast(t, e) {
      let r = this.buildExpression(t, e.value);
      switch (e.dataType) {
        case "BOOLEAN": {
          let o = { type: "boolean", isNullable: !0 };
          return this.normalizer.newScalarCast(r, o);
        }
        case "DATE": {
          let o = { type: "date", isNullable: !0 };
          return this.normalizer.newScalarCast(r, o);
        }
        case "NUMBER": {
          let o = { type: "number", isNullable: !0 };
          return this.normalizer.newScalarCast(r, o);
        }
        case "STRING": {
          let o = { type: "string", isNullable: !0 };
          return this.normalizer.newScalarCast(r, o);
        }
        default:
          throw new Error("Unsupported data type");
      }
    }
  },
  _t = class {
    constructor(t) {
      this.inScope = t;
    }
    inScope;
    referencedFields = new p();
    referencedOuterFields = new p();
  };
var Oe = class i extends O {
  constructor(e, r) {
    super(e.isSynchronous && r.isSynchronous);
    this.input = e;
    this.predicate = r;
    this.inputGroup = e.getGroup();
  }
  input;
  predicate;
  inputGroup;
  getHash() {
    return h("RelationalFilter", this.inputGroup.id, this.predicate);
  }
  getOutputFields() {
    return this.inputGroup.relational.outputFields;
  }
  canProvideOrdering() {
    return !0;
  }
  canProvideResolvedFields() {
    return !0;
  }
  getInputRequiredProps(e) {
    let r = new p(e.resolvedFields);
    return (r.merge(this.predicate.referencedFields), new C(e.ordering, r));
  }
  optimize(e, r) {
    let o = this.getInputRequiredProps(r),
      n = e.optimizeGroup(this.inputGroup, o),
      a = this.predicate.optimize(e);
    return new y(0).add(y.max(n, a));
  }
  getOptimized(e) {
    let r = this.getInputRequiredProps(e),
      o = this.inputGroup.getOptimized(r),
      n = this.predicate.getOptimized();
    return new i(o, n);
  }
  *evaluate(e) {
    let r = yield* this.input.evaluate(e),
      o = yield* _(r.tuples.map((n) => this.predicate.evaluate(e, n)));
    return r.filter((n, a) => {
      let s = o[a] ?? null;
      return j(s);
    });
  }
};
var H = class i extends O {
  constructor(e, r) {
    super(!1);
    this.index = e;
    this.query = r;
  }
  index;
  query;
  getHash() {
    return h("RelationalIndexLookup", this.index.id, ...this.query);
  }
  getOutputFields() {
    return this.index.collection.fields;
  }
  canProvideOrdering(e) {
    return e.equals(this.index.ordering);
  }
  canProvideResolvedFields(e) {
    return e.subsetOf(this.index.resolvedFields);
  }
  optimize() {
    let e = this.query.every((r) => r.type === "All");
    return y.estimate(1, e ? 100 * he : 50 * he);
  }
  getOptimized() {
    return new i(this.index, this.query);
  }
  *evaluate() {
    let e = this.index,
      r = e.collection,
      o = this.getOutputFields(),
      n = yield e.data.lookupItems(this.query, fe()),
      a = fe(),
      s = [];
    for (let l of n) {
      let u = k(a);
      (u && (yield u), s.push(z.fromItem(r, l, e.resolvedFields)));
    }
    return new J(o, s);
  }
};
function $(i) {
  let t = { type: "All" };
  return Array.from({ length: i }, () => t);
}
var Jt = class i extends O {
  constructor(e, r) {
    super(!1);
    this.index = e;
    this.values = r;
  }
  index;
  values;
  getHash() {
    return h("RelationalIndexLookupIn", this.index.id, this.values);
  }
  getOutputFields() {
    return this.index.collection.fields;
  }
  canProvideOrdering(e) {
    return e.length === 0;
  }
  canProvideResolvedFields(e) {
    return e.subsetOf(this.index.resolvedFields);
  }
  optimize(e) {
    let r = y.estimate(1, 50 * he),
      o = this.values.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    return new i(this.index, this.values.getOptimized());
  }
  *evaluate(e) {
    let r = this.index,
      o = r.collection,
      n = this.getOutputFields(),
      a = yield* this.values.evaluate(e, void 0);
    if (a?.type !== "array") return new J(n, []);
    let s = a.value.map((m) => {
        let g = $(r.lookupNodes.length);
        return ((g[0] = { type: "Equals", value: m }), r.data.lookupItems(g, fe()));
      }),
      l = yield Promise.all(s),
      u = fe(),
      c = new Set(),
      d = [];
    for (let m of l)
      for (let g of m) {
        if (c.has(g.pointer)) continue;
        c.add(g.pointer);
        let S = k(u);
        (S && (yield S), d.push(z.fromItem(o, g, r.resolvedFields)));
      }
    return new J(n, d);
  }
};
var Zt = class i extends O {
  constructor(e, r) {
    super(e.isSynchronous && r.isSynchronous);
    this.left = e;
    this.right = r;
    ((this.leftGroup = e.getGroup()), (this.rightGroup = r.getGroup()));
  }
  left;
  right;
  leftGroup;
  rightGroup;
  getHash() {
    return h("RelationalIntersection", this.leftGroup.id, this.rightGroup.id);
  }
  getOutputFields() {
    let e = new p(),
      r = this.leftGroup.relational.outputFields,
      o = this.rightGroup.relational.outputFields;
    for (let n of r) o.has(n) && e.add(n);
    return e;
  }
  canProvideOrdering() {
    return !1;
  }
  canProvideResolvedFields() {
    return !0;
  }
  getChildRequiredProps(e) {
    let r = new M();
    return new C(r, e.resolvedFields);
  }
  optimize(e, r) {
    let o = this.getChildRequiredProps(r),
      n = e.optimizeGroup(this.leftGroup, o),
      a = this.getChildRequiredProps(r),
      s = e.optimizeGroup(this.rightGroup, a);
    return y.max(n, s);
  }
  getOptimized(e) {
    let r = this.getChildRequiredProps(e),
      o = this.leftGroup.getOptimized(r),
      n = this.getChildRequiredProps(e),
      a = this.rightGroup.getOptimized(n);
    return new i(o, a);
  }
  *evaluate(e) {
    let { left: r, right: o } = yield* b({
      left: this.left.evaluate(e),
      right: this.right.evaluate(e),
    });
    return r.intersection(o);
  }
};
var Pe = class i extends O {
  constructor(e) {
    super(!1);
    this.collection = e;
  }
  collection;
  getHash() {
    return h("RelationalScan", this.collection.id);
  }
  getOutputFields() {
    return this.collection.fields;
  }
  canProvideOrdering() {
    return !1;
  }
  getScanFields() {
    return this.collection.data.scannedFields
      ? new p(Array.from(this.collection.fields).filter((e) => e.isProvidedByScan()))
      : this.collection.fields;
  }
  canProvideResolvedFields(e) {
    return e.subsetOf(this.getScanFields());
  }
  optimize() {
    return y.estimate(1, 200 * he);
  }
  getOptimized() {
    return new i(this.collection);
  }
  *evaluate() {
    let e = this.collection,
      r = this.getOutputFields(),
      o = this.getScanFields(),
      n = yield e.data.scanItems(fe()),
      a = fe(),
      s = [];
    for (let l of n) {
      let u = k(a);
      (u && (yield u), s.push(z.fromItem(e, l, o)));
    }
    return new J(r, s);
  }
};
var er = class i extends O {
  constructor(e, r) {
    super(e.isSynchronous && r.isSynchronous);
    this.left = e;
    this.right = r;
    ((this.leftGroup = e.getGroup()), (this.rightGroup = r.getGroup()));
  }
  left;
  right;
  leftGroup;
  rightGroup;
  getHash() {
    return h("RelationalUnion", this.leftGroup.id, this.rightGroup.id);
  }
  getOutputFields() {
    let e = new p(),
      r = this.leftGroup.relational.outputFields,
      o = this.rightGroup.relational.outputFields;
    for (let n of r) o.has(n) && e.add(n);
    return e;
  }
  canProvideOrdering() {
    return !1;
  }
  canProvideResolvedFields() {
    return !0;
  }
  getChildRequiredProps(e) {
    let r = new M();
    return new C(r, e.resolvedFields);
  }
  optimize(e, r) {
    let o = this.getChildRequiredProps(r),
      n = e.optimizeGroup(this.leftGroup, o),
      a = this.getChildRequiredProps(r),
      s = e.optimizeGroup(this.rightGroup, a);
    return y.max(n, s);
  }
  getOptimized(e) {
    let r = this.getChildRequiredProps(e),
      o = this.leftGroup.getOptimized(r),
      n = this.getChildRequiredProps(e),
      a = this.rightGroup.getOptimized(n);
    return new i(o, a);
  }
  *evaluate(e) {
    let { left: r, right: o } = yield* b({
      left: this.left.evaluate(e),
      right: this.right.evaluate(e),
    });
    return r.union(o);
  }
};
var Ve = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarAnd", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: j(o) && j(n) };
  }
};
var V = class extends v {
  constructor(e, r) {
    let o = new p(),
      n = new p();
    super(o, n, !0);
    this.definition = e;
    this.value = r;
  }
  definition;
  value;
  getHash() {
    return h("ScalarConstant", this.definition, this.value);
  }
  optimize() {
    return new y(0);
  }
  getOptimized() {
    return this;
  }
  *evaluate() {
    return this.value;
  }
};
var wa = { type: 0 },
  Ue = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.source = e;
      this.target = r;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return h("ScalarContains", this.source, this.target);
    }
    optimize(e) {
      let r = this.source.optimize(e),
        o = this.target.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.source.getOptimized(),
        r = this.target.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { source: o, target: n } = yield* b({
        source: this.source.evaluate(e, r),
        target: this.target.evaluate(e, r),
      });
      return { type: "boolean", value: D.contains(o, n, wa) };
    }
  };
var xa = { type: 0 },
  Ke = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.source = e;
      this.target = r;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return h("ScalarEndsWith", this.source, this.target);
    }
    optimize(e) {
      let r = this.source.optimize(e),
        o = this.target.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.source.getOptimized(),
        r = this.target.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { source: o, target: n } = yield* b({
        source: this.source.evaluate(e, r),
        target: this.target.evaluate(e, r),
      });
      return { type: "boolean", value: D.endsWith(o, n, xa) };
    }
  };
var ye = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarEquals", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: D.equal(o, n, Z) };
  }
};
var Ee = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarGreaterThan", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: D.greaterThan(o, n, Z) };
  }
};
var Te = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarGreaterThanOrEqual", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: D.greaterThanOrEqual(o, n, Z) };
  }
};
var Ca = { type: 0 },
  Ye = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.left = e;
      this.right = r;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return h("ScalarIn", this.left, this.right);
    }
    optimize(e) {
      let r = this.left.optimize(e),
        o = this.right.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.left.getOptimized(),
        r = this.right.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { left: o, right: n } = yield* b({
        left: this.left.evaluate(e, r),
        right: this.right.evaluate(e, r),
      });
      return { type: "boolean", value: D.in(o, n, Ca) };
    }
  };
var Ie = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarLessThan", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: D.lessThan(o, n, Z) };
  }
};
var Ne = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarLessThanOrEqual", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: D.lessThanOrEqual(o, n, Z) };
  }
};
var ze = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarNotEquals", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: !D.equal(o, n, Z) };
  }
};
var ke = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarOr", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
      left: this.left.evaluate(e, r),
      right: this.right.evaluate(e, r),
    });
    return { type: "boolean", value: j(o) || j(n) };
  }
};
var Fa = { type: 0 },
  Xe = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.source = e;
      this.target = r;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return h("ScalarStartsWith", this.source, this.target);
    }
    optimize(e) {
      let r = this.source.optimize(e),
        o = this.target.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.source.getOptimized(),
        r = this.target.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { source: o, target: n } = yield* b({
        source: this.source.evaluate(e, r),
        target: this.target.evaluate(e, r),
      });
      return { type: "boolean", value: D.startsWith(o, n, Fa) };
    }
  };
var tr = class {
  constructor(t) {
    this.normalizer = t;
    this.memo = t.memo;
  }
  normalizer;
  memo;
  explore(t) {
    let e = t.getGroup();
    if (t instanceof Oe) {
      if (t.predicate instanceof Ve) {
        let r = this.normalizer.newRelationalFilter(t.input, t.predicate.left),
          o = this.normalizer.newRelationalFilter(t.input, t.predicate.right),
          n = new Zt(r, o);
        this.memo.addRelational(n, e);
      }
      if (t.predicate instanceof ke) {
        let r = this.normalizer.newRelationalFilter(t.input, t.predicate.left),
          o = this.normalizer.newRelationalFilter(t.input, t.predicate.right),
          n = new er(r, o);
        this.memo.addRelational(n, e);
      }
    }
    if (t instanceof Pe)
      for (let r of t.collection.indexes) {
        if (r.constraint) continue;
        let o = $(r.lookupNodes.length),
          n = new H(r, o);
        this.memo.addRelational(n, e);
      }
    if (t instanceof Oe) {
      for (let r of t.inputGroup.nodes)
        if (r instanceof Pe)
          for (let o of r.collection.indexes) {
            if (
              t.predicate instanceof ye &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("Equals")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "Equals", value: t.predicate.right.value };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ye &&
              !o.constraint &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right.referencedFields.size === 0 &&
              o.data.supportedLookupTypes.includes("Equals")
            ) {
              let n = new Jt(o, t.predicate.right);
              this.memo.addRelational(n, e);
            }
            if (
              t.predicate instanceof ze &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("NotEquals")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "NotEquals", value: t.predicate.right.value };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ie &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("LessThan")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "LessThan", value: t.predicate.right.value, inclusive: !1 };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ne &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("LessThan")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "LessThan", value: t.predicate.right.value, inclusive: !0 };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ee &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("GreaterThan")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "GreaterThan", value: t.predicate.right.value, inclusive: !1 };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Te &&
              t.predicate.left === o.lookupNodes[0] &&
              t.predicate.right instanceof V &&
              o.data.supportedLookupTypes.includes("GreaterThan")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "GreaterThan", value: t.predicate.right.value, inclusive: !0 };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ue &&
              t.predicate.source === o.lookupNodes[0] &&
              t.predicate.target instanceof V &&
              o.data.supportedLookupTypes.includes("Contains")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "Contains", value: t.predicate.target.value };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Xe &&
              t.predicate.source === o.lookupNodes[0] &&
              t.predicate.target instanceof V &&
              o.data.supportedLookupTypes.includes("StartsWith")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "StartsWith", value: t.predicate.target.value };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
            if (
              t.predicate instanceof Ke &&
              t.predicate.source === o.lookupNodes[0] &&
              t.predicate.target instanceof V &&
              o.data.supportedLookupTypes.includes("EndsWith")
            ) {
              let n = $(o.lookupNodes.length);
              n[0] = { type: "EndsWith", value: t.predicate.target.value };
              let a = new H(o, n);
              this.memo.addRelational(a, e);
            }
          }
    }
  }
};
var rr = class {
    constructor(t, e) {
      this.id = t;
      this.relational = e;
    }
    id;
    relational;
    nodes = [];
    winners = new Map();
    addNode(t) {
      (this.nodes.push(t), t.setGroup(this));
    }
    getWinner(t) {
      let e = t.getHash(),
        r = this.winners.get(e);
      if (r) return r;
      let o = new Jr();
      return (this.winners.set(e, o), o);
    }
    getOptimized(t) {
      let e = this.getWinner(t);
      f(e.node, "Group not optimized");
      let r = e.node.getOptimized(t);
      return (r.setGroup(this), r);
    }
  },
  Jr = class {
    node;
    cost = new y(1 / 0);
    nodes = [];
    update(t, e) {
      (this.nodes.push(t), y.compare(e, this.cost) < 0 && ((this.node = t), (this.cost = e)));
    }
  };
var ir = class {
  constructor(t) {
    this.outputFields = t;
  }
  outputFields;
  isCompatible(t) {
    return this.outputFields.equals(t.outputFields);
  }
};
var or = class {
  nodes = new Map();
  groups = [];
  addGroup(t) {
    let e = this.groups.length,
      r = new rr(e, t);
    return (this.groups.push(r), r);
  }
  addRelational(t, e) {
    let r = t.getHash(),
      o = this.nodes.get(r);
    if (o) return o;
    this.nodes.set(r, t);
    let n = t.getOutputFields(),
      a = new ir(n);
    return (
      (e ??= this.addGroup(a)),
      e.addNode(t),
      f(a.isCompatible(e.relational), "Group has inconsistent relational props"),
      t
    );
  }
  addScalar(t) {
    let e = t.getHash(),
      r = this.nodes.get(e);
    return r || (this.nodes.set(e, t), t);
  }
};
var yt = class i extends O {
  constructor(e, r, o) {
    super(e.isSynchronous && r.isSynchronous && o.isSynchronous);
    this.left = e;
    this.right = r;
    this.constraint = o;
    ((this.leftGroup = e.getGroup()), (this.rightGroup = r.getGroup()));
  }
  left;
  right;
  constraint;
  leftGroup;
  rightGroup;
  getHash() {
    return h("RelationalLeftJoin", this.leftGroup.id, this.rightGroup.id, this.constraint);
  }
  getOutputFields() {
    let e = new p();
    return (
      e.merge(this.leftGroup.relational.outputFields),
      e.merge(this.rightGroup.relational.outputFields),
      e
    );
  }
  canProvideOrdering() {
    return !1;
  }
  canProvideResolvedFields() {
    return !0;
  }
  getChildRequiredProps(e, r) {
    let o = new p(),
      n = e.relational.outputFields;
    for (let s of r.resolvedFields) n.has(s) && o.add(s);
    for (let s of this.constraint.referencedFields) n.has(s) && o.add(s);
    let a = new M();
    return new C(a, o);
  }
  optimize(e, r) {
    let o = this.getChildRequiredProps(this.leftGroup, r),
      n = e.optimizeGroup(this.leftGroup, o),
      a = this.getChildRequiredProps(this.rightGroup, r),
      s = e.optimizeGroup(this.rightGroup, a),
      l = this.constraint.optimize(e);
    return y.max(y.max(n, s), l);
  }
  getOptimized(e) {
    let r = this.getChildRequiredProps(this.leftGroup, e),
      o = this.leftGroup.getOptimized(r),
      n = this.getChildRequiredProps(this.rightGroup, e),
      a = this.rightGroup.getOptimized(n),
      s = this.constraint.getOptimized();
    return new i(o, a, s);
  }
  *evaluateScalarEquals(e, r, o, n, a) {
    let s = new Map();
    for (let c of r.tuples) {
      let d = yield* n.evaluate(a, c),
        m = JSON.stringify(d?.value ?? null),
        g = s.get(m) ?? [];
      (g.push(c), s.set(m, g));
    }
    let l = this.getOutputFields(),
      u = new J(l);
    for (let c of e.tuples) {
      let d = yield* o.evaluate(a, c),
        m = JSON.stringify(d?.value ?? null),
        g = s.get(m) ?? [];
      if (g.length === 0) u.push(c);
      else
        for (let S of g) {
          let R = new z();
          (R.merge(c), R.merge(S), u.push(R));
        }
    }
    return u;
  }
  *evaluate(e) {
    let { left: r, right: o } = yield* b({
      left: this.left.evaluate(e),
      right: this.right.evaluate(e),
    });
    if (this.constraint instanceof ye) {
      if (
        this.constraint.left.referencedFields.subsetOf(this.leftGroup.relational.outputFields) &&
        this.constraint.right.referencedFields.subsetOf(this.rightGroup.relational.outputFields)
      )
        return yield* this.evaluateScalarEquals(
          r,
          o,
          this.constraint.left,
          this.constraint.right,
          e
        );
      if (
        this.constraint.right.referencedFields.subsetOf(this.leftGroup.relational.outputFields) &&
        this.constraint.left.referencedFields.subsetOf(this.rightGroup.relational.outputFields)
      )
        return yield* this.evaluateScalarEquals(
          r,
          o,
          this.constraint.right,
          this.constraint.left,
          e
        );
    }
    let n = this.getOutputFields(),
      a = new J(n);
    for (let s of r.tuples) {
      let l = !1;
      for (let u of o.tuples) {
        let c = new z();
        (c.merge(s), c.merge(u));
        let d = yield* this.constraint.evaluate(e, c);
        j(d) && (a.push(c), (l = !0));
      }
      l || a.push(s);
    }
    return a;
  }
};
var nr = class i extends O {
  constructor(e, r, o) {
    super(e.isSynchronous && r.isSynchronous);
    this.input = e;
    this.limit = r;
    this.ordering = o;
    this.inputGroup = e.getGroup();
  }
  input;
  limit;
  ordering;
  inputGroup;
  getHash() {
    return h("RelationalLimit", this.inputGroup.id, this.limit);
  }
  getOutputFields() {
    return this.inputGroup.relational.outputFields;
  }
  canProvideOrdering(e) {
    return e.equals(this.ordering);
  }
  canProvideResolvedFields(e) {
    return Array.from(e).every((r) => r.isProvidedByScan());
  }
  getInputRequiredProps(e) {
    let r = new p(e.resolvedFields);
    return (r.merge(this.limit.referencedFields), new C(this.ordering, r));
  }
  optimize(e, r) {
    let o = this.getInputRequiredProps(r),
      n = e.optimizeGroup(this.inputGroup, o),
      a = this.limit.optimize(e);
    return new y(0).add(y.max(n, a));
  }
  getOptimized(e) {
    let r = this.getInputRequiredProps(e),
      o = this.inputGroup.getOptimized(r),
      n = this.limit.getOptimized();
    return new i(o, n, this.ordering);
  }
  *evaluate(e) {
    let { input: r, limit: o } = yield* b({
        input: this.input.evaluate(e),
        limit: this.limit.evaluate(e, void 0),
      }),
      n = Ht(o) ?? 1 / 0;
    return n === 1 / 0 ? r : r.slice(0, n);
  }
};
var ar = class i extends O {
  constructor(e, r, o) {
    super(e.isSynchronous && r.isSynchronous);
    this.input = e;
    this.offset = r;
    this.ordering = o;
    this.inputGroup = e.getGroup();
  }
  input;
  offset;
  ordering;
  inputGroup;
  getHash() {
    return h("RelationalOffset", this.inputGroup.id, this.offset);
  }
  getOutputFields() {
    return this.inputGroup.relational.outputFields;
  }
  canProvideOrdering(e) {
    return e.equals(this.ordering);
  }
  canProvideResolvedFields() {
    return !0;
  }
  getInputRequiredProps(e) {
    let r = new p(e.resolvedFields);
    return (r.merge(this.offset.referencedFields), new C(this.ordering, r));
  }
  optimize(e, r) {
    let o = this.getInputRequiredProps(r),
      n = e.optimizeGroup(this.inputGroup, o),
      a = this.offset.optimize(e);
    return new y(0).add(y.max(n, a));
  }
  getOptimized(e) {
    let r = this.getInputRequiredProps(e),
      o = this.inputGroup.getOptimized(r),
      n = this.offset.getOptimized();
    return new i(o, n, this.ordering);
  }
  *evaluate(e) {
    let { input: r, offset: o } = yield* b({
        input: this.input.evaluate(e),
        offset: this.offset.evaluate(e, void 0),
      }),
      n = Ht(o) ?? 0;
    return n === 0 ? r : r.slice(n);
  }
};
var sr = class i extends v {
  constructor(e, r, o, n, a) {
    super(n, a, e.isSynchronous);
    this.input = e;
    this.namedFields = r;
    this.ordering = o;
    this.referencedFields = n;
    this.referencedOuterFields = a;
    this.inputGroup = e.getGroup();
    let s = {},
      l = Object.entries(r);
    for (let [u, c] of l) s[u] = c.definition;
    this.definition = {
      type: "array",
      isNullable: !1,
      definition: { type: "object", isNullable: !1, definitions: s },
    };
  }
  input;
  namedFields;
  ordering;
  referencedFields;
  referencedOuterFields;
  inputGroup;
  definition;
  getHash() {
    let e = {},
      r = Object.entries(this.namedFields);
    for (let [o, n] of r) e[o] = n.id;
    return h(
      "ScalarArray",
      this.inputGroup.id,
      e,
      this.ordering,
      this.referencedFields,
      this.referencedOuterFields
    );
  }
  getInputRequiredProps() {
    let e = new p(),
      r = Object.values(this.namedFields);
    for (let o of r) te(o.collection) || e.add(o);
    return new C(this.ordering, e);
  }
  optimize(e) {
    let r = this.getInputRequiredProps(),
      o = e.optimizeGroup(this.inputGroup, r);
    return new y(0).add(o);
  }
  getOptimized() {
    let e = this.getInputRequiredProps(),
      r = this.inputGroup.getOptimized(e);
    return new i(
      r,
      this.namedFields,
      this.ordering,
      this.referencedFields,
      this.referencedOuterFields
    );
  }
  *evaluate(e, r) {
    let o = new z();
    (e && o.merge(e), r && o.merge(r));
    let n = yield* this.input.evaluate(o),
      a = Object.entries(this.namedFields);
    return {
      type: "array",
      value: n.tuples.map((s) => {
        let l = {};
        for (let [u, c] of a) l[u] = s.getValue(c);
        return { type: "object", value: l };
      }),
    };
  }
};
var lr = class i extends v {
  constructor(e, r) {
    super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
    this.input = e;
    this.definition = r;
    f(r.isNullable, "Unsupported non-nullable cast");
  }
  input;
  definition;
  getHash() {
    return h("ScalarCast", this.input, this.definition);
  }
  optimize(e) {
    return this.input.optimize(e);
  }
  getOptimized() {
    let e = this.input.getOptimized();
    return new i(e, this.definition);
  }
  *evaluate(e, r) {
    let o = yield* this.input.evaluate(e, r);
    return D.cast(o, this.definition);
  }
};
var ur = class i extends v {
  constructor(e, r, o, n, a) {
    super(n, a, e.isSynchronous);
    this.input = e;
    this.field = r;
    this.ordering = o;
    this.referencedFields = n;
    this.referencedOuterFields = a;
    ((this.inputGroup = e.getGroup()),
      (this.definition = { type: "array", isNullable: !1, definition: r.definition }));
  }
  input;
  field;
  ordering;
  referencedFields;
  referencedOuterFields;
  inputGroup;
  definition;
  getHash() {
    return h(
      "ScalarFlatArray",
      this.inputGroup.id,
      this.field.id,
      this.ordering,
      this.referencedFields,
      this.referencedOuterFields
    );
  }
  getInputRequiredProps() {
    let e = new p();
    return (te(this.field.collection) || e.add(this.field), new C(this.ordering, e));
  }
  optimize(e) {
    let r = this.getInputRequiredProps(),
      o = e.optimizeGroup(this.inputGroup, r);
    return new y(0).add(o);
  }
  getOptimized() {
    let e = this.getInputRequiredProps(),
      r = this.inputGroup.getOptimized(e);
    return new i(r, this.field, this.ordering, this.referencedFields, this.referencedOuterFields);
  }
  *evaluate(e, r) {
    let o = new z();
    (e && o.merge(e), r && o.merge(r));
    let n = yield* this.input.evaluate(o);
    return { type: "array", value: n.tuples.map((a) => a.getValue(this.field)) };
  }
};
var Oa = { type: 1 },
  cr = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.source = e;
      this.target = r;
    }
    source;
    target;
    definition = { type: "number", isNullable: !1 };
    getHash() {
      return h("ScalarIndexOf", this.source, this.target);
    }
    optimize(e) {
      let r = this.source.optimize(e),
        o = this.target.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.source.getOptimized(),
        r = this.target.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { source: o, target: n } = yield* b({
        source: this.source.evaluate(e, r),
        target: this.target.evaluate(e, r),
      });
      return { type: "number", value: D.indexOf(o, n, Oa) };
    }
  };
var dr = class i extends v {
  constructor(e, r) {
    let o = new p();
    (o.merge(e.referencedFields), o.merge(r.referencedFields));
    let n = new p();
    (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
    let a = e.isSynchronous && r.isSynchronous;
    super(o, n, a);
    this.left = e;
    this.right = r;
  }
  left;
  right;
  definition = { type: "array", definition: { type: "string", isNullable: !1 }, isNullable: !1 };
  getHash() {
    return h("ScalarIntersection", this.left, this.right);
  }
  optimize(e) {
    let r = this.left.optimize(e),
      o = this.right.optimize(e);
    return y.max(r, o);
  }
  getOptimized() {
    let e = this.left.getOptimized(),
      r = this.right.getOptimized();
    return new i(e, r);
  }
  *evaluate(e, r) {
    let { left: o, right: n } = yield* b({
        left: this.left.evaluate(e, r),
        right: this.right.evaluate(e, r),
      }),
      a = Uo(o),
      s = Uo(n),
      l = [],
      u = a.size < s.size ? a : s,
      c = u === a ? s : a;
    for (let d of u) c.has(d) && l.push({ type: "string", value: d });
    return { type: "array", value: l };
  }
};
function Uo(i) {
  let t = new Set();
  if (!i) return t;
  se(i.type === "array", () => `ScalarIntersection expects an array, got: ${i.type}`);
  for (let e of i.value)
    e &&
      (se(
        e.type === "string",
        () => `ScalarIntersection expects an array of strings, got an array with: ${e.type}`
      ),
      t.add(e.value));
  return t;
}
var pr = class i extends v {
  constructor(e) {
    super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
    this.input = e;
  }
  input;
  definition = { type: "number", isNullable: !1 };
  getHash() {
    return h("ScalarLength", this.input);
  }
  optimize(e) {
    return this.input.optimize(e);
  }
  getOptimized() {
    let e = this.input.getOptimized();
    return new i(e);
  }
  *evaluate(e, r) {
    let o = yield* this.input.evaluate(e, r);
    return { type: "number", value: D.length(o) };
  }
};
var gt = class i extends v {
  constructor(e) {
    super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
    this.input = e;
  }
  input;
  definition = { type: "boolean", isNullable: !1 };
  getHash() {
    return h("ScalarNot", this.input);
  }
  optimize(e) {
    return this.input.optimize(e);
  }
  getOptimized() {
    let e = this.input.getOptimized();
    return new i(e);
  }
  *evaluate(e, r) {
    let o = yield* this.input.evaluate(e, r);
    return { type: "boolean", value: !j(o) };
  }
};
var Pa = { type: 0 },
  mr = class i extends v {
    constructor(e, r) {
      let o = new p();
      (o.merge(e.referencedFields), o.merge(r.referencedFields));
      let n = new p();
      (n.merge(e.referencedOuterFields), n.merge(r.referencedOuterFields));
      let a = e.isSynchronous && r.isSynchronous;
      super(o, n, a);
      this.left = e;
      this.right = r;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return h("ScalarNotIn", this.left, this.right);
    }
    optimize(e) {
      let r = this.left.optimize(e),
        o = this.right.optimize(e);
      return y.max(r, o);
    }
    getOptimized() {
      let e = this.left.getOptimized(),
        r = this.right.getOptimized();
      return new i(e, r);
    }
    *evaluate(e, r) {
      let { left: o, right: n } = yield* b({
        left: this.left.evaluate(e, r),
        right: this.right.evaluate(e, r),
      });
      return { type: "boolean", value: !D.in(o, n, Pa) };
    }
  };
var A = class extends v {
  constructor(e, r) {
    f(e.name !== ae, "Invalid field name");
    let o = new p(),
      n = new p();
    r ? n.add(e) : o.add(e);
    super(o, n, !0);
    this.field = e;
    this.isOuterField = r;
    this.definition = e.definition;
  }
  field;
  isOuterField;
  definition;
  getHash() {
    return h("ScalarVariable", this.field.id, this.isOuterField);
  }
  optimize() {
    return new y(0);
  }
  getOptimized() {
    return this;
  }
  *evaluate(e, r) {
    return this.isOuterField
      ? (f(e, "Context must exist"), e.getValue(this.field))
      : (f(r, "Tuple must exist"), r.getValue(this.field));
  }
};
var fr = class {
  constructor(t) {
    this.memo = t;
  }
  memo;
  finishRelational(t) {
    return this.memo.addRelational(t);
  }
  newRelationalScan(t) {
    let e = new Pe(t);
    return this.finishRelational(e);
  }
  newRelationalIndexLookup(t, e) {
    let r = new H(t, e);
    return this.finishRelational(r);
  }
  newRelationalLeftJoin(t, e, r) {
    let o = new yt(t, e, r);
    return this.finishRelational(o);
  }
  newRelationalRightJoin(t, e, r) {
    return this.newRelationalLeftJoin(e, t, r);
  }
  newRelationalFilter(t, e) {
    if (e instanceof V && e.value?.type === "boolean" && e.value.value === !0) return t;
    if (t instanceof yt && e.referencedFields.subsetOf(t.leftGroup.relational.outputFields)) {
      let o = this.newRelationalFilter(t.left, e);
      return this.newRelationalLeftJoin(o, t.right, t.constraint);
    }
    let r = new Oe(t, e);
    return this.finishRelational(r);
  }
  newRelationalProject(t, e, r) {
    let o = new ht(t, e, r);
    return this.finishRelational(o);
  }
  newRelationalLimit(t, e, r) {
    if (
      t instanceof ht &&
      e.referencedFields.subsetOf(t.inputGroup.relational.outputFields) &&
      r.providedByFields(t.inputGroup.relational.outputFields)
    ) {
      let n = this.newRelationalLimit(t.input, e, r);
      return this.newRelationalProject(n, t.projections, t.passthrough);
    }
    let o = new nr(t, e, r);
    return this.finishRelational(o);
  }
  newRelationalOffset(t, e, r) {
    let o = new ar(t, e, r);
    return this.finishRelational(o);
  }
  finishScalar(t) {
    if (
      !(t instanceof V) &&
      t.isSynchronous &&
      t.referencedFields.size === 0 &&
      t.referencedOuterFields.size === 0
    ) {
      let r = t.evaluateSync();
      return this.newScalarConstant(t.definition, r);
    }
    return this.memo.addScalar(t);
  }
  removeUnknown(t, e) {
    if (t.definition.type !== "unknown" || e.type === "unknown") return t;
    let r = { ...e, isNullable: !0 };
    return this.newScalarCast(t, r);
  }
  newScalarVariable(t, e) {
    let r = new A(t, e);
    return this.finishScalar(r);
  }
  newScalarConstant(t, e) {
    let r = new V(t, e);
    return this.finishScalar(r);
  }
  newScalarNot(t) {
    if (t instanceof gt) {
      if (t.input.definition.type === "boolean") return t.input;
      let r = { type: "boolean", isNullable: !0 };
      return this.newScalarCast(t.input, r);
    }
    if (t instanceof ye) return this.newScalarNotEquals(t.left, t.right);
    if (t instanceof ze) return this.newScalarEquals(t.left, t.right);
    if (t instanceof Ie) return this.newScalarGreaterThanOrEqual(t.left, t.right);
    if (t instanceof Ne) return this.newScalarGreaterThan(t.left, t.right);
    if (t instanceof Ee) return this.newScalarLessThanOrEqual(t.left, t.right);
    if (t instanceof Te) return this.newScalarLessThan(t.left, t.right);
    if (t instanceof Ve) {
      let r = this.newScalarNot(t.left),
        o = this.newScalarNot(t.right);
      return this.newScalarOr(r, o);
    }
    if (t instanceof ke) {
      let r = this.newScalarNot(t.left),
        o = this.newScalarNot(t.right);
      return this.newScalarAnd(r, o);
    }
    let e = new gt(t);
    return this.finishScalar(e);
  }
  newScalarAnd(t, e) {
    if (e instanceof V && e.value?.type === "boolean" && e.value.value === !0) return t;
    if (
      (t instanceof V && t.value?.type === "boolean" && t.value.value === !0) ||
      (e instanceof V && e.value?.type === "boolean" && e.value.value === !1)
    )
      return e;
    if (t instanceof V && t.value?.type === "boolean" && t.value.value === !1) return t;
    let r = new Ve(t, e);
    return this.finishScalar(r);
  }
  newScalarOr(t, e) {
    if (e instanceof V && e.value?.type === "boolean" && e.value.value === !0) return e;
    if (
      (t instanceof V && t.value?.type === "boolean" && t.value.value === !0) ||
      (e instanceof V && e.value?.type === "boolean" && e.value.value === !1)
    )
      return t;
    if (t instanceof V && t.value?.type === "boolean" && t.value.value === !1) return e;
    let r = new ke(t, e);
    return this.finishScalar(r);
  }
  newScalarEquals(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarEquals(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new ye(t, e);
    return this.finishScalar(n);
  }
  newScalarNotEquals(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarNotEquals(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new ze(t, e);
    return this.finishScalar(n);
  }
  newScalarLessThan(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarGreaterThan(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new Ie(t, e);
    return this.finishScalar(n);
  }
  newScalarLessThanOrEqual(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarGreaterThanOrEqual(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new Ne(t, e);
    return this.finishScalar(n);
  }
  newScalarGreaterThan(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarLessThan(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new Ee(t, e);
    return this.finishScalar(n);
  }
  newScalarGreaterThanOrEqual(t, e) {
    let r = t instanceof A;
    if (e instanceof A && !r) return this.newScalarLessThanOrEqual(e, t);
    ((t = this.removeUnknown(t, e.definition)), (e = this.removeUnknown(e, t.definition)));
    let n = new Te(t, e);
    return this.finishScalar(n);
  }
  newScalarIn(t, e) {
    e.definition.type === "array" && (t = this.removeUnknown(t, e.definition.definition));
    let r = { type: "array", isNullable: !0, definition: t.definition };
    e = this.removeUnknown(e, r);
    let o = new Ye(t, e);
    return this.finishScalar(o);
  }
  newScalarNotIn(t, e) {
    e.definition.type === "array" && (t = this.removeUnknown(t, e.definition.definition));
    let r = { type: "array", isNullable: !0, definition: t.definition };
    e = this.removeUnknown(e, r);
    let o = new mr(t, e);
    return this.finishScalar(o);
  }
  newScalarCase(t, e, r) {
    if (t) {
      let n = [];
      for (let { when: a, then: s } of e) {
        let l = this.removeUnknown(a, t.definition),
          u = new Fe(l, s);
        n.push(u);
      }
      e = n;
    }
    let o = new Yt(t, e, r);
    return this.finishScalar(o);
  }
  newScalarContains(t, e) {
    let r = new Ue(t, e);
    return this.finishScalar(r);
  }
  newScalarStartsWith(t, e) {
    let r = new Xe(t, e);
    return this.finishScalar(r);
  }
  newScalarEndsWith(t, e) {
    let r = new Ke(t, e);
    return this.finishScalar(r);
  }
  newScalarLength(t) {
    let e = new pr(t);
    return this.finishScalar(e);
  }
  newScalarIndexOf(t, e) {
    let r = new cr(t, e);
    return this.finishScalar(r);
  }
  newScalarArray(t, e, r, o, n) {
    let a = new sr(t, e, r, o, n);
    return this.finishScalar(a);
  }
  newScalarFlatArray(t, e, r, o, n) {
    let a = new ur(t, e, r, o, n);
    return this.finishScalar(a);
  }
  newScalarIntersection(t, e) {
    let r = new dr(t, e);
    return this.finishScalar(r);
  }
  newScalarCast(t, e) {
    if (t.definition.type === e.type) return t;
    let r = new lr(t, e);
    return this.finishScalar(r);
  }
};
var _e = class extends O {};
var hr = class i extends _e {
  constructor(e, r, o) {
    super(!1);
    this.input = e;
    this.fields = r;
    this.resolver = o;
    this.inputGroup = e.getGroup();
  }
  input;
  fields;
  resolver;
  inputGroup;
  getHash() {
    return h("EnforcerResolve", this.inputGroup.id, this.fields);
  }
  getOutputFields() {
    return this.inputGroup.relational.outputFields;
  }
  canProvideOrdering() {
    return !0;
  }
  canProvideResolvedFields(e) {
    return e.subsetOf(this.fields);
  }
  getInputRequiredProps(e) {
    let r = new p();
    return new C(e.ordering, r);
  }
  optimize(e, r) {
    let o = this.getInputRequiredProps(r),
      n = e.optimizeGroup(this.inputGroup, o);
    return y.estimate(0, 100 * he).add(n);
  }
  getOptimized(e) {
    let r = this.getInputRequiredProps(e),
      o = this.inputGroup.getOptimized(r);
    return new i(o, this.fields, this.resolver);
  }
  *evaluate(e) {
    let r = yield* this.input.evaluate(e);
    f(this.fields.subsetOf(r.fields), "Fields can't be resolved");
    let o = new Map();
    for (let a of this.fields) {
      f(a.collection, "Collection required to resolve field");
      let s = o.get(a.collection);
      (s || ((s = new p()), o.set(a.collection, s)), s.add(a));
    }
    for (let a of r.tuples)
      for (let s of this.fields) {
        let l = a.getValue(s);
        Zr(l, this.resolver);
      }
    let n = yield Promise.all(
      Array.from(o).map(async ([a, s]) => {
        let l = [];
        for (let c of r.tuples) {
          let d = c.getPointer(a);
          d && l.push(d);
        }
        let u = await a.data.resolveItems(l, this.resolver.priority);
        return (
          f(u.length === l.length, "Invalid number of items"),
          { collection: a, fields: s, items: u, nextItemIndex: 0 }
        );
      })
    );
    return r.map(r.fields, (a) => {
      let s = new z();
      s.merge(a);
      for (let l of n) {
        let { collection: u, fields: c, items: d } = l,
          m = a.getPointer(u);
        if (!m) continue;
        let g = d[l.nextItemIndex++];
        (f(g, "Item not found"), f(g.pointer === m, "Pointer mismatch"));
        for (let S of c) {
          let R = S.getValue(g);
          s.addValue(S, R);
        }
      }
      return s;
    });
  }
};
function Zr(i, t) {
  switch (i?.type) {
    case "array":
      for (let e of i.value) Zr(e, t);
      return;
    case "object":
      for (let e in i.value) Zr(i.value[e], t);
      return;
    case "richtext":
      t.preloadRichTextValue(i);
      return;
    case "vectorsetitem":
      t.preloadVectorSetItemValue(i);
      return;
  }
}
var ei = { type: 0 },
  yr = class i extends _e {
    constructor(e, r) {
      super(e.isSynchronous);
      this.input = e;
      this.ordering = r;
      this.inputGroup = e.getGroup();
    }
    input;
    ordering;
    inputGroup;
    getHash() {
      return h("EnforcerSort", this.inputGroup.id, this.ordering);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e) {
      return e.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e) {
      let r = new p(e.resolvedFields);
      for (let { field: n } of this.ordering.fields)
        n.name !== ae && (te(n.collection) || r.add(n));
      let o = new M();
      return new C(o, r);
    }
    optimize(e, r) {
      let o = this.getInputRequiredProps(r),
        n = e.optimizeGroup(this.inputGroup, o);
      return new y(0).add(n);
    }
    getOptimized(e) {
      let r = this.getInputRequiredProps(e),
        o = this.inputGroup.getOptimized(r);
      return new i(o, this.ordering);
    }
    *evaluate(e) {
      return (yield* this.input.evaluate(e)).sort((o, n) => {
        for (let { field: a, direction: s } of this.ordering.fields) {
          let l = s === "asc";
          if (a.name === ae) {
            let d = a.collection;
            f(d, "Collection required for sorting");
            let m = o.getPointer(d);
            f(m, "Pointer required for sorting");
            let g = { pointer: m, data: {} },
              S = n.getPointer(d);
            f(S, "Pointer required for sorting");
            let R = { pointer: S, data: {} },
              E = d.data.compareItems(g, R);
            return l ? E : -E;
          }
          let u = o.getValue(a),
            c = n.getValue(a);
          if (!D.equal(u, c, ei)) {
            if (K(u) || D.lessThan(u, c, ei)) return l ? -1 : 1;
            if (K(c) || D.greaterThan(u, c, ei)) return l ? 1 : -1;
            throw new Error("Invalid comparison");
          }
        }
        return 0;
      });
    }
  };
var Ig = { type: 1 };
var gr = class {
  constructor(t, e, r) {
    this.query = t;
    this.locale = e;
    this.resolver = r;
  }
  query;
  locale;
  resolver;
  memo = new or();
  normalizer = new fr(this.memo);
  explorer = new tr(this.normalizer);
  optimize(t) {
    let r = new Xt(this.normalizer, this.query, this.locale).build(),
      o = k(t);
    return o ? o.then(() => this.optimizeBuiltQuery(r)) : this.optimizeBuiltQuery(r);
  }
  optimizeBuiltQuery(t) {
    let r = t.takeNode().getGroup(),
      o = t.getRequiredProps();
    this.optimizeGroup(r, o);
    let n = r.getOptimized(o),
      a = t.getNamedFields();
    return [n, a];
  }
  optimizeGroup(t, e) {
    let r = t.getWinner(e);
    if (r.node) return r.cost;
    let o = t.nodes[0];
    (f(o, "Normalized node not found"), this.createEnforcer(r, o, e));
    for (let n of t.nodes) {
      if (e.canProvide(n)) {
        let a = n.optimize(this, e);
        r.update(n, a);
      }
      e.isMinimal && this.explorer.explore(n);
    }
    return r.cost;
  }
  createEnforcer(t, e, r) {
    if (r.resolvedFields.size > 0) {
      let o = new hr(e, r.resolvedFields, this.resolver),
        n = o.optimize(this, r);
      t.update(o, n);
    }
    if (r.ordering.length > 0) {
      let o = new yr(e, r.ordering),
        n = o.optimize(this, r);
      t.update(o, n);
    }
  }
};
function Va(i) {
  return i.collection ? `"${i.collection}"."${i.name}"` : `"${i.name}"`;
}
function Ea(i) {
  return typeof i.value == "string" ? `'${i.value}'` : i.value;
}
function Ta(i) {
  return `${i.functionName}(${i.arguments.map((t) => B(t)).join(", ")})`;
}
function Ia(i) {
  let t = "CASE";
  i.value && (t += ` ${B(i.value)}`);
  for (let e of i.conditions) t += ` WHEN ${B(e.when)} THEN ${B(e.then)}`;
  return (i.else && (t += ` ELSE ${B(i.else)}`), (t += " END"), t);
}
function Na(i) {
  let t = B(i.value);
  return `${i.operator.toUpperCase()} ${t}`;
}
function za(i) {
  let t = B(i.left),
    e = B(i.right),
    r = i.operator.toUpperCase();
  return `${t} ${r} ${e}`;
}
function ka(i) {
  return `CAST(${B(i.value)} as ${i.dataType})`;
}
function B(i) {
  switch (i.type) {
    case "Identifier":
      return Va(i);
    case "LiteralValue":
      return Ea(i);
    case "FunctionCall":
      return Ta(i);
    case "Case":
      return Ia(i);
    case "UnaryOperation":
      return Na(i);
    case "BinaryOperation":
      return za(i);
    case "TypeCast":
      return ka(i);
    case "Select":
      return `${ri(i)}`;
    default:
      L(i);
  }
}
function Ma(i) {
  return Ot(i.data)
    ? "Collection"
    : i.alias
      ? `"${i.data.displayName}" AS "${i.alias}"`
      : `"${i.data.displayName}"`;
}
function La(i) {
  let t = `${ti(i.left)} LEFT JOIN ${ti(i.right)}`;
  return (i.constraint && (t += ` ON ${B(i.constraint)}`), t);
}
function ti(i) {
  switch (i.type) {
    case "Collection":
      return Ma(i);
    case "LeftJoin":
      return La(i);
    default:
      L(i);
  }
}
function Aa(i) {
  let t = "";
  return (
    i.split(/\s+/u).forEach((r) => {
      r !== "" &&
        (["SELECT", "FROM", "WHERE", "ORDER", "LIMIT", "OFFSET"].includes(r)
          ? (t += `
${r}`)
          : ["AND", "OR"].includes(r)
            ? (t += `
	${r}`)
            : (t += ` ${r}`));
    }),
    t.trim()
  );
}
function ri(i) {
  let t = "";
  return (
    (t += `SELECT ${i.select
      .map((e) => {
        let r = B(e);
        return e.alias ? `${r} AS "${e.alias}"` : r;
      })
      .join(", ")}`),
    (t += ` FROM ${ti(i.from)}`),
    i.where && (t += ` WHERE ${B(i.where)}`),
    i.orderBy &&
      (t += ` ORDER BY ${i.orderBy.map((e) => `${B(e)} ${e.direction ?? "asc"}`).join(", ")}`),
    i.limit && (t += ` LIMIT ${B(i.limit)}`),
    i.offset && (t += ` OFFSET ${B(i.offset)}`),
    Aa(t)
  );
}
var Ko = Ae("query-engine"),
  Yo = class {
    constructor(t) {
      this.options = t;
    }
    options;
    async evalQuery(t, e, r, o, n) {
      let a = !this.options?.localOnly && Ao()?.evaluate(t, e);
      if (a) {
        let T = await a;
        if (T) {
          let q = await this.resolveSerializableQueryResult(T.rows, T.query ?? t, e, o, n);
          return r ? [q, T.rows] : q;
        }
      }
      Ko.enabled &&
        Ko.debug(`Query:
${ri(t)}`);
      let s = new ft(t, e, o),
        l = new gr(t, e, s),
        u = k(s.priority);
      u && (await u);
      let c = l.optimize(o),
        [d, m] = wr(c) ? await c : c,
        g = k(o);
      g && (await g);
      let S = await d.evaluateAsync(o),
        R = Object.entries(m),
        E = [],
        w = [];
      for (let T of S.tuples) {
        let q = k(o);
        q && (await q);
        let fi = {},
          hi = {};
        for (let [yi, dn] of R) {
          let gi = T.getValue(dn);
          ((fi[yi] = s.resolveValue(gi)), r && (hi[yi] = gi));
        }
        (r && E.push(hi), w.push(b(fi, o)));
      }
      let I = Yr(_(w, o), o);
      return r ? [wr(I) ? await I : I, E] : I;
    }
    async serializeableQuery(t, e, r) {
      return this.evalQuery(t, e, !0, r);
    }
    async query(t, e, r, o) {
      return this.evalQuery(t, e, !1, r, o);
    }
    resolveSerializableQueryResult(t, e, r, o, n) {
      let a = new ft(e, r, o);
      return Yr(
        _(
          t.map(function* (s) {
            let l = n?.get(s);
            if (l) return l;
            let u = {},
              c;
            for (c in s) {
              let m = s[c];
              u[c] = a.resolveValue(m);
            }
            let d = yield* b(u);
            return (n?.set(s, d), d);
          })
        ),
        void 0,
        !1
      );
    }
  };
function br(i) {
  return !!(le(i) || (G(i) && le(i.type)));
}
var ii = Ae("server database");
function qa(i, t) {
  let e = {};
  for (let [r, o] of Object.entries(i)) e[r] = Xo(o, t);
  return e;
}
function Xo(i, t) {
  if (i === null) return null;
  let { type: e } = i,
    r = i.value;
  switch (i.type) {
    case "boolean":
      return typeof r == "boolean" ? r : W(e, r);
    case "date":
      return Ba(r);
    case "number":
      return typeof r == "number" ? r : W(e, r);
    case "enum":
      return typeof r == "string" || typeof r == "number" || typeof r == "boolean" ? r : W(e, r);
    case "motionvalue":
      return typeof r == "number" || typeof r == "boolean" ? r : W(e, r);
    case "borderradius":
    case "color":
    case "cursor":
    case "dimension":
    case "file":
    case "gap":
    case "padding":
    case "string":
    case "trackingid":
    case "collectionreference":
      return typeof r == "string" ? r : W(e, r);
    case "multicollectionreference":
      return Ga(r) ? r : W(e, r);
    case "responsiveimage":
      return Wa(r) ? r : W(e, r);
    case "richtext":
      return Qa(r, t);
    case "link":
      return typeof r == "string" || Zi(r) ? r : W(e, r);
    case "vectorsetitem":
      return $a(r, t);
    case "array":
      return ja(r, t);
    default:
      return (ii.warn(new ie(`Unknown result type ${e}, returning null.`)), null);
  }
}
function oi(i, t) {
  switch (i.type) {
    case "border":
    case "boxshadow":
    case "linkrelvalues":
    case "location":
    case "pagescope":
    case "transition":
      return i.value;
    case "object":
      return Ha(i.value, t);
    case "array":
      return i.value.map((e) => oi(e, t));
    default:
      return Xo(i, t);
  }
}
function Ha(i, t) {
  let e = {};
  for (let [r, o] of Object.entries(i)) e[r] = oi(o, t);
  return e;
}
function Ba(i) {
  if (typeof i != "string") return W("date", i);
  let t = new Date(i);
  return tt(t) ? t.toISOString() : W("date", i);
}
function Ga(i) {
  return Array.isArray(i) && i.every((t) => typeof t == "string");
}
function ja(i, t) {
  return ni(i) ? i.map((e) => qa(e.value, t)) : W("array", i);
}
function ni(i) {
  return Array.isArray(i) && i.every((t) => G(t) && G(t.value));
}
function Wa(i) {
  return G(i) && typeof i.src == "string";
}
function Qa(i, t) {
  if (!br(i)) return W("richtext", i);
  try {
    return lo(i, t, oi);
  } catch {
    return W("richtext", i);
  }
}
function $a(i, t) {
  if (typeof i != "string") return W("vectorsetitem", i);
  if (!t)
    return (
      Ri(new ie("The client has no components, returning null for vector set items.").toString()),
      null
    );
  let e = t[i];
  return e
    ? (e.preload(), e)
    : (ii.warn(new ie(`Missing component for vector set item ${i}, returning null.`)), null);
}
function W(i, t) {
  return (ii.warn(new ie(`Unexpected ${i} value ${String(t)}, returning null.`)), null);
}
function bb(i) {
  return re(i) && re(i.collectionByLocaleId) && typeof i.includeDrafts == "boolean";
}
function vb(i) {
  return re(i) && i.type === "serverQuery" && "query" in i;
}
function Sb(i) {
  return re(i)
    ? ee(i.error)
      ? new ie(i.error)
      : "value" in i
        ? co(i.value)
          ? i.value
          : new ie("Query returned invalid response")
        : new ie("Query was not answered")
    : new ie("Query was not answered");
}
function Se(i) {
  return i === void 0 || ee(i);
}
function bt(i) {
  return i == null ||
    ee(i) ||
    vi(i) ||
    Sr(i) ||
    i instanceof Date ||
    i instanceof RegExp ||
    i instanceof Uint8Array
    ? !0
    : i instanceof Map
      ? [...i].every(([t, e]) => bt(t) && bt(e))
      : Di(i) || Array.isArray(i)
        ? [...i].every(bt)
        : Si(i) && Object.values(i).every(bt);
}
function _o(i) {
  return (
    re(i) && ee(i.dataIdentifier) && Ct(i.dataIdentifier) && Se(i.selectedItemId) && Se(i.localeId)
  );
}
function Ua(i) {
  return (
    re(i) &&
    ee(i.dataIdentifier) &&
    Ct(i.dataIdentifier) &&
    Se(i.localeId) &&
    (i.visibility === "public-only" || i.visibility === "public-and-private") &&
    (i.includeDrafts === void 0 || Sr(i.includeDrafts))
  );
}
function Db(i) {
  if (!re(i)) return !1;
  if (i.type === "query")
    return (
      re(i.query) &&
      bt(i.query) &&
      Array.isArray(i.collections) &&
      i.collections.every(Ua) &&
      Se(i.localeId) &&
      (i.selectedItem === void 0 || _o(i.selectedItem))
    );
  if (!ee(i.dataIdentifier) || !Ct(i.dataIdentifier)) return !1;
  switch (i.type) {
    case "selectedCollectionItem":
      return _o(i);
    case "renderLocaleIdForCollectionItem":
      return Se(i.activeLocaleId) && Se(i.selectedItemId);
    case "collectionHasItems":
      return Se(i.localeId);
    case "collectionItemSlug":
      return ee(i.itemId) && ee(i.localeId);
    case "collectionItemLabel":
      return ee(i.itemId);
    case "collectionItemIdBySlug":
      return ee(i.slug) && Se(i.localeId);
    case "contentLocaleIdByRecordId":
      return !0;
    default:
      return !1;
  }
}
var Rb = 500;
function wb(i) {
  return JSON.stringify(i);
}
function xb(i) {
  return (i.type === "query" ? i.collections : [i]).map((t) => t.dataIdentifier);
}
var Cb = Object.freeze({ selectedItem: !0 }),
  Ka = "collectionIndex",
  Fb = "collectionIndex:";
function Jo(i, t, e) {
  if (Array.isArray(i)) return i.map((o) => Jo(o, t, e));
  if (!re(i) || i instanceof Date || i.type === "LiteralValue") return i;
  if (i.type === "Collection" && "data" in i) {
    let o = i.data;
    se(e(o), "Queries can't combine collections of this project with collections of modules");
    let n = t.indexOf(o);
    return (n === -1 && (n = t.push(o) - 1), { ...i, data: { [Ka]: n } });
  }
  let r = {};
  for (let o in i) r[o] = Jo(i[o], t, e);
  return r;
}
var en = N(ge());
function Zo(i) {
  let t = /(.*?\.[tj]sx?)_.*/.exec(i);
  return t?.[1] ? t[1] : i;
}
function tn(i, t, e) {
  let r = e?.file ?? Zo(i);
  return {
    class: Xa(t),
    depth: i.startsWith(".") || Re(i) ? 0 : 1,
    error: t,
    file: r,
    identifier: i,
    name: Ya(r),
    packageIdentifier: "<unknown>",
    properties: {},
    type: "component",
    update: 0,
    ...e,
  };
}
function Ya(i) {
  return i.startsWith("./") ? i.slice(2) : i;
}
function Xa(i) {
  return class extends en.default.Component {
    render() {
      throw i;
    }
  };
}
function _a(i, t, e) {
  if (i === t) return !0;
  if (!e) return !1;
  let r = e(i);
  return r !== void 0 && r === e(t);
}
function rn(i) {
  return i.evaluationResultChanged
    ? i.next === void 0
      ? { action: "keep" }
      : i.mounted === void 0
        ? { action: "swap", reason: "initial" }
        : i.kind !== "fast-refresh"
          ? { action: "swap", reason: "not-fast-refresh" }
          : i.fastRefreshResult
            ? i.fastRefreshResult.error !== void 0
              ? { action: "swap", reason: "refresh-failed" }
              : _a(i.mounted, i.next, i.getFamilyByType)
                ? { action: "keep" }
                : { action: "swap", reason: "different-family" }
            : { action: "swap", reason: "no-refresh-result" }
    : { action: "keep" };
}
function on() {
  if (!(typeof window > "u")) return window.reactRefreshRuntime?.getFamilyByType;
}
function Ab(i) {
  let t = new Set();
  for (let e of i) nn(e, t);
  return t;
}
function nn(i, t) {
  for (let e in i) {
    let r = i[e];
    r && ai(r, t);
  }
}
function ai(i, t) {
  switch (i.type) {
    case "richtext":
      sn(i.value, t);
      return;
    case "vectorsetitem":
      t.add(i.value);
      return;
    case "array":
      Ja(i.value, t);
      return;
    case "object":
      an(i.value, t);
      return;
    default:
      return;
  }
}
function Ja(i, t) {
  if (ni(i)) {
    for (let e of i) nn(e.value, t);
    return;
  }
  for (let e of i) ai(e, t);
}
function an(i, t) {
  for (let e in i) {
    let r = i[e];
    r && ai(r, t);
  }
}
function sn(i, t) {
  if (!(!br(i) || typeof i == "string")) {
    if (i.type === "module") {
      (t.add(i.identifier), an(i.controlProps, t));
      return;
    }
    for (let e of i.children) sn(e, t);
  }
}
function si() {
  return {
    consumerSwaps: 0,
    swapReasons: { notFastRefresh: 0, noRefreshResult: 0, refreshFailed: 0, differentFamily: 0 },
    swapsByOrigin: { generated: 0, codeFile: 0, external: 0 },
  };
}
function Za(i, t) {
  ((i.consumerSwaps += t.consumerSwaps),
    (i.swapReasons.notFastRefresh += t.swapReasons.notFastRefresh),
    (i.swapReasons.noRefreshResult += t.swapReasons.noRefreshResult),
    (i.swapReasons.refreshFailed += t.swapReasons.refreshFailed),
    (i.swapReasons.differentFamily += t.swapReasons.differentFamily),
    (i.swapsByOrigin.generated += t.swapsByOrigin.generated),
    (i.swapsByOrigin.codeFile += t.swapsByOrigin.codeFile),
    (i.swapsByOrigin.external += t.swapsByOrigin.external));
}
function es(i) {
  switch (i) {
    case "not-fast-refresh":
      return "notFastRefresh";
    case "no-refresh-result":
      return "noRefreshResult";
    case "refresh-failed":
      return "refreshFailed";
    case "different-family":
      return "differentFamily";
    case "initial":
      return;
    default:
      return De(i);
  }
}
var vt = [],
  li = si();
function Gb() {
  let i = si();
  (Za(i, li), (li = si()), vt.push(i));
  let t = !1;
  return () => {
    if (!t) {
      let e = vt.indexOf(i);
      (e >= 0 && vt.splice(e, 1), (t = !0));
    }
    return i;
  };
}
function ln(i, t) {
  if (i === "initial") return;
  let e = vt[vt.length - 1] ?? li;
  e.consumerSwaps++;
  let r = es(i);
  (r && e.swapReasons[r]++, e.swapsByOrigin[uo(t)]++);
}
var St = N(ge(), 1);
function un(i) {
  let t = (0, St.useCallback)((r) => i.subscribeToFastRefreshCommit(r), [i]),
    e = (0, St.useCallback)(() => i.fastRefreshCommitId, [i]);
  return (0, St.useSyncExternalStore)(t, e, e);
}
var U = N(ge(), 1),
  cn = N(Y(), 1),
  Je = Rt("useModuleState");
function ov(i, t) {
  let [e, r] = (0, U.useState)(() => ui(t, i)),
    o = (0, U.useRef)(e);
  o.current = e;
  let n = so(
      (d) => {
        let m = typeof d == "function" ? d(o.current) : d;
        ((o.current = m), r(m));
      },
      [r]
    ),
    a = un(i),
    s = (0, U.useRef)(a),
    l = (0, U.useRef)(a);
  l.current = a;
  let u = (0, U.useRef)(t && Re(t) ? i.getLocalModuleExports(t) : void 0),
    c = (0, U.useCallback)(
      ({ children: d }) =>
        (0, cn.jsx)(mi, {
          moduleIdentifier: t,
          modulesRuntime: i,
          commitId: l.current,
          setInternalState: n,
          children: d,
        }),
      [t, i, n]
    );
  return (
    U.default.useEffect(() => {
      if (a === s.current) return;
      s.current = a;
      let d = o.current;
      if (!t || d.status !== "error" || d.moduleIdentifier !== t) return;
      let m = ui(t, i);
      (n(m), m.status !== "error" && Je.debug("error cleared", { commitId: a }));
    }, [a, t, i, n]),
    U.default.useEffect(() => {
      if (!t) return;
      if (e.moduleIdentifier && t !== e.moduleIdentifier) {
        let m = ui(t, i);
        n(m);
      }
      if (Re(t))
        return (
          (u.current = i.getLocalModuleExports(t)),
          o.current.status === "loading" &&
            u.current !== void 0 &&
            n(
              vr(
                u.current,
                t,
                i.componentLoader,
                i.getEvaluatedModule(t)?.kind ?? "server",
                i.isReloadingLocalModules
              )
            ),
          i.subscribeToLocalModuleExports(t, (m, g, S, R) => {
            let E = m !== u.current;
            if (((u.current = m), g === "fast-refresh")) {
              let w = o.current,
                I = vr(m, t, i.componentLoader, g, i.isReloadingLocalModules),
                T = rn({
                  mounted: w.status === "success" ? w.definition.class : void 0,
                  next: I.status === "success" ? I.definition.class : void 0,
                  evaluationResultChanged: E,
                  kind: g,
                  fastRefreshResult: R,
                  getFamilyByType: on(),
                });
              T.action === "swap" && ln(T.reason, t);
              let q = I;
              (T.action === "keep"
                ? (Je.trace("consumer kept", { module: t }),
                  (!E || I.status !== "success" || ts(w, I, t)) && (q = w))
                : Je.debug("consumer remount", { module: t, reason: T.reason }),
                q !== w && n(q));
            } else {
              let w = vr(m, t, i.componentLoader, g, i.isReloadingLocalModules);
              n(w);
            }
          })
        );
      Cr(t) &&
        n((m) =>
          m.status === "loading" || m.moduleIdentifier !== t ? m : Dt(m.definition, t, "server")
        );
      let d = !0;
      return (
        os(t, i)
          .then((m) => {
            if (!d) return;
            let g = Dt(m, t, "server");
            n(g);
          })
          .catch(Je.reportError),
        () => {
          d = !1;
        }
      );
    }, [t, i, n]),
    [e, c]
  );
}
function ui(i, t) {
  if (!i) return { status: "inactive", moduleIdentifier: i, definition: void 0 };
  if (Re(i)) {
    let e = t.getLocalModuleExports(i),
      r = t.getEvaluatedModule(i)?.kind ?? "server";
    return vr(e, i, t.componentLoader, r, t.isReloadingLocalModules);
  } else if (Cr(i)) {
    let e = t.componentLoader.componentForIdentifier(i) ?? t.componentLoader.errorForIdentifier(i);
    return e ? Dt(e, i, "server") : { status: "loading", moduleIdentifier: i };
  }
  De(i);
}
function ts(i, t, e) {
  return (
    i.status === "success" &&
    t.status === "success" &&
    i.moduleIdentifier === e &&
    rs(i.definition.annotations, t.definition.annotations) &&
    is(i.definition.properties, t.definition.properties)
  );
}
function rs(i, t) {
  return (
    i?.framerContractVersion === t?.framerContractVersion &&
    i?.framerSupportedLayoutHeight === t?.framerSupportedLayoutHeight &&
    i?.framerSupportedLayoutWidth === t?.framerSupportedLayoutWidth &&
    i?.framerIntrinsicHeight === t?.framerIntrinsicHeight &&
    i?.framerIntrinsicWidth === t?.framerIntrinsicWidth
  );
}
function is(i, t) {
  return ji(ci(i), ci(t));
}
function ci(i) {
  let t = {};
  for (let e in i) {
    let r = i[e];
    r &&
      (r.type === "object"
        ? (t[e] = { ...ci(r.controls), ...r.defaultValue })
        : "defaultValue" in r && (t[e] = r.defaultValue));
  }
  return t;
}
async function os(i, t) {
  let e = Fr(i);
  await t.ensureExternalModuleLoaded(e).catch(Je.reportError);
  let r = t.componentLoader.componentForIdentifier(i) ?? t.componentLoader.errorForIdentifier(i);
  return (se(r, () => `expected either component or error definition to be present for ${i}`), r);
}
function vr(i, t, e, r, o) {
  if (!i) return { status: "loading", moduleIdentifier: t, kind: void 0 };
  let n = e.renderableComponentForIdentifier(t);
  if (n) return Dt(n, t, r);
  if (o) return { status: "loading", moduleIdentifier: t, kind: void 0 };
  let a = e.errorForIdentifier(t);
  return Dt(a, t, r);
}
function Dt(i, t, e) {
  if (!i) {
    i = tn(t, "Unknown");
    let { title: r, message: o } = di(i, void 0);
    return {
      status: "error",
      moduleIdentifier: t,
      title: r,
      message: o,
      definition: void 0,
      kind: void 0,
    };
  }
  if (Ji(i)) {
    let { title: r, message: o } = di(i, void 0);
    return {
      status: "error",
      title: r,
      message: o,
      moduleIdentifier: t,
      definition: void 0,
      kind: void 0,
    };
  }
  if (!_i(i)) throw new Error(`AssertionError: unexpected definition: ${i.type}`);
  return { status: "success", definition: i, moduleIdentifier: t, kind: e };
}
function di(i, t) {
  let e = i && "error" in i ? i.error : t instanceof Error ? t.message : "" + t,
    r = ns(i),
    o = e.match(/^Unable to resolve specifier '(?<specifier>[^']*)'/u);
  o &&
    o.groups?.specifier &&
    ((e = `Unable to resolve '${o.groups.specifier}'
You may need to reload your tab`),
    (r = void 0));
  let n = e.match(/blob:https?:\/\/[^\s"')]+/u);
  return (n?.[0] && (e = e.replace(n[0], "<module url>")), { message: e, title: r });
}
var pi = "Error";
function ns(i) {
  if (!i) return pi;
  let { identifier: t, file: e, name: r } = i,
    o = Fr(t);
  return as(o, e, r);
}
function as(i, t, e) {
  return Re(i) ? (i.type === "codeFile" ? `Error in ${ss(t)}` : e ? `Error in ${e}` : pi) : pi;
}
function ss(i) {
  return i.startsWith("./") ? i.replace("./", "") : i;
}
var mi = class extends U.default.PureComponent {
  state = { hasError: !1 };
  static getDerivedStateFromError(t) {
    return { hasError: !0 };
  }
  setRuntimeError(t) {
    let { moduleIdentifier: e, modulesRuntime: r, setInternalState: o } = this.props,
      n = e
        ? (r.componentLoader.componentForIdentifier(e) ?? r.componentLoader.errorForIdentifier(e))
        : void 0,
      { title: a, message: s } = di(n, t);
    (o((l) =>
      l.status === "inactive"
        ? l
        : {
            status: "error",
            moduleIdentifier: l.moduleIdentifier,
            definition: void 0,
            title: a,
            message: s,
            kind: void 0,
          }
    ),
      this.setState({ hasError: !1 }));
  }
  componentDidCatch(t) {
    (Je.debug("error caught", { message: t.message, commitId: this.props.commitId }),
      this.setRuntimeError(t));
  }
  render() {
    return this.state?.hasError ? null : this.props.children;
  }
};
export {
  Pr as a,
  He as b,
  Et as c,
  fl as d,
  wo as e,
  xo as f,
  Tt as g,
  Lt as h,
  At as i,
  ql as j,
  oe as k,
  bo as l,
  On as m,
  kn as n,
  Po as o,
  Vo as p,
  uu as q,
  cu as r,
  qa as s,
  Xo as t,
  Ab as u,
  be as v,
  xu as w,
  Mo as x,
  D as y,
  Yo as z,
  bb as A,
  vb as B,
  Sb as C,
  Db as D,
  Rb as E,
  wb as F,
  xb as G,
  Cb as H,
  Ka as I,
  Fb as J,
  Jo as K,
  tn as L,
  rn as M,
  on as N,
  Gb as O,
  ln as P,
  un as Q,
  ov as R,
  os as S,
  ns as T,
  as as U,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-UZS3JYJM.mjs.map
