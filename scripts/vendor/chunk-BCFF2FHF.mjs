import {
  A as Po,
  D as Tr,
  g as ja,
  i as yt,
  j as Ce,
  q as Ua,
  r as Te,
} from "./chunk-JXSHCXNA.mjs";
import {
  Ab as Ht,
  Da as Ro,
  Ma as Za,
  Na as Qa,
  Rb as Qe,
  Sb as rs,
  Tb as Ve,
  Ua as A,
  Ub as Vr,
  Va as es,
  Vb as Be,
  Wb as G,
  Xb as ss,
  _b as Gt,
  a as O,
  e as $a,
  eb as ts,
  fa as W,
  ga as Xa,
  ha as Cr,
  ob as ht,
  sa as zt,
  u as qa,
  ua as Ya,
  v as No,
  ya as Ja,
} from "./chunk-3GZKYRCF.mjs";
import { a as os } from "./chunk-PR6TEORB.mjs";
import { a as pt, b as Wa, g as H, h as Vo } from "./chunk-WCKYYOJP.mjs";
import { a as Ea, b as re, i as ns, j as Q } from "./chunk-SAYJ2K6I.mjs";
import { c as is, f as gt } from "./chunk-UG4USCCD.mjs";
import { a as Bp } from "./chunk-M5SNQKMB.mjs";
import { Ne as ye, Ob as Ha, nf as _a, pd as Ga, xf as Ye, zb as za } from "./chunk-DPHJW6UJ.mjs";
import { a as So, b as ve } from "./chunk-ZW375ATV.mjs";
import { a as Ka } from "./chunk-KASGXAVV.mjs";
import {
  A as Ee,
  b as Xe,
  c as Ba,
  d as Z,
  e as Ae,
  f as To,
  g as U,
  i as ct,
  j as Fa,
  u as Oa,
  z as ft,
} from "./chunk-UZPM4XYH.mjs";
import { a as Wt, b as mt } from "./chunk-WRBBN7SY.mjs";
import { a as vo } from "./chunk-MSHSIAEI.mjs";
import { a as he } from "./chunk-NCNMTHT5.mjs";
import { b as as } from "./chunk-5WL5Y35Q.mjs";
import { b as $ } from "./chunk-AYNVEX5D.mjs";
import { a as te } from "./chunk-2FCXHKEL.mjs";
import { a as ee } from "./chunk-SWYZG2NI.mjs";
import { f as Ma } from "./chunk-E3TH4M7W.mjs";
import { j as dt } from "./chunk-ZXPZRVKN.mjs";
import { i as ka, k as Ia, m as Da, n as $e, q as wa, t as La } from "./chunk-7TIAP3O4.mjs";
import {
  a as J,
  b as f,
  f as P,
  g as S,
  j as _,
  p as k,
  s as qe,
  v as Aa,
} from "./chunk-ARJ7WQTJ.mjs";
import { b as V, c as z } from "./chunk-4JY5UMT2.mjs";
import { c as va, e as w } from "./chunk-WLHSDIGQ.mjs";
var tp = va((F) => {
  "use strict";
  var Zi = Symbol.for("react.element"),
    Qi = Symbol.for("react.portal"),
    qn = Symbol.for("react.fragment"),
    Xn = Symbol.for("react.strict_mode"),
    Yn = Symbol.for("react.profiler"),
    Jn = Symbol.for("react.provider"),
    Zn = Symbol.for("react.context"),
    ub = Symbol.for("react.server_context"),
    Qn = Symbol.for("react.forward_ref"),
    er = Symbol.for("react.suspense"),
    tr = Symbol.for("react.suspense_list"),
    or = Symbol.for("react.memo"),
    nr = Symbol.for("react.lazy"),
    db = Symbol.for("react.offscreen"),
    ep;
  ep = Symbol.for("react.module.reference");
  function be(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case Zi:
          switch (((e = e.type), e)) {
            case qn:
            case Yn:
            case Xn:
            case er:
            case tr:
              return e;
            default:
              switch (((e = e && e.$$typeof), e)) {
                case ub:
                case Zn:
                case Qn:
                case nr:
                case or:
                case Jn:
                  return e;
                default:
                  return t;
              }
          }
        case Qi:
          return t;
      }
    }
  }
  F.ContextConsumer = Zn;
  F.ContextProvider = Jn;
  F.Element = Zi;
  F.ForwardRef = Qn;
  F.Fragment = qn;
  F.Lazy = nr;
  F.Memo = or;
  F.Portal = Qi;
  F.Profiler = Yn;
  F.StrictMode = Xn;
  F.Suspense = er;
  F.SuspenseList = tr;
  F.isAsyncMode = function () {
    return !1;
  };
  F.isConcurrentMode = function () {
    return !1;
  };
  F.isContextConsumer = function (e) {
    return be(e) === Zn;
  };
  F.isContextProvider = function (e) {
    return be(e) === Jn;
  };
  F.isElement = function (e) {
    return typeof e == "object" && e !== null && e.$$typeof === Zi;
  };
  F.isForwardRef = function (e) {
    return be(e) === Qn;
  };
  F.isFragment = function (e) {
    return be(e) === qn;
  };
  F.isLazy = function (e) {
    return be(e) === nr;
  };
  F.isMemo = function (e) {
    return be(e) === or;
  };
  F.isPortal = function (e) {
    return be(e) === Qi;
  };
  F.isProfiler = function (e) {
    return be(e) === Yn;
  };
  F.isStrictMode = function (e) {
    return be(e) === Xn;
  };
  F.isSuspense = function (e) {
    return be(e) === er;
  };
  F.isSuspenseList = function (e) {
    return be(e) === tr;
  };
  F.isValidElementType = function (e) {
    return (
      typeof e == "string" ||
      typeof e == "function" ||
      e === qn ||
      e === Yn ||
      e === Xn ||
      e === er ||
      e === tr ||
      e === db ||
      (typeof e == "object" &&
        e !== null &&
        (e.$$typeof === nr ||
          e.$$typeof === or ||
          e.$$typeof === Jn ||
          e.$$typeof === Zn ||
          e.$$typeof === Qn ||
          e.$$typeof === ep ||
          e.getModuleId !== void 0))
    );
  };
  F.typeOf = be;
});
var np = va((WF, op) => {
  "use strict";
  op.exports = tp();
});
function _t(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function sT(e, t) {
  let o = e.toFixed(t);
  return t === 0 ? o : `${+o}`;
}
function Sr(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function ls(e) {
  return Math.round(e * 2) / 2;
}
function ke(e, t) {
  return { x: e, y: t };
}
((T) => {
  ((T.isQuadrilateralPoints = (m) => m?.length === 4),
    (T.add = (...m) => m.reduce((g, C) => ({ x: g.x + C.x, y: g.y + C.y }), { x: 0, y: 0 })),
    (T.subtract = (m, g) => ({ x: m.x - g.x, y: m.y - g.y })),
    (T.multiply = (m, g) => ({ x: m.x * g, y: m.y * g })),
    (T.divide = (m, g) => ({ x: m.x / g, y: m.y / g })),
    (T.absolute = (m) => ({ x: Math.abs(m.x), y: Math.abs(m.y) })),
    (T.reverse = (m) => ({ x: m.x * -1, y: m.y * -1 })),
    (T.pixelAligned = (m, g = { x: 0, y: 0 }) => ({ x: Sr(m.x, g.x), y: Sr(m.y, g.y) })),
    (T.distance = (m, g) => {
      let C = Math.abs(m.x - g.x),
        M = Math.abs(m.y - g.y);
      return Math.sqrt(C * C + M * M);
    }),
    (T.angle = (m, g) => (Math.atan2(g.y - m.y, g.x - m.x) * 180) / Math.PI - 90),
    (T.angleFromX = (m, g) => (Math.atan2(g.y - m.y, g.x - m.x) * 180) / Math.PI),
    (T.isEqual = (m, g) => m.x === g.x && m.y === g.y),
    (T.rotationNormalizer = () => {
      let m;
      return (g) => {
        typeof m != "number" && (m = g);
        let C = m - g,
          M = Math.abs(C) + 180,
          B = Math.floor(M / 360);
        return (C < 180 && (g -= B * 360), C > 180 && (g += B * 360), (m = g), g);
      };
    }));
  function h(m, g) {
    return { x: (m.x + g.x) / 2, y: (m.y + g.y) / 2 };
  }
  T.center = h;
  function y(m) {
    let g = 0,
      C = 0;
    m.forEach((Ke) => {
      ((g += Ke.x), (C += Ke.y));
    });
    let M = g / m.length,
      B = C / m.length;
    return { x: M, y: B };
  }
  T.centroid = y;
  function x(m) {
    let g = T.centroid(m),
      C = new Map();
    for (let M = 0; M < m.length; M++) {
      let B = m[M];
      B && C.set(B, Math.atan2(B.y - g.y, B.x - g.x));
    }
    return m.sort((M, B) => (C.get(M) ?? 0) - (C.get(B) ?? 0));
  }
  T.sortClockwise = x;
})((ke ||= {}));
function us(e) {
  return e * (Math.PI / 180);
}
var et = (() => {
  function e(t, o) {
    return { a: t, b: o };
  }
  return (
    (e.offset = (t, o) => {
      let n = ke.angleFromX(t.a, t.b),
        r = us(n),
        i = o * Math.sin(r),
        a = o * Math.cos(r);
      return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
    }),
    (e.intersection = (t, o, n) => {
      let r = t.a.x,
        i = t.a.y,
        a = t.b.x,
        s = t.b.y,
        l = o.a.x,
        u = o.a.y,
        d = o.b.x,
        p = o.b.y,
        c = (d - l) * (u - i) - (p - u) * (l - r),
        h = (d - l) * (s - i) - (p - u) * (a - r),
        y = (a - r) * (u - i) - (s - i) * (l - r);
      if ((c === 0 && h === 0) || h === 0) return null;
      let x = c / h,
        T = y / h;
      return n && (x < 0 || x > 1 || T < 0 || T > 1)
        ? null
        : { x: r + x * (a - r), y: i + x * (s - i) };
    }),
    (e.intersectionAngle = (t, o) => {
      let n = t.b.x - t.a.x,
        r = t.b.y - t.a.y,
        i = o.b.x - o.a.x,
        a = o.b.y - o.a.y;
      return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
    }),
    (e.isOrthogonal = (t) => t.a.x === t.b.x || t.a.y === t.b.y),
    (e.perpendicular = (t, o) => {
      let n = t.a.x - t.b.x,
        r = t.a.y - t.b.y,
        i = ke(o.x - r, o.y + n);
      return e(i, o);
    }),
    (e.projectPoint = (t, o) => {
      let n = e.perpendicular(t, o);
      return e.intersection(t, n);
    }),
    (e.pointAtPercentDistance = (t, o) => {
      let n = e.distance(t),
        r = (o * n) / n;
      return { x: r * t.b.x + (1 - r) * t.a.x, y: r * t.b.y + (1 - r) * t.a.y };
    }),
    (e.distance = (t) => ke.distance(t.a, t.b)),
    e
  );
})();
var N = {
    equals: function (e, t) {
      return e === t
        ? !0
        : !e || !t
          ? !1
          : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
    },
    from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
    atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
    fromTwoPoints: (e, t) => ({
      x: Math.min(e.x, t.x),
      y: Math.min(e.y, t.y),
      width: Math.abs(e.x - t.x),
      height: Math.abs(e.y - t.y),
    }),
    fromRect: (e) => ({ x: e.left, y: e.top, width: e.right - e.left, height: e.bottom - e.top }),
    multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
    divide: (e, t) => N.multiply(e, 1 / t),
    offset: (e, t) => {
      let o = typeof t.x == "number" ? t.x : 0,
        n = typeof t.y == "number" ? t.y : 0;
      return { ...e, x: e.x + o, y: e.y + n };
    },
    inflate: (e, t) => {
      if (t === 0) return e;
      let o = 2 * t;
      return { x: e.x - t, y: e.y - t, width: e.width + o, height: e.height + o };
    },
    pixelAligned: (e) => {
      let t = Math.round(e.x),
        o = Math.round(e.y),
        n = Math.round(e.x + e.width),
        r = Math.round(e.y + e.height),
        i = Math.max(n - t, 0),
        a = Math.max(r - o, 0);
      return { x: t, y: o, width: i, height: a };
    },
    halfPixelAligned: (e) => {
      let t = Math.round(e.x * 2) / 2,
        o = Math.round(e.y * 2) / 2,
        n = Math.round((e.x + e.width) * 2) / 2,
        r = Math.round((e.y + e.height) * 2) / 2,
        i = Math.max(n - t, 1),
        a = Math.max(r - o, 1);
      return { x: t, y: o, width: i, height: a };
    },
    round: (e, t = 0) => {
      let o = _t(e.x, t),
        n = _t(e.y, t),
        r = _t(e.width, t),
        i = _t(e.height, t);
      return { x: o, y: n, width: r, height: i };
    },
    roundToOutside: (e) => {
      let t = Math.floor(e.x),
        o = Math.floor(e.y),
        n = Math.ceil(e.x + e.width),
        r = Math.ceil(e.y + e.height),
        i = Math.max(n - t, 0),
        a = Math.max(r - o, 0);
      return { x: t, y: o, width: i, height: a };
    },
    minX: (e) => e.x,
    maxX: (e) => e.x + e.width,
    minY: (e) => e.y,
    maxY: (e) => e.y + e.height,
    positions: (e) => ({
      minX: e.x,
      midX: e.x + e.width / 2,
      maxX: N.maxX(e),
      minY: e.y,
      midY: e.y + e.height / 2,
      maxY: N.maxY(e),
    }),
    center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
    boundingRectFromPoints: (e) => {
      let t = 1 / 0,
        o = -1 / 0,
        n = 1 / 0,
        r = -1 / 0;
      for (let i = 0; i < e.length; i++) {
        let a = e[i];
        ((t = Math.min(t, a.x)),
          (o = Math.max(o, a.x)),
          (n = Math.min(n, a.y)),
          (r = Math.max(r, a.y)));
      }
      return { x: t, y: n, width: o - t, height: r - n };
    },
    fromPoints: (e) => {
      let [t, o, n, r] = e,
        { x: i, y: a } = t,
        s = ke.distance(t, o),
        l = ke.distance(t, r);
      return { x: i, y: a, width: s, height: l };
    },
    merge: (...e) => {
      let t = { x: Math.min(...e.map(N.minX)), y: Math.min(...e.map(N.minY)) },
        o = { x: Math.max(...e.map(N.maxX)), y: Math.max(...e.map(N.maxY)) };
      return N.fromTwoPoints(t, o);
    },
    intersection: (e, t) => {
      let o = Math.max(e.x, t.x),
        n = Math.min(e.x + e.width, t.x + t.width),
        r = Math.max(e.y, t.y),
        i = Math.min(e.y + e.height, t.y + t.height);
      return { x: o, y: r, width: n - o, height: i - r };
    },
    points: (e) => [
      { x: N.minX(e), y: N.minY(e) },
      { x: N.minX(e), y: N.maxY(e) },
      { x: N.maxX(e), y: N.minY(e) },
      { x: N.maxX(e), y: N.maxY(e) },
    ],
    pointsAtOrigin: (e) => [
      { x: 0, y: 0 },
      { x: e.width, y: 0 },
      { x: e.width, y: e.height },
      { x: 0, y: e.height },
    ],
    transform: (e, t) => {
      let { x: o, y: n } = t.transformPoint({ x: e.x, y: e.y }),
        { x: r, y: i } = t.transformPoint({ x: e.x + e.width, y: e.y }),
        { x: a, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
        { x: l, y: u } = t.transformPoint({ x: e.x, y: e.y + e.height }),
        d = Math.min(o, r, a, l),
        p = Math.max(o, r, a, l) - d,
        c = Math.min(n, i, s, u),
        h = Math.max(n, i, s, u) - c;
      return { x: d, y: c, width: p, height: h };
    },
    containsPoint: (e, t) =>
      !(
        t.x < N.minX(e) ||
        t.x > N.maxX(e) ||
        t.y < N.minY(e) ||
        t.y > N.maxY(e) ||
        Number.isNaN(e.x) ||
        Number.isNaN(e.y)
      ),
    containsRect: (e, t) => {
      for (let o of N.points(t)) if (!N.containsPoint(e, o)) return !1;
      return !0;
    },
    toCSS: (e) => ({
      display: "block",
      transform: `translate(${e.x}px, ${e.y}px)`,
      width: `${e.width}px`,
      height: `${e.height}px`,
    }),
    inset: (e, t) => ({
      x: e.x + t,
      y: e.y + t,
      width: Math.max(0, e.width - 2 * t),
      height: Math.max(0, e.height - 2 * t),
    }),
    intersects: (e, t) =>
      !(t.x >= N.maxX(e) || N.maxX(t) <= e.x || t.y >= N.maxY(e) || N.maxY(t) <= e.y),
    overlapHorizontally: (e, t) => {
      let o = N.maxX(e),
        n = N.maxX(t);
      return o > t.x && n > e.x;
    },
    overlapVertically: (e, t) => {
      let o = N.maxY(e),
        n = N.maxY(t);
      return o > t.y && n > e.y;
    },
    doesNotIntersect: (e, t) => !t.some((o) => N.intersects(o, e)),
    isEqual: (e, t) => N.equals(e, t),
    cornerPoints: (e) => {
      let t = e.x,
        o = e.x + e.width,
        n = e.y,
        r = e.y + e.height;
      return [
        { x: t, y: n },
        { x: o, y: n },
        { x: o, y: r },
        { x: t, y: r },
      ];
    },
    midPoints: (e) => {
      let t = e.x,
        o = e.x + e.width / 2,
        n = e.x + e.width,
        r = e.y,
        i = e.y + e.height / 2,
        a = e.y + e.height;
      return [
        { x: o, y: r },
        { x: n, y: i },
        { x: o, y: a },
        { x: t, y: i },
      ];
    },
    pointDistance: (e, t) => {
      let o = 0,
        n = 0;
      return (
        t.x < e.x ? (o = e.x - t.x) : t.x > N.maxX(e) && (o = t.x - N.maxX(e)),
        t.y < e.y ? (n = e.y - t.y) : t.y > N.maxY(e) && (n = t.y - N.maxY(e)),
        ke.distance({ x: o, y: n }, { x: 0, y: 0 })
      );
    },
    delta: (e, t) => {
      let o = { x: N.minX(e), y: N.minY(e) },
        n = { x: N.minX(t), y: N.minY(t) };
      return { x: o.x - n.x, y: o.y - n.y };
    },
    withMinSize: (e, t) => {
      let { width: o, height: n } = t,
        r = e.width - o,
        i = e.height - n;
      return {
        width: Math.max(e.width, o),
        height: Math.max(e.height, n),
        x: e.width < o ? e.x + r / 2 : e.x,
        y: e.height < n ? e.y + i / 2 : e.y,
      };
    },
    anyPointsOutsideRect: (e, t) => {
      let o = N.minX(e),
        n = N.minY(e),
        r = N.maxX(e),
        i = N.maxY(e);
      for (let a of t) if (a.x < o || a.x > r || a.y < n || a.y > i) return !0;
      return !1;
    },
    edges: (e) => {
      let [t, o, n, r] = N.cornerPoints(e);
      return [et(t, o), et(o, n), et(n, r), et(r, t)];
    },
    rebaseRectOnto: (e, t, o, n) => {
      let r = { ...e };
      switch (o) {
        case "bottom":
        case "top":
          switch (n) {
            case "start":
              r.x = t.x;
              break;
            case "center":
              r.x = t.x + t.width / 2 - e.width / 2;
              break;
            case "end":
              r.x = t.x + t.width - e.width;
              break;
            default:
              Ee(n);
          }
          break;
        case "left":
          r.x = t.x - e.width;
          break;
        case "right":
          r.x = t.x + t.width;
          break;
        default:
          Ee(o);
      }
      switch (o) {
        case "left":
        case "right":
          switch (n) {
            case "start":
              r.y = t.y;
              break;
            case "center":
              r.y = t.y + t.height / 2 - e.height / 2;
              break;
            case "end":
              r.y = t.y + t.height - e.height;
              break;
            default:
              Ee(n);
          }
          break;
        case "top":
          r.y = t.y - e.height;
          break;
        case "bottom":
          r.y = t.y + t.height;
          break;
        default:
          Ee(o);
      }
      return r;
    },
    constrain: (e, t) => {
      if (!t) return e;
      let o = Math.max(e.y, t.y);
      o = Math.min(o, t.y + t.height - e.height);
      let n = Math.max(e.x, t.x);
      return (
        (n = Math.min(n, t.x + t.width - e.width)),
        { x: n, y: o, width: e.width, height: e.height }
      );
    },
    closestEdge: (e, t) => {
      let o = N.center(e),
        n = et(t, o),
        r = N.edges(e);
      for (let i = 0; i < r.length; i++) {
        let a = r[i];
        if (a && et.intersection(n, a, !0)) {
          let s = ds[i];
          return (ft(s, () => `Invalid edge name: ${JSON.stringify(ds)}`), { edge: a, name: s });
        }
      }
    },
    closestRect: (e, t) => {
      let o = 0,
        n = e[0];
      ft(n, "Rect array is empty");
      let r = N.pointDistance(n, t);
      for (let i = 1; i < e.length; i += 1) {
        let a = e[i];
        ft(a);
        let s = N.pointDistance(a, t);
        if ((s < r && ((o = i), (n = a), (r = s)), r === 0)) break;
      }
      return { rect: n, index: o };
    },
  },
  ds = ["top", "right", "bottom", "left"];
function cs(e, t, o) {
  let n = o ? `, use ${o} instead` : "",
    r = `Deprecation warning: ${e} will be removed in version ${t}${n}.`;
  Ea(r);
}
var ko = class {
  observers = new Set();
  transactions = {};
  add(t) {
    this.observers.add(t);
    let o = !1;
    return () => {
      o || ((o = !0), this.remove(t));
    };
  }
  remove(t) {
    this.observers.delete(t);
  }
  notify(t, o) {
    if (o) {
      let n = this.transactions[o] || t;
      ((n.value = t.value), (this.transactions[o] = n));
    } else this.callObservers(t);
  }
  finishTransaction(t) {
    let o = this.transactions[t];
    return (delete this.transactions[t], this.callObservers(o, t));
  }
  callObservers(t, o) {
    let n = [];
    return (
      new Set(this.observers).forEach((r) => {
        typeof r == "function" ? r(t, o) : (r.update(t, o), n.push(r.finish));
      }),
      n
    );
  }
};
var oe = (() => {
    function e(t) {
      return (
        cs(
          "Animatable()",
          "2.0.0",
          "the new animation API (https://www.framer.com/api/animation/)"
        ),
        Ie(t) ? t : new Nr(t)
      );
    }
    return (
      (e.transaction = (t) => {
        let o = Math.random(),
          n = new Set();
        t((a, s) => {
          (a.set(s, o), n.add(a));
        }, o);
        let i = [];
        (n.forEach((a) => {
          i.push(...a.finishTransaction(o));
        }),
          i.forEach((a) => {
            a(o);
          }));
      }),
      (e.getNumber = (t, o = 0) => e.get(t, o)),
      (e.get = (t, o) => (t == null ? o : Ie(t) ? t.get() : t)),
      (e.objectToValues = (t) => {
        if (!t) return t;
        let o = {};
        for (let n in t) {
          let r = t[n];
          Ie(r) ? (o[n] = r.get()) : (o[n] = r);
        }
        return o;
      }),
      e
    );
  })(),
  ps = "onUpdate",
  fs = "finishTransaction";
function Ie(e) {
  return (
    e !== null &&
    typeof e == "object" &&
    ps in e &&
    e[ps] instanceof Function &&
    fs in e &&
    e[fs] instanceof Function
  );
}
function Fp(e, t) {
  return {
    interpolate(o, n) {
      let r = o.get(),
        i = n.get(),
        a = oe(r);
      return (s) => {
        let l = t.interpolate(r, i)(s);
        return (a.set(l), a);
      };
    },
    difference(o, n) {
      let r = o.get();
      return t.difference(r, n.get());
    },
  };
}
var Nr = class {
  constructor(t) {
    this.value = t;
  }
  value;
  observers = new ko();
  static interpolationFor(t, o) {
    if (Ie(t)) return Fp(t, o);
  }
  get() {
    return this.value;
  }
  set(t, o) {
    let n = this.value;
    (Ie(t) && (t = t.get()), (this.value = t));
    let r = { value: t, oldValue: n };
    this.observers.notify(r, o);
  }
  finishTransaction(t) {
    return this.observers.finishTransaction(t);
  }
  onUpdate(t) {
    return this.observers.add(t);
  }
};
function Op(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Io(e) {
  return typeof e != "string" && typeof e != "number";
}
function Do(e) {
  return e !== null && typeof e < "u" && typeof e != "boolean" && !Op(e);
}
function R(e) {
  return Number.isFinite(e);
}
function vT(e) {
  return R(e) ? e : void 0;
}
var ET = {
    left: null,
    right: null,
    top: null,
    bottom: null,
    centerX: "50%",
    centerY: "50%",
    aspectRatio: null,
    parentSize: null,
    width: 100,
    height: 100,
  },
  Lo = ((a) => (
    (a[(a.FixedNumber = 0)] = "FixedNumber"),
    (a[(a.Percentage = 1)] = "Percentage"),
    (a[(a.Auto = 2)] = "Auto"),
    (a[(a.FractionOfFreeSpace = 3)] = "FractionOfFreeSpace"),
    (a[(a.Viewport = 4)] = "Viewport"),
    (a[(a.FitImage = 5)] = "FitImage"),
    a
  ))(Lo || {});
function xt(e) {
  return ct(e) ? !1 : e === 2 || e === 5;
}
function BT(e) {
  return !(!Do(e) || !Io(e));
}
var Rr = {
  quickfix: (e) => (
    (xt(e.widthType) || xt(e.heightType)) && (e.aspectRatio = null),
    R(e.aspectRatio) &&
      (e.left && e.right && (e.widthType = 0),
      e.top && e.bottom && (e.heightType = 0),
      e.left && e.right && e.top && e.bottom && (e.bottom = !1),
      e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
    e.left &&
      e.right &&
      ((e.fixedSize || xt(e.widthType) || R(e.maxWidth)) && (e.right = !1), (e.widthType = 0)),
    e.top &&
      e.bottom &&
      ((e.fixedSize || xt(e.heightType) || R(e.maxHeight)) && (e.bottom = !1), (e.heightType = 0)),
    e
  ),
};
function jt(e) {
  if (typeof e == "string") {
    let t = e.trim();
    if (t === "auto") return 2;
    if (t.endsWith("fr")) return 3;
    if (t.endsWith("%")) return 1;
    if (t.endsWith("vw") || t.endsWith("vh")) return 4;
  }
  return 0;
}
var Pr = {
    fromProperties: (e) => {
      let {
          left: t,
          right: o,
          top: n,
          bottom: r,
          width: i,
          height: a,
          centerX: s,
          centerY: l,
          aspectRatio: u,
          autoSize: d,
        } = e,
        p = Rr.quickfix({
          left: R(t) || Ie(t),
          right: R(o) || Ie(o),
          top: R(n) || Ie(n),
          bottom: R(r) || Ie(r),
          widthType: jt(i),
          heightType: jt(a),
          aspectRatio: u || null,
          fixedSize: d === !0,
        }),
        c = null,
        h = null,
        y = 0,
        x = 0;
      if (p.widthType !== 0 && typeof i == "string") {
        let g = parseFloat(i);
        i.endsWith("fr") ? ((y = 3), (c = g)) : i === "auto" ? (y = 2) : ((y = 1), (c = g / 100));
      } else i !== void 0 && typeof i != "string" && (c = oe.getNumber(i));
      if (p.heightType !== 0 && typeof a == "string") {
        let g = parseFloat(a);
        a.endsWith("fr")
          ? ((x = 3), (h = g))
          : a === "auto"
            ? (x = 2)
            : ((x = 1), (h = parseFloat(a) / 100));
      } else a !== void 0 && typeof a != "string" && (h = oe.getNumber(a));
      let T = 0.5,
        m = 0.5;
      return (
        s && (T = parseFloat(s) / 100),
        l && (m = parseFloat(l) / 100),
        {
          left: p.left ? oe.getNumber(t) : null,
          right: p.right ? oe.getNumber(o) : null,
          top: p.top ? oe.getNumber(n) : null,
          bottom: p.bottom ? oe.getNumber(r) : null,
          widthType: y,
          heightType: x,
          width: c,
          height: h,
          aspectRatio: p.aspectRatio || null,
          centerAnchorX: T,
          centerAnchorY: m,
        }
      );
    },
    toSize: (e, t, o, n) => {
      let r = null,
        i = null,
        a = t?.sizing ? oe.getNumber(t?.sizing.width) : null,
        s = t?.sizing ? oe.getNumber(t?.sizing.height) : null,
        l = ms(e.left, e.right);
      if (a && R(l)) r = a - l;
      else if (o && xt(e.widthType)) r = o.width;
      else if (R(e.width))
        switch (e.widthType) {
          case 0:
            r = e.width;
            break;
          case 3:
            r = n ? (n.freeSpaceInParent.width / n.freeSpaceUnitDivisor.width) * e.width : null;
            break;
          case 1:
          case 4:
            a && (r = a * e.width);
            break;
          case 2:
          case 5:
            break;
          default:
            Ee(e.widthType);
        }
      let u = ms(e.top, e.bottom);
      if (s && R(u)) i = s - u;
      else if (o && xt(e.heightType)) i = o.height;
      else if (R(e.height))
        switch (e.heightType) {
          case 0:
            i = e.height;
            break;
          case 3:
            i = n ? (n.freeSpaceInParent.height / n.freeSpaceUnitDivisor.height) * e.height : null;
            break;
          case 1:
          case 4:
            s && (i = s * e.height);
            break;
          case 2:
          case 5:
            break;
          default:
            Ee(e.heightType);
        }
      return jp(r, i, e, { height: s ?? 0, width: a ?? 0 }, t?.viewport);
    },
    toRect: (e, t = null, o = null, n = !1, r = null) => {
      let i = e.left || 0,
        a = e.top || 0,
        { width: s, height: l } = Pr.toSize(e, t, o, r),
        u = t?.positioning ?? null,
        d = u ? oe.getNumber(u.width) : null,
        p = u ? oe.getNumber(u.height) : null;
      (e.left !== null
        ? (i = e.left)
        : d && e.right !== null
          ? (i = d - e.right - s)
          : d && (i = e.centerAnchorX * d - s / 2),
        e.top !== null
          ? (a = e.top)
          : p && e.bottom !== null
            ? (a = p - e.bottom - l)
            : p && (a = e.centerAnchorY * p - l / 2));
      let c = { x: i, y: a, width: s, height: l };
      return n ? N.pixelAligned(c) : c;
    },
  },
  Wp = 200,
  zp = 200;
function wo(e, t, o, n) {
  if (typeof t == "string") {
    if (t.endsWith("%") && o)
      switch (e) {
        case "maxWidth":
        case "minWidth":
          return (parseFloat(t) / 100) * o.width;
        case "maxHeight":
        case "minHeight":
          return (parseFloat(t) / 100) * o.height;
        default:
          break;
      }
    if (t.endsWith("vh")) {
      if (!n) return Hp(e);
      switch (e) {
        case "maxWidth":
        case "minWidth":
          return (parseFloat(t) / 100) * n.width;
        case "maxHeight":
        case "minHeight":
          return (parseFloat(t) / 100) * n.height;
        default:
          break;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Hp(e) {
  switch (e) {
    case "minWidth":
    case "minHeight":
      return Number.NEGATIVE_INFINITY;
    case "maxWidth":
    case "maxHeight":
      return Number.POSITIVE_INFINITY;
    default:
      Ee(e, "unknown constraint key");
  }
}
function Gp(e, t, o, n) {
  return (
    t.minHeight && (e = Math.max(wo("minHeight", t.minHeight, o, n), e)),
    t.maxHeight && (e = Math.min(wo("maxHeight", t.maxHeight, o, n), e)),
    e
  );
}
function _p(e, t, o, n) {
  return (
    t.minWidth && (e = Math.max(wo("minWidth", t.minWidth, o, n), e)),
    t.maxWidth && (e = Math.min(wo("maxWidth", t.maxWidth, o, n), e)),
    e
  );
}
function jp(e, t, o, n, r) {
  let i = _p(R(e) ? e : Wp, o, n, r),
    a = Gp(R(t) ? t : zp, o, n, r);
  return (
    R(o.aspectRatio) &&
      o.aspectRatio > 0 &&
      (R(o.left) && R(o.right)
        ? (a = i / o.aspectRatio)
        : R(o.top) && R(o.bottom)
          ? (i = a * o.aspectRatio)
          : o.widthType !== 0
            ? (a = i / o.aspectRatio)
            : (i = a * o.aspectRatio)),
    { width: i, height: a }
  );
}
function ms(e, t) {
  return !R(e) || !R(t) ? null : e + t;
}
var Ut = w(ee(), 1);
var ys = w(ee(), 1),
  hs = ys.default.createContext(void 0);
var vr;
function gs() {
  return vr !== void 0;
}
function WT(e) {
  vr = e;
}
function xs(e, t) {
  vr?.(e, t);
}
var Ts = w(te(), 1),
  Kp = "style[data-framer-css-ssr-minified]",
  $p = (() => {
    if (!$e()) return new Set();
    let e = document.querySelector(Kp)?.getAttribute("data-framer-components");
    return e ? new Set(e.split(" ")) : new Set();
  })(),
  KT = "data-framer-css-ssr";
function bs() {
  return Wa() ? H.preview : H.current();
}
var Cs = (e, t, o) => {
    if (gs() && o !== void 0 && !Xe(t)) {
      let n = Array.isArray(t)
        ? t
        : t.split(`
`);
      xs(o, n.filter(Boolean));
    }
    return Ut.default.forwardRef((n, r) => {
      let { sheet: i, cache: a } = Ut.default.useContext(hs) ?? {},
        s = o;
      if (!$e()) {
        Xe(t) && (t = t(bs(), n));
        let l = Array.isArray(t)
          ? t.join(`
`)
          : t;
        qp.add(l, s);
      }
      return (
        (0, Ut.useInsertionEffect)(() => {
          if (s && $p.has(s)) return;
          (Xe(t)
            ? t(bs(), n)
            : Array.isArray(t)
              ? t
              : t.split(`
`)
          ).forEach((u) => u && Vo(u, i, a));
        }, []),
        (0, Ts.jsx)(e, { ...n, ref: r })
      );
    });
  },
  kr = class {
    styles = new Set();
    componentIds = new Set();
    add(t, o) {
      (this.styles.add(t), o && this.componentIds.add(o));
    }
    getStyles() {
      return this.styles;
    }
    getComponentIds() {
      return this.componentIds;
    }
    clear() {
      (this.styles.clear(), this.componentIds.clear());
    }
  },
  qp = new kr();
function Ss(e) {
  if (!$a(e)) return !1;
  switch (e) {
    case "AnalyticsScopeNode":
    case "CanvasPageNode":
    case "CanvasScopeNode":
    case "ContentManagementNode":
    case "CustomCodeScopeNode":
    case "DesignPageNode":
    case "ErrorListNode":
    case "LayoutTemplateNode":
    case "LocalizationGlossaryNode":
    case "RoutesNode":
    case "ScopeNode":
    case "SmartComponentNode":
    case "VectorSetNode":
    case "WebPageNode":
      return !0;
    case "AbTestsEntityTypeRootNode":
    case "AgentDragSelectTool":
    case "AgentPanelTool":
    case "AgentSelectTool":
    case "AgentSkillNode":
    case "AgentSkillsListNode":
    case "BlockquoteStylePresetNode":
    case "BooleanShapeNode":
    case "BoxShadow":
    case "BranchNode":
    case "BranchesNode":
    case "CanvasNode":
    case "ChatTool":
    case "CodeComponentNode":
    case "CollectionReferenceVariableEditTool":
    case "CollectionItemNode":
    case "CollectionNode":
    case "Color":
    case "ColorStyleTokenListNode":
    case "ColorStyleTokenNode":
    case "ComponentPresetNode":
    case "ConicGradient":
    case "ContentManagementEntityTypeRootNode":
    case "CreateCodeComponentBaseTool":
    case "CreateFrameBaseTool":
    case "CreateShapeBaseTool":
    case "CreateTextTool":
    case "CustomCodeNode":
    case "DatabaseListNode":
    case "DatabaseNode":
    case "DatabaseTableNode":
    case "DateVariableEditTool":
    case "DesignPageEntityTypeRootNode":
    case "EntityFolderNode":
    case "EntityReferenceNode":
    case "AssetsEntityTypeRootNode":
    case "EnumVariableEditTool":
    case "ErrorNode":
    case "ExportOptions":
    case "ExternalModuleNode":
    case "ExternalModulesListNode":
    case "FeedbackTool":
    case "AuthRouteNode":
    case "FirewallRouteNode":
    case "FormBooleanInputNode":
    case "FormPlainTextInputNode":
    case "FormSelectNode":
    case "FrameNode":
    case "FunnelNode":
    case "FunnelsEntityTypeRootNode":
    case "FunnelStepActionNode":
    case "FunnelStepNode":
    case "GapTool":
    case "GradientColorStop":
    case "GradientToolManagerTool":
    case "GuideMoveTool":
    case "HeaderRouteNode":
    case "HighlightStackItemTool":
    case "HighlightStylePresetNode":
    case "HighlightTool":
    case "ImageStylePresetNode":
    case "InitialTool":
    case "InlineCodeStylePresetNode":
    case "LineAnchorMoveTool":
    case "LinearGradient":
    case "LinkStylePresetNode":
    case "LinkTool":
    case "LoadingShieldTool":
    case "LocalizationGlossaryItemNode":
    case "LocalModuleNode":
    case "LocalModulesListNode":
    case "MoveTool":
    case "MutableNode":
    case "OvalShapeNode":
    case "OverlayNode":
    case "PaddingTool":
    case "PageLinkTool":
    case "PanTool":
    case "PathCurveBendTool":
    case "PathDefaultTool":
    case "PathNode":
    case "PathSegment":
    case "PathSegmentAdditionTool":
    case "PathSegmentHandleMoveTool":
    case "PathSegmentMoveTool":
    case "PathSegmentSelectTool":
    case "PolygonShapeNode":
    case "PresetsListNode":
    case "PreviewSettings":
    case "ProxyRouteNode":
    case "RadialGradient":
    case "RadiusTool":
    case "RecoveryTool":
    case "RectangleShapeNode":
    case "RedirectRouteNode":
    case "ResizeTool":
    case "RewriteRouteNode":
    case "RichTextEditTool":
    case "RichTextNode":
    case "RichTextVariableEditTool":
    case "RootNode":
    case "RotateTool":
    case "RouteNode":
    case "RouteLocaleNode":
    case "RouteSegmentNode":
    case "RouteSegmentRootNode":
    case "SampleColorTool":
    case "ScaleTool":
    case "SelectTool":
    case "ShaderNode":
    case "Shadow":
    case "ShapeContainerNode":
    case "ShapeGroupNode":
    case "SharedEnumListNode":
    case "SharedEnumNode":
    case "SlotConnectTool":
    case "SlotNode":
    case "SlotPropertyNode":
    case "StarShapeNode":
    case "StringVariableEditTool":
    case "StyledTextDraft":
    case "SVGNode":
    case "TableStylePresetNode":
    case "TestTool":
    case "TextEditTool":
    case "TextNode":
    case "TextStylePresetNode":
    case "VekterGradientTool":
    case "VekterPathEngine":
    case "VekterTool":
    case "ViewportResizeTool":
    case "ZoomSelectTool":
    case "ZoomTool":
      return !1;
    default:
      return z(e);
  }
}
function Ns(e) {
  return e ? (e === "RootNode" ? !0 : Ir(e)) : !1;
}
function Ir(e) {
  return e
    ? !!(Xp(e) || Dr(e) || e === "OverlayNode" || e === "SlotNode" || e === "SlotPropertyNode")
    : !1;
}
function Xp(e) {
  if (!e) return !1;
  switch (e) {
    case "CodeComponentNode":
    case "FormBooleanInputNode":
    case "FormPlainTextInputNode":
    case "FormSelectNode":
    case "FrameNode":
    case "RichTextNode":
    case "ShapeContainerNode":
    case "SVGNode":
    case "TextNode":
    case "PathNode":
    case "BooleanShapeNode":
    case "ShaderNode":
    case "ShapeGroupNode":
    case "RectangleShapeNode":
    case "OvalShapeNode":
    case "StarShapeNode":
    case "PolygonShapeNode":
      return !0;
    default:
      return !1;
  }
}
function Dr(e) {
  switch (e) {
    case "PathNode":
    case "BooleanShapeNode":
    case "ShapeGroupNode":
    case "RectangleShapeNode":
    case "OvalShapeNode":
    case "StarShapeNode":
    case "PolygonShapeNode":
      return !0;
    default:
      return !1;
  }
}
function Rs(e) {
  switch (e) {
    case "CollectionNode":
    case "CollectionItemNode":
    case "ContentManagementNode":
      return !0;
    default:
      return !1;
  }
}
function QT(e) {
  switch (e) {
    case "CanvasPageNode":
    case "CanvasScopeNode":
    case "DesignPageNode":
    case "LayoutTemplateNode":
    case "SmartComponentNode":
    case "VectorSetNode":
    case "WebPageNode":
      return !0;
    default:
      return !1;
  }
}
function eV(e) {
  return e ? Ss(e) : !1;
}
function tV(e) {
  switch (e) {
    case "BlockquoteStylePresetNode":
    case "HighlightStylePresetNode":
    case "ImageStylePresetNode":
    case "InlineCodeStylePresetNode":
    case "LinkStylePresetNode":
    case "TableStylePresetNode":
    case "TextStylePresetNode":
      return !0;
    default:
      return !1;
  }
}
function oV(e) {
  switch (e) {
    case "AbTestsEntityTypeRootNode":
    case "AssetsEntityTypeRootNode":
    case "ContentManagementEntityTypeRootNode":
    case "DesignPageEntityTypeRootNode":
    case "FunnelsEntityTypeRootNode":
      return !0;
    default:
      return !1;
  }
}
function v(e, t) {
  return e?.__class === t;
}
function aV(e) {
  return v(e, "RootNode");
}
function sV(e) {
  return v(e, "AgentSkillNode");
}
function lV(e) {
  return v(e, "AgentSkillsListNode");
}
function uV(e) {
  return v(e, "DatabaseListNode");
}
function wr(e) {
  return v(e, "FrameNode");
}
function Ps(e) {
  return wr(e) && e.layout === "stack";
}
function vs(e) {
  return wr(e) && e.layout === "grid";
}
function dV(e) {
  return wr(e) && e.layout !== void 0;
}
function Lr(e) {
  return !e || (!Ps(e) && !vs(e)) ? !1 : !!e.dataIdentifier;
}
function Yp(e) {
  return !e || (!Ps(e) && !vs(e)) || e.dataIdentifier ? !1 : !!e.dataRepeaterArray;
}
function De(e) {
  return e ? Lr(e) || Yp(e) : !1;
}
function bt(e) {
  return v(e, "SmartComponentNode");
}
function Ct(e) {
  return e?.__class === "LayoutTemplateNode";
}
function ks(e) {
  return e?.__class === "VectorSetNode";
}
function Fe(e) {
  return v(e, "WebPageNode");
}
function cV(e) {
  return e?.__class === "DesignPageNode";
}
function Is(e) {
  return e?.__class === "CanvasPageNode";
}
function pV(e) {
  return v(e, "ContentManagementNode");
}
function fV(e) {
  return e?.__class === "TextNode";
}
function Tt(e) {
  return v(e, "RichTextNode");
}
function Jp(e) {
  return v(e, "CodeComponentNode");
}
function mV(e) {
  return v(e, "ShaderNode");
}
function yV(e) {
  return v(e, "OverlayNode");
}
function Ds(e) {
  return v(e, "SVGNode");
}
function Mo(e) {
  return v(e, "CollectionNode");
}
function ws(e) {
  return v(e, "CollectionItemNode");
}
function hV(e) {
  return e?.__class === "BranchNode";
}
function gV(e) {
  return v(e, "BranchesNode");
}
function Ao(e) {
  return v(e, "ShapeContainerNode");
}
function Zp(e) {
  return e?.__class === "BooleanShapeNode";
}
function Qp(e) {
  return e?.__class === "ShapeGroupNode";
}
function ef(e) {
  return e?.__class === "PathNode";
}
function tf(e) {
  return e?.__class === "RectangleShapeNode";
}
function of(e) {
  return e?.__class === "StarShapeNode";
}
function nf(e) {
  return e?.__class === "OvalShapeNode";
}
function rf(e) {
  return e?.__class === "PolygonShapeNode";
}
function xV(e) {
  return Qp(e) || Zp(e) || ef(e) || tf(e) || nf(e) || rf(e) || of(e);
}
function bV(e) {
  return v(e, "RoutesNode");
}
function CV(e) {
  return v(e, "RedirectRouteNode");
}
function TV(e) {
  return v(e, "ProxyRouteNode");
}
function VV(e) {
  return v(e, "RewriteRouteNode");
}
function SV(e) {
  return v(e, "HeaderRouteNode");
}
function NV(e) {
  return v(e, "FirewallRouteNode");
}
function RV(e) {
  return v(e, "AuthRouteNode");
}
function PV(e) {
  return v(e, "ColorStyleTokenNode");
}
function vV(e) {
  return v(e, "ColorStyleTokenListNode");
}
function kV(e) {
  return v(e, "SharedEnumListNode");
}
function Ls(e) {
  return v(e, "SharedEnumNode");
}
function IV(e) {
  return v(e, "ErrorListNode");
}
function DV(e) {
  return e?.__class === "ErrorNode";
}
function wV(e) {
  return e?.__class === "FormPlainTextInputNode";
}
function af(e) {
  return e?.__class === "FormBooleanInputNode";
}
function LV(e) {
  return af(e) && e.formBooleanInputType === "radio";
}
function MV(e) {
  return e?.__class === "FormSelectNode";
}
function AV(e) {
  return v(e, "ComponentPresetNode");
}
function EV(e) {
  return v(e, "PresetsListNode");
}
function Mr(e) {
  return e?.__class === "TextStylePresetNode";
}
function BV(e) {
  return Mr(e) && !e.replicaInfo;
}
function FV(e) {
  return Mr(e) && !!e.replicaInfo;
}
function OV(e) {
  return e?.__class === "LinkStylePresetNode";
}
function Ms(e) {
  return e?.__class === "BlockquoteStylePresetNode";
}
function WV(e) {
  return e?.__class === "TableStylePresetNode";
}
function zV(e) {
  return Ms(e) && !e.replicaInfo;
}
function HV(e) {
  return !!e?.replicaInfo && (Mr(e) || Ms(e));
}
function GV(e) {
  return e?.__class === "ImageStylePresetNode";
}
function _V(e) {
  return e?.__class === "InlineCodeStylePresetNode";
}
function jV(e) {
  return e?.__class === "HighlightStylePresetNode";
}
function Kt(e) {
  return v(e, "RouteSegmentNode");
}
function UV(e) {
  return v(e, "RouteSegmentRootNode");
}
function As(e) {
  return v(e, "SlotNode");
}
function Eo(e) {
  return v(e, "SlotPropertyNode");
}
function KV(e) {
  return v(e, "EntityFolderNode");
}
function $V(e) {
  return v(e, "EntityReferenceNode");
}
function qV(e) {
  return v(e, "ExternalModulesListNode");
}
function XV(e) {
  return e?.__class === "ExternalModuleNode";
}
function YV(e) {
  return v(e, "AnalyticsScopeNode");
}
function JV(e) {
  return e?.__class === "LocalizationGlossaryNode";
}
function ZV(e) {
  return e?.__class === "LocalizationGlossaryItemNode";
}
function QV(e) {
  return v(e, "FunnelNode");
}
function eS(e) {
  return v(e, "FunnelStepNode");
}
function tS(e) {
  return v(e, "FunnelStepActionNode");
}
function sf(e) {
  return e ? Jp(e) && e.isVectorInstance : !1;
}
function oS(e) {
  if (!sf(e)) return !1;
  let t = e.dynamicVectorSetIdentifier;
  return t?.type === "variableReference" || t?.type === "computedValue";
}
function nS(e) {
  return e?.__class === "CustomCodeScopeNode";
}
function rS(e) {
  return e?.__class === "CustomCodeNode";
}
var Ar = class {
    markAsRead() {}
  },
  Er = class extends Ar {},
  Bo = class extends Er {
    childIds = [];
    childById = new Map();
    constructor(t) {
      if ((super(), t)) for (let o of t) this.push(o);
    }
    get length() {
      return this.childIds.length;
    }
    at(t) {
      let o = this.childIds.at(t);
      if (o) return this.childById.get(o);
    }
    indexOf(t) {
      return this.findIndex((o) => o === t);
    }
    some(t) {
      for (let o = 0; o < this.childIds.length; o++) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        if (t(r, o)) return !0;
      }
      return !1;
    }
    every(t) {
      for (let o = 0; o < this.childIds.length; o++) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        if (!t(r, o)) return !1;
      }
      return !0;
    }
    forEach(t) {
      for (let o = 0; o < this.childIds.length; o++) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        t(r, o);
      }
    }
    map(t) {
      let o = Array(this.childIds.length);
      for (let n = 0; n < this.childIds.length; n++) {
        let r = this.childIds[n],
          i = this.childById.get(r);
        o[n] = t(i, n);
      }
      return o;
    }
    reduce(t, o) {
      let n = o;
      for (let r = 0; r < this.childIds.length; r++) {
        let i = this.childIds[r],
          a = this.childById.get(i);
        n = t(n, a, r);
      }
      return n;
    }
    filter(t) {
      let o = [];
      for (let n = 0; n < this.childIds.length; n++) {
        let r = this.childIds[n],
          i = this.childById.get(r);
        t(i, n) && o.push(i);
      }
      return o;
    }
    sort(t) {
      let o = this.toArray().sort(t);
      for (let n = 0; n < o.length; n++) this.childIds[n] = o[n].id;
    }
    find(t) {
      let o = this.findIndex(t);
      if (o !== -1) return this.at(o);
    }
    findIndex(t) {
      for (let o = 0; o < this.childIds.length; o++) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        if (t(r, o)) return o;
      }
      return -1;
    }
    findLast(t) {
      let o = this.findLastIndex(t);
      if (o !== -1) return this.at(o);
    }
    findLastIndex(t) {
      for (let o = this.childIds.length - 1; o >= 0; o--) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        if (t(r, o)) return o;
      }
      return -1;
    }
    slice(t, o) {
      let n = this.childIds.slice(t, o),
        r = Array(n.length);
      for (let i = 0; i < n.length; i++) {
        let a = n[i],
          s = this.childById.get(a);
        r[i] = s;
      }
      return r;
    }
    splice(t, o = 1 / 0, ...n) {
      let r = n.map((a) => a.id),
        i = this.childIds.splice(t, o, ...r);
      for (let a of i) this.childById.delete(a);
      for (let a of n) this.childById.set(a.id, a);
    }
    push(...t) {
      for (let o of t) (this.childIds.push(o.id), this.childById.set(o.id, o));
    }
    swap(t) {
      this.childById.has(t.id) && this.childById.set(t.id, t);
    }
    toArray() {
      let t = Array(this.childIds.length);
      for (let o = 0; o < this.childIds.length; o++) {
        let n = this.childIds[o],
          r = this.childById.get(n);
        t[o] = r;
      }
      return t;
    }
    *[Symbol.iterator]() {
      for (let t = 0; t < this.childIds.length; t++) {
        let o = this.childIds[t];
        yield this.childById.get(o);
      }
    }
  };
var dS = {},
  lf = "children";
function uf(e) {
  return lf in e && e.children !== void 0;
}
var df = new Bo();
function Es(e) {
  return uf(e) ? e.children : df;
}
function yS(e) {
  let t = e;
  switch (t) {
    case "any":
    case "any-prefer-fixed":
    case "auto":
    case "fixed":
      return !0;
    case "__legacy":
      return !1;
    default:
      return !1;
  }
}
function hS(e) {
  return e > 0 ? "any" : "__legacy";
}
function gS(e) {
  switch (e) {
    case "any":
    case "auto":
      return !0;
    case "any-prefer-fixed":
    case "fixed":
    case "__legacy":
      return !1;
    default:
      z(e);
  }
}
function xS(e) {
  switch (e) {
    case "any":
    case "any-prefer-fixed":
    case "auto":
      return !0;
    case "fixed":
    case "__legacy":
      return !1;
    default:
      z(e);
  }
}
function bS(e) {
  switch (e) {
    case "any":
    case "any-prefer-fixed":
    case "fixed":
    case "__legacy":
      return !0;
    case "auto":
      return !1;
    default:
      z(e);
  }
}
function CS(e) {
  let t = e.framerContractVersion;
  if (!t) return 0;
  let o = parseInt(t, 10);
  return !Number.isFinite(o) || o < 0 ? 0 : o;
}
function TS(e, t) {
  return e?.[t] !== void 0;
}
function Oo(e, t) {
  if (!k(e))
    for (let o in e) {
      let n = e[o],
        r = n?.min ?? 0,
        i = n?.max ?? 1 / 0;
      if (t >= r && t <= i) return o;
    }
}
var cf = "usesDOMRect";
function Bs(e) {
  return cf in e;
}
var DS = { layoutTemplateIdentifierOverride: void 0 },
  pf = "layoutTemplateIdentifier";
function Os(e) {
  return e ? pf in e : !1;
}
function Ws(e, t) {
  if (!t || !Ht(t)) return;
  let o = e.getScopeNodeFor(t);
  if (Os(o)) return o.layoutTemplateIdentifier;
}
function wS(e) {
  return !!(Os(e) && e.layoutTemplateIdentifier);
}
function zs(e) {
  return !e || !Bs(e) ? !1 : !!e.usesLayoutTemplateRectForModuleIdentifierCached();
}
function ff(e, t) {
  let o = e.framerDefaultVariant,
    n = e.framerBreakpoints;
  if (!n) return o;
  let r = JSON.parse(n);
  return Oo(r, t) ?? o;
}
function LS(e, t, o) {
  let n = t.componentForIdentifier(e)?.annotations;
  if (n) return ff(n, o);
}
function Hs(e, t) {
  let o = mf(t);
  return o ? e.getNodeWithTrait(o, Mo) : null;
}
function mf(e) {
  if (!e) return null;
  let t = Te(e);
  return !yt(t) || !Ce(t) || t.type !== "collection" ? null : t.localIdName;
}
function _S(e) {
  switch (e.type) {
    case "slug":
      return "string";
    case "sharedtype":
      return e.kind;
    case "controlReference":
    case "nodePropertyControlReference":
      return e.expectedType === "segmentedenum" ? "enum" : e.expectedType;
    default:
      return e.type;
  }
}
var yf = {
  boolean: !0,
  date: !0,
  enum: !0,
  number: !0,
  dimension: !0,
  string: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  sharedtype: !0,
  object: !0,
  controlReference: !0,
};
function Gs(e) {
  if (e.type === "controlReference") {
    if (e.expectedType !== "enum") return !1;
    let t = Te(e.entityIdentifier);
    return yt(t) && t.type === "collection";
  }
  return (
    e.type === "ref" ||
    e.type === "boolean" ||
    e.type === "string" ||
    e.type === "number" ||
    e.type === "date" ||
    e.type === "collectionreference" ||
    e.type === "multicollectionreference"
  );
}
function jS(e) {
  return e.type !== "controlReference"
    ? Gs({ type: e.type })
    : e.expectedType === "segmentedenum"
      ? !1
      : Gs({ type: e.type, expectedType: e.expectedType, entityIdentifier: e.entityIdentifier });
}
function hf(e) {
  return e === "WebPage" || e === "SmartComponent";
}
function gf(e, t) {
  return hf(t) ? Object.hasOwn(yf, e) : !1;
}
function xf(e, t) {
  return gf(e.type, t) ? (e.type !== "controlReference" ? !0 : e.expectedType !== "file") : !1;
}
function X(e, t) {
  return xf(e, t) && e.optional === !0;
}
function Vt(e) {
  return !Aa(e) && e.type !== "divider";
}
function US(e) {
  return e.type === "string";
}
function KS(e) {
  return e.type === "richtext";
}
function $S(e) {
  return e.type === "slug";
}
function qS(e) {
  return e.type === "date";
}
function bf(e) {
  return e.type === "collectionreference";
}
function Cf(e) {
  return e.type === "multicollectionreference";
}
function XS(e) {
  return bf(e) || Cf(e);
}
function Tf(e) {
  return Vt(e) && No(e.type);
}
var YS = Tf;
function JS(e) {
  return e?.type === "divider";
}
function Vf(e) {
  return e.type === "array";
}
function ZS(e) {
  return e.type === "object";
}
function Sf(e) {
  return e.type === "image";
}
function Nf(e) {
  return Vf(e) && e.itemVariables.length === 1 && e.itemVariables.every(Sf);
}
function Fr(e) {
  return Nf(e) && e.displayGalleryAsArray !== !0;
}
var Rf = { string: !0, richtext: !0, enum: !0 };
function Pf(e) {
  return Vt(e) ? e.type in Rf : !1;
}
function js(e) {
  return Pf(e) && e.preventLocalization === !0;
}
function QS(e) {
  return e.fallbackValue === "associatedVariable" && !!e.associatedStringVariable;
}
var vf = {
  "3g2": "video/3gpp2",
  "3gp": "video/3gpp",
  "3gpp": "video/3gpp",
  "3mf": "model/3mf",
  aac: "audio/aac",
  ac: "application/pkix-attr-cert",
  adp: "audio/adpcm",
  adts: "audio/aac",
  ai: "application/postscript",
  aml: "application/automationml-aml+xml",
  amlx: "application/automationml-amlx+zip",
  amr: "audio/amr",
  apng: "image/apng",
  appcache: "text/cache-manifest",
  appinstaller: "application/appinstaller",
  appx: "application/appx",
  appxbundle: "application/appxbundle",
  asc: "application/pgp-keys",
  atom: "application/atom+xml",
  atomcat: "application/atomcat+xml",
  atomdeleted: "application/atomdeleted+xml",
  atomsvc: "application/atomsvc+xml",
  au: "audio/basic",
  avci: "image/avci",
  avcs: "image/avcs",
  avif: "image/avif",
  aw: "application/applixware",
  bdoc: "application/bdoc",
  bin: "application/octet-stream",
  bmp: "image/bmp",
  bpk: "application/octet-stream",
  btf: "image/prs.btif",
  btif: "image/prs.btif",
  buffer: "application/octet-stream",
  ccxml: "application/ccxml+xml",
  cdfx: "application/cdfx+xml",
  cdmia: "application/cdmi-capability",
  cdmic: "application/cdmi-container",
  cdmid: "application/cdmi-domain",
  cdmio: "application/cdmi-object",
  cdmiq: "application/cdmi-queue",
  cer: "application/pkix-cert",
  cgm: "image/cgm",
  cjs: "application/node",
  class: "application/java-vm",
  coffee: "text/coffeescript",
  conf: "text/plain",
  cpl: "application/cpl+xml",
  cpt: "application/mac-compactpro",
  crl: "application/pkix-crl",
  css: "text/css",
  csv: "text/csv",
  cu: "application/cu-seeme",
  cwl: "application/cwl",
  cww: "application/prs.cww",
  davmount: "application/davmount+xml",
  dbk: "application/docbook+xml",
  deb: "application/octet-stream",
  def: "text/plain",
  deploy: "application/octet-stream",
  dib: "image/bmp",
  "disposition-notification": "message/disposition-notification",
  dist: "application/octet-stream",
  distz: "application/octet-stream",
  dll: "application/octet-stream",
  dmg: "application/octet-stream",
  dms: "application/octet-stream",
  doc: "application/msword",
  dot: "application/msword",
  dpx: "image/dpx",
  drle: "image/dicom-rle",
  dsc: "text/prs.lines.tag",
  dssc: "application/dssc+der",
  dtd: "application/xml-dtd",
  dump: "application/octet-stream",
  dwd: "application/atsc-dwd+xml",
  ear: "application/java-archive",
  ecma: "application/ecmascript",
  elc: "application/octet-stream",
  emf: "image/emf",
  eml: "message/rfc822",
  emma: "application/emma+xml",
  emotionml: "application/emotionml+xml",
  eps: "application/postscript",
  epub: "application/epub+zip",
  exe: "application/octet-stream",
  exi: "application/exi",
  exp: "application/express",
  exr: "image/aces",
  ez: "application/andrew-inset",
  fdf: "application/fdf",
  fdt: "application/fdt+xml",
  fits: "image/fits",
  g3: "image/g3fax",
  gbr: "application/rpki-ghostbusters",
  geojson: "application/geo+json",
  gif: "image/gif",
  glb: "model/gltf-binary",
  gltf: "model/gltf+json",
  gml: "application/gml+xml",
  gpx: "application/gpx+xml",
  gram: "application/srgs",
  grxml: "application/srgs+xml",
  gxf: "application/gxf",
  gz: "application/gzip",
  h261: "video/h261",
  h263: "video/h263",
  h264: "video/h264",
  heic: "image/heic",
  heics: "image/heic-sequence",
  heif: "image/heif",
  heifs: "image/heif-sequence",
  hej2: "image/hej2k",
  held: "application/atsc-held+xml",
  hjson: "application/hjson",
  hlp: "application/winhlp",
  hqx: "application/mac-binhex40",
  hsj2: "image/hsj2",
  htm: "text/html",
  html: "text/html",
  ics: "text/calendar",
  ief: "image/ief",
  ifb: "text/calendar",
  iges: "model/iges",
  igs: "model/iges",
  img: "application/octet-stream",
  in: "text/plain",
  ini: "text/plain",
  ink: "application/inkml+xml",
  inkml: "application/inkml+xml",
  ipfix: "application/ipfix",
  iso: "application/octet-stream",
  its: "application/its+xml",
  jade: "text/jade",
  jar: "application/java-archive",
  jhc: "image/jphc",
  jls: "image/jls",
  jp2: "image/jp2",
  jpe: "image/jpeg",
  jpeg: "image/jpeg",
  jpf: "image/jpx",
  jpg: "image/jpeg",
  jpg2: "image/jp2",
  jpgm: "image/jpm",
  jpgv: "video/jpeg",
  jph: "image/jph",
  jpm: "image/jpm",
  jpx: "image/jpx",
  js: "text/javascript",
  json: "application/json",
  json5: "application/json5",
  jsonld: "application/ld+json",
  jsonml: "application/jsonml+json",
  jsx: "text/jsx",
  jt: "model/jt",
  jxl: "image/jxl",
  jxr: "image/jxr",
  jxra: "image/jxra",
  jxrs: "image/jxrs",
  jxs: "image/jxs",
  jxsc: "image/jxsc",
  jxsi: "image/jxsi",
  jxss: "image/jxss",
  kar: "audio/midi",
  ktx: "image/ktx",
  ktx2: "image/ktx2",
  less: "text/less",
  lgr: "application/lgr+xml",
  list: "text/plain",
  litcoffee: "text/coffeescript",
  log: "text/plain",
  lostxml: "application/lost+xml",
  lrf: "application/octet-stream",
  m1v: "video/mpeg",
  m21: "application/mp21",
  m2a: "audio/mpeg",
  m2t: "video/mp2t",
  m2ts: "video/mp2t",
  m2v: "video/mpeg",
  m3a: "audio/mpeg",
  m4a: "audio/mp4",
  m4p: "application/mp4",
  m4s: "video/iso.segment",
  ma: "application/mathematica",
  mads: "application/mads+xml",
  maei: "application/mmt-aei+xml",
  man: "text/troff",
  manifest: "text/cache-manifest",
  map: "application/json",
  mar: "application/octet-stream",
  markdown: "text/markdown",
  mathml: "application/mathml+xml",
  mb: "application/mathematica",
  mbox: "application/mbox",
  md: "text/markdown",
  mdx: "text/mdx",
  me: "text/troff",
  mesh: "model/mesh",
  meta4: "application/metalink4+xml",
  metalink: "application/metalink+xml",
  mets: "application/mets+xml",
  mft: "application/rpki-manifest",
  mid: "audio/midi",
  midi: "audio/midi",
  mime: "message/rfc822",
  mj2: "video/mj2",
  mjp2: "video/mj2",
  mjs: "text/javascript",
  mml: "text/mathml",
  mods: "application/mods+xml",
  mov: "video/quicktime",
  mp2: "audio/mpeg",
  mp21: "application/mp21",
  mp2a: "audio/mpeg",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  mp4a: "audio/mp4",
  mp4s: "application/mp4",
  mp4v: "video/mp4",
  mpd: "application/dash+xml",
  mpe: "video/mpeg",
  mpeg: "video/mpeg",
  mpf: "application/media-policy-dataset+xml",
  mpg: "video/mpeg",
  mpg4: "video/mp4",
  mpga: "audio/mpeg",
  mpp: "application/dash-patch+xml",
  mrc: "application/marc",
  mrcx: "application/marcxml+xml",
  ms: "text/troff",
  mscml: "application/mediaservercontrol+xml",
  msh: "model/mesh",
  msi: "application/octet-stream",
  msix: "application/msix",
  msixbundle: "application/msixbundle",
  msm: "application/octet-stream",
  msp: "application/octet-stream",
  mtl: "model/mtl",
  mts: "video/mp2t",
  musd: "application/mmt-usd+xml",
  mxf: "application/mxf",
  mxmf: "audio/mobile-xmf",
  mxml: "application/xv+xml",
  n3: "text/n3",
  nb: "application/mathematica",
  nq: "application/n-quads",
  nt: "application/n-triples",
  obj: "model/obj",
  oda: "application/oda",
  oga: "audio/ogg",
  ogg: "audio/ogg",
  ogv: "video/ogg",
  ogx: "application/ogg",
  omdoc: "application/omdoc+xml",
  onepkg: "application/onenote",
  onetmp: "application/onenote",
  onetoc: "application/onenote",
  onetoc2: "application/onenote",
  opf: "application/oebps-package+xml",
  opus: "audio/ogg",
  otf: "font/otf",
  owl: "application/rdf+xml",
  oxps: "application/oxps",
  p10: "application/pkcs10",
  p7c: "application/pkcs7-mime",
  p7m: "application/pkcs7-mime",
  p7s: "application/pkcs7-signature",
  p8: "application/pkcs8",
  pdf: "application/pdf",
  pfr: "application/font-tdpfr",
  pgp: "application/pgp-encrypted",
  pkg: "application/octet-stream",
  pki: "application/pkixcmp",
  pkipath: "application/pkix-pkipath",
  pls: "application/pls+xml",
  png: "image/png",
  prc: "model/prc",
  prf: "application/pics-rules",
  provx: "application/provenance+xml",
  ps: "application/postscript",
  pskcxml: "application/pskc+xml",
  pti: "image/prs.pti",
  qt: "video/quicktime",
  raml: "application/raml+yaml",
  rapd: "application/route-apd+xml",
  rdf: "application/rdf+xml",
  relo: "application/p2p-overlay+xml",
  rif: "application/reginfo+xml",
  rl: "application/resource-lists+xml",
  rld: "application/resource-lists-diff+xml",
  rmi: "audio/midi",
  rnc: "application/relax-ng-compact-syntax",
  rng: "application/xml",
  roa: "application/rpki-roa",
  roff: "text/troff",
  rq: "application/sparql-query",
  rs: "application/rls-services+xml",
  rsat: "application/atsc-rsat+xml",
  rsd: "application/rsd+xml",
  rsheet: "application/urc-ressheet+xml",
  rss: "application/rss+xml",
  rtf: "text/rtf",
  rtx: "text/richtext",
  rusd: "application/route-usd+xml",
  s3m: "audio/s3m",
  sbml: "application/sbml+xml",
  scq: "application/scvp-cv-request",
  scs: "application/scvp-cv-response",
  sdp: "application/sdp",
  senmlx: "application/senml+xml",
  sensmlx: "application/sensml+xml",
  ser: "application/java-serialized-object",
  setpay: "application/set-payment-initiation",
  setreg: "application/set-registration-initiation",
  sgi: "image/sgi",
  sgm: "text/sgml",
  sgml: "text/sgml",
  shex: "text/shex",
  shf: "application/shf+xml",
  shtml: "text/html",
  sieve: "application/sieve",
  sig: "application/pgp-signature",
  sil: "audio/silk",
  silo: "model/mesh",
  siv: "application/sieve",
  slim: "text/slim",
  slm: "text/slim",
  sls: "application/route-s-tsid+xml",
  smi: "application/smil+xml",
  smil: "application/smil+xml",
  snd: "audio/basic",
  so: "application/octet-stream",
  spdx: "text/spdx",
  spp: "application/scvp-vp-response",
  spq: "application/scvp-vp-request",
  spx: "audio/ogg",
  sql: "application/sql",
  sru: "application/sru+xml",
  srx: "application/sparql-results+xml",
  ssdl: "application/ssdl+xml",
  ssml: "application/ssml+xml",
  stk: "application/hyperstudio",
  stl: "model/stl",
  stpx: "model/step+xml",
  stpxz: "model/step-xml+zip",
  stpz: "model/step+zip",
  styl: "text/stylus",
  stylus: "text/stylus",
  svg: "image/svg+xml",
  svgz: "image/svg+xml",
  swidtag: "application/swid+xml",
  t: "text/troff",
  t38: "image/t38",
  td: "application/urc-targetdesc+xml",
  tei: "application/tei+xml",
  teicorpus: "application/tei+xml",
  text: "text/plain",
  tfi: "application/thraud+xml",
  tfx: "image/tiff-fx",
  tif: "image/tiff",
  tiff: "image/tiff",
  toml: "application/toml",
  tr: "text/troff",
  trig: "application/trig",
  ts: "video/mp2t",
  tsd: "application/timestamped-data",
  tsv: "text/tab-separated-values",
  ttc: "font/collection",
  ttf: "font/ttf",
  ttl: "text/turtle",
  ttml: "application/ttml+xml",
  txt: "text/plain",
  u3d: "model/u3d",
  u8dsn: "message/global-delivery-status",
  u8hdr: "message/global-headers",
  u8mdn: "message/global-disposition-notification",
  u8msg: "message/global",
  ubj: "application/ubjson",
  uri: "text/uri-list",
  uris: "text/uri-list",
  urls: "text/uri-list",
  vcard: "text/vcard",
  vrml: "model/vrml",
  vtt: "text/vtt",
  vxml: "application/voicexml+xml",
  war: "application/java-archive",
  wasm: "application/wasm",
  wav: "audio/wav",
  weba: "audio/webm",
  webm: "video/webm",
  webmanifest: "application/manifest+json",
  webp: "image/webp",
  wgsl: "text/wgsl",
  wgt: "application/widget",
  wif: "application/watcherinfo+xml",
  wmf: "image/wmf",
  woff: "font/woff",
  woff2: "font/woff2",
  wrl: "model/vrml",
  wsdl: "application/wsdl+xml",
  wspolicy: "application/wspolicy+xml",
  x3d: "model/x3d+xml",
  x3db: "model/x3d+fastinfoset",
  x3dbz: "model/x3d+binary",
  x3dv: "model/x3d-vrml",
  x3dvz: "model/x3d+vrml",
  x3dz: "model/x3d+xml",
  xaml: "application/xaml+xml",
  xav: "application/xcap-att+xml",
  xca: "application/xcap-caps+xml",
  xcs: "application/calendar+xml",
  xdf: "application/xcap-diff+xml",
  xdssc: "application/dssc+xml",
  xel: "application/xcap-el+xml",
  xenc: "application/xenc+xml",
  xer: "application/patch-ops-error+xml",
  xfdf: "application/xfdf",
  xht: "application/xhtml+xml",
  xhtml: "application/xhtml+xml",
  xhvml: "application/xv+xml",
  xlf: "application/xliff+xml",
  xm: "audio/xm",
  xml: "text/xml",
  xns: "application/xcap-ns+xml",
  xop: "application/xop+xml",
  xpl: "application/xproc+xml",
  xsd: "application/xml",
  xsf: "application/prs.xsf+xml",
  xsl: "application/xml",
  xslt: "application/xml",
  xspf: "application/xspf+xml",
  xvm: "application/xv+xml",
  xvml: "application/xv+xml",
  yaml: "text/yaml",
  yang: "application/yang",
  yin: "application/yin+xml",
  yml: "text/yaml",
  zip: "application/zip",
};
function Us(e) {
  let t = ("" + e).trim().toLowerCase(),
    o = t.lastIndexOf(".");
  return vf[~o ? t.substring(++o) : t];
}
var kf = { auto: !0, lossless: !0, small: !0, medium: !0, large: !0, full: !0 };
function Ks(e) {
  return ns(e) && e in kf;
}
var Wo = "framer/asset-reference,";
function If(e) {
  return e.startsWith(`data:${Wo}`);
}
function uN(e) {
  return Us(e)?.startsWith("image/") ?? !1;
}
var $s = "originalFilename",
  qs = "packageIdentifier",
  Xs = "preferredSize",
  Ys = "presetName",
  Js = "width",
  Zs = "height";
function Qs(e, t = null, o = null, n = null, r = null, i = null) {
  V(e !== "", "Can\u2019t create asset reference for empty identifier");
  let a = new URL(`data:${Wo}${e}`);
  return (
    o && a.searchParams.set($s, o),
    t && a.searchParams.set(qs, t),
    n && a.searchParams.set(Xs, n),
    r && a.searchParams.set(Ys, r),
    i && (a.searchParams.set(Js, i.width.toString()), a.searchParams.set(Zs, i.height.toString())),
    a.href
  );
}
function dN({
  identifier: e,
  preferredSize: t,
  intrinsicSize: o,
  packageIdentifier: n,
  originalFilename: r,
  presetName: i,
}) {
  return Qs(e, n, r, t, i, o);
}
function cN(e) {
  return Qs(
    e.identifier,
    e.packageIdentifier,
    e.originalFilename,
    e.preferredSize,
    e.presetName,
    e.intrinsicSize
  );
}
function el(e) {
  if (If(e))
    try {
      let t = new URL(e),
        o = t.pathname.substring(Wo.length),
        n = t.searchParams.get($s),
        r = t.searchParams.get(qs),
        i = t.searchParams.get(Xs),
        a = t.searchParams.get(Ys),
        s = t.searchParams.get(Js),
        l = t.searchParams.get(Zs);
      return {
        identifier: o,
        originalFilename: n,
        packageIdentifier: r,
        preferredSize: Ks(i) ? i : void 0,
        presetName: a,
        fileExtension: n && Df(n),
        intrinsicSize: s && l ? { width: parseInt(s), height: parseInt(l) } : void 0,
      };
    } catch {
      return;
    }
}
function Df(e) {
  return e.split(".").pop() ?? "";
}
var St = "default",
  tl = "include";
function fN(e, t) {
  return t === St ? tl : (e.localeConfig?.[t]?.inclusion ?? tl);
}
var nl = (e) => {
    let t = N.fromRect(e.getBoundingClientRect());
    return ((t.x = t.x + pt.scrollX), (t.y = t.y + pt.scrollY), t);
  },
  wf = (e) => N.merge(...e.map(nl)),
  Lf = (e, t) => {
    let o = rl(e, t);
    return { x: o.x, y: o.y, width: e.width, height: e.height };
  },
  Mf = (e, t) => {
    let o = il(e, t);
    return { x: o.x, y: o.y, width: e.width, height: e.height };
  },
  Or = (e) => {
    let t = e.getBoundingClientRect();
    return { x: t.left + pt.scrollX, y: t.top + pt.scrollY, width: t.width, height: t.height };
  },
  Af = (e) => ({ x: e.pageX, y: e.pageY }),
  Ef = (e) => ({ x: e.clientX, y: e.clientY }),
  rl = (e, t) => {
    let o = Or(t);
    return { x: e.x + o.x, y: e.y + o.y };
  },
  il = (e, t) => {
    let o = Or(t);
    return { x: e.x - o.x, y: e.y - o.y };
  },
  xN = (e, t = {}) => {
    let o = new KeyboardEvent("keydown", { bubbles: !0, keyCode: e, ...t }),
      n = document.activeElement;
    n && n.dispatchEvent(o);
  },
  bN = {
    frameFromElement: nl,
    frameFromElements: wf,
    convertToPageFrame: Lf,
    convertFromPageFrame: Mf,
    getPageFrame: Or,
    fromEventForPage: Af,
    fromEventForClient: Ef,
    convertToPagePoint: rl,
    convertFromPagePoint: il,
  },
  ol,
  Bf = !Da() && typeof Document < "u" && typeof Document.parseHTMLUnsafe == "function";
function al(e, t) {
  return Bf && !t
    ? Document.parseHTMLUnsafe(e)
    : ((ol ??= new DOMParser()), ol.parseFromString(e, t ?? "text/html"));
}
function CN(e) {
  return e
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
var Ff = /&(?:[gl]t|quot|#39|amp|#6[02]|#34|apos|#38);/gu,
  Of = {
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&amp;": "&",
    "&#60;": "<",
    "&#62;": ">",
    "&#34;": '"',
    "&apos;": "'",
    "&#38;": "&",
  };
function TN(e) {
  return e.replace(Ff, (t) => Of[t]);
}
var Wf = new Set(["/404.html", "/404", "/404/"]),
  sl = new Set(Array.from(Wf).map((e) => e.replaceAll("/", "")));
var ll = {
    aa: "Afar",
    ab: "Abkhazian",
    ae: "Avestan",
    af: "Afrikaans",
    ak: "Akan",
    sq: "Albanian",
    am: "Amharic",
    an: "Aragonese",
    ar: "Arabic",
    hy: "Armenian",
    as: "Assamese",
    asa: "Asu",
    av: "Avaric",
    ay: "Aymara",
    az: "Azerbaijani",
    "az-Cyrl": "Azerbaijani (Cyrillic)",
    "az-Latn": "Azerbaijani (Latin)",
    bm: "Bambara",
    ba: "Bashkir",
    eu: "Basque",
    be: "Belarusian",
    bem: "Bemba",
    bez: "Bena",
    bn: "Bengali",
    bi: "Bislama",
    bs: "Bosnian",
    br: "Breton",
    bg: "Bulgarian",
    my: "Burmese",
    "yue-Hant": "Cantonese (Traditional)",
    ca: "Catalan",
    tzm: "Central Morocco Tamazight",
    "tzm-Latn": "Central Morocco Tamazight (Latin)",
    chr: "Cherokee",
    ch: "Chamorro",
    ce: "Chechen",
    ny: "Chichewa, Chewa, Nyanja",
    cgg: "Chiga",
    zh: "Chinese",
    "zh-Hans": "Chinese (Simplified Han)",
    "zh-Hant": "Chinese (Traditional Han)",
    cu: "Church Slavic, Old Slavonic",
    cv: "Chuvash",
    kw: "Cornish",
    co: "Corsican",
    cr: "Cree",
    hr: "Croatian",
    cs: "Czech",
    da: "Danish",
    dv: "Divehi, Dhivehi, Maldivian",
    nl: "Dutch",
    dz: "Dzongkha",
    ebu: "Embu",
    en: "English",
    eo: "Esperanto",
    et: "Estonian",
    ee: "Ewe",
    fo: "Faroese",
    fil: "Filipino",
    fi: "Finnish",
    fj: "Fijian",
    fr: "French",
    ff: "Fulah",
    gd: "Gaelic, Scottish Gaelic",
    gl: "Galician",
    lg: "Ganda",
    ka: "Georgian",
    de: "German",
    el: "Greek",
    gn: "Guarani",
    gu: "Gujarati",
    guz: "Gusii",
    ht: "Haitian, Haitian Creole",
    ha: "Hausa",
    "ha-Latn": "Hausa (Latin)",
    haw: "Hawaiian",
    he: "Hebrew",
    hz: "Herero",
    hi: "Hindi",
    ho: "Hiri Motu",
    hu: "Hungarian",
    is: "Icelandic",
    io: "Ido",
    ig: "Igbo",
    id: "Indonesian",
    ia: "Interlingua",
    ie: "Interlingue, Occidental",
    iu: "Inuktitut",
    ik: "Inupiaq",
    ga: "Irish",
    it: "Italian",
    ja: "Japanese",
    jv: "Javanese",
    kea: "Kabuverdianu",
    kab: "Kabyle",
    kl: "Kalaallisut",
    kln: "Kalenjin",
    kam: "Kamba",
    kn: "Kannada",
    kr: "Kanuri",
    ks: "Kashmiri",
    kk: "Kazakh",
    "kk-Cyrl": "Kazakh (Cyrillic)",
    km: "Khmer",
    ki: "Kikuyu",
    rw: "Kinyarwanda",
    ky: "Kirghiz, Kyrgyz",
    kv: "Komi",
    kg: "Kongo",
    kok: "Konkani",
    ko: "Korean",
    khq: "Koyra Chiini",
    ses: "Koyraboro Senni",
    kj: "Kuanyama, Kwanyama",
    ku: "Kurdish",
    lag: "Langi",
    lo: "Lao",
    la: "Latin",
    lv: "Latvian",
    li: "Limburgan, Limburger, Limburgish",
    ln: "Lingala",
    lt: "Lithuanian",
    lu: "Luba-Katanga",
    luo: "Luo",
    lb: "Luxembourgish, Letzeburgesch",
    luy: "Luyia",
    mk: "Macedonian",
    jmc: "Machame",
    kde: "Makonde",
    mg: "Malagasy",
    ms: "Malay",
    ml: "Malayalam",
    mt: "Maltese",
    gv: "Manx",
    mi: "Maori",
    na: "Nauru",
    mr: "Marathi",
    mh: "Marshallese",
    mas: "Masai",
    nv: "Navajo, Navaho",
    mer: "Meru",
    mn: "Mongolian",
    cnr: "Montenegrin",
    mfe: "Morisyen",
    naq: "Nama",
    ne: "Nepali",
    ng: "Ndonga",
    se: "Northern Sami",
    nd: "North Ndebele",
    nb: "Norwegian Bokm\xE5l",
    nn: "Norwegian Nynorsk",
    no: "Norwegian",
    nyn: "Nyankole",
    oc: "Occitan",
    oj: "Ojibwa",
    or: "Oriya",
    om: "Oromo",
    os: "Ossetian, Ossetic",
    pi: "Pali",
    ps: "Pashto",
    fa: "Persian",
    pl: "Polish",
    pt: "Portuguese",
    pa: "Punjabi",
    "pa-Arab": "Punjabi (Arabic)",
    "pa-Guru": "Punjabi (Gurmukhi)",
    qu: "Quechua",
    ro: "Romanian",
    rm: "Romansh",
    rof: "Rombo",
    rn: "Rundi",
    ru: "Russian",
    rwk: "Rwa",
    sm: "Samoan",
    saq: "Samburu",
    sg: "Sango",
    sa: "Sanskrit",
    sc: "Sardinian",
    seh: "Sena",
    sr: "Serbian",
    "sr-Cyrl": "Serbian (Cyrillic)",
    "sr-Latn": "Serbian (Latin)",
    sn: "Shona",
    ii: "Sichuan Yi",
    sd: "Sindhi",
    si: "Sinhala",
    sk: "Slovak",
    sl: "Slovenian",
    xog: "Soga",
    so: "Somali",
    st: "Southern Sotho",
    nr: "South Ndebele",
    es: "Spanish",
    su: "Sundanese",
    sw: "Swahili",
    ss: "Swati",
    sv: "Swedish",
    gsw: "Swiss German",
    shi: "Tachelhit",
    "shi-Latn": "Tachelhit (Latin)",
    "shi-Tfng": "Tachelhit (Tifinagh)",
    tl: "Tagalog",
    ty: "Tahitian",
    dav: "Taita",
    tg: "Tajik",
    ta: "Tamil",
    tt: "Tatar",
    te: "Telugu",
    teo: "Teso",
    th: "Thai",
    bo: "Tibetan",
    ti: "Tigrinya",
    to: "Tonga",
    ts: "Tsonga",
    tn: "Tswana",
    tr: "Turkish",
    tk: "Turkmen",
    tw: "Twi",
    ug: "Uighur, Uyghur",
    uk: "Ukrainian",
    ur: "Urdu",
    uz: "Uzbek",
    "uz-Arab": "Uzbek (Arabic)",
    "uz-Cyrl": "Uzbek (Cyrillic)",
    "uz-Latn": "Uzbek (Latin)",
    ve: "Venda",
    vi: "Vietnamese",
    vo: "Volap\xFCk",
    vun: "Vunjo",
    wa: "Walloon",
    cy: "Welsh",
    fy: "Western Frisian",
    wo: "Wolof",
    xh: "Xhosa",
    yi: "Yiddish",
    yo: "Yoruba",
    za: "Zhuang, Chuang",
    zu: "Zulu",
  },
  ul = {
    AL: "Albania",
    AS: "American Samoa",
    AR: "Argentina",
    AM: "Armenia",
    AT: "Austria",
    AU: "Australia",
    AZ: "Azerbaijan",
    BA: "Bosnia and Herzegovina",
    BD: "Bangladesh",
    BE: "Belgium",
    BF: "Burkina Faso",
    BG: "Bulgaria",
    BH: "Bahrain",
    BI: "Burundi",
    BJ: "Benin",
    BL: "Saint Barth\xE9lemy",
    BN: "Brunei",
    BO: "Bolivia",
    BR: "Brazil",
    BW: "Botswana",
    BY: "Belarus",
    BZ: "Belize",
    CA: "Canada",
    CD: "Congo - Kinshasa",
    CF: "Central African Republic",
    CG: "Congo - Brazzaville",
    CH: "Switzerland",
    CI: "C\xF4te d\u2019Ivoire",
    CL: "Chile",
    CM: "Cameroon",
    CV: "Cape Verde",
    CN: "China",
    CO: "Colombia",
    CR: "Costa Rica",
    CY: "Cyprus",
    CZ: "Czechia",
    DE: "Germany",
    DJ: "Djibouti",
    DK: "Denmark",
    DO: "Dominican Republic",
    DZ: "Algeria",
    EC: "Ecuador",
    EE: "Estonia",
    EG: "Egypt",
    ER: "Eritrea",
    ES: "Spain",
    ET: "Ethiopia",
    FI: "Finland",
    FO: "Faroe Islands",
    FR: "France",
    GA: "Gabon",
    GB: "United Kingdom",
    GE: "Georgia",
    GH: "Ghana",
    GL: "Greenland",
    GN: "Guinea",
    GP: "Guadeloupe",
    GQ: "Equatorial Guinea",
    GR: "Greece",
    GT: "Guatemala",
    GU: "Guam",
    GW: "Guinea-Bissau",
    HK: "Hong Kong SAR China",
    HN: "Honduras",
    HR: "Croatia",
    HU: "Hungary",
    ID: "Indonesia",
    IE: "Ireland",
    IL: "Israel",
    IN: "India",
    IQ: "Iraq",
    IR: "Iran",
    IS: "Iceland",
    IT: "Italy",
    JM: "Jamaica",
    JO: "Jordan",
    JP: "Japan",
    KE: "Kenya",
    KH: "Cambodia",
    KM: "Comoros",
    KR: "South Korea",
    KW: "Kuwait",
    KZ: "Kazakhstan",
    LB: "Lebanon",
    LI: "Liechtenstein",
    LK: "Sri Lanka",
    LT: "Lithuania",
    LU: "Luxembourg",
    LV: "Latvia",
    LY: "Libya",
    MA: "Morocco",
    MC: "Monaco",
    MD: "Moldova",
    ME: "Montenegro",
    MF: "Saint Martin",
    MG: "Madagascar",
    MH: "Marshall Islands",
    MK: "Macedonia",
    ML: "Mali",
    MM: "Myanmar [Burma]",
    MO: "Macau SAR China",
    MP: "Northern Mariana Islands",
    MQ: "Martinique",
    MT: "Malta",
    MU: "Mauritius",
    MX: "Mexico",
    MY: "Malaysia",
    MZ: "Mozambique",
    NA: "Namibia",
    NE: "Niger",
    NG: "Nigeria",
    NI: "Nicaragua",
    NL: "Netherlands",
    NO: "Norway",
    NP: "Nepal",
    NZ: "New Zealand",
    OM: "Oman",
    PA: "Panama",
    PE: "Peru",
    PH: "Philippines",
    PK: "Pakistan",
    PL: "Poland",
    PR: "Puerto Rico",
    PT: "Portugal",
    PY: "Paraguay",
    QA: "Qatar",
    RE: "R\xE9union",
    RO: "Romania",
    RS: "Serbia",
    RU: "Russia",
    RW: "Rwanda",
    SA: "Saudi Arabia",
    SD: "Sudan",
    SE: "Sweden",
    SG: "Singapore",
    SI: "Slovenia",
    SK: "Slovakia",
    SN: "Senegal",
    SO: "Somalia",
    SV: "El Salvador",
    SY: "Syria",
    TD: "Chad",
    TG: "Togo",
    TH: "Thailand",
    TN: "Tunisia",
    TO: "Tonga",
    TR: "Turkey",
    TT: "Trinidad and Tobago",
    TW: "Taiwan",
    TZ: "Tanzania",
    UA: "Ukraine",
    UG: "Uganda",
    UM: "U.S. Minor Outlying Islands",
    AE: "United Arab Emirates",
    US: "United States",
    UY: "Uruguay",
    AF: "Afghanistan",
    UZ: "Uzbekistan",
    VE: "Venezuela",
    VI: "U.S. Virgin Islands",
    VN: "Vietnam",
    YE: "Yemen",
    ZA: "South Africa",
    ZM: "Zambia",
    ZW: "Zimbabwe",
    419: "Latin America",
  };
function dl(e) {
  return f(e) && e in ll;
}
var RN = ll;
function zf(e) {
  return f(e) && e in ul;
}
var PN = ul;
function vN(e) {
  if (!f(e)) return !1;
  if (dl(e)) return !0;
  let [t, o] = cl(e);
  return !!(t && o);
}
function cl(e) {
  if (!f(e)) return [void 0, void 0];
  let t = e.split("-"),
    o = "",
    n;
  for (let r of t) {
    if (zf(r)) {
      n = r;
      continue;
    }
    if (!o) {
      o = r;
      continue;
    }
    o += "-" + r;
  }
  return [dl(o) ? o : void 0, n];
}
var Hf = new Set(["ar", "dv", "fa", "he", "ks", "ps", "sd", "ug", "ur", "yi"]);
function Gf(e) {
  return e.endsWith("-Arab") || e.includes("-Arab-");
}
function zo(e) {
  if (Gf(e)) return "rtl";
  let [t] = cl(e);
  return t && Hf.has(t) ? "rtl" : "ltr";
}
var pl = Symbol();
function Oe(e) {
  let t,
    o = pl;
  return (...n) => {
    if (t && is(t, n) && o !== pl) return o;
    t = n;
    let r = e(...n);
    return ((o = r), r);
  };
}
function Wr(e, t) {
  let o = e.root.getDefaultLocale(),
    n = e.root.locales ?? vo();
  return t === "includeDrafts" ? _f(o, n) : jf(o, n);
}
function EN(e, t, o = "includeDrafts") {
  let n = Wr(e, o),
    r = n[0];
  return (
    V(r, "Default locale should always exist"),
    t ? (n.find(({ id: i }) => i === t) ?? r) : r
  );
}
var _f = Oe((e, t) => {
    let o = [e, ...t];
    return zr(o, { includeDrafts: !0 });
  }),
  jf = Oe((e, t) => {
    let o = [e, ...t];
    return zr(o, { includeDrafts: !1 });
  });
function zr(e, { includeDrafts: t }) {
  let o = new Map(),
    n = new Map();
  for (let a of e) (o.set(a.id, a), a.fallback && n.set(a.id, a.fallback));
  let r = [],
    i = !t;
  for (let a of e) {
    if ((!t && a.draft) || (i && ml(a, o))) continue;
    let s = fl(a);
    if ((r.push(s), !a.fallback)) continue;
    let l = s,
      u = o.get(a.fallback),
      d = new Set();
    for (d.add(a.id); u && !d.has(u.id);) {
      d.add(u.id);
      let p = fl(u);
      ((l.fallback = p), (l = p));
      let c = n.get(u.id);
      u = c ? o.get(c) : void 0;
    }
  }
  return r;
}
function BN(e) {
  let t = new Map(e.map((o) => [o.id, o]));
  return e.filter((o) => !o.draft && ml(o, t));
}
function ml(e, t) {
  let o = new Set(),
    n = e;
  for (; n;) {
    if (o.has(n.id)) return !1;
    if ((o.add(n.id), n.draft)) return !0;
    n = n.fallback ? t.get(n.fallback) : void 0;
  }
  return !1;
}
function fl(e) {
  return { id: e.id, code: e.code, slug: e.slug, name: e.name, textDirection: zo(e.code) };
}
var FN = { vekterLocalesToRouterLocales: zr };
var Hr = "default";
function HN(e) {
  return Is(e) ? e.getGroundNodes().length === 0 : !1;
}
function GN(e) {
  if (!Fe(e)) return !1;
  let t = e.getGroundNodes();
  return t.length > 1 ? !1 : t.length === 0 ? !0 : t[0]?.children?.length === 0;
}
function Uf(e) {
  return e ? !e.children || e.children.length === 0 : !1;
}
function Kf(e) {
  return e === "";
}
function Gr(e) {
  return !!(e.webPageId && Kf(e.segment));
}
function $f(e) {
  return Gr(e) && Uf(e);
}
function _N(e, t) {
  if (!$f(t)) return;
  let o = e.get(t.parentid);
  return Kt(o) && !o.webPageId ? o.id : void 0;
}
function qf(e, t) {
  let o = t.get(e);
  if (!Kt(o)) return;
  let n = t.get(o.webPageId);
  if (Fe(n) || o.children.length > 0) return;
  let r = o.parentid;
  (t.remove(o.id), r && qf(r, t));
}
var yl;
function hl(e) {
  if (typeof HTMLTemplateElement > "u") return al(`<html><body>${e}</body></html>`).body;
  yl ??= document.createElement("template").content.ownerDocument;
  let t = yl.createElement("body");
  return ((t.innerHTML = e), t);
}
function Xf(e, t) {
  let o = new Map();
  function n(r) {
    let i = o.get(r);
    if (f(i)) return i;
    let a = e(r);
    if ((o.set(r, a), o.size > t)) {
      let s = o.keys().next().value;
      f(s) && o.delete(s);
    }
    return a;
  }
  return n;
}
var Yf = 1e5,
  _r = Xf(Jf, Yf);
function Jf(e) {
  let t = hl(e),
    o = t.innerText;
  return Ma.isTest ? (o ?? t.textContent ?? "") : (V(o !== null), o);
}
function gl(
  e,
  t = `
`
) {
  let o = e.replace(/<\/(h[1-6]|p|ul|ol)>/gu, `</$1>${t}`),
    n = _r(o),
    r = t.length;
  return r && n.endsWith(t) ? n.slice(0, r * -1) : n;
}
function xl(e, { preserveTrailingEmptyBlockNewLine: t = !1 } = {}) {
  let o = Ho(e.childNodes);
  if (o.length === 0) return "";
  let n = o.join(`
`);
  return !t || e.childNodes.some(Go)
    ? n
    : n +
        `
`;
}
function bl(e) {
  return e.replaceAll(/\n+/gu, "");
}
function Ho(e) {
  return e.flatMap((t) => (t.type === "media" || t.type === "module" ? [] : [Zf(t)]));
}
function Zf(e) {
  switch (e.type) {
    case "textBlock":
      return e.childNodes.map(nm).join("");
    case "bulletedList":
    case "numberedList":
      return em(e.childNodes).join(`
`);
    case "blockquote":
      return Ho(e.childNodes).join(`
`);
    case "table":
      return e.childNodes.map(tm).join(`
`);
    case "media":
    case "module":
      return "";
  }
}
function Qf(e) {
  return Ho(e.childNodes).join(`
`);
}
function em(e) {
  return e.flatMap((t) => {
    let o = Qf(t);
    return o.length > 0 ? [o] : [];
  });
}
function tm(e) {
  return e.childNodes.map(om).join(`
`);
}
function om(e) {
  return Ho(e.childNodes).join(`
`);
}
function nm(e) {
  switch (e.type) {
    case "text":
      return e.text;
    case "lineBreak":
      return `
`;
  }
}
function Go(e) {
  switch (e.type) {
    case "textBlock":
      return e.childNodes.some(sm);
    case "bulletedList":
    case "numberedList":
      return e.childNodes.some(rm);
    case "blockquote":
      return e.childNodes.some(Go);
    case "table":
      return e.childNodes.some(im);
    case "media":
    case "module":
      return !1;
  }
}
function rm(e) {
  return e.childNodes.some(Go);
}
function im(e) {
  return e.childNodes.some(am);
}
function am(e) {
  return e.childNodes.some(Go);
}
function sm(e) {
  switch (e.type) {
    case "text":
      return e.text.length > 0;
    case "lineBreak":
      return !1;
  }
}
var jr = {};
Object.freeze(jr);
function oR(e, t) {
  if (!e) return jr;
  let o = e,
    n = {},
    r = !1;
  for (let i of t) {
    let a = o[i.id];
    a !== void 0 && ((n[i.id] = a), (r = !0));
  }
  return r ? n : jr;
}
function _o(e) {
  return e?.value !== void 0 && e?.value !== null;
}
function nR(e, t) {
  let o = e?.[t];
  return _o(o) ? o.value : void 0;
}
function lm(e, { preserveNewLines: t = !1 } = {}) {
  return f(e.value)
    ? e.type !== "rich-text"
      ? e.value
      : t
        ? gl(e.value)
        : _r(e.value)
    : um(e.value, { preserveNewLines: t });
}
function rR(e, t) {
  if (e != null) {
    if (e.value === null) return null;
    if (_o(e)) return lm(e, t);
  }
}
function um(e, { preserveNewLines: t }) {
  let o = xl(e);
  return t ? o : bl(o);
}
function Cl(e, t) {
  if (!t || !e || e.id === St) return null;
  for (; e;) {
    let o = t[e.id];
    if (o && _o(o)) return o;
    e = e.fallback;
  }
  return null;
}
var Tl = "routeSegmentRoot";
var dm = "$";
function Vl(e) {
  let t = e.get(Tl);
  return (
    V(t, "RouteSegmentRootNode not found"),
    V(
      t.parentid === e.root.id,
      "RouteSegmentRootNode is not under the tree root. Parent id: " + t.parentid
    ),
    t
  );
}
function gR(e, t) {
  let o = Wr(e, "excludeDrafts"),
    n = Object.fromEntries(o.map((l) => [l.id, {}])),
    r = new Map(),
    i = 0,
    a = () => `${dm}${i++}`,
    s = new Set();
  for (let l of t.children) Sl(e, "", r, n, a, s, l, o);
  return { webPageSegmentReferencePathByWebPageId: r, localizedSegments: n };
}
function Sl(e, t, o, n, r, i, a, s) {
  V(n[Hr], "dictionary should include default");
  let l = a.webPageId ? e.get(a.webPageId) : void 0,
    u = !!l && !l.isDraft && !i.has(l.id);
  u && i.add(l.id);
  let d;
  cm(a) ? (a.segment ? ((d = r()), (t = `${t}/${d}`)) : (t = `${t}/`)) : (t = `${t}/${a.segment}`);
  let p = u;
  for (let c of a.children) p = Sl(e, t, o, n, r, i, c, s) || p;
  if (p && d) {
    n[Hr][d] = a.segment;
    for (let c of s) {
      let h = Cl(c, a.segmentLocalized);
      if (h?.value && h.value !== a.segment) {
        let y = c.id;
        (V(n[y], "localizedSegments should include all locales"), (n[y][d] = h.value));
      }
    }
  }
  return (u && a.webPageId && o.set(a.webPageId, t), p);
}
var cm = (e) => !(!!e.dataIdentifier || sl.has(e.segment) || Gr(e));
function Nl(e, t) {
  let n = Vl(e).getRouteSegmentIdForWebPageId(t);
  return e.getNode(n);
}
function pm(e) {
  if (e.length >= 255) throw new TypeError("Alphabet too long");
  let t = new Uint8Array(256);
  for (let u = 0; u < t.length; u++) t[u] = 255;
  for (let u = 0; u < e.length; u++) {
    let d = e.charAt(u),
      p = d.charCodeAt(0);
    if (t[p] !== 255) throw new TypeError(d + " is ambiguous");
    t[p] = u;
  }
  let o = e.length,
    n = e.charAt(0),
    r = Math.log(o) / Math.log(256),
    i = Math.log(256) / Math.log(o);
  function a(u) {
    if (
      (u instanceof Uint8Array ||
        (ArrayBuffer.isView(u)
          ? (u = new Uint8Array(u.buffer, u.byteOffset, u.byteLength))
          : Array.isArray(u) && (u = Uint8Array.from(u))),
      !(u instanceof Uint8Array))
    )
      throw new TypeError("Expected Uint8Array");
    if (u.length === 0) return "";
    let d = 0,
      p = 0,
      c = 0,
      h = u.length;
    for (; c !== h && u[c] === 0;) (c++, d++);
    let y = ((h - c) * i + 1) >>> 0,
      x = new Uint8Array(y);
    for (; c !== h;) {
      let g = u[c],
        C = 0;
      for (let M = y - 1; (g !== 0 || C < p) && M !== -1; M--, C++)
        ((g += (256 * x[M]) >>> 0), (x[M] = (g % o) >>> 0), (g = (g / o) >>> 0));
      if (g !== 0) throw new Error("Non-zero carry");
      ((p = C), c++);
    }
    let T = y - p;
    for (; T !== y && x[T] === 0;) T++;
    let m = n.repeat(d);
    for (; T < y; ++T) m += e.charAt(x[T]);
    return m;
  }
  function s(u) {
    if (typeof u != "string") throw new TypeError("Expected String");
    if (u.length === 0) return new Uint8Array();
    let d = 0,
      p = 0,
      c = 0;
    for (; u[d] === n;) (p++, d++);
    let h = ((u.length - d) * r + 1) >>> 0,
      y = new Uint8Array(h);
    for (; d < u.length;) {
      let g = u.charCodeAt(d);
      if (g > 255) return;
      let C = t[g];
      if (C === 255) return;
      let M = 0;
      for (let B = h - 1; (C !== 0 || M < c) && B !== -1; B--, M++)
        ((C += (o * y[B]) >>> 0), (y[B] = (C % 256) >>> 0), (C = (C / 256) >>> 0));
      if (C !== 0) throw new Error("Non-zero carry");
      ((c = M), d++);
    }
    let x = h - c;
    for (; x !== h && y[x] === 0;) x++;
    let T = new Uint8Array(p + (h - x)),
      m = p;
    for (; x !== h;) T[m++] = y[x++];
    return T;
  }
  function l(u) {
    let d = s(u);
    if (d) return d;
    throw new Error("Non-base" + o + " character");
  }
  return { encode: a, decodeUnsafe: s, decode: l };
}
var jo = pm;
function Rl(e) {
  return (typeof jo == "function" ? jo : jo.default)(e);
}
var Pl = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  fm = Rl(Pl),
  mm = 8 / Math.log2(62),
  PR = (e) => fm.encode(e).padStart(Math.ceil(e.length * mm), "0"),
  vl = (e = 20) => Po(Pl, e);
function Uo(e, ...t) {
  let o = [e[0]];
  return (
    t.forEach((n, r) => {
      o.push(Be(n), e[r + 1]);
    }),
    new G(o.join(""))
  );
}
((r) => {
  function e(...i) {
    return new G(
      Gt(
        i,
        `
`
      )
    );
  }
  r.joinLines = e;
  function t(...i) {
    return new G(
      Gt(
        i,
        `

`
      )
    );
  }
  r.joinSections = t;
  function o(i) {
    return new G(
      Gt(
        i,
        `
`
      )
    );
  }
  r.linesFrom = o;
  function n(i) {
    return new G(Gt(i, ", "));
  }
  r.listFrom = n;
})((Uo ||= {}));
var kl = Symbol("jst template literal");
function $t(e, ...t) {
  if (t.every((n) => f(n) || P(n) || J(n) || qe(n))) {
    let n = [e[0]];
    return (
      t.forEach((r, i) => {
        n.push(String(r), e[i + 1]);
      }),
      n.join("")
    );
  }
  let o = ["`", Ur(e[0])];
  return (
    t.forEach((n, r) => {
      (f(n)
        ? o.push(Ur(n))
        : typeof n == "number" || typeof n == "boolean" || qe(n)
          ? o.push(String(n))
          : n instanceof G && G.hasMarker(n, kl)
            ? o.push(n.substring(1, n.length - 1))
            : o.push("${", Be(n), "}"),
        o.push(Ur(e[r + 1])));
    }),
    o.push("`"),
    G.withMarker(kl, o.join(""))
  );
}
((o) => {
  function e(n, r) {
    let i = o`${n[0]}`;
    for (let a = 1; a < n.length; a++) i = o`${i}${r}${n[a]}`;
    return i;
  }
  o.join = e;
  function t(n, r, i) {
    let a = [],
      s = [],
      l = 0;
    for (let u of n.matchAll(r))
      (V(typeof u.index == "number", "unexpected non-number in match"),
        a.push(n.substring(l, u.index)),
        s.push(typeof i == "function" ? i(u[0], ...u.slice(1)) : i),
        (l = u.index + u[0].length));
    return (a.push(n.substring(l)), o(a, ...s));
  }
  o.replaceAll = t;
})(($t ||= {}));
var ym = /(?<char>[A-Z])/gu;
function hm(e) {
  return e.replace(ym, "-$<char>").toLowerCase();
}
var gm = new Set(["viewBox", "stdDeviation"]),
  xm = {
    serializeSpread(e) {
      return `{...${e}}`;
    },
    serializeKeyValue(e, t, o) {
      if (k(t) || G.isUndefined(t)) return;
      let n = gm.has(e) ? e : hm(e);
      if (t === !0 || G.isTrue(t)) return n;
      if (P(t)) return `${n}="${t}"`;
      let r = Be(t, o);
      if (r !== "") return `${n}=${r}`;
    },
    joinObject(e) {
      return e.join(" ");
    },
  };
function Il(e) {
  return e ? new G(" " + Vr(xm, e, new Set())) : Uo``;
}
var Kr = Symbol("svg tag");
function wl(e, ...t) {
  let o = [e[0]];
  return (
    t.forEach((n, r) => {
      o.push(Be(n), e[r + 1]);
    }),
    G.withMarker(Kr, o.join(""))
  );
}
((r) => {
  function e(i, a, s) {
    return s && Be(s)
      ? r`<${new G(i)}${Il(a)}>${r.children(s)}</${new G(i)}>`
      : r`<${new G(i)}${Il(a)}/>`;
  }
  r.tag = e;
  function t(i, a) {
    for (let s of a) i = s?.(i) ?? i;
    return i;
  }
  r.applyTransforms = t;
  function o(i) {
    return G.withMarker(Kr, i);
  }
  r.fromTrustedString = o;
  function n(i) {
    return (V(G.hasMarker(i, Kr), "SVG children can only be svg"), i);
  }
  r.children = n;
})((wl ||= {}));
var bm = {
  serializeSpread(e) {
    return `{...${e}}`;
  },
  serializeKeyValue(e, t, o) {
    if (k(t) || G.isUndefined(t)) return;
    if (t === !0 || G.isTrue(t)) return e;
    let n = Be(t, o);
    if (n !== "") return `${e}={${n}}`;
  },
  joinObject(e) {
    return e.join(" ");
  },
};
function Dl(e) {
  return e ? new G(" " + Vr(bm, e, new Set())) : Uo``;
}
var $r = Symbol("jsx tag");
function Ll(e, ...t) {
  let o = [e[0]];
  return (
    t.forEach((n, r) => {
      o.push(Be(n), e[r + 1]);
    }),
    G.withMarker($r, o.join(""))
  );
}
((r) => {
  function e(i) {
    return G.hasMarker(i, $r) ? i : r`{${i}}`;
  }
  r.children = e;
  function t(i) {
    return G.withMarker($r, i);
  }
  r.fromTrustedString = t;
  function o(i, a, s) {
    return (
      (i = ss(i) ? i : new G(i)),
      s && Be(s) ? r`<${i}${Dl(a)}>${r.children(s)}</${i}>` : r`<${i}${Dl(a)}/>`
    );
  }
  r.tag = o;
  function n(i, a) {
    for (let s of a) i = s?.(i) ?? i;
    return i;
  }
  r.applyTransforms = n;
})((Ll ||= {}));
function Ur(e) {
  return e ? e.replace(/[`\\]|\$(?=\{)/gu, "\\$&") : "";
}
var qt = {
  aliceblue: "f0f8ff",
  antiquewhite: "faebd7",
  aqua: "0ff",
  aquamarine: "7fffd4",
  azure: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "000",
  blanchedalmond: "ffebcd",
  blue: "00f",
  blueviolet: "8a2be2",
  brown: "a52a2a",
  burlywood: "deb887",
  burntsienna: "ea7e5d",
  cadetblue: "5f9ea0",
  chartreuse: "7fff00",
  chocolate: "d2691e",
  coral: "ff7f50",
  cornflowerblue: "6495ed",
  cornsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "0ff",
  darkblue: "00008b",
  darkcyan: "008b8b",
  darkgoldenrod: "b8860b",
  darkgray: "a9a9a9",
  darkgreen: "006400",
  darkgrey: "a9a9a9",
  darkkhaki: "bdb76b",
  darkmagenta: "8b008b",
  darkolivegreen: "556b2f",
  darkorange: "ff8c00",
  darkorchid: "9932cc",
  darkred: "8b0000",
  darksalmon: "e9967a",
  darkseagreen: "8fbc8f",
  darkslateblue: "483d8b",
  darkslategray: "2f4f4f",
  darkslategrey: "2f4f4f",
  darkturquoise: "00ced1",
  darkviolet: "9400d3",
  deeppink: "ff1493",
  deepskyblue: "00bfff",
  dimgray: "696969",
  dimgrey: "696969",
  dodgerblue: "1e90ff",
  firebrick: "b22222",
  floralwhite: "fffaf0",
  forestgreen: "228b22",
  fuchsia: "f0f",
  gainsboro: "dcdcdc",
  ghostwhite: "f8f8ff",
  gold: "ffd700",
  goldenrod: "daa520",
  gray: "808080",
  green: "008000",
  greenyellow: "adff2f",
  grey: "808080",
  honeydew: "f0fff0",
  hotpink: "ff69b4",
  indianred: "cd5c5c",
  indigo: "4b0082",
  ivory: "fffff0",
  khaki: "f0e68c",
  lavender: "e6e6fa",
  lavenderblush: "fff0f5",
  lawngreen: "7cfc00",
  lemonchiffon: "fffacd",
  lightblue: "add8e6",
  lightcoral: "f08080",
  lightcyan: "e0ffff",
  lightgoldenrodyellow: "fafad2",
  lightgray: "d3d3d3",
  lightgreen: "90ee90",
  lightgrey: "d3d3d3",
  lightpink: "ffb6c1",
  lightsalmon: "ffa07a",
  lightseagreen: "20b2aa",
  lightskyblue: "87cefa",
  lightslategray: "789",
  lightslategrey: "789",
  lightsteelblue: "b0c4de",
  lightyellow: "ffffe0",
  lime: "0f0",
  limegreen: "32cd32",
  linen: "faf0e6",
  magenta: "f0f",
  maroon: "800000",
  mediumaquamarine: "66cdaa",
  mediumblue: "0000cd",
  mediumorchid: "ba55d3",
  mediumpurple: "9370db",
  mediumseagreen: "3cb371",
  mediumslateblue: "7b68ee",
  mediumspringgreen: "00fa9a",
  mediumturquoise: "48d1cc",
  mediumvioletred: "c71585",
  midnightblue: "191970",
  mintcream: "f5fffa",
  mistyrose: "ffe4e1",
  moccasin: "ffe4b5",
  navajowhite: "ffdead",
  navy: "000080",
  oldlace: "fdf5e6",
  olive: "808000",
  olivedrab: "6b8e23",
  orange: "ffa500",
  orangered: "ff4500",
  orchid: "da70d6",
  palegoldenrod: "eee8aa",
  palegreen: "98fb98",
  paleturquoise: "afeeee",
  palevioletred: "db7093",
  papayawhip: "ffefd5",
  peachpuff: "ffdab9",
  peru: "cd853f",
  pink: "ffc0cb",
  plum: "dda0dd",
  powderblue: "b0e0e6",
  purple: "800080",
  rebeccapurple: "663399",
  red: "f00",
  rosybrown: "bc8f8f",
  royalblue: "4169e1",
  saddlebrown: "8b4513",
  salmon: "fa8072",
  sandybrown: "f4a460",
  seagreen: "2e8b57",
  seashell: "fff5ee",
  sienna: "a0522d",
  silver: "c0c0c0",
  skyblue: "87ceeb",
  slateblue: "6a5acd",
  slategray: "708090",
  slategrey: "708090",
  snow: "fffafa",
  springgreen: "00ff7f",
  steelblue: "4682b4",
  tan: "d2b48c",
  teal: "008080",
  thistle: "d8bfd8",
  tomato: "ff6347",
  turquoise: "40e0d0",
  violet: "ee82ee",
  wheat: "f5deb3",
  white: "fff",
  whitesmoke: "f5f5f5",
  yellow: "ff0",
  yellowgreen: "9acd32",
};
function We(e, t, o, n = !1) {
  let [r, i] = t,
    [a, s] = o,
    l = i - r;
  if (l === 0) return (s + a) / 2;
  let u = s - a;
  if (u === 0) return a;
  let d = a + ((e - r) / l) * u;
  if (n === !0)
    if (a < s) {
      if (d < a) return a;
      if (d > s) return s;
    } else {
      if (d > a) return a;
      if (d < s) return s;
    }
  return d;
}
function Je(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function ze(e) {
  let t = Ko(e);
  return t !== void 0 ? (e.includes("%") ? t / 100 : t) : 0;
}
function Ko(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
var qr = ((i) => (
    (i.RGB = "rgb"),
    (i.HSL = "hsl"),
    (i.HSV = "hsv"),
    (i.HEX = "hex"),
    (i.NAME = "name"),
    i
  ))(qr || {}),
  Ml = ((i) => (
    (i.RGB = "rgb"),
    (i.RGBA = "rgba"),
    (i.HSL = "hsl"),
    (i.HSLA = "hsla"),
    (i.HUSL = "husl"),
    i
  ))(Ml || {});
var q = class e {
  constructor() {
    ((this.hex = "#000000"),
      (this.rgb_r = 0),
      (this.rgb_g = 0),
      (this.rgb_b = 0),
      (this.xyz_x = 0),
      (this.xyz_y = 0),
      (this.xyz_z = 0),
      (this.luv_l = 0),
      (this.luv_u = 0),
      (this.luv_v = 0),
      (this.lch_l = 0),
      (this.lch_c = 0),
      (this.lch_h = 0),
      (this.hsluv_h = 0),
      (this.hsluv_s = 0),
      (this.hsluv_l = 0),
      (this.hpluv_h = 0),
      (this.hpluv_p = 0),
      (this.hpluv_l = 0),
      (this.r0s = 0),
      (this.r0i = 0),
      (this.r1s = 0),
      (this.r1i = 0),
      (this.g0s = 0),
      (this.g0i = 0),
      (this.g1s = 0),
      (this.g1i = 0),
      (this.b0s = 0),
      (this.b0i = 0),
      (this.b1s = 0),
      (this.b1i = 0));
  }
  static fromLinear(t) {
    return t <= 0.0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055;
  }
  static toLinear(t) {
    return t > 0.04045 ? Math.pow((t + 0.055) / 1.055, 2.4) : t / 12.92;
  }
  static yToL(t) {
    return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * Math.pow(t / e.refY, 1 / 3) - 16;
  }
  static lToY(t) {
    return t <= 8 ? (e.refY * t) / e.kappa : e.refY * Math.pow((t + 16) / 116, 3);
  }
  static rgbChannelToHex(t) {
    let o = Math.round(t * 255),
      n = o % 16,
      r = ((o - n) / 16) | 0;
    return e.hexChars.charAt(r) + e.hexChars.charAt(n);
  }
  static hexToRgbChannel(t, o) {
    let n = e.hexChars.indexOf(t.charAt(o)),
      r = e.hexChars.indexOf(t.charAt(o + 1));
    return (n * 16 + r) / 255;
  }
  static distanceFromOriginAngle(t, o, n) {
    let r = o / (Math.sin(n) - t * Math.cos(n));
    return r < 0 ? 1 / 0 : r;
  }
  static distanceFromOrigin(t, o) {
    return Math.abs(o) / Math.sqrt(Math.pow(t, 2) + 1);
  }
  static min6(t, o, n, r, i, a) {
    return Math.min(t, Math.min(o, Math.min(n, Math.min(r, Math.min(i, a)))));
  }
  rgbToHex() {
    ((this.hex = "#"),
      (this.hex += e.rgbChannelToHex(this.rgb_r)),
      (this.hex += e.rgbChannelToHex(this.rgb_g)),
      (this.hex += e.rgbChannelToHex(this.rgb_b)));
  }
  hexToRgb() {
    ((this.hex = this.hex.toLowerCase()),
      (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
      (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
      (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
  }
  xyzToRgb() {
    ((this.rgb_r = e.fromLinear(e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z)),
      (this.rgb_g = e.fromLinear(e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z)),
      (this.rgb_b = e.fromLinear(e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z)));
  }
  rgbToXyz() {
    let t = e.toLinear(this.rgb_r),
      o = e.toLinear(this.rgb_g),
      n = e.toLinear(this.rgb_b);
    ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * o + 0.18048078840183 * n),
      (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * o + 0.072192315360733 * n),
      (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * o + 0.95053215224966 * n));
  }
  xyzToLuv() {
    let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
      o = 4 * this.xyz_x,
      n = 9 * this.xyz_y;
    (t !== 0 ? ((o /= t), (n /= t)) : ((o = NaN), (n = NaN)),
      (this.luv_l = e.yToL(this.xyz_y)),
      this.luv_l === 0
        ? ((this.luv_u = 0), (this.luv_v = 0))
        : ((this.luv_u = 13 * this.luv_l * (o - e.refU)),
          (this.luv_v = 13 * this.luv_l * (n - e.refV))));
  }
  luvToXyz() {
    if (this.luv_l === 0) {
      ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
      return;
    }
    let t = this.luv_u / (13 * this.luv_l) + e.refU,
      o = this.luv_v / (13 * this.luv_l) + e.refV;
    ((this.xyz_y = e.lToY(this.luv_l)),
      (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * o - t * o)),
      (this.xyz_z = (9 * this.xyz_y - 15 * o * this.xyz_y - o * this.xyz_x) / (3 * o)));
  }
  luvToLch() {
    if (
      ((this.lch_l = this.luv_l),
      (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
      this.lch_c < 1e-8)
    )
      this.lch_h = 0;
    else {
      let t = Math.atan2(this.luv_v, this.luv_u);
      ((this.lch_h = (t * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
    }
  }
  lchToLuv() {
    let t = (this.lch_h / 180) * Math.PI;
    ((this.luv_l = this.lch_l),
      (this.luv_u = Math.cos(t) * this.lch_c),
      (this.luv_v = Math.sin(t) * this.lch_c));
  }
  calculateBoundingLines(t) {
    let o = Math.pow(t + 16, 3) / 1560896,
      n = o > e.epsilon ? o : t / e.kappa,
      r = n * (284517 * e.m_r0 - 94839 * e.m_r2),
      i = n * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
      a = n * (632260 * e.m_r2 - 126452 * e.m_r1),
      s = n * (284517 * e.m_g0 - 94839 * e.m_g2),
      l = n * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
      u = n * (632260 * e.m_g2 - 126452 * e.m_g1),
      d = n * (284517 * e.m_b0 - 94839 * e.m_b2),
      p = n * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
      c = n * (632260 * e.m_b2 - 126452 * e.m_b1);
    ((this.r0s = r / a),
      (this.r0i = (i * t) / a),
      (this.r1s = r / (a + 126452)),
      (this.r1i = ((i - 769860) * t) / (a + 126452)),
      (this.g0s = s / u),
      (this.g0i = (l * t) / u),
      (this.g1s = s / (u + 126452)),
      (this.g1i = ((l - 769860) * t) / (u + 126452)),
      (this.b0s = d / c),
      (this.b0i = (p * t) / c),
      (this.b1s = d / (c + 126452)),
      (this.b1i = ((p - 769860) * t) / (c + 126452)));
  }
  calcMaxChromaHpluv() {
    let t = e.distanceFromOrigin(this.r0s, this.r0i),
      o = e.distanceFromOrigin(this.r1s, this.r1i),
      n = e.distanceFromOrigin(this.g0s, this.g0i),
      r = e.distanceFromOrigin(this.g1s, this.g1i),
      i = e.distanceFromOrigin(this.b0s, this.b0i),
      a = e.distanceFromOrigin(this.b1s, this.b1i);
    return e.min6(t, o, n, r, i, a);
  }
  calcMaxChromaHsluv(t) {
    let o = (t / 360) * Math.PI * 2,
      n = e.distanceFromOriginAngle(this.r0s, this.r0i, o),
      r = e.distanceFromOriginAngle(this.r1s, this.r1i, o),
      i = e.distanceFromOriginAngle(this.g0s, this.g0i, o),
      a = e.distanceFromOriginAngle(this.g1s, this.g1i, o),
      s = e.distanceFromOriginAngle(this.b0s, this.b0i, o),
      l = e.distanceFromOriginAngle(this.b1s, this.b1i, o);
    return e.min6(n, r, i, a, s, l);
  }
  hsluvToLch() {
    if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
    else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
    else {
      ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
      let t = this.calcMaxChromaHsluv(this.hsluv_h);
      this.lch_c = (t / 100) * this.hsluv_s;
    }
    this.lch_h = this.hsluv_h;
  }
  lchToHsluv() {
    if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
    else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
    else {
      this.calculateBoundingLines(this.lch_l);
      let t = this.calcMaxChromaHsluv(this.lch_h);
      ((this.hsluv_s = (this.lch_c / t) * 100), (this.hsluv_l = this.lch_l));
    }
    this.hsluv_h = this.lch_h;
  }
  hpluvToLch() {
    if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
    else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
    else {
      ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
      let t = this.calcMaxChromaHpluv();
      this.lch_c = (t / 100) * this.hpluv_p;
    }
    this.lch_h = this.hpluv_h;
  }
  lchToHpluv() {
    if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
    else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
    else {
      this.calculateBoundingLines(this.lch_l);
      let t = this.calcMaxChromaHpluv();
      ((this.hpluv_p = (this.lch_c / t) * 100), (this.hpluv_l = this.lch_l));
    }
    this.hpluv_h = this.lch_h;
  }
  hsluvToRgb() {
    (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
  }
  hpluvToRgb() {
    (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
  }
  hsluvToHex() {
    (this.hsluvToRgb(), this.rgbToHex());
  }
  hpluvToHex() {
    (this.hpluvToRgb(), this.rgbToHex());
  }
  rgbToHsluv() {
    (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
  }
  rgbToHpluv() {
    (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
  }
  hexToHsluv() {
    (this.hexToRgb(), this.rgbToHsluv());
  }
  hexToHpluv() {
    (this.hexToRgb(), this.rgbToHpluv());
  }
};
q.hexChars = "0123456789abcdef";
q.refY = 1;
q.refU = 0.19783000664283;
q.refV = 0.46831999493879;
q.kappa = 903.2962962;
q.epsilon = 0.0088564516;
q.m_r0 = 3.240969941904521;
q.m_r1 = -1.537383177570093;
q.m_r2 = -0.498610760293;
q.m_g0 = -0.96924363628087;
q.m_g1 = 1.87596750150772;
q.m_g2 = 0.041555057407175;
q.m_b0 = 0.055630079696993;
q.m_b1 = -0.20397695888897;
q.m_b2 = 1.056971514242878;
var ue = new q();
function El(e, t, o) {
  return (
    (ue.rgb_r = e / 255),
    (ue.rgb_g = t / 255),
    (ue.rgb_b = o / 255),
    ue.rgbToHsluv(),
    { h: ue.hsluv_h, s: ue.hsluv_s, l: ue.hsluv_l }
  );
}
function Bl(e, t, o, n = 1) {
  return (
    (ue.hsluv_h = e),
    (ue.hsluv_s = t),
    (ue.hsluv_l = o),
    ue.hsluvToRgb(),
    { r: ue.rgb_r * 255, g: ue.rgb_g * 255, b: ue.rgb_b * 255, a: n }
  );
}
function Nt(e, t, o, n) {
  let r = Math.round(e),
    i = Math.round(t * 100),
    a = Math.round(o * 100);
  return n === void 0 || n === 1
    ? "hsv(" + r + ", " + i + "%, " + a + "%)"
    : "hsva(" + r + ", " + i + "%, " + a + "%, " + n + ")";
}
function Fl(e, t, o) {
  return {
    r: Je(e) ? ie(e, 255) * 255 : 0,
    g: Je(t) ? ie(t, 255) * 255 : 0,
    b: Je(o) ? ie(o, 255) * 255 : 0,
  };
}
function Jr(e, t, o, n) {
  let r = [
    Yr(Math.round(e).toString(16)),
    Yr(Math.round(t).toString(16)),
    Yr(Math.round(o).toString(16)),
  ];
  return n &&
    r[0].charAt(0) === r[0].charAt(1) &&
    r[1].charAt(0) === r[1].charAt(1) &&
    r[2].charAt(0) === r[2].charAt(1)
    ? r[0].charAt(0) + r[1].charAt(0) + r[2].charAt(0)
    : r.join("");
}
function Rt(e, t, o) {
  let n,
    r,
    i = ie(e, 255),
    a = ie(t, 255),
    s = ie(o, 255),
    l = Math.max(i, a, s),
    u = Math.min(i, a, s),
    d = (r = n = (l + u) / 2);
  if (l === u) d = r = 0;
  else {
    let p = l - u;
    switch (((r = n > 0.5 ? p / (2 - l - u) : p / (l + u)), l)) {
      case i:
        d = (a - s) / p + (a < s ? 6 : 0);
        break;
      case a:
        d = (s - i) / p + 2;
        break;
      case s:
        d = (i - a) / p + 4;
        break;
    }
    d /= 6;
  }
  return { h: d * 360, s: r, l: n };
}
function Xr(e, t, o) {
  return (
    o < 0 && (o += 1),
    o > 1 && (o -= 1),
    o < 1 / 6 ? e + (t - e) * 6 * o : o < 1 / 2 ? t : o < 2 / 3 ? e + (t - e) * (2 / 3 - o) * 6 : e
  );
}
function Ol(e, t, o) {
  let n, r, i;
  if (((e = ie(e, 360)), (t = ie(t * 100, 100)), (o = ie(o * 100, 100)), t === 0)) n = r = i = o;
  else {
    let a = o < 0.5 ? o * (1 + t) : o + t - o * t,
      s = 2 * o - a;
    ((n = Xr(s, a, e + 1 / 3)), (r = Xr(s, a, e)), (i = Xr(s, a, e - 1 / 3)));
  }
  return { r: n * 255, g: r * 255, b: i * 255 };
}
function Zr(e, t, o) {
  ((e = ie(e, 255)), (t = ie(t, 255)), (o = ie(o, 255)));
  let n = Math.max(e, t, o),
    r = Math.min(e, t, o),
    i = n - r,
    a = 0,
    s = n === 0 ? 0 : i / n,
    l = n;
  if (n === r) a = 0;
  else {
    switch (n) {
      case e:
        a = (t - o) / i + (t < o ? 6 : 0);
        break;
      case t:
        a = (o - e) / i + 2;
        break;
      case o:
        a = (e - t) / i + 4;
        break;
    }
    a /= 6;
  }
  return { h: a, s, v: l };
}
function Wl(e, t, o) {
  ((e = ie(e, 360) * 6), (t = ie(t * 100, 100)), (o = ie(o * 100, 100)));
  let n = Math.floor(e),
    r = e - n,
    i = o * (1 - t),
    a = o * (1 - r * t),
    s = o * (1 - (1 - r) * t),
    l = n % 6,
    u = [o, a, i, i, s, o][l],
    d = [s, o, o, a, i, i][l],
    p = [i, i, s, o, o, a][l];
  return { r: u * 255, g: d * 255, b: p * 255 };
}
function ie(e, t) {
  let o, n;
  if ((typeof t == "string" ? (o = parseFloat(t)) : (o = t), typeof e == "string")) {
    Cm(e) && (e = "100%");
    let r = Tm(e);
    ((n = Math.min(o, Math.max(0, parseFloat(e)))), r && (n = Math.floor(n * o) / 100));
  } else n = e;
  return Math.abs(n - o) < 1e-6 ? 1 : (n % o) / o;
}
function Cm(e) {
  return typeof e == "string" && e.includes(".") && parseFloat(e) === 1;
}
function Tm(e) {
  return typeof e == "string" && e.includes("%");
}
function Yr(e) {
  return e.length === 1 ? "0" + e : "" + e;
}
var we = (() => {
  let o = "(?:" + "[-\\+]?\\d*\\.\\d+%?" + ")|(?:" + "[-\\+]?\\d+%?" + ")",
    n = "[\\s|\\(]+(" + o + ")[,|\\s]+(" + o + ")[,|\\s]+(" + o + ")\\s*\\)?",
    r = "[\\s|\\(]+(" + o + ")[,|\\s]+(" + o + ")[,|\\s]+(" + o + ")[,|\\s]+(" + o + ")\\s*\\)?";
  return {
    rgb: new RegExp("rgb" + n),
    rgba: new RegExp("rgba" + r),
    hsl: new RegExp("hsl" + n),
    hsla: new RegExp("hsla" + r),
    hsv: new RegExp("hsv" + n),
    hsva: new RegExp("hsva" + r),
    hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
    hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
    hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
    hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
  };
})();
function Xt(e) {
  if (e.includes("gradient(") || e.includes("var(")) return !1;
  let t = /^[\s,#]+/u,
    o = e.replace(t, "").trimEnd().toLowerCase(),
    n = qt[o];
  if ((n && (o = n), o === "transparent")) return { r: 0, g: 0, b: 0, a: 0, format: "name" };
  let r;
  return (r = we.rgb.exec(o))
    ? {
        r: parseInt(r[1] ?? ""),
        g: parseInt(r[2] ?? ""),
        b: parseInt(r[3] ?? ""),
        a: 1,
        format: "rgb",
      }
    : (r = we.rgba.exec(o))
      ? {
          r: parseInt(r[1] ?? ""),
          g: parseInt(r[2] ?? ""),
          b: parseInt(r[3] ?? ""),
          a: parseFloat(r[4] ?? ""),
          format: "rgb",
        }
      : (r = we.hsl.exec(o))
        ? { h: parseInt(r[1] ?? ""), s: ze(r[2] ?? ""), l: ze(r[3] ?? ""), a: 1, format: "hsl" }
        : (r = we.hsla.exec(o))
          ? {
              h: parseInt(r[1] ?? ""),
              s: ze(r[2] ?? ""),
              l: ze(r[3] ?? ""),
              a: parseFloat(r[4] ?? ""),
              format: "hsl",
            }
          : (r = we.hsv.exec(o))
            ? { h: parseInt(r[1] ?? ""), s: ze(r[2] ?? ""), v: ze(r[3] ?? ""), a: 1, format: "hsv" }
            : (r = we.hsva.exec(o))
              ? {
                  h: parseInt(r[1] ?? ""),
                  s: ze(r[2] ?? ""),
                  v: ze(r[3] ?? ""),
                  a: parseFloat(r[4] ?? ""),
                  format: "hsv",
                }
              : (r = we.hex8.exec(o))
                ? {
                    r: pe(r[1] ?? ""),
                    g: pe(r[2] ?? ""),
                    b: pe(r[3] ?? ""),
                    a: Al(r[4] ?? ""),
                    format: n ? "name" : "hex",
                  }
                : (r = we.hex6.exec(o))
                  ? {
                      r: pe(r[1] ?? ""),
                      g: pe(r[2] ?? ""),
                      b: pe(r[3] ?? ""),
                      a: 1,
                      format: n ? "name" : "hex",
                    }
                  : (r = we.hex4.exec(o))
                    ? {
                        r: pe(`${r[1]}${r[1]}`),
                        g: pe(`${r[2]}${r[2]}`),
                        b: pe(`${r[3]}${r[3]}`),
                        a: Al(r[4] + "" + r[4]),
                        format: n ? "name" : "hex",
                      }
                    : (r = we.hex3.exec(o))
                      ? {
                          r: pe(`${r[1]}${r[1]}`),
                          g: pe(`${r[2]}${r[2]}`),
                          b: pe(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? "name" : "hex",
                        }
                      : !1;
}
function pe(e) {
  return parseInt(e, 16);
}
function Al(e) {
  return pe(e) / 255;
}
var Vm =
  /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u;
function zl(e) {
  let t = Vm.exec(e);
  if (!t) return null;
  let { r: o = "0", g: n = "0", b: r = "0", a: i } = t.groups ?? {};
  return { r: parseFloat(o), g: parseFloat(n), b: parseFloat(r), a: i ? parseFloat(i) : 1 };
}
function Qr(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function Hl({ r: e, g: t, b: o, a: n }) {
  return { r: Qr(e), g: Qr(t), b: Qr(o), a: n };
}
function ei(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function Gl({ r: e, g: t, b: o, a: n }) {
  return { r: ei(e), g: ei(t), b: ei(o), a: n };
}
var Sm = (e) => {
    let { r: t, g: o, b: n, a: r } = Hl(e);
    return {
      x: 0.486570948648216 * t + 0.265667693169093 * o + 0.1982172852343625 * n,
      y: 0.2289745640697487 * t + 0.6917385218365062 * o + 0.079286914093745 * n,
      z: 0 * t + 0.0451133818589026 * o + 1.043944368900976 * n,
      a: r,
    };
  },
  Nm = ({ x: e = 0, y: t = 0, z: o = 0, a: n = 1 }) =>
    Gl({
      r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * o,
      g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * o,
      b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * o,
      a: n,
    }),
  Rm = (e) => {
    let { r: t, g: o, b: n, a: r } = Hl(e);
    return {
      x: 0.4123907992659593 * t + 0.357584339383878 * o + 0.1804807884018343 * n,
      y: 0.2126390058715102 * t + 0.715168678767756 * o + 0.0721923153607337 * n,
      z: 0.0193308187155918 * t + 0.119194779794626 * o + 0.9505321522496607 * n,
      a: r,
    };
  },
  Pm = ({ x: e = 0, y: t = 0, z: o = 0, a: n = 1 }) =>
    Gl({
      r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * o,
      g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * o,
      b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * o,
      a: n,
    });
function _l({ r: e, g: t, b: o, a: n }) {
  let r = Math.max(e, t, o),
    i = Math.min(e, t, o),
    a = { h: 0, s: r === 0 ? 0 : 1 - i / r, v: r, a: n };
  return (
    r - i !== 0 &&
      (a.h =
        (r === e
          ? (t - o) / (r - i) + (t < o ? 6 : 0)
          : r === t
            ? (o - e) / (r - i) + 2
            : (e - t) / (r - i) + 4) * 60),
    a
  );
}
function vm(e) {
  return (e = e % 360) < 0 ? e + 360 : e;
}
function ti({ h: e = 0, s: t = 0, v: o = 0, a: n = 1 }) {
  let r = vm(e),
    i = Math.abs(((r / 60) % 2) - 1);
  switch (Math.floor(r / 60)) {
    case 0:
      return { r: o, g: o * (1 - t * i), b: o * (1 - t), a: n };
    case 1:
      return { r: o * (1 - t * i), g: o, b: o * (1 - t), a: n };
    case 2:
      return { r: o * (1 - t), g: o, b: o * (1 - t * i), a: n };
    case 3:
      return { r: o * (1 - t), g: o * (1 - t * i), b: o, a: n };
    case 4:
      return { r: o * (1 - t * i), g: o * (1 - t), b: o, a: n };
    case 5:
      return { r: o, g: o * (1 - t), b: o * (1 - t * i), a: n };
    default:
      return { r: o * (1 - t), g: o * (1 - t), b: o * (1 - t), a: n };
  }
}
function oi(e) {
  return Pm(Rm(e));
}
function jl(e) {
  return Nm(Sm(e));
}
var $o = class e {
  format = "p3";
  r;
  g;
  b;
  a;
  constructor(t) {
    ((this.r = t.r ?? 0), (this.g = t.g ?? 0), (this.b = t.b ?? 0), (this.a = t.a ?? 1));
  }
  hsv() {
    return _l(this);
  }
  rgb() {
    return jl(this);
  }
  hsl() {
    return Rt(this.r, this.g, this.b);
  }
  toString(t = "p3", o) {
    switch (t) {
      case "p3": {
        let n = o?.r ?? this.r,
          r = o?.g ?? this.g,
          i = o?.b ?? this.b,
          a = o?.a ?? this.a;
        return a === 1
          ? `color(display-p3 ${n} ${r} ${i})`
          : `color(display-p3 ${n} ${r} ${i} / ${a})`;
      }
      case "srgb": {
        let n = this.rgb(),
          r = Math.round(Math.max(0, Math.min(n.r, 1)) * 100) / 100,
          i = Math.round(Math.max(0, Math.min(n.g, 1)) * 100) / 100,
          a = Math.round(Math.max(0, Math.min(n.b, 1)) * 100) / 100,
          s = o?.r ?? r * 255,
          l = o?.g ?? i * 255,
          u = o?.b ?? a * 255,
          d = o?.a ?? n.a ?? 1;
        return d === 1 ? `rgb(${s}, ${l}, ${u})` : `rgba(${s}, ${l}, ${u}, ${d})`;
      }
    }
  }
  static isP3String(t) {
    return t.startsWith("color(display-p3");
  }
  static fromHSV(t, o = "p3") {
    switch (o) {
      case "p3":
        return new e(ti(t));
      case "srgb":
        return new e(oi(ti(t)));
    }
  }
  static fromRGB(t) {
    return new e(
      oi({
        r: Math.round((t.r / 255) * 1e4) / 1e4,
        g: Math.round((t.g / 255) * 1e4) / 1e4,
        b: Math.round((t.b / 255) * 1e4) / 1e4,
        a: t.a ?? 1,
      })
    );
  }
  static fromRGBString(t) {
    let o = b(t);
    if (o) return e.fromRGB(o);
  }
  static fromString(t) {
    if (!e.isP3String(t)) return;
    let o = zl(t);
    if (o) return new e({ r: o.r, g: o.g, b: o.b, a: o.a });
  }
  static srgbFromValue(t) {
    if (!Z(t)) return t;
    let o = e.fromString(t);
    return o ? o.toString("srgb") : t;
  }
  static multiplyAlpha(t, o) {
    return new e({ r: t.r, g: t.g, b: t.b, a: t.a * o });
  }
};
function XR(e) {
  return $o.srgbFromValue(e);
}
var Ul = new Map(),
  b = (() => {
    function e(r, i, a, s) {
      if (typeof r == "string") {
        let u = Ul.get(r);
        return u || ((u = t(r)), u === void 0 ? { ...e("black"), isValid: !1 } : (Ul.set(r, u), u));
      }
      let l = t(r, i, a, s);
      return l !== void 0 ? l : { ...e("black"), isValid: !1 };
    }
    function t(r, i, a, s) {
      if (r === "") return;
      let l = km(r, i, a, s);
      if (l) {
        let u = {
          r: l.r,
          g: l.g,
          b: l.b,
          a: l.a,
          h: l.h,
          s: l.s,
          l: l.l,
          initialValue: typeof r == "string" && l.format !== "hsv" ? r : void 0,
          roundA: Math.round(100 * l.a) / 100,
          format: l.format,
          mix: e.mix,
          toValue: () => e.toRgbString(u),
        };
        return u;
      } else return;
    }
    let o = {
      isRGB(r) {
        return r === "rgb" || r === "rgba";
      },
      isHSL(r) {
        return r === "hsl" || r === "hsla";
      },
    };
    ((e.inspect = (r, i) =>
      r.format === "hsl"
        ? `<${r.constructor.name} h:${r.h} s:${r.s} l:${r.l} a:${r.a}>`
        : r.format === "hex" || r.format === "name"
          ? `<${r.constructor.name} "${i}">`
          : `<${r.constructor.name} r:${r.r} g:${r.g} b:${r.b} a:${r.a}>`),
      (e.isColor = (r) => (typeof r == "string" ? e.isColorString(r) : e.isColorObject(r))),
      (e.isColorString = (r) => (typeof r == "string" ? Xt(r) !== !1 : !1)),
      (e.isColorObject = (r) =>
        U(r) &&
        typeof r.r == "number" &&
        typeof r.g == "number" &&
        typeof r.b == "number" &&
        typeof r.h == "number" &&
        typeof r.s == "number" &&
        typeof r.l == "number" &&
        typeof r.a == "number" &&
        typeof r.roundA == "number" &&
        typeof r.format == "string"),
      (e.toString = (r) => e.toRgbString(r)),
      (e.toHex = (r, i = !1) => Jr(r.r, r.g, r.b, i)),
      (e.toHexString = (r, i = !1) => `#${e.toHex(r, i)}`),
      (e.isP3String = (r) => (typeof r != "string" ? !1 : $o.isP3String(r))),
      (e.toRgbString = (r) =>
        r.a === 1
          ? "rgb(" + Math.round(r.r) + ", " + Math.round(r.g) + ", " + Math.round(r.b) + ")"
          : "rgba(" +
            Math.round(r.r) +
            ", " +
            Math.round(r.g) +
            ", " +
            Math.round(r.b) +
            ", " +
            r.roundA +
            ")"),
      (e.toHusl = (r) => ({ ...El(r.r, r.g, r.b), a: r.roundA })),
      (e.toHslString = (r) => {
        let i = e.toHsl(r),
          a = Math.round(i.h),
          s = Math.round(i.s * 100),
          l = Math.round(i.l * 100);
        return r.a === 1
          ? "hsl(" + a + ", " + s + "%, " + l + "%)"
          : "hsla(" + a + ", " + s + "%, " + l + "%, " + r.roundA + ")";
      }),
      (e.toHsv = (r) => {
        let i = Zr(r.r, r.g, r.b);
        return { h: i.h * 360, s: i.s, v: i.v, a: r.a };
      }),
      (e.toHsvString = (r) => {
        let i = Zr(r.r, r.g, r.b),
          a = Math.round(i.h * 360),
          s = Math.round(i.s * 100),
          l = Math.round(i.v * 100);
        return r.a === 1
          ? "hsv(" + a + ", " + s + "%, " + l + "%)"
          : "hsva(" + a + ", " + s + "%, " + l + "%, " + r.roundA + ")";
      }),
      (e.toName = (r) => {
        if (r.a === 0) return "transparent";
        if (r.a < 1) return !1;
        let i = Jr(r.r, r.g, r.b, !0);
        for (let a of Object.keys(qt)) if (qt[a] === i) return a;
        return !1;
      }),
      (e.toHsl = (r) => ({ h: Math.round(r.h), s: r.s, l: r.l, a: r.a })),
      (e.toRgb = (r) => ({ r: Math.round(r.r), g: Math.round(r.g), b: Math.round(r.b), a: r.a })),
      (e.brighten = (r, i = 10) => {
        let a = e.toRgb(r);
        return (
          (a.r = Math.max(0, Math.min(255, a.r - Math.round(255 * -(i / 100))))),
          (a.g = Math.max(0, Math.min(255, a.g - Math.round(255 * -(i / 100))))),
          (a.b = Math.max(0, Math.min(255, a.b - Math.round(255 * -(i / 100))))),
          e(a)
        );
      }),
      (e.lighten = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.l += i / 100), (a.l = Math.min(1, Math.max(0, a.l))), e(a));
      }),
      (e.darken = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.l -= i / 100), (a.l = Math.min(1, Math.max(0, a.l))), e(a));
      }),
      (e.saturate = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.s += i / 100), (a.s = Math.min(1, Math.max(0, a.s))), e(a));
      }),
      (e.desaturate = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.s -= i / 100), (a.s = Math.min(1, Math.max(0, a.s))), e(a));
      }),
      (e.grayscale = (r) => e.desaturate(r, 100)),
      (e.hueRotate = (r, i) => {
        let a = e.toHsl(r);
        return ((a.h += i), (a.h = a.h > 360 ? a.h - 360 : a.h), e(a));
      }),
      (e.alpha = (r, i = 1) => e({ r: r.r, g: r.g, b: r.b, a: i })),
      (e.transparent = (r) => e.alpha(r, 0)),
      (e.multiplyAlpha = (r, i = 1) => e({ r: r.r, g: r.g, b: r.b, a: r.a * i })),
      (e.alphaComposite = (r, i) => {
        if (r.a === 1) return r;
        if (i.a < 1)
          throw new Error(
            "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
          );
        return r.a === 0
          ? i
          : e({
              r: Math.round(r.r * r.a + i.r * (1 - r.a)),
              g: Math.round(r.g * r.a + i.g * (1 - r.a)),
              b: Math.round(r.b * r.a + i.b * (1 - r.a)),
              a: 1,
            });
      }),
      (e.interpolate = (r, i, a = "rgb") => {
        if (!e.isColorObject(r) || !e.isColorObject(i))
          throw new TypeError("Both arguments for Color.interpolate must be Color objects");
        return (s) => e.mixAsColor(r, i, s, !1, a);
      }),
      (e.mix = (r, i, { model: a = "rgb" } = {}) => {
        let s = typeof r == "string" ? e(r) : r,
          l = e.interpolate(s, i, a);
        return (u) => e.toRgbString(l(u));
      }),
      (e.mixAsColor = (r, i, a = 0.5, s = !1, l = "rgb") => {
        let u = null;
        if (o.isRGB(l))
          u = e({
            r: We(a, [0, 1], [r.r, i.r], s),
            g: We(a, [0, 1], [r.g, i.g], s),
            b: We(a, [0, 1], [r.b, i.b], s),
            a: We(a, [0, 1], [r.a, i.a], s),
          });
        else {
          let d, p;
          (o.isHSL(l)
            ? ((d = e.toHsl(r)), (p = e.toHsl(i)))
            : ((d = e.toHusl(r)), (p = e.toHusl(i))),
            d.s === 0 ? (d.h = p.h) : p.s === 0 && (p.h = d.h));
          let c = d.h,
            h = p.h,
            y = h - c;
          y > 180 ? (y = h - 360 - c) : y < -180 && (y = h + 360 - c);
          let x = {
            h: We(a, [0, 1], [c, c + y], s),
            s: We(a, [0, 1], [d.s, p.s], s),
            l: We(a, [0, 1], [d.l, p.l], s),
            a: We(a, [0, 1], [r.a, i.a], s),
          };
          o.isHSL(l) ? (u = e(x)) : (u = e(Bl(x.h, x.s, x.l, x.a)));
        }
        return u;
      }),
      (e.random = (r = 1) => {
        function i() {
          return Math.floor(Math.random() * 255);
        }
        return e("rgba(" + i() + ", " + i() + ", " + i() + ", " + r + ")");
      }),
      (e.grey = (r = 0.5, i = 1) => (
        (r = Math.floor(r * 255)),
        e("rgba(" + r + ", " + r + ", " + r + ", " + i + ")")
      )),
      (e.gray = e.grey),
      (e.rgbToHsl = (r, i, a) => Rt(r, i, a)),
      (e.isValidColorProperty = (r, i) =>
        !!(
          (r.toLowerCase().slice(-5) === "color" || r === "fill" || r === "stroke") &&
          typeof i == "string" &&
          e.isColorString(i)
        )),
      (e.difference = (r, i) => {
        let a = (r.r + i.r) / 2,
          s = r.r - i.r,
          l = r.g - i.g,
          u = r.b - i.b,
          d = s ** 2,
          p = l ** 2,
          c = u ** 2;
        return Math.sqrt(2 * d + 4 * p + 3 * c + (a * (d - c)) / 256);
      }),
      (e.equal = (r, i, a = 0.1) =>
        !(
          Math.abs(r.r - i.r) >= a ||
          Math.abs(r.g - i.g) >= a ||
          Math.abs(r.b - i.b) >= a ||
          Math.abs(r.a - i.a) * 256 >= a
        )));
    function n(r) {
      r /= 255;
      let i = Math.abs(r);
      return i < 0.04045 ? r / 12.92 : (Math.sign(r) || 1) * ((i + 0.055) / 1.055) ** 2.4;
    }
    return (
      (e.luminance = (r) => {
        let { r: i, g: a, b: s } = e.toRgb(r);
        return 0.2126 * n(i) + 0.7152 * n(a) + 0.0722 * n(s);
      }),
      (e.contrast = (r, i) => {
        let a = e.luminance(r),
          s = e.luminance(i);
        return (Math.max(a, s) + 0.05) / (Math.min(a, s) + 0.05);
      }),
      e
    );
  })();
function km(e, t, o, n = 1) {
  let r;
  return (
    typeof e == "number" &&
    !Number.isNaN(e) &&
    typeof t == "number" &&
    !Number.isNaN(t) &&
    typeof o == "number" &&
    !Number.isNaN(o)
      ? (r = ni({ r: e, g: t, b: o, a: n }))
      : typeof e == "string"
        ? (r = Im(e))
        : typeof e == "object" &&
          (e.hasOwnProperty("r") && e.hasOwnProperty("g") && e.hasOwnProperty("b")
            ? (r = ni(e))
            : (r = Kl(e))),
    r
  );
}
function Im(e) {
  let t = Xt(e);
  if (t) return t.format === "hsl" ? Kl(t) : t.format === "hsv" ? Dm(t) : ni(t);
}
function Dm(e) {
  let t = Wl(e.h, e.s, e.v);
  return { ...Rt(t.r, t.g, t.b), ...t, format: "rgb", a: e.a !== void 0 ? $l(e.a) : 1 };
}
function ni(e) {
  let t = Fl(e.r, e.g, e.b);
  return { ...Rt(t.r, t.g, t.b), ...t, format: "rgb", a: e.a !== void 0 ? $l(e.a) : 1 };
}
function Kl(e) {
  let t,
    o,
    n,
    r = { r: 0, g: 0, b: 0 },
    i = { h: 0, s: 0, l: 0 };
  return (
    (t = Je(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (o = Je(e.s) ? e.s : 1),
    typeof e.s == "string" && (o = Ko(e.s)),
    (n = Je(e.l) ? e.l : 0.5),
    typeof e.l == "string" && (n = Ko(e.l)),
    (r = Ol(t, o, n)),
    (i = { h: t, s: o, l: n }),
    { ...r, ...i, a: e.a === void 0 ? 1 : e.a, format: "hsl" }
  );
}
function $l(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function qo(e) {
  if (!Z(e) || e.charAt(e.length - 1) !== "%") return !1;
  let o = e.slice(0, -1),
    n = parseFloat(o);
  return Ae(n);
}
function ZR(e) {
  let t = e.slice(0, -1),
    o = parseFloat(t);
  return Ae(o) ? o : 50;
}
function oP(e) {
  return e ? Ns(e.__class) : !1;
}
function nP(e) {
  return e ? Ir(e.__class) : !1;
}
function Yt(e) {
  return e ? Dr(e.__class) : !1;
}
function rP(e) {
  return e ? Rs(e.__class) : !1;
}
function iP(e, t) {
  let o = e.getNodeParent(t);
  return o === null || !Yt(o);
}
function aP(e, t) {
  if (!Yt(t)) return !1;
  let o = e.getNodeParent(t);
  return o === null ? !0 : !Yt(o) && !Ao(o);
}
var Jt = Symbol("Not Found");
function Xo(e) {
  return e === Jt;
}
function ql(e) {
  return e !== Jt;
}
function ri(e) {
  return ql(e) && !mt(e);
}
function uP(e) {
  return ql(e) && e !== void 0;
}
function dP(e) {
  return ri(e) && e !== void 0;
}
function wm(e, t) {
  return A(e) ? !es(e, t) : e !== t;
}
function Xl(e, t, o, n) {
  let r = t[e];
  if (mt(r)) return;
  let i = o[e],
    a = n ? n(i) : i;
  Xo(r) ? (t[e] = a) : wm(a, r) && (t[e] = Wt);
}
var xP = { codeComponentIdentifier: "", dynamicVectorSetIdentifier: void 0 },
  Lm = "codeComponentIdentifier";
function Yo(e) {
  return e.hasProp(Lm);
}
function bP(e, t) {
  !Yo(e) ||
    !Ce(e.codeComponentIdentifier) ||
    (t.codeComponentIdentifiers.add(e.codeComponentIdentifier),
    Xl("dynamicVectorSetIdentifier", t, e));
}
var Jo = ((C) => (
    (C.scroll = "framer/Scroll"),
    (C.page = "framer/Page"),
    (C.stack = "framer/Stack"),
    (C.prototype = "framer/Prototype"),
    (C.device = "__builtin/Device"),
    (C.legacyDevice = "@framer/framer.default/./Device.tsx_Device"),
    (C.legacyUnsplash = "@framer/framer.default/./Unsplash.tsx_Unsplash"),
    (C.navigationAction = "framer/useNavigate"),
    (C.openURLAction = "framer/useOpenURL"),
    (C.consoleLogAction = "framer/useLog"),
    (C.setVariantAction = "framer/useSetVariant"),
    (C.triggerEventAction = "framer/useTriggerEvent"),
    (C.showOverlayAction = "framer/useShowOverlay"),
    (C.showRelativeOverlayAction = "framer/useShowRelativeOverlay"),
    (C.loadMoreAction = "framer/useLoadMore"),
    (C.dismissOverlayAction = "framer/useDismissOverlay"),
    (C.setLocaleAction = "framer/useSetLocale"),
    (C.setVariableValueAction = "framer/useSetVariableValue"),
    (C.resetVariableValuesAction = "framer/useResetVariableValues"),
    C
  ))(Jo || {}),
  Mm = new Set(Object.values(Jo)),
  TP = new Set(Object.values(Jo).filter((e) => e !== "framer/Prototype"));
function VP(e) {
  return Mm.has(e);
}
var Am = new Set(["framer/Stack", "framer/Page", "framer/Scroll"]);
function Zt(e) {
  return As(e) || Eo(e) ? !1 : !Yo(e) || Em(e);
}
function vP(e) {
  return Yo(e) && e.codeComponentIdentifier === "__builtin/Device";
}
function Em(e) {
  return Am.has(e.codeComponentIdentifier);
}
var Bm = "fillOpacity";
function FP(e) {
  return Bm in e;
}
var OP = { fillOpacity: void 0 },
  Fm = "fillType",
  Om = "fillEnabled",
  Wm = "supportsGradient",
  zm = "fillImageLocalized";
function Pt(e) {
  return Fm in e && Zt(e);
}
function ii(e) {
  return Om in e && Zt(e);
}
function WP(e) {
  return Pt(e) ? (ii(e) ? !!e.fillEnabled : !0) : !1;
}
function zP(e) {
  return zm in e;
}
function Hm(e) {
  return Wm in e && Zt(e);
}
function Yl(e) {
  return Zt(e) ? (Hm(e) ? e.supportsGradient() : Pt(e)) : !1;
}
function Gm(e) {
  return Tt(e) || Yl(e);
}
function HP(e) {
  return Gm(e) && !(Yt(e) || Ao(e) || Ds(e));
}
function Jl(e) {
  return e === "linear-gradient" || e === "radial-gradient" || e === "conic-gradient";
}
function GP(e) {
  return Yl(e) ? Jl(e.fillType) : e.getFills().filter(Boolean).length;
}
function _P(e) {
  return e.fillEnabled && e.fillType === "image" && e.fillImage !== null;
}
function jP(e) {
  return Pt(e) && qo(e.fillImagePositionX) && qo(e.fillImagePositionY);
}
function Zl(e) {
  return ii(e) && !e.fillEnabled ? !1 : Pt(e) && e.fillType === "image";
}
function _m(e) {
  if (!e.fillType) return !1;
  switch (e.fillType) {
    case "color": {
      let t = e.resolveValue("fillColor");
      return t ? b(t).a === 0 : !1;
    }
    case "linear-gradient":
      return e.fillLinearGradient ? e.fillLinearGradient.alpha === 0 : !1;
    case "radial-gradient":
      return e.fillRadialGradient ? e.fillRadialGradient.alpha === 0 : !1;
    case "conic-gradient":
      return e.fillConicGradient ? e.fillConicGradient.alpha === 0 : !1;
    case "image":
      return !1;
    default:
      z(e.fillType);
  }
}
function UP(e) {
  return !Pt(e) || (ii(e) && !e.fillEnabled) ? !1 : !_m(e);
}
function KP(e) {
  switch (e) {
    case void 0:
    case "contain":
      return "fit";
    default:
      return "fill";
  }
}
function jm(e) {
  return !e || !Pt(e) ? !1 : Jl(e.fillType);
}
function $P(e) {
  if (jm(e) && !k(e.fillType))
    switch (e.fillType) {
      case "image":
      case "color":
        return;
      case "linear-gradient": {
        let t = e.fillLinearGradient?.stops.length;
        if (!t) return;
        let o = e.fillLinearGradient?.angle;
        return k(o) ? void 0 : { stops: t, info: { type: e.fillType, angle: o } };
      }
      case "radial-gradient": {
        let t = e.fillRadialGradient?.stops.length;
        return t ? { stops: t, info: { type: e.fillType, angle: 0 } } : void 0;
      }
      case "conic-gradient": {
        let t = e.fillConicGradient?.stops.length;
        if (!t) return;
        let o = e.fillLinearGradient?.angle;
        return k(o) ? void 0 : { stops: t, info: { type: e.fillType, angle: o } };
      }
      default:
        z(e.fillType);
    }
}
function qP(e, t, o) {
  let n = o === "conic-gradient" ? 360 : 100,
    r = o === "conic-gradient" ? "deg" : "%";
  return $t.join(
    Array.from({ length: e }).map((i, a) => $t`${t} ${Math.round((a / (e - 1)) * n)}${r}`),
    ", "
  );
}
var Um = ["left", "center", "right"],
  Km = new Set(Um),
  $m = ["top", "center", "bottom"],
  qm = new Set($m);
function XP(e, t) {
  return f(e)
    ? ((t === "y" || t === "fillImagePositionY") && qm.has(e)) ||
      ((t === "x" || t === "fillImagePositionX") && Km.has(e))
      ? !0
      : qo(e)
    : !1;
}
var Zo = w(ee(), 1);
var li = w(te(), 1);
function Xm(e) {
  return (
    typeof e.right == "string" ||
    typeof e.bottom == "string" ||
    (typeof e.left == "string" && (!e.center || e.center === "y")) ||
    (typeof e.top == "string" && (!e.center || e.center === "x"))
  );
}
function vt(e) {
  return !e._constraints || Xm(e) ? !1 : e._constraints.enabled;
}
function Ym(e) {
  let { size: t } = e,
    { width: o, height: n } = e;
  return (
    R(t) && (o === void 0 && (o = t), n === void 0 && (n = t)),
    R(o) && R(n) ? { width: o, height: n } : null
  );
}
function Jm(e) {
  let t = Ym(e);
  if (t === null) return null;
  let { left: o, top: n } = e;
  return R(o) && R(n) ? { x: o, y: n, ...t } : null;
}
var ai = ((n) => (
  (n[(n.Unknown = 0)] = "Unknown"),
  (n[(n.Disabled = 1)] = "Disabled"),
  (n[(n.DisabledForCurrentLevel = 2)] = "DisabledForCurrentLevel"),
  n
))(ai || {});
function Zm(e, t, o = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let n = t === 1 || t === 2;
  if (!vt(e) || n) return Jm(e);
  let r = Qm(e),
    i = ey(t),
    a = i ? { sizing: i, positioning: i, viewport: null } : null;
  return Pr.toRect(r, a, null, o, null);
}
function Qm(e) {
  let { left: t, right: o, top: n, bottom: r, center: i, _constraints: a, size: s } = e,
    { width: l, height: u } = e;
  (l === void 0 && (l = s), u === void 0 && (u = s));
  let { aspectRatio: d, autoSize: p } = a,
    c = Rr.quickfix({
      left: R(t),
      right: R(o),
      top: R(n),
      bottom: R(r),
      widthType: jt(l),
      heightType: jt(u),
      aspectRatio: d || null,
      fixedSize: p === !0,
    }),
    h = null,
    y = null,
    x = 0,
    T = 0;
  if (c.widthType !== 0 && typeof l == "string") {
    let C = parseFloat(l);
    l.endsWith("fr") ? ((x = 3), (h = C)) : l === "auto" ? (x = 2) : ((x = 1), (h = C / 100));
  } else l !== void 0 && typeof l != "string" && (h = l);
  if (c.heightType !== 0 && typeof u == "string") {
    let C = parseFloat(u);
    u.endsWith("fr")
      ? ((T = 3), (y = C))
      : u === "auto"
        ? (T = 2)
        : ((T = 1), (y = parseFloat(u) / 100));
  } else u !== void 0 && typeof u != "string" && (y = u);
  let m = 0.5,
    g = 0.5;
  return (
    (i === !0 || i === "x") && ((c.left = !1), typeof t == "string" && (m = parseFloat(t) / 100)),
    (i === !0 || i === "y") && ((c.top = !1), typeof n == "string" && (g = parseFloat(n) / 100)),
    {
      left: c.left ? t : null,
      right: c.right ? o : null,
      top: c.top ? n : null,
      bottom: c.bottom ? r : null,
      widthType: x,
      heightType: T,
      width: h,
      height: y,
      aspectRatio: c.aspectRatio || null,
      centerAnchorX: m,
      centerAnchorY: g,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
var Ql = Zo.default.createContext({ parentSize: 0 });
function ey(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function eu() {
  return Zo.default.useContext(Ql).parentSize;
}
function tu(e) {
  return typeof e == "object";
}
var ty = (e) => {
  let t = eu(),
    { parentSize: o, children: n } = e,
    r = Zo.default.useMemo(() => ({ parentSize: o }), [oy(o), ny(o)]);
  return t === 1 ? n || null : (0, li.jsx)(Ql.Provider, { value: r, children: n });
};
function oy(e) {
  return tu(e) ? e.width : e;
}
function ny(e) {
  return tu(e) ? e.height : e;
}
function Qo(e, t) {
  return (0, li.jsx)(ty, { parentSize: t, children: e });
}
function ou(e) {
  let t = eu();
  return Zm(e, t, !0);
}
function si({ width: e, height: t }) {
  return e === "auto" || e === "min-content" || t === "auto" || t === "min-content";
}
var ui = {
  isImageObject: function (e) {
    return !e || typeof e == "string" ? !1 : typeof e == "object" && "src" in e;
  },
};
function ry(e, t) {
  let { _forwardedOverrideId: o, _forwardedOverrides: n, id: r } = t,
    i = o ?? r,
    a = n && i ? n[i] : void 0;
  return (a && typeof a == "string" && (e = { ...e, src: a }), e);
}
function nu(e) {
  let { background: t, image: o } = e;
  if (o !== void 0 && t && !ui.isImageObject(t)) return;
  let n = null;
  if ((Z(o) ? (n = { alt: "", src: o }) : (n = oe.get(t, null)), !!ui.isImageObject(n)))
    return ry(n, e);
}
var di = (e) => e instanceof za;
function iy(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let r of e.keys()) (++n & 1) !== 1 && e.delete(r);
}
function ru(e, t, o, n) {
  let r = t.get(o);
  if (r) return r;
  iy(t, e);
  let i = n(o);
  return (t.set(o, i), i);
}
var en = {
  hueRotate: (e, t) => b.toHslString(b.hueRotate(b(e), t)),
  setAlpha: (e, t) => b.toRgbString(b.alpha(b(e), t)),
  getAlpha: (e) => {
    let t = Xt(e);
    return t ? t.a : 1;
  },
  multiplyAlpha: (e, t) => b.toRgbString(b.multiplyAlpha(b(e), t)),
  toHexValue: (e) => b.toHex(b(e)).toUpperCase(),
  toHex: (e) => b.toHexString(b(e)).toUpperCase(),
  toRgb: (e) => b.toRgb(b(e)),
  toRgbString: (e) => b.toRgbString(b(e)),
  toHSV: (e) => b.toHsv(b(e)),
  toHSL: (e) => b.toHsl(b(e)),
  toHslString: (e) => b.toHslString(b(e)),
  toHsvString: (e) => b.toHsvString(b(e)),
  hsvToHSLString: (e) => b.toHslString(b(Nt(e.h, e.s, e.v, e.a))),
  hsvToHexValue: (e) => b.toHex(b(Nt(e.h, e.s, e.v, e.a))).toUpperCase(),
  hsvToHex: (e) => b.toHexString(b(Nt(e.h, e.s, e.v, e.a))).toUpperCase(),
  hsvToRgbString: (e) => b.toRgbString(b(Nt(e.h, e.s, e.v, e.a))),
  hsvToString: (e) => Nt(e.h, e.s, e.v),
  rgbaToString: (e) => b.toRgbString(b(e)),
  rgbToHexValue: (e) => b.toHex(b(e)),
  rgbToHexString: (e) => b.toHexString(b(e)),
  hslToString: (e) => b.toHslString(b(e)),
  hslToRgbString: (e) => b.toRgbString(b(e)),
  toColorPickerSquare: (e) => b.toRgbString(b({ h: e, s: 1, l: 0.5, a: 1 })),
  isValid: (e) => b(e).isValid !== !1,
  equals: (e, t) =>
    b.isP3String(e) || b.isP3String(t)
      ? e === t
      : (typeof e == "string" && (e = b(e)), typeof t == "string" && (t = b(t)), b.equal(e, t)),
  toHexOrRgbaString: (e) => {
    let t = b(e);
    return t.a !== 1 ? b.toRgbString(t) : b.toHexString(t);
  },
  toFormatString: (e) => (b.isP3String(e) ? e : b.toRgbString(b(e))),
};
var iu = (e) => {
  let t = 0,
    o,
    n;
  if (e.length === 0) return t;
  for (o = 0; o < e.length; o++) ((n = e.charCodeAt(o)), (t = (t << 5) - t + n), (t |= 0));
  return t;
};
var ay = /var\(.+\)/u,
  sy = new Map();
function ly(e, t) {
  let o = [e, t];
  return ay.test(e) ? e : ru(1e3, sy, o, () => en.multiplyAlpha(e, t));
}
function tt(e, t = 1) {
  let o;
  return (
    "stops" in e
      ? (o = e.stops)
      : (o = [
          { value: e.start, position: 0 },
          { value: e.end, position: 1 },
        ]),
    t === 1 ? o : o.map((n) => ({ ...n, value: ly(n.value, t) }))
  );
}
function kt(e, t) {
  let o = 0;
  return (
    tt(e, t).forEach((n) => {
      o ^= iu(n.value) ^ n.position;
    }),
    o
  );
}
var uy = ["stops"];
function It(e) {
  return uy.every((t) => t in e);
}
var dy = ["start", "end"];
function Dt(e) {
  return dy.every((t) => t in e);
}
var cy = ["angle", "alpha"],
  tn = {
    isLinearGradient: (e) => U(e) && cy.every((t) => t in e) && (Dt(e) || It(e)),
    hash: (e) => e.angle ^ kt(e, e.alpha),
    toCSS: (e, t, o) => {
      let n = tt(e, e.alpha),
        r = t !== void 0 ? t : e.angle,
        i = Math.round(r),
        a = n.map((s) => `${o?.(s.value) ?? s.value} ${s.position * 100}%`);
      return `linear-gradient(${i}deg, ${a.join(", ")})`;
    },
  };
var py = ["widthFactor", "heightFactor", "centerAnchorX", "centerAnchorY", "alpha"],
  on = {
    isRadialGradient: (e) => U(e) && py.every((t) => t in e) && (Dt(e) || It(e)),
    hash: (e) =>
      e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ kt(e, e.alpha),
    toCSS: (e, t) => {
      let { alpha: o, widthFactor: n, heightFactor: r, centerAnchorX: i, centerAnchorY: a } = e,
        s = tt(e, o),
        l = s.map((u, d) => {
          let p = s[d + 1],
            c = u.position === 1 && p?.position === 1 ? u.position - 1e-4 : u.position;
          return `${t?.(u.value) ?? u.value} ${c * 100}%`;
        });
      return `radial-gradient(${n * 100}% ${r * 100}% at ${i * 100}% ${a * 100}%, ${l.join(", ")})`;
    },
  };
var fy = ["alpha", "angle", "centerAnchorX", "centerAnchorY"],
  my = {
    isConicGradient: (e) => U(e) && fy.every((t) => t in e) && (Dt(e) || It(e)),
    hash: (e) => e.centerAnchorX ^ e.centerAnchorY ^ e.angle ^ kt(e, e.alpha),
    toCSS: (e, t) => {
      let { alpha: o, angle: n, centerAnchorX: r, centerAnchorY: i } = e,
        a = Math.round(n),
        l = tt(e, o)
          .map((u) => `${t?.(u.value) ?? u.value} ${u.position * 360}deg`)
          .join(", ");
      return `conic-gradient(from ${a}deg at ${r * 100}% ${i * 100}%, ${l})`;
    },
  };
var yy = ["color", "x", "y", "blur"],
  Fv = { is: (e) => e && yy.every((t) => t in e) },
  ci = ["x", "y", "color", "inset", "blur", "spread"],
  au = {
    is: (e) => e && ci.every((t) => t in e),
    toCSS: (e) =>
      `${e.inset ? "inset " : ""}${e.x}px ${e.y}px ${e.blur}px ${e.spread}px ${e.color}`,
  };
var su = "0.000001px",
  pi = ` translateZ(${su})`,
  lu = wa() || Ia() || La();
function uu(e) {
  e.willChange = "transform";
  let t = H.current() === H.canvas;
  lu && t && (e.translateZ = su);
}
function du(e) {
  ((e.willChange = "transform"), cu(e, !0));
}
function Gv(e, t) {
  (t
    ? (e.style.willChange || "") !== "transform" && (e.style.willChange = "transform")
    : e.style.removeProperty("will-change"),
    cu(e.style, t));
}
function cu(e, t) {
  let o = H.current() === H.canvas;
  if (!lu || !o) return;
  let n = (Z(e.transform) && e.transform) || "";
  t ? n.includes(pi) || (e.transform = n + pi) : (e.transform = n.replace(pi, ""));
}
var fu = w(ee(), 1);
var de = (e) => e;
function pu(e, t, o, n = !0) {
  if (!e) return;
  let r = de(e.style),
    i = o || r[t],
    a = () => {
      hy(i) && (r[t] = i);
    };
  ((r[t] = null), n ? Promise.resolve().then(a) : setTimeout(a, 0));
}
function hy(e) {
  return Z(e) || Ae(e) || Fa(e);
}
var nn = (() => {
  class e extends fu.Component {
    static defaultProps = {};
    static applyWillChange(o, n, r) {
      o.willChangeTransform && (r ? uu(n) : du(n));
    }
    layerElement = null;
    setLayerElement = (o) => {
      this.layerElement = o;
    };
    shouldComponentUpdate(o, n) {
      return o._needsMeasure || this.state !== n || !he(this.props, o);
    }
    componentDidUpdate(o) {
      de(this.props).clip &&
        de(this.props).radius === 0 &&
        de(o).radius !== 0 &&
        pu(this.layerElement, "overflow", "hidden", !1);
    }
  }
  return e;
})();
var mu = w(ee(), 1);
function fi() {
  let e = H.current();
  return e === H.canvas || e === H.export;
}
function ek() {
  let [e] = (0, mu.useState)(() => fi());
  return e;
}
var gy, rn;
function xy() {
  return (gy ??= import("https://app.framerstatic.com/libraryCSSRules-MWOG5FPN.mjs").then((e) => {
    if (((rn = e.getCombinedCSSRules), $e())) for (let t of rn()) Vo(t, void 0);
    return e;
  }));
}
function by() {
  return rn ? rn() : ($e() && xy(), []);
}
function yu(e) {
  return Cs(e, by, "framer-lib-combinedCSSRules");
}
function hu(e) {
  return (t, o) =>
    e === !0
      ? `translate(-50%, -50%) ${o}`
      : e === "x"
        ? `translateX(-50%) ${o}`
        : e === "y"
          ? `translateY(-50%) ${o}`
          : o || "none";
}
var ae = w(ee(), 1);
var mi = w(te(), 1),
  wt = ae.default.createContext({
    getLayoutId: (e) => null,
    persistLayoutIdCache: () => {},
    top: !1,
    enabled: !0,
  });
function sk({ children: e }) {
  if ((0, ae.useContext)(wt).top) return e;
  let o = (0, ae.useRef)({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = (0, ae.useRef)({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
    }),
    r = (0, ae.useRef)(new Set()),
    i = (0, ae.useCallback)(({ id: l, name: u, duplicatedFrom: d }) => {
      if (!l) return null;
      let p = r.current,
        c = u ? "byName" : "byId",
        h = o.current[c][l];
      if (h) return h;
      let y = u || l;
      if (!d && !p.has(y) && (!o.current.byLayoutId[y] || o.current.byLayoutId[y] === y))
        return (
          o.current.count[c][y] === void 0 &&
            ((o.current.count[c][y] = 0), (o.current.byLayoutId[y] = y), (n.current[c][l] = y)),
          p.add(y),
          y
        );
      let x;
      if (d?.length)
        for (let se = d.length - 1; se >= 0; se--) {
          let le = d[se];
          ft(!!le, "duplicatedId must be defined");
          let ne = o.current[c][le],
            Re = o.current.byLastId[le];
          if (Re && !x) {
            let Co = o.current.byLayoutId[Re],
              Pe = !Co || Co === u;
            Re && !p.has(Re) && (!u || Pe) && (x = [Re, le]);
          }
          let br = ne ? o.current.byLayoutId[ne] : void 0,
            Ta = !br || br === u;
          if (ne && !p.has(ne) && (!u || Ta))
            return ((n.current[c][l] = ne), (n.current.byLastId[le] = ne), p.add(ne), ne);
        }
      let T = o.current.byLastId[l];
      if (T && !p.has(T)) return (p.add(T), (n.current.byId[l] = T), T);
      if (x) {
        let [se, le] = x;
        return ((n.current[c][l] = se), (n.current.byLastId[le] = se), p.add(se), se);
      }
      let m = o.current.byPossibleId[l];
      if (m && !p.has(m)) return (p.add(m), (n.current.byId[l] = m), m);
      let g = d?.[0],
        C = u || g || l,
        M = (o.current.count[c][C] ?? -1) + 1,
        { layoutId: B, value: Ke } = Cy(C, M, p);
      if (((o.current.count[c][C] = Ke), (n.current[c][l] = B), d?.length && !u)) {
        let se = d[d.length - 1];
        if ((se && (n.current.byLastId[se] = B), d.length > 1))
          for (let le = 0; le < d.length - 1; le++) {
            let ne = d[le];
            ne !== void 0 && (n.current.byPossibleId[ne] || (n.current.byPossibleId[ne] = B));
          }
      }
      return ((n.current.byLayoutId[B] = y), p.add(B), B);
    }, []),
    a = (0, ae.useCallback)(() => {
      ((o.current = {
        byId: { ...o.current.byId, ...n.current.byId },
        byLastId: { ...o.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...o.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...o.current.byName, ...n.current.byName },
        byLastName: { ...o.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...o.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...o.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.current.clear());
    }, []),
    s = (0, ae.useRef)({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return (0, mi.jsx)(wt.Provider, { value: s, children: e });
}
function Cy(e, t, o) {
  let n = t,
    r = n ? `${e}-${n}` : e;
  for (; o.has(r);) (n++, (r = `${e}-${n}`));
  return { layoutId: r, value: n };
}
function lk({ enabled: e = !0, ...t }) {
  let o = (0, ae.useContext)(wt),
    n = (0, ae.useMemo)(() => ({ ...o, enabled: e }), [e]);
  return (0, mi.jsx)(wt.Provider, { ...t, value: n });
}
var gu = w(ee(), 1),
  Qt = gu.default.createContext(!1);
var eo = w(ee(), 1);
var yi = w(ee(), 1);
function hi() {
  let [e, t] = yi.default.useState(0);
  return yi.default.useCallback(() => t((o) => o + 1), []);
}
var an = w(ee(), 1),
  sn = typeof document < "u" ? an.useLayoutEffect : an.useEffect;
var xi = w(te(), 1),
  xu = 200,
  gi = class {
    sharedResizeObserver;
    callbacks = new WeakMap();
    constructor() {
      this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
    }
    updateResizedElements(t) {
      for (let o of t) {
        let n = this.callbacks.get(o.target);
        n && n(o.contentRect);
      }
    }
    observeElementWithCallback(t, o) {
      (this.sharedResizeObserver.observe(t), this.callbacks.set(t, o));
    }
    unobserve(t) {
      (this.sharedResizeObserver.unobserve(t), this.callbacks.delete(t));
    }
  },
  ln = $e() ? new gi() : void 0;
function hk(e) {
  let t = hi();
  (0, eo.useEffect)(() => {
    let o = e?.current;
    if (o)
      return (
        ln?.observeElementWithCallback(e.current, t),
        () => {
          ln?.unobserve(o);
        }
      );
  }, [e, t]);
}
function Ty(e) {
  let t = hi(),
    o = eo.default.useRef(null);
  function n(r) {
    (r.width === 0 && r.height === 0) ||
      ((!o.current || r.height !== o.current.height || r.width !== o.current.width) &&
        ((o.current = { width: r.width, height: r.height }), t()));
  }
  return (
    sn(() => {
      if (!e.current) return;
      let { offsetWidth: r, offsetHeight: i } = e.current;
      return (
        n({ width: r, height: i }),
        ln.observeElementWithCallback(e.current, n),
        () => {
          e.current && ln.unobserve(e.current);
        }
      );
    }, []),
    o.current
  );
}
var bi = "data-framer-size-compatibility-wrapper",
  gk = (e) => (t) => {
    let o = eo.default.useRef(null),
      n = Ty(o),
      r = { [bi]: !0 },
      i = !!n,
      a = t.width ?? xu,
      s = t.height ?? xu;
    return (0, xi.jsx)("div", {
      style: { width: "100%", height: "100%", pointerEvents: "none" },
      ref: o,
      ...r,
      children: i && (0, xi.jsx)(e, { ...t, width: n?.width ?? a, height: n?.height ?? s }),
    });
  };
function bu(e) {
  return [
    ...(e.firstElementChild && e.firstElementChild.hasAttribute(bi)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Cu)
    .map(Tu);
}
function Cu(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Tu(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== "contents")
    return e;
  let t = [...e.children].find(Cu);
  return t ? Tu(t) : e;
}
var Vu = w(ee(), 1);
function to(e) {
  return e.replace(/^id_/u, "").replace(/\\/gu, "");
}
function Su(e, t, o = () => [], n = {}) {
  let { id: r, visible: i, _needsMeasure: a } = e,
    { skipHook: s = !1 } = n,
    l = (0, Vu.useContext)(Qt),
    u = H.current() === H.canvas;
  sn(() => {
    !u ||
      l ||
      s ||
      (t.current && r && i && a && re.queueMeasureRequest(to(r), t.current, o(t.current)));
  });
}
function kk(e) {
  let t = e.closest("[data-framer-component-container]");
  t && re.queueMeasureRequest(to(t.id), t, bu(t));
}
var Se = w(ee(), 1);
function Vy(e) {
  let t = Object.create(Object.prototype);
  return (o) => (t[o] === void 0 && (t[o] = e(o)), t[o]);
}
var Sy =
    /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u,
  Nu = Vy(
    (e) =>
      Sy.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
  );
var Le = w(ee(), 1);
var ot = { borderRadius: "inherit", cornerShape: "inherit" };
var He = w(te(), 1),
  Ci = { position: "absolute", ...ot, top: 0, right: 0, bottom: 0, left: 0 };
function Ny() {
  return {
    backgroundRepeat: "repeat",
    backgroundPosition: "left top",
    backgroundSize: "64px auto",
    backgroundImage: Oa(re.imagePlaceholderSvg),
  };
}
function Ry(e) {
  switch (e) {
    case "fit":
      return "contain";
    case "stretch":
      return "fill";
    default:
      return "cover";
  }
}
function Ru(e, t) {
  let o = e ?? "center",
    n = t ?? "center";
  return o === "center" && n === "center" ? "center" : o + " " + n;
}
function Ti(e) {
  return {
    display: "block",
    width: "100%",
    height: "100%",
    ...ot,
    objectPosition: Ru(e.positionX, e.positionY),
    objectFit: Ry(e.fit),
  };
}
function Py(e) {
  let t = Le.default.useRef(e ? "auto" : "async"),
    o = (0, Le.useCallback)((i) => {
      ((t.current = "auto"), (i.decoding = "auto"));
    }, []),
    n = (0, Le.useCallback)(
      (i) => {
        o(i.currentTarget);
      },
      [o]
    ),
    r = (0, Le.useCallback)(
      (i) => {
        i?.complete && o(i);
      },
      [o]
    );
  return { decoding: t.current, onImageLoad: n, onImageMount: r };
}
function vy({
  image: e,
  containerSize: t,
  nodeId: o,
  alt: n,
  draggable: r,
  avoidAsyncDecoding: i,
}) {
  let a = re.useImageSource(e, t, o),
    s = Ti(e),
    { decoding: l, onImageLoad: u, onImageMount: d } = Py(i);
  return (0, He.jsx)("img", {
    suppressHydrationWarning: !0,
    ref: d,
    decoding: l,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: a,
    onLoad: u,
    alt: n ?? e.alt ?? "",
    style: s,
    draggable: r,
  });
}
function ky({ image: e, containerSize: t, nodeId: o }) {
  let n = Le.default.useRef(null),
    r = re.useImageElement(e, t, o),
    i = Ti(e);
  return (
    Le.default.useLayoutEffect(() => {
      let a = n.current;
      if (a !== null)
        return (
          a.appendChild(r),
          () => {
            a.removeChild(r);
          }
        );
    }, [r]),
    Object.assign(r.style, i),
    (0, He.jsx)("div", { ref: n, style: { display: "contents", ...ot } })
  );
}
function Iy({ nodeId: e, image: t, containerSize: o }) {
  let n = Le.default.useRef(null),
    r = re.useImageSource(t, o, e);
  return (
    Le.default.useLayoutEffect(() => {
      let i = n.current;
      if (i === null) return;
      let a = Ti(t);
      re.renderOptimizedCanvasImage(i, r, a, e);
    }, [e, t, r]),
    (0, He.jsx)("div", { ref: n, style: { display: "contents", ...ot } })
  );
}
function Pu({ layoutId: e, image: t, ...o }) {
  e && (e += "-background");
  let n = null,
    r = !!e,
    i = null;
  if (Z(t.src))
    if (t.fit === "tile" && t.pixelWidth && t.pixelHeight) {
      let s = Ae(t.backgroundSize) ? t.backgroundSize : 1,
        l = { width: Math.round(s * t.pixelWidth), height: Math.round(s * t.pixelHeight) },
        u = ls(s * (t.pixelWidth / 2)),
        d = re.useImageSource(t, l);
      ((n = {
        ...Ci,
        backgroundImage: `url(${d})`,
        backgroundRepeat: "repeat",
        backgroundPosition: Ru(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${u}px auto`,
      }),
        (i = null),
        (r = !0));
    } else
      H.current() !== H.canvas
        ? (i = (0, He.jsx)(vy, { image: t, avoidAsyncDecoding: H.current() === H.export, ...o }))
        : re.canRenderOptimizedCanvasImage(re.useImageSource(t))
          ? (i = (0, He.jsx)(Iy, { image: t, ...o }))
          : (i = (0, He.jsx)(ky, { image: t, ...o }));
  let a = i ? Ci : (n ?? { ...Ci, ...Ny() });
  return r
    ? (0, He.jsx)(Ye.div, {
        layoutId: e,
        style: a,
        "data-framer-background-image-wrapper": !0,
        children: i,
      })
    : (0, He.jsx)("div", { style: a, "data-framer-background-image-wrapper": !0, children: i });
}
var Vi = w(te(), 1);
function Dy(e, t, o = !0) {
  let { borderWidth: n, borderStyle: r, borderColor: i } = e;
  if (!n) return;
  let a, s, l, u;
  if (
    (typeof n == "number"
      ? (a = s = l = u = n)
      : ((a = n.top || 0), (s = n.bottom || 0), (l = n.left || 0), (u = n.right || 0)),
    !(a === 0 && s === 0 && l === 0 && u === 0))
  ) {
    if (o && a === s && a === l && a === u) {
      t.border = `${a}px ${r} ${i}`;
      return;
    }
    ((t.borderStyle = e.borderStyle),
      (t.borderColor = e.borderColor),
      (t.borderTopWidth = `${a}px`),
      (t.borderBottomWidth = `${s}px`),
      (t.borderLeftWidth = `${l}px`),
      (t.borderRightWidth = `${u}px`));
  }
}
function vu(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let o = {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...ot,
    pointerEvents: "none",
  };
  return e.border
    ? ((o.border = e.border), (0, Vi.jsx)(Ye.div, { style: o }))
    : (Dy(e, o, !1), (0, Vi.jsx)(Ye.div, { "data-frame-border": !0, style: o, layoutId: t }));
}
function ku(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function Iu(e) {
  return e && e !== "search" && e !== "slot" && e !== "template" ? Ye[e] : Ye.div;
}
var wy = ka();
function Ly(e, t, o) {
  ((e["data-framer-layout-hint-center-x"] = t === !0 || t === "x" ? !0 : void 0),
    (e["data-framer-layout-hint-center-y"] = t === !0 || t === "y" ? !0 : void 0),
    (e["data-framer-layout-hint-x"] = o?.x),
    (e["data-framer-layout-hint-y"] = o?.y));
}
function Du(e, t) {
  let o = {};
  return (
    H.current() !== H.canvas ||
      Ly(o, wy ? e : void 0, {
        x: typeof t?.x == "number" ? t.x : void 0,
        y: typeof t?.y == "number" ? t.y : void 0,
      }),
    o
  );
}
var un = w(ee(), 1);
function dn(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: o } = e;
  return o
    ? ((t = un.default.Children.map(t, (n) =>
        un.default.isValidElement(n) ? un.default.cloneElement(n, { _forwardedOverrides: o }) : n
      )),
      { props: e, children: t })
    : { props: e, children: t };
}
var cn = w(ee(), 1);
function pn(e, { specificLayoutId: t, postfix: o } = {}) {
  let { name: n, layoutIdKey: r, duplicatedFrom: i, __fromCodeComponentNode: a = !1, drag: s } = e,
    { getLayoutId: l, enabled: u } = (0, cn.useContext)(wt);
  return (0, cn.useMemo)(() => {
    if (!u) return e.layoutId;
    let d = t || e.layoutId;
    if (!d && (s || !r || a)) return;
    let p = d || l({ id: r, name: n, duplicatedFrom: i });
    if (p) return o ? `${p}-${o}` : p;
  }, [u]);
}
function wu({ background: e, backgroundColor: t }, o) {
  t
    ? typeof t == "string" || di(t)
      ? (o.backgroundColor = t)
      : b.isColorObject(e) && (o.backgroundColor = e.initialValue || b.toRgbString(e))
    : e &&
      ((e = oe.get(e, null)),
      typeof e == "string" || di(e)
        ? (o.background = e)
        : tn.isLinearGradient(e)
          ? (o.background = tn.toCSS(e))
          : on.isRadialGradient(e)
            ? (o.background = on.toCSS(e))
            : b.isColorObject(e) && (o.backgroundColor = e.initialValue || b.toRgbString(e)));
}
function L(e, t, o, n) {
  if ((n === void 0 && (n = t), e[t] !== void 0)) {
    o[n] = e[t];
    return;
  }
}
function Lu(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Mu(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Au(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = "preserve-3d")
    : e.preserve3d === !1 && (t.transformStyle = "flat"),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = "visible")
      : e.backfaceVisible === !1 && (t.backfaceVisibility = "hidden"),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = "50%"), (t.top = "50%"))
        : e.center === "x"
          ? (t.left = "50%")
          : e.center === "y" && (t.top = "50%")));
  let { cornerShape: o } = e;
  return (
    Ha(o)
      ? (t.cornerShape = Ga(() => `superellipse(${o.get()})`))
      : o !== void 0 && (t.cornerShape = `superellipse(${o})`),
    L(e, "size", t),
    L(e, "width", t),
    L(e, "height", t),
    L(e, "minWidth", t),
    L(e, "minHeight", t),
    L(e, "top", t),
    L(e, "right", t),
    L(e, "bottom", t),
    L(e, "left", t),
    L(e, "position", t),
    L(e, "overflow", t),
    L(e, "opacity", t),
    e._border?.borderWidth || L(e, "border", t),
    L(e, "borderRadius", t),
    L(e, "radius", t, "borderRadius"),
    L(e, "color", t),
    L(e, "shadow", t, "boxShadow"),
    L(e, "x", t),
    L(e, "y", t),
    L(e, "z", t),
    L(e, "rotate", t),
    L(e, "rotateX", t),
    L(e, "rotateY", t),
    L(e, "rotateZ", t),
    L(e, "scale", t),
    L(e, "scaleX", t),
    L(e, "scaleY", t),
    L(e, "skew", t),
    L(e, "skewX", t),
    L(e, "skewY", t),
    L(e, "originX", t),
    L(e, "originY", t),
    L(e, "originZ", t),
    wu(e, t),
    t
  );
}
var Ge = w(te(), 1);
function My(e) {
  for (let t in e)
    if (
      t === "drag" ||
      t.startsWith("while") ||
      (typeof de(e)[t] == "function" && t.startsWith("on") && !t.includes("Animation"))
    )
      return !0;
  return !1;
}
var Eu = [
    "onClick",
    "onDoubleClick",
    "onMouse",
    "onMouseDown",
    "onMouseUp",
    "onTapDown",
    "onTap",
    "onTapUp",
    "onPointer",
    "onPointerDown",
    "onPointerUp",
    "onTouch",
    "onTouchDown",
    "onTouchUp",
  ],
  Ay = new Set([...Eu, ...Eu.map((e) => `${e}Capture`)]);
function Ey(e) {
  if (e.drag) return "grab";
  for (let t in e) if (Ay.has(t)) return "pointer";
}
var Si = "overflow";
function By(e) {
  return Bu(e) ? !0 : e.style ? !!Bu(e.style) : !1;
}
function Bu(e) {
  return Si in e && (e[Si] === "scroll" || e[Si] === "auto");
}
function fn(e) {
  let {
      left: t,
      top: o,
      bottom: n,
      right: r,
      width: i,
      height: a,
      center: s,
      _constraints: l,
      size: u,
      widthType: d,
      heightType: p,
      positionFixed: c,
      positionAbsolute: h,
    } = e,
    y = ye(e.minWidth),
    x = ye(e.minHeight),
    T = ye(e.maxWidth),
    m = ye(e.maxHeight);
  return {
    top: ye(o),
    left: ye(t),
    bottom: ye(n),
    right: ye(r),
    width: ye(i),
    height: ye(a),
    size: ye(u),
    center: s,
    _constraints: l,
    widthType: d,
    heightType: p,
    positionFixed: c,
    positionAbsolute: h,
    minWidth: y,
    minHeight: x,
    maxWidth: T,
    maxHeight: m,
  };
}
var Fu = { x: 0, y: 0, width: 200, height: 200 };
function Fy(e) {
  let t = (0, Se.useContext)(Qt),
    { style: o, _initialStyle: n, __fromCanvasComponent: r, size: i } = e,
    a = fn(e),
    s = ou(a),
    l = {
      display: "block",
      flex: o?.flex ?? "0 0 auto",
      userSelect: H.current() !== H.preview ? "none" : void 0,
    };
  e.__fromCanvasComponent ||
    (l.backgroundColor = e.background === void 0 ? "rgba(0, 170, 255, 0.3)" : void 0);
  let u = !My(e) && !e.__fromCanvasComponent && !By(e),
    d = e.style ? !("pointerEvents" in e.style) : !0;
  u && d && (l.pointerEvents = "none");
  let c = Se.default.Children.count(e.children) > 0 &&
      Se.default.Children.toArray(e.children).every(
        (m) => typeof m == "string" || typeof m == "number"
      ) && { display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" },
    h = Au(e);
  (i === void 0 && !r && (Lu(h) || (l.width = Fu.width), Mu(h) || (l.height = Fu.height)),
    a.minWidth !== void 0 && (l.minWidth = a.minWidth),
    a.minHeight !== void 0 && (l.minHeight = a.minHeight));
  let y = {};
  (vt(a) &&
    s &&
    !si(e) &&
    (y = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(l, c, n, h, y, o),
    Object.assign(l, {
      overflowX: l.overflowX ?? l.overflow,
      overflowY: l.overflowY ?? l.overflow,
      overflow: void 0,
    }),
    nn.applyWillChange(e, l, !0));
  let x = l;
  l.transform || (x = { x: 0, y: 0, ...l });
  let T = fi();
  return (
    e.positionSticky
      ? (!T || re.isOnPageCanvas || t) &&
        ((x.position = "sticky"),
        (x.willChange = "transform"),
        (x.top = e.positionStickyTop),
        (x.right = e.positionStickyRight),
        (x.bottom = e.positionStickyBottom),
        (x.left = e.positionStickyLeft))
      : T &&
        (e.positionFixed
          ? (x.position = re.isOnPageCanvas ? "fixed" : "absolute")
          : e.positionAbsolute && (x.position = "absolute")),
    "rotate" in x && x.rotate === void 0 && delete x.rotate,
    [x, s]
  );
}
var Oy = new Set([
  "width",
  "height",
  "opacity",
  "overflow",
  "radius",
  "background",
  "color",
  "x",
  "y",
  "z",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "scale",
  "scaleX",
  "scaleY",
  "skew",
  "skewX",
  "skewY",
  "originX",
  "originY",
  "originZ",
]);
function Wy(e) {
  let t = {};
  for (let o in e)
    (_a(o) || Nu(o)) && !Oy.has(o)
      ? (t[o] = de(e)[o])
      : (o === "positionTransition" || o === "layoutTransition") &&
        ((t.layout = !0),
        typeof de(e)[o] != "boolean" && !e.transition && (t.transition = de(e)[o]));
  return t;
}
function zy(e) {
  return "data-framer-name" in e;
}
var Hy = (0, Se.forwardRef)(function (t, o) {
    let { name: n, center: r, border: i, _border: a, __portal: s } = t,
      { props: l, children: u } = dn(t),
      d = Wy(l),
      p = pn(t),
      c = Ey(t),
      h = (0, Se.useRef)(null),
      y = o ?? h,
      x = {
        "data-framer-component-type": t.componentType ?? "Frame",
        "data-framer-cursor": c,
        "data-framer-highlight": c === "pointer" ? !0 : void 0,
        "data-layoutid": p,
        "data-framer-offset-parent-id": de(t)["data-framer-offset-parent-id"],
      };
    !zy(t) && n && (de(x)["data-framer-name"] = n);
    let [T, m] = Fy(l),
      g = fn(l),
      C = si(g),
      M = r && !(m && !C && vt(g)) ? r : void 0;
    (M
      ? d.transformTemplate || (d.transformTemplate = hu(r))
      : d.transformTemplate || (d.transformTemplate = void 0),
      Object.assign(x, Du(M, l.style)),
      Su(t, y));
    let B = nu(t),
      Ke = (0, Se.useContext)(Qt),
      se = _y(l, g, m, Ke),
      le = Qo(
        (0, Ge.jsxs)(Ge.Fragment, {
          children: [
            B
              ? (0, Ge.jsx)(Pu, {
                  alt: t.alt ?? "",
                  image: B,
                  containerSize: m ?? void 0,
                  nodeId: t.id && to(t.id),
                  layoutId: p,
                })
              : null,
            u,
            (0, Ge.jsx)(vu, { ...a, border: i, layoutId: p }),
          ],
        }),
        se
      ),
      ne = Iu(t.as),
      Re = ku(B);
    return (
      t.fitImageDimension &&
        Re &&
        ((T[t.fitImageDimension] = "auto"), (T.aspectRatio = Re.width / Re.height)),
      (0, Ge.jsxs)(ne, { ...x, ...d, layoutId: p, style: T, ref: y, children: [le, s] })
    );
  }),
  Gy = (0, Se.forwardRef)(function (t, o) {
    let { visible: n = !0 } = t;
    return n ? (0, Ge.jsx)(Hy, { ...t, ref: o }) : null;
  }),
  Ou = yu(Gy);
function _y(e, t, o, n) {
  if (n) return o ? { width: o.width, height: o.height } : 1;
  let { _usesDOMRect: r } = e,
    { widthType: i = 0, heightType: a = 0, width: s, height: l } = t;
  return o && !r
    ? o
    : i === 0 && a === 0 && typeof s == "number" && typeof l == "number"
      ? { width: s, height: l }
      : r || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
var zI = { repeatArray: void 0, repeatArrayTransforms: void 0 },
  jy = "repeatArray";
function Wu(e) {
  return !(!e || !(jy in e) || ht(e) || De(e));
}
function Lt(e) {
  return !!e && Wu(e) && !!e.repeatArray;
}
function Uy(e, t) {
  return e.getNodeWithTrait(t.getPrimaryId(), Wu)?.repeatArray;
}
function HI(e, t) {
  let o = Uy(e, t);
  if (o) return Ja("array", o, t.repeatArrayTransforms ?? []);
}
function Hu(e) {
  return { collectionRepeatedItemId: e, repeatedItemId: e };
}
function Gu(e, t) {
  let o = t?.getPrimaryId();
  if (((t = e.get(o)), !De(t))) return null;
  if (t.repeatedItemId !== void 0) return zu(e, t, t.repeatedItemId);
  let n = zu(e, t, t.collectionRepeatedItemId);
  return n || ju(t);
}
function UI(e, t) {
  let o = t.cache.repeatedAncestorRepeaterIds;
  if (o !== null) return o;
  let n = Ky(e, t);
  return ((t.cache.repeatedAncestorRepeaterIds = n), n);
}
function Ky(e, t) {
  let o = [],
    n = t,
    r = e.getParent(t.id);
  for (; r;) {
    if (Lt(r)) o.push(r.id);
    else if (De(r)) {
      let i = Gu(e, r);
      i && n.getPrimaryId() === i.id && o.push(r.id);
    }
    if (((n = r), (r = e.getParent(r.id)), r && e.isGroundNode(r))) break;
  }
  return (o.reverse(), o);
}
function KI(e, t) {
  let o = t;
  for (let n of t.ancestors()) {
    if (De(n)) return { repeater: n, inRepeatedChild: Mt(e, o, n) };
    o = n;
  }
}
function $I(e) {
  for (let t of e.ancestors()) if (De(t)) return t;
}
function _u(e, t) {
  return e.getNodeWithTrait(t.parentid, De) ?? void 0;
}
function qI(e, t) {
  return e.getNodeWithTrait(t.parentid, Lr) ?? void 0;
}
function $y(e, t) {
  if (!t) return null;
  let o = Gu(e, t);
  return o ? (t.originalid ? t.children?.find((r) => r.originalid === o.id) : o) : null;
}
function Mt(e, t, o) {
  return ((o ??= _u(e, t)), $y(e, o)?.id === t.id);
}
function XI(e, t) {
  return Mt(e, t) || Lt(t);
}
function YI(e, t, o) {
  return !!o && De(e) && !Mt(t, o, e);
}
function JI(e) {
  let t = e.children?.at(0);
  e.set(Hu(t?.id));
}
function ZI(e, t) {
  let o = new Map();
  for (let n of t) {
    let r = qy(e, n);
    r && o.set(r.repeaterId, r);
  }
  return [...o.values()];
}
function qy(e, t) {
  let o = _u(e, t);
  if (!o || !Mt(e, t, o)) return null;
  let n = t.getPrimaryId();
  return {
    repeaterId: o.getPrimaryId(),
    disableFallback: o.repeatedItemId !== void 0,
    repeatedItemId: n,
    repeatedItemChildIds: t.children?.map((r) => r.getPrimaryId()) ?? [],
  };
}
function QI(e, t, o) {
  for (let n of t) {
    let r = e.get(n.repeaterId);
    if (!De(r)) continue;
    let i = Xy(e, r, n, o);
    (i === r.repeatedItemId && i === r.collectionRepeatedItemId) || r.set(Hu(i));
  }
}
function Xy(e, t, o, n) {
  let r = new Set(),
    i = n?.get(o.repeatedItemId);
  (i && r.add(i), r.add(o.repeatedItemId));
  for (let a of o.repeatedItemChildIds) r.add(a);
  for (let a of r) {
    let s = Yy(e, t, a);
    if (s) return s.id;
  }
  if (!o.disableFallback) return ju(t)?.id;
}
function Yy(e, t, o) {
  let n = e.get(o);
  for (; n;) {
    if (n.parentid === t.id) return Lt(n) ? null : n;
    if (!n.parentid) return null;
    n = e.get(n.parentid);
  }
  return null;
}
function zu(e, t, o) {
  let n = e.get(o);
  return !n || Lt(n) || n.parentid !== t.id ? null : n;
}
function ju(e) {
  let t = e.children.at(0);
  return !t || Lt(t) ? null : t;
}
var Jy = ["start", "center", "end"];
function rD(e) {
  return f(e) ? Jy.includes(e) : !1;
}
var Zy = ["fixed", "minmax"];
function iD(e) {
  return f(e) ? Zy.includes(e) : !1;
}
var Qy = ["fixed", "auto", "fit"];
function aD(e) {
  return f(e) ? Qy.includes(e) : !1;
}
var eh = "columnMasonry";
var th = ["stack", "grid"],
  sD = {
    layout: void 0,
    gap: void 0,
    stackAlignment: void 0,
    stackDirection: void 0,
    stackDistribution: void 0,
    stackWrapEnabled: void 0,
    gridColumnCount: void 0,
    gridRowCount: void 0,
    gridAlignment: void 0,
    gridColumnWidthType: void 0,
    gridColumnWidth: void 0,
    gridColumnMinWidth: void 0,
    gridRowHeightType: void 0,
    gridRowHeight: void 0,
    gridType: void 0,
  },
  Uu = "horizontal",
  Ku = "center",
  $u = "center",
  qu = "layout";
function nt(e) {
  return qu in e;
}
function lD(e) {
  return f(e) ? th.includes(e) : !1;
}
var oh = ["start", "end", "center"];
function nh(e) {
  return k(e) ? !1 : A(e) ? !0 : Ni(e) && oh.includes(e);
}
function uD(e) {
  return !nt(e) || e.layout !== "stack" || !e.stackDistribution ? !1 : nh(e.stackDistribution);
}
function Xu(e) {
  return nt(e) && !k(e.layout);
}
function dD(e) {
  return Xu(e) && e.layout === "stack";
}
function rh(e) {
  return Xu(e) && e.layout === "grid";
}
function cD(e) {
  return rh(e) && e.gridType === eh;
}
function pD(e) {
  return qu in e;
}
function ih(e) {
  if (Yu(e)) return e;
  if (f(e))
    switch (e) {
      case "row":
        return "horizontal";
      case "column":
        return "vertical";
      default:
        return;
    }
}
var mn = ["horizontal", "vertical"];
function Yu(e) {
  return f(e) && mn.includes(e);
}
function fD(e) {
  if (!Yu(e)) return e;
  switch (e) {
    case "horizontal":
      return "row";
    case "vertical":
      return "column";
    default:
      z(e);
  }
}
var ah = ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"];
function sh(e) {
  return f(e) && ah.includes(e);
}
var yn = ["start", "center", "end", "space-between", "space-around", "space-evenly"];
function Ni(e) {
  return f(e) && yn.includes(e);
}
function hn(e) {
  if (!Ni(e)) return e;
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
function lh(e) {
  if (Ni(e)) return e;
  if (sh(e))
    switch (e) {
      case "flex-start":
        return "start";
      case "flex-end":
        return "end";
      default:
        return e;
    }
}
var uh = ["flex-start", "flex-end", "center"];
function Ju(e) {
  return f(e) && uh.includes(e);
}
var gn = ["start", "center", "end"];
function Zu(e) {
  return f(e) ? gn.includes(e) : !1;
}
function dh(e) {
  if (Zu(e)) return e;
  if (Ju(e))
    switch (e) {
      case "flex-start":
        return "start";
      case "flex-end":
        return "end";
      default:
        return e;
    }
}
function Qu(e) {
  if (Ju(e) || !Zu(e)) return e;
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
function mD(e, t) {
  switch (e) {
    case "stackDirection":
      return ih(t);
    case "stackDistribution":
      return lh(t);
    case "stackAlignment":
      return dh(t);
    default:
      return t;
  }
}
function yD(e) {
  return !e || !nt(e) ? null : (e.layout ?? null);
}
var ch = ["sticky", "fixed", "absolute"],
  ph = new Set(ch);
function xD(e) {
  return f(e) && ph.has(e);
}
var bD = {
    position: void 0,
    positionStickyTop: void 0,
    positionStickyRight: void 0,
    positionStickyBottom: void 0,
    positionStickyLeft: void 0,
  },
  fh = "position";
function oo(e) {
  return !e || e.__unsafeIsSlotPropertyChildNode() ? !1 : fh in e;
}
var ND = {
    carouselEffectEnabled: void 0,
    carouselEffectLoop: void 0,
    carouselEffectAutoPlay: void 0,
    carouselEffectInterval: void 0,
    carouselEffectSnap: void 0,
    carouselEffectTransition: void 0,
  },
  RD = {
    carouselEffectEnabled: !0,
    carouselEffectLoop: !0,
    carouselEffectAutoPlay: !1,
    carouselEffectInterval: 1.5,
    carouselEffectSnap: !0,
    carouselEffectTransition: void 0,
  },
  PD = { ...Ro, stiffness: 200, damping: 40 },
  mh = "carouselEffectEnabled";
function yh(e) {
  return mh in e;
}
function Ri(e) {
  return hh(e) && e.carouselEffectEnabled === !0;
}
function Pi(e) {
  return oo(e) && e.position !== void 0 && e.cache.carouselAncestorId === e.parentid;
}
function hh(e) {
  return !(
    !yh(e) ||
    !nt(e) ||
    e.layout !== "stack" ||
    gh(e) ||
    e.stackWrapEnabled ||
    ("tickerEffectEnabled" in e && e.tickerEffectEnabled === !0)
  );
}
function gh(e) {
  return !!e.cache.carouselAncestorId;
}
function vD(e) {
  return !!(e.cache.carouselAncestorId && e.parentid === e.cache.carouselAncestorId && !Pi(e));
}
function ed(e) {
  let t = "hasProp";
  return !!e && typeof e == "object" && t in e && typeof e[t] == "function";
}
function vi(e, t, o) {
  if (e === void 0) return t.push("u");
  if (e === null) return t.push("n");
  let n = typeof e;
  if (n === "string") return t.push(JSON.stringify(e));
  if (n !== "object") return t.push(String(e));
  if (Array.isArray(e)) {
    for (let i = 0; i < e.length; i++) (vi(e[i], t, o), t.push(","));
    return;
  }
  let r = ed(e) ? e.keys() : Object.keys(e);
  r.sort();
  for (let i of r) {
    let a = e[i];
    (o && ((a = o(i, a, e)), a === void 0)) || (t.push(i), t.push(":"), vi(a, t, o), t.push(","));
  }
}
function td(e, t) {
  let o = [];
  return (vi(e, o, t), o.join(""));
}
var od = Symbol("localizedOptionTitles");
function no(e, t) {
  e[od] = t;
}
function nd(e) {
  return e[od] ?? null;
}
var xh = 1;
function ED(e) {
  return Ua("sharedEnum", e, "default").value;
}
function rd(e) {
  let t = Te(e);
  if (!(!yt(t) || t.type !== "sharedEnum")) return t.localIdName;
}
function bh(e) {
  let t = {},
    o = e.preventLocalization ? [] : e.cases;
  for (let [n, r] of o.entries())
    for (let [i, a] of Object.entries(r.nameLocalized ?? {})) {
      let s = a?.value;
      typeof s != "string" || s === "" || ((t[i] ??= e.cases.map(() => null)), (t[i][n] = s));
    }
  return {
    options: e.cases.map((n) => n.id),
    optionTitles: e.cases.map((n) => n.name),
    localizedOptionTitles: t,
  };
}
function BD(e) {
  return td({ version: xh, definition: bh(e) });
}
var ki = Symbol("fromOtherProject");
function jD(e) {
  let t = { ...e.properties },
    o = !1;
  for (let [n, r] of Object.entries(t))
    !S(r) || r.type !== "sharedtype" || ((t[n] = { ...r, [ki]: !0 }), (o = !0));
  return o ? { ...e, properties: t } : e;
}
function Ii(e) {
  return ki in e && e[ki] === !0;
}
function UD(e) {
  return e?.type === "sharedtype" && "kind" in e && e.kind === "enum";
}
function sd(e, t) {
  let o = rd(t);
  if (!o) return;
  let n = e.get(o);
  return Ls(n) ? n : void 0;
}
var id = new WeakMap();
function Ch(e, t) {
  if (t?.type === "enum") return t;
  if (t?.type !== "sharedtype") return;
  if (t.kind !== "enum") {
    t.kind;
    return;
  }
  if (Ii(t)) return;
  let o = sd(e, t.moduleIdentifier);
  if (!o) return;
  if (o.mutable) return ad(t, o);
  let n = id.get(o);
  n || ((n = new WeakMap()), id.set(o, n));
  let r = n.get(t);
  return (r || ((r = ad(t, o)), n.set(t, r)), r);
}
function KD(e, t) {
  return t?.type !== "sharedtype" || !e ? t : (Ch(e, t) ?? t);
}
function ad(e, t) {
  let o = t.cases.map((r) => r.id),
    n = {
      ...e,
      type: "enum",
      defaultValue: e.defaultValue && o.includes(e.defaultValue) ? e.defaultValue : void 0,
      options: o,
      optionTitles: t.cases.map((r) => r.name),
    };
  return (
    t.preventLocalization ||
      no(
        n,
        t.cases.map((r) => r.nameLocalized)
      ),
    n
  );
}
function $D(e, t) {
  return Th(t, sd(e, t.moduleIdentifier));
}
function Th(e, t) {
  let { kind: o, moduleIdentifier: n, ...r } = e;
  return (
    o !== "enum" && void 0,
    {
      ...r,
      type: "enum",
      cases: t?.cases ?? [],
      ...(t?.preventLocalization && { preventLocalization: !0 }),
    }
  );
}
function ld(e, t = (o, n) => o === n) {
  let o = Jt;
  for (let n of e)
    if (Xo(o)) o = n;
    else if (!t(n, o)) return Wt;
  return o;
}
function JD(e, t) {
  let o = e[0];
  if (o === void 0) return Jt;
  let n = o[t];
  for (let [r, i] of e.entries()) {
    if (r === 0) continue;
    let a = i[t];
    if (n !== a) return Wt;
  }
  return n;
}
function ZD(...e) {
  return e.find(ri);
}
var dd = "borderColor";
function rw(e) {
  return {
    borderWidth: e.borderPerSide
      ? { top: e.borderTop, right: e.borderRight, bottom: e.borderBottom, left: e.borderLeft }
      : e.borderWidth,
    borderColor: e.borderColor,
    borderStyle: e.borderStyle,
  };
}
function io(e) {
  if (!S(e)) return !1;
  let t = "borderWidth",
    o = "borderStyle",
    n = "borderPerSide",
    r = "borderTop",
    i = "borderRight",
    a = "borderBottom",
    s = "borderLeft";
  return !(
    !f(e[dd]) ||
    !f(e[o]) ||
    !Q(e[t]) ||
    !J(e[n]) ||
    !Q(e[r]) ||
    !Q(e[i]) ||
    !Q(e[s]) ||
    !Q(e[a])
  );
}
var Vh = { solid: !0, dashed: !0, dotted: !0, double: !0 };
function iw(e) {
  return f(e) && Object.hasOwn(Vh, e);
}
var Ze = {
  borderColor: "black",
  borderStyle: "solid",
  borderPerSide: !1,
  borderBottom: 1,
  borderLeft: 1,
  borderRight: 1,
  borderTop: 1,
  borderWidth: 1,
};
function cd(e) {
  if (!io(e)) return e;
  let {
    borderColor: t,
    borderStyle: o,
    borderPerSide: n,
    borderWidth: r,
    borderTop: i,
    borderRight: a,
    borderBottom: s,
    borderLeft: l,
  } = e;
  return n
    ? {
        borderColor: t,
        borderStyle: o,
        borderTopWidth: i,
        borderRightWidth: a,
        borderBottomWidth: s,
        borderLeftWidth: l,
      }
    : { borderColor: t, borderStyle: o, borderWidth: r };
}
function aw(e) {
  let t = { ...Ze };
  return (
    Q(e.borderTop) && (t.borderTop = e.borderTop),
    Q(e.borderRight) && (t.borderRight = e.borderRight),
    Q(e.borderBottom) && (t.borderBottom = e.borderBottom),
    Q(e.borderLeft) && (t.borderLeft = e.borderLeft),
    Q(e.borderWidth) && (t.borderWidth = e.borderWidth),
    f(e.borderColor) && (t.borderColor = e.borderColor),
    f(e.borderStyle) && (t.borderStyle = e.borderStyle),
    J(e.borderPerSide) && (t.borderPerSide = e.borderPerSide),
    t
  );
}
function sw(e) {
  let t = { ...Ze };
  return (
    Q(e.borderTop) && (t.borderTop = e.borderTop),
    Q(e.borderRight) && (t.borderRight = e.borderRight),
    Q(e.borderBottom) && (t.borderBottom = e.borderBottom),
    Q(e.borderLeft) && (t.borderLeft = e.borderLeft),
    Q(e.borderWidth) && (t.borderWidth = e.borderWidth),
    f(e.borderColor) && (t.borderColor = e.borderColor),
    f(e.borderStyle) && (t.borderStyle = e.borderStyle),
    J(e.borderPerSide) && (t.borderPerSide = e.borderPerSide),
    t
  );
}
function lw(e) {
  if (!e) return Ze;
  let t = 0,
    o = e.borderTopWidth ?? e.borderWidth ?? t,
    n = e.borderRightWidth ?? e.borderWidth ?? t,
    r = e.borderBottomWidth ?? e.borderWidth ?? t,
    i = e.borderLeftWidth ?? e.borderWidth ?? t,
    a = e.borderWidth ?? Ze.borderWidth,
    s = mt(ld([o, n, r, i, a])),
    l = e.borderStyle ?? Ze.borderStyle,
    u = e.borderColor ?? Ze.borderColor;
  return {
    borderPerSide: s,
    borderTop: o,
    borderRight: n,
    borderBottom: r,
    borderLeft: i,
    borderColor: u,
    borderStyle: l,
    borderWidth: a,
  };
}
function ud(e) {
  return f(e) || k(e);
}
function ro(e) {
  return Q(e) || k(e);
}
function uw(e) {
  if (!S(e)) return !1;
  let t = "borderWidth",
    o = "borderStyle",
    n = "borderTopWidth",
    r = "borderRightWidth",
    i = "borderBottomWidth",
    a = "borderLeftWidth";
  return !(
    !ud(e[dd]) ||
    !ud(e[o]) ||
    !ro(e[n]) ||
    !ro(e[r]) ||
    !ro(e[a]) ||
    !ro(e[i]) ||
    !ro(e[t])
  );
}
var Sh = { color: "rgba(0,0,0,0.25)", x: 0, y: 2, blur: 5 },
  Nh = {
    type: "box",
    color: "rgba(0,0,0,0.25)",
    x: 0,
    y: 2,
    inset: !1,
    blur: 5,
    spread: 0,
    diffusion: 0.5,
    focus: 0.5,
  };
function pd(e, t) {
  let o = { ...t, ...e };
  return (o.id || (o.id = Tr()), o);
}
function Rh(e) {
  if (!S(e) || !("id" in e)) return !1;
  for (let o of ci) if (!(o in e)) return !1;
  return !0;
}
function xn(e) {
  return _(e) && e.every(Rh);
}
function mw(e) {
  return pd(e, Sh);
}
function bn(e) {
  return pd(e, Nh);
}
function yw(e) {
  return { ...e, id: Tr() };
}
function hw(e, t) {
  return { ...e, ...t };
}
function fd(e, t) {
  for (let o in e) if (e[o] === t) return !0;
  return !1;
}
function md(e) {
  return fd(O, e);
}
function Tw(e) {
  return e === "image" || e === "responsiveimage";
}
var Ph = dt("RawControlProp"),
  yd = "type";
function _e(e) {
  if (!S(e) || !(yd in e)) return !1;
  let t = e[yd];
  return t === null
    ? (Ph.reportErrorOnceEveryTenMinutes(new Error("Encountered raw control prop with null type"), {
        value: e,
      }),
      !0)
    : md(t);
}
function Pw(e) {
  return S(e) ? Object.values(e).every((t) => t === void 0 || _e(t)) : !1;
}
var vh = "positionX",
  kh = "positionY";
function hd(e) {
  return S(e) ? vh in e || kh in e : !1;
}
function Di(e) {
  return hd(e) ? f(e.positionX) && f(e.positionY) : !1;
}
var Ih = {};
function Iw(e) {
  return hd(e) ? e : Ih;
}
var Dh = dt("RichTextNode"),
  gd = new Set();
function Ew(e, t) {
  if (rt(t)) return t;
  if (!gd.has(e)) {
    gd.add(e);
    let o = S(t) && t.constructor === Object ? "plain object" : typeof t;
    Dh.reportError(`RichTextNode ${e} has invalid stored html (${o})`);
  }
  return "";
}
function rt(e) {
  return typeof e == "string" || rs(e);
}
function Bw(e, t) {
  V(
    typeof e == "string",
    `${t}: Rich text value is stored as JSON here, but this path still expects HTML.`
  );
}
function _w(e, t) {
  return e === t ? !0 : e.variant !== t.variant ? !1 : Cn(e.variant, e.childNodes, t.childNodes);
}
function Cn(e, t, o) {
  if (t.length !== o.length) return !1;
  for (let n = 0; n < t.length; n++) if (!Vd(e, t[n], o[n])) return !1;
  return !0;
}
var E = (e, t, o) => Object.is(t, o),
  ao = (e, t, o) => he(t, o),
  xd = (e, t, o) => wi(t, o),
  bd = { type: E, tag: E, textDirection: E, childNodes: Gh },
  wh = { ...bd, blockStyles: ao, backgroundMask: ao, textStylePreset: E },
  Cd = { type: E, textDirection: E },
  Lh = { ...Cd, childNodes: Sd },
  Td = { type: E, textDirection: E, listStyleType: E, start: E },
  Mh = { ...Td, childNodes: Sd },
  Ah = { type: E, childNodes: Cn },
  Eh = { type: E, mediaType: E, src: E, alt: E, pixelWidth: E, pixelHeight: E, link: xd },
  Bh = { type: E, identifier: E, embedId: E, props: ao, width: E, alignment: E },
  Fh = { type: E, childNodes: Wh };
function jw(e, t) {
  return e.id !== void 0 && e.id === t.id && e.variant === t.variant;
}
function Uw(e, t, o) {
  return t === o || Vd(e, t, o);
}
function Vd(e, t, o) {
  if (t.type !== o.type) return !1;
  switch (t.type) {
    case "textBlock":
      return (V(o.type === "textBlock"), Qe(e, "styles") ? ge(e, t, o, wh) : ge(e, t, o, bd));
    case "bulletedList":
      return (V(o.type === "bulletedList"), ge(e, t, o, Lh));
    case "numberedList":
      return (V(o.type === "numberedList"), ge(e, t, o, Mh));
    case "blockquote":
      return (
        V(o.type === "blockquote"),
        V(Qe(e, "blockquotes"), "Document variant does not support blockquotes"),
        ge(e, t, o, Ah)
      );
    case "media":
      return (
        V(o.type === "media"),
        V(Qe(e, "media"), "Document variant does not support media block"),
        ge(e, t, o, Eh)
      );
    case "module":
      return (
        V(o.type === "module"),
        V(Qe(e, "embeds"), "Document variant does not support embeds"),
        ge(e, t, o, Bh)
      );
    case "table":
      return (
        V(o.type === "table"),
        V(Qe(e, "tables"), "Document variant does not support tables"),
        ge(e, t, o, Fh)
      );
    default:
      z(t);
  }
}
function Kw(e, t, o) {
  if (t.type !== o.type) return !1;
  switch (t.type) {
    case "blockquote":
    case "table":
    case "tableRow":
      return !0;
    case "bulletedList":
      return (V(o.type === "bulletedList"), ge(e, t, o, Cd));
    case "numberedList":
      return (V(o.type === "numberedList"), ge(e, t, o, Td));
    default:
      z(t);
  }
}
function Oh(e, t, o) {
  return t === o || Cn(e, t.childNodes, o.childNodes);
}
function Sd(e, t, o) {
  if (t.length !== o.length) return !1;
  for (let n = 0; n < t.length; n++) if (!Oh(e, t[n], o[n])) return !1;
  return !0;
}
function Wh(e, t, o) {
  if (t.length !== o.length) return !1;
  for (let n = 0; n < t.length; n++) if (!zh(e, t[n].childNodes, o[n].childNodes)) return !1;
  return !0;
}
function zh(e, t, o) {
  if (t.length !== o.length) return !1;
  for (let n = 0; n < t.length; n++) if (!Hh(e, t[n], o[n])) return !1;
  return !0;
}
function Hh(e, t, o) {
  return t === o
    ? !0
    : t.cellType !== o.cellType || t.rowSpan !== o.rowSpan || t.columnSpan !== o.columnSpan
      ? !1
      : Cn(e, t.childNodes, o.childNodes);
}
function Gh(e, t, o) {
  if (t.length !== o.length) return !1;
  for (let n = 0; n < t.length; n++) if (!jh(e, t[n], o[n])) return !1;
  return !0;
}
var Nd = {
    type: E,
    text: E,
    bold: E,
    italic: E,
    inlineCode: E,
    highlight: E,
    highlightStylePreset: E,
    link: xd,
  },
  _h = {
    ...Nd,
    inlineStyles: ao,
    backgroundStyles: ao,
    inlineCodeStylePreset: E,
    linkStylePreset: E,
  };
function jh(e, t, o) {
  return t.type !== o.type
    ? !1
    : t.type === "lineBreak"
      ? !0
      : o.type !== "text"
        ? !1
        : Qe(e, "styles")
          ? ge(e, t, o, _h)
          : ge(e, t, o, Nd);
}
function wi(e, t) {
  return e === t
    ? !0
    : e === void 0 ||
        t === void 0 ||
        !gt(e.openInNewTab, t.openInNewTab) ||
        !gt(e.smoothScroll, t.smoothScroll) ||
        !gt(e.clickTrackingId, t.clickTrackingId) ||
        !gt(e.preserveParams, t.preserveParams) ||
        !Uh(e.relValues, t.relValues)
      ? !1
      : he(e.link, t.link);
}
function Uh(e, t) {
  if (e === t) return !0;
  if (W(e) || W(t)) return gt(e, t);
  let o = e ?? [],
    n = t ?? [];
  if (o.length !== n.length) return !1;
  for (let r = 0; r < o.length; r++) if (o[r] !== n[r]) return !1;
  return !0;
}
function ge(e, t, o, n) {
  for (let r in n)
    if (Object.hasOwn(n, r)) {
      let i = n[r];
      if (!i(e, t[r], o[r])) return !1;
    }
  return !0;
}
var Tn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  Ne = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_";
function Rd(e) {
  let t = Ka(e),
    o = Tn.charAt(t % Tn.length);
  for (t = Math.floor(t / Tn.length); t > 0;)
    ((o += Ne.charAt(t % Ne.length)), (t = Math.floor(t / Ne.length)));
  return o;
}
function xe() {
  return je(Tn) + je(Ne) + je(Ne) + je(Ne) + je(Ne) + je(Ne) + je(Ne) + je(Ne) + je(Ne);
}
function je(e) {
  return e.charAt(Math.floor(Math.random() * e.length));
}
function Y(e, t) {
  let o;
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if (!r) continue;
    let i = t(r);
    i !== r && ((o ??= Array.from(e)), (o[n] = i));
  }
  return o ?? e;
}
function Pd(e, t) {
  if (t in e) return Reflect.get(e, t);
}
function Li(e, t, o) {
  return Pd(e, o) === Pd(t, o);
}
function Sn(e) {
  let t = kd(e);
  return { ...t, childNodes: Vn(t.childNodes, !1) };
}
function iL(e) {
  return kd(e);
}
function kd(e) {
  return {
    id: e.id ?? xe(),
    type: "richText",
    variant: e.variant,
    childNodes: Nn(e.variant, e.childNodes),
  };
}
function Vn(e, t) {
  return Y(e, (o) => {
    switch (o.type) {
      case "textBlock": {
        let n = t ? "inherit" : o.textDirection === "inherit" ? "auto" : o.textDirection;
        return n === o.textDirection ? o : { ...o, textDirection: n };
      }
      case "bulletedList":
      case "numberedList":
        return Me(
          o,
          Y(o.childNodes, (n) => Me(n, Vn(n.childNodes, !0)))
        );
      case "blockquote":
        return Me(o, Vn(o.childNodes, !1));
      case "table":
        return Me(
          o,
          Y(o.childNodes, (n) =>
            Me(
              n,
              Y(n.childNodes, (r) => Me(r, Vn(r.childNodes, !1)))
            )
          )
        );
      case "media":
      case "module":
        return o;
    }
  });
}
function Nn(e, t) {
  return Y(t, (o) => Kh(e, o));
}
function Me(e, t) {
  return t === e.childNodes ? e : { ...e, childNodes: t };
}
function Kh(e, t) {
  switch (t.type) {
    case "textBlock":
      return $h(e, t);
    case "bulletedList":
      return qh(e, t);
    case "numberedList":
      return Xh(e, t);
    case "blockquote": {
      let o = Yh(e, t);
      return (V(Ve(o, e), "normalizeRichTextDocument: unexpected node: blockquote"), o);
    }
    case "table": {
      let o = Jh(e, t);
      return (V(Ve(o, e), "normalizeRichTextDocument: unexpected node: table"), o);
    }
    case "media":
    case "module":
      return t;
  }
}
function $h(e, t) {
  let o = ng(e, t.childNodes);
  return o === t.childNodes ? t : { ...t, childNodes: o };
}
function qh(e, t) {
  let o = Y(t.childNodes, (n) => Id(e, n));
  return Me(t, o.length > 0 ? o : [Dd()]);
}
function Xh(e, t) {
  let o = Y(t.childNodes, (n) => Id(e, n));
  return Me(t, o.length > 0 ? o : [Dd()]);
}
function Yh(e, t) {
  let o = Nn(e, t.childNodes);
  return Me(t, o.length > 0 ? o : [so()]);
}
function Jh(e, t) {
  if (t.childNodes.length === 0) return { ...t, childNodes: [ug()] };
  if (t.childNodes.every((n) => n.childNodes.length === 0))
    return { ...t, childNodes: t.childNodes.map((n) => ({ ...n, childNodes: [Mi()] })) };
  let o = t.childNodes.map((n) => tg(e, n));
  return { ...t, childNodes: Zh(e, o) };
}
function Zh(e, t) {
  let { width: o, height: n, slots: r } = eg(t);
  for (
    V(o > 0, "richTextDocumentNormalization: table has no cells"),
      V(n > 0, "richTextDocumentNormalization: table has no rows");
    t.length < n;
  )
    t.push(dg());
  for (let i = 0; i < n; i++) {
    let a = r[i],
      s = t[i];
    V(a && s, "richTextDocumentNormalization: row length mismatch");
    let l = 0;
    for (let u = 0; u < a.length; u++) {
      let d = s.childNodes[l],
        p = a[u];
      if (!p?.length) (s.childNodes.splice(l, 0, Mi()), l++);
      else if (d)
        for (let c of p) {
          V(c, "richTextDocumentNormalization: slotCell is undefined");
          let h = c.cellX + c.width,
            y = c.cellY + c.height;
          (V(
            u >= c.cellX && u < h && i >= c.cellY && i < y,
            () =>
              `richTextDocumentNormalization: table cell bounds error. (${u}, ${i}) not within (${c.cellX}, ${c.cellY})...(${h}, ${y})`
          ),
            c.cell === d && l++);
        }
    }
  }
  return Qh(t);
}
function Qh(e) {
  return e.map((t, o) => ({
    ...t,
    childNodes: t.childNodes.map((n) => {
      if (n.rowSpan !== 0) return n;
      let { rowSpan: r, ...i } = n,
        a = e.length - o;
      return a === 1 ? i : { ...i, rowSpan: a };
    }),
  }));
}
function eg(e) {
  let t = [],
    o = 0,
    n = 0,
    r = 0,
    i = [];
  for (let c = 0; c < e.length; c++) a(e[c], c);
  return (
    s(),
    {
      width: o,
      height: n,
      slots: Array.from({ length: n }, (c, h) =>
        Array.from({ length: o }, (y, x) => t[h]?.[x] ?? [])
      ),
    }
  );
  function a(c, h) {
    (n === r && n++,
      V(r <= n, "richTextDocumentNormalization: table forming algorithm height error"));
    let y = 0;
    if ((l(), c.childNodes.length === 0)) {
      r++;
      return;
    }
    for (let x = 0; x < c.childNodes.length; x++) {
      let T = c.childNodes[x];
      for (; y < o && p(y, r);) y++;
      (y === o && o++,
        V(y <= o, "richTextDocumentNormalization: table forming algorithm width error"));
      let m = Math.min(T.columnSpan || 1, 1e3),
        g = Math.min(T.rowSpan ?? 1, 65534),
        C = !1;
      (g === 0 && ((C = !0), (g = 1)), o < y + m && (o = y + m), n < r + g && (n = r + g));
      let M = { cell: T, cellX: y, cellY: r, width: m, height: g };
      (u(M), C && i.push({ cell: M, cellX: y, width: m }), (y += m));
    }
    r += 1;
  }
  function s() {
    for (; r < n;) (l(), (r += 1));
    i = [];
  }
  function l() {
    for (let { cell: c, cellX: h, width: y } of i) (d(c, r, h, h + y), c.height++);
  }
  function u(c) {
    for (let h = c.cellX; h < c.cellX + c.width; h++)
      for (let y = c.cellY; y < c.cellY + c.height; y++) {
        let x = (t[y] ??= []);
        (x[h] ??= []).push(c);
      }
  }
  function d(c, h, y, x) {
    t[h] ??= [];
    for (let T = y; T < x; T++) (t[h][T] ??= []).push(c);
  }
  function p(c, h) {
    return !!t[h]?.[c]?.length;
  }
}
function Id(e, t) {
  let o = Nn(e, t.childNodes);
  return Me(t, o.length > 0 ? o : [so("inherit")]);
}
function tg(e, t) {
  return { ...t, childNodes: t.childNodes.map((o) => og(e, o)) };
}
function og(e, t) {
  let o = Nn(e, t.childNodes),
    n = { ...t, childNodes: o.length > 0 ? o : [so()] };
  return (
    n.columnSpan !== void 0 && (n.columnSpan = Math.max(Math.trunc(n.columnSpan), 1)),
    n.rowSpan !== void 0 && (n.rowSpan = Math.max(Math.trunc(n.rowSpan), 0)),
    n
  );
}
function ng(e, t) {
  let o = ig(t),
    n = o.every(vd) ? o : o.filter(vd),
    r = sg(n);
  if (r.some((i) => i.type === "text")) return r;
  for (let i of t) if (i.type === "text" && i.text === "" && rg(i)) return [...r, i];
  return r;
}
function vd(e) {
  return e.type === "lineBreak" || e.text.length > 0;
}
function rg(e) {
  let t = e;
  return !!(t.inlineStyles || t.linkStylePreset || t.inlineCodeStylePreset);
}
function ig(e) {
  if (
    !e.some(
      (o) =>
        o.type === "text" &&
        o.text.includes(`
`)
    )
  )
    return e;
  let t = [];
  for (let o of e) {
    if (
      o.type === "lineBreak" ||
      !o.text.includes(`
`)
    ) {
      t.push(o);
      continue;
    }
    ag(o, t);
  }
  return t;
}
function ag(e, t) {
  let o = 0,
    n = !1;
  for (; o < e.text.length;) {
    let r = e.text.indexOf(
      `
`,
      o
    );
    if (r === -1) {
      let a = e.text.slice(o);
      a.length > 0 && t.push({ ...e, id: n ? xe() : e.id, text: a });
      return;
    }
    let i = e.text.slice(o, r);
    (i.length > 0 && (t.push({ ...e, id: n ? xe() : e.id, text: i }), (n = !0)),
      t.push({ id: xe(), type: "lineBreak" }),
      (o = r + 1));
  }
}
function sg(e) {
  let t;
  for (let o = 0; o < e.length; o++) {
    let n = e[o];
    if (!n) continue;
    let r = t ? t[t.length - 1] : e[o - 1];
    if (r?.type === "text" && n.type === "text" && lg(r, n)) {
      ((t ??= e.slice(0, o)), (t[t.length - 1] = { ...r, text: r.text + n.text }));
      continue;
    }
    t?.push(n);
  }
  return t ?? e;
}
function lg(e, t) {
  if (
    e.bold !== t.bold ||
    e.italic !== t.italic ||
    e.inlineCode !== t.inlineCode ||
    e.highlight !== t.highlight ||
    e.highlightStylePreset !== t.highlightStylePreset
  )
    return !1;
  let o = "inlineStyles" in e ? e.inlineStyles : void 0,
    n = "inlineStyles" in t ? t.inlineStyles : void 0;
  if (!he(o, n)) return !1;
  let r = "backgroundStyles" in e ? e.backgroundStyles : void 0,
    i = "backgroundStyles" in t ? t.backgroundStyles : void 0;
  return !he(r, i) || !Li(e, t, "inlineCodeStylePreset") || !Li(e, t, "linkStylePreset")
    ? !1
    : wi(e.link, t.link);
}
function so(e = "auto") {
  return { id: xe(), type: "textBlock", tag: "p", textDirection: e, childNodes: [] };
}
function Dd() {
  return { id: xe(), type: "listItem", childNodes: [so("inherit")] };
}
function ug() {
  return { id: xe(), type: "tableRow", childNodes: [Mi()] };
}
function dg() {
  return { id: xe(), type: "tableRow", childNodes: [] };
}
function Mi() {
  return { id: xe(), type: "tableCell", cellType: "cell", childNodes: [so()] };
}
function cL(e, t) {
  t.document?.(e);
  for (let o of e.childNodes) Rn(o, t);
}
function cg(e, t) {
  if (t.document?.(e) === !0) return e;
  for (let o of e.childNodes) {
    let n = Pn(o, t);
    if (n) return n;
  }
}
function pL(e) {
  return (
    cg(e, {
      text(t) {
        return t.text.length > 0;
      },
      media() {
        return !0;
      },
      module() {
        return !0;
      },
    }) !== void 0
  );
}
function Ad(e, t, o = {}) {
  let n = fe(e, t.document, (r) => {
    let i = Y(r.childNodes, (a) => vn(e.variant, a, t));
    return i === r.childNodes ? r : { ...r, childNodes: i };
  });
  return n === e ? e : o.normalize === !1 ? n : Sn(n);
}
function Rn(e, t) {
  switch (e.type) {
    case "textBlock":
      t.textBlock?.(e);
      for (let o of e.childNodes) mg(o, t);
      return;
    case "bulletedList":
      t.bulletedList?.(e);
      for (let o of e.childNodes) wd(o, t);
      return;
    case "numberedList":
      t.numberedList?.(e);
      for (let o of e.childNodes) wd(o, t);
      return;
    case "blockquote":
      t.blockquote?.(e);
      for (let o of e.childNodes) Rn(o, t);
      return;
    case "media":
      t.media?.(e);
      return;
    case "module":
      t.module?.(e);
      return;
    case "table":
      t.table?.(e);
      for (let o of e.childNodes) pg(o, t);
      return;
  }
}
function wd(e, t) {
  t.listItem?.(e);
  for (let o of e.childNodes) Rn(o, t);
}
function pg(e, t) {
  t.tableRow?.(e);
  for (let o of e.childNodes) fg(o, t);
}
function fg(e, t) {
  t.tableCell?.(e);
  for (let o of e.childNodes) Rn(o, t);
}
function mg(e, t) {
  switch (e.type) {
    case "text":
      t.text?.(e);
      return;
    case "lineBreak":
      t.lineBreak?.(e);
      return;
  }
}
function Pn(e, t) {
  switch (e.type) {
    case "textBlock":
      if (t.textBlock?.(e) === !0) return e;
      for (let o of e.childNodes) {
        let n = gg(o, t);
        if (n) return n;
      }
      return;
    case "bulletedList":
      if (t.bulletedList?.(e) === !0) return e;
      for (let o of e.childNodes) {
        let n = Ld(o, t);
        if (n) return n;
      }
      return;
    case "numberedList":
      if (t.numberedList?.(e) === !0) return e;
      for (let o of e.childNodes) {
        let n = Ld(o, t);
        if (n) return n;
      }
      return;
    case "blockquote":
      if (t.blockquote?.(e) === !0) return e;
      for (let o of e.childNodes) {
        let n = Pn(o, t);
        if (n) return n;
      }
      return;
    case "media":
      return t.media?.(e) === !0 ? e : void 0;
    case "module":
      return t.module?.(e) === !0 ? e : void 0;
    case "table":
      if (t.table?.(e) === !0) return e;
      for (let o of e.childNodes) {
        let n = yg(o, t);
        if (n) return n;
      }
      return;
  }
}
function Ld(e, t) {
  if (t.listItem?.(e) === !0) return e;
  for (let o of e.childNodes) {
    let n = Pn(o, t);
    if (n) return n;
  }
}
function yg(e, t) {
  if (t.tableRow?.(e) === !0) return e;
  for (let o of e.childNodes) {
    let n = hg(o, t);
    if (n) return n;
  }
}
function hg(e, t) {
  if (t.tableCell?.(e) === !0) return e;
  for (let o of e.childNodes) {
    let n = Pn(o, t);
    if (n) return n;
  }
}
function gg(e, t) {
  switch (e.type) {
    case "text":
      return t.text?.(e) === !0 ? e : void 0;
    case "lineBreak":
      return t.lineBreak?.(e) === !0 ? e : void 0;
  }
}
function vn(e, t, o) {
  switch (t.type) {
    case "textBlock": {
      let n = fe(t, o.textBlock, (r) => {
        let i = Y(r.childNodes, (a) => Cg(e, a, o));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "bulletedList": {
      let n = fe(t, o.bulletedList, (r) => {
        let i = Y(r.childNodes, (a) => Md(e, a, o));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "numberedList": {
      let n = fe(t, o.numberedList, (r) => {
        let i = Y(r.childNodes, (a) => Md(e, a, o));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "blockquote": {
      let n = fe(t, o.blockquote, (r) => {
        let i = Y(r.childNodes, (a) => vn(e, a, o));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "media": {
      let n = fe(t, o.media, (r) => r);
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "module": {
      let n = fe(t, o.module, (r) => r);
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
    case "table": {
      let n = fe(t, o.table, (r) => {
        let i = Y(r.childNodes, (a) => xg(e, a, o));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        V(
          Ve(n, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        n
      );
    }
  }
}
function Md(e, t, o) {
  return fe(t, o.listItem, (n) => {
    let r = Y(n.childNodes, (i) => vn(e, i, o));
    return r === n.childNodes ? n : { ...n, childNodes: r };
  });
}
function xg(e, t, o) {
  return fe(t, o.tableRow, (n) => {
    let r = Y(n.childNodes, (i) => bg(e, i, o));
    return r === n.childNodes ? n : { ...n, childNodes: r };
  });
}
function bg(e, t, o) {
  return fe(t, o.tableCell, (n) => {
    let r = Y(n.childNodes, (i) => vn(e, i, o));
    return r === n.childNodes ? n : { ...n, childNodes: r };
  });
}
function Cg(e, t, o) {
  switch (t.type) {
    case "text":
      return fe(t, o.text, (n) => n);
    case "lineBreak":
      return fe(t, o.lineBreak, (n) => n);
  }
}
function fe(e, t, o) {
  let n = Tg(e, t),
    r = o(n);
  return Vg(r, t);
}
function Tg(e, t) {
  return !t || typeof t == "function" ? e : (t.enter?.(e) ?? e);
}
function Vg(e, t) {
  return t ? (typeof t == "function" ? t(e) : (t.exit?.(e) ?? e)) : e;
}
function gL(e, t) {
  let o = Ai(e, t);
  return !qe(o);
}
function Ai(e, t) {
  let o = Sg(e, t);
  return o && Ht(o) ? o : null;
}
function Sg(e, t, o = !0) {
  let n = e.get(t);
  if (!n) return null;
  if (ht(n)) return n;
  if (o) {
    let i = null;
    if (
      (ts(n)
        ? (i = n.cache.replicaAncestorId)
        : n.cache.masterAncestorId && (i = n.cache.masterAncestorId),
      i)
    ) {
      let a = e.getNode(i);
      return !a || !ht(a) ? null : a;
    }
  }
  let r = e.getGroundNodeFor(n);
  return !r || !ht(r) ? null : r;
}
function xL(e, t) {
  return t.parentid && Ht(e.get(t.parentid));
}
var Ng = "getBreakpointValues";
function TL(e) {
  return e ? Ng in e : !1;
}
var Rg = "min",
  Pg = "max",
  vg = "canvasClassName";
function kg(e) {
  return S(e)
    ? Rg in e
      ? P(e.min)
      : Pg in e
        ? P(e.max)
        : vg in e
          ? f(e.canvasClassName)
          : !1
    : !1;
}
function Ed(e) {
  if (!S(e)) return !1;
  for (let t in e) {
    let o = e[t];
    if (kg(o)) return !0;
  }
  return !1;
}
var NL = { width: 100, height: 100 },
  RL = { width: 1, height: 1 },
  Ig = "width";
function Bd(e) {
  return Eo(e) ? !1 : Ig in e;
}
var At = 16,
  kL = { rootFontSize: void 0 },
  Ei = "rootFontSize";
function IL(e) {
  return Ei in e;
}
function Fd(e) {
  return Ei in e && P(e[Ei]);
}
var Od = "--framer-root-font-size";
function GL(e, t, o, n) {
  if (n) {
    let r = Dg(t, n, o);
    if (P(r)) return r;
  }
  if (Ct(e)) return e.getPrimaryVariant().rootFontSize;
  if (Fe(e)) {
    let r = e.layoutTemplateIdentifier;
    return r ? Wd(r, o) : e.getPrimaryVariant().rootFontSize;
  }
  return Lg(t.root, o);
}
function Dg(e, t, o) {
  let n = Ai(e, t);
  if (n) return zs(n) ? wg(e, o, n) : Fd(n) ? n.rootFontSize : At;
}
function wg(e, t, o) {
  let n = Ws(e, o);
  if (!n) return At;
  let r = Te(n)?.localId;
  if (!r) return At;
  let i = t
    .forType("layoutTemplate")
    .getByLocalId(r)
    .annotations(null, "default")?.framerBreakpoints;
  if (!i || !Ed(i)) return At;
  V(Bd(o), "Breakpoint node must have size properties");
  let a = Oo(i, o.width);
  return a && P(i[a]?.rootFontSize) ? i[a].rootFontSize : At;
}
function Lg(e, t) {
  if (e.layoutTemplateIdentifier) return Wd(e.layoutTemplateIdentifier, t);
  if (!e.homePageNodeId) return;
  let o = t.forType("screen").getByStableName(e.homePageNodeId).annotations(null, "default");
  return zd(o);
}
function Wd(e, t) {
  let o = Te(e),
    n = t.forType("layoutTemplate").getByLocalId(o.localId).annotations(null, o.exportSpecifier);
  return zd(n);
}
function zd(e) {
  if (!e) return;
  let t = e.framerRootFontSize;
  if (P(t)) return t;
}
var Hd = Symbol.for("framer.sharedEnum"),
  KL = Symbol.for("framer.sharedTypeIdentity");
function kn(e) {
  return U(e) && Hd in e;
}
function $L(e) {
  let { options: t, localizedOptionTitles: o } = e,
    n = t.map((i, a) => e.optionTitles?.[a] ?? i),
    r = (i) => {
      if (typeof i != "string") return;
      let a = n.indexOf(i);
      return a === -1 ? void 0 : t[a];
    };
  return {
    [Hd]: !0,
    kind: "enum",
    options: t,
    optionTitles: n,
    titleFor(i, a) {
      if (typeof i != "string") return;
      let s = t.indexOf(i);
      if (s !== -1) {
        for (let l = a; l; l = l.fallback) {
          let u = o?.[l.id]?.[s];
          if (u) return u;
        }
        return n[s];
      }
    },
    optionForTitle: r,
    getValidValue(i, a) {
      return typeof i == "string" && t.includes(i)
        ? i
        : (r(i) ?? (a !== void 0 && t.includes(a) ? a : void 0));
    },
  };
}
function Mg(e) {
  return U(e) || Xe(e);
}
var Gd = "optional";
function Ag(e) {
  return !!e && Gd in e && e[Gd] === !0;
}
function Eg(e) {
  try {
    switch (e.type) {
      case "string":
      case "collectionreference":
      case "color":
      case "date":
      case "link":
      case "boxshadow":
      case "padding":
      case "borderradius":
      case "gap":
      case "dimension":
        return Z(e.defaultValue) ? e.defaultValue : void 0;
      case "sharedtype": {
        if (!("definition" in e) || !kn(e.definition)) return;
        let { definition: t } = e;
        if (t.kind === "enum")
          return Z(e.defaultValue) && t.options.includes(e.defaultValue) ? e.defaultValue : void 0;
        t.kind;
        return;
      }
      case "boolean":
        return Ba(e.defaultValue) ? e.defaultValue : void 0;
      case "enum":
        return ct(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case "fusednumber":
      case "number":
        return Ae(e.defaultValue) ? e.defaultValue : void 0;
      case "transition":
        return U(e.defaultValue) ? e.defaultValue : void 0;
      case "border":
        return U(e.defaultValue) ? e.defaultValue : void 0;
      case "font":
      case "location":
        return U(e.defaultValue) ? e.defaultValue : void 0;
      case "linkrelvalues":
        return To(e.defaultValue) ? e.defaultValue : void 0;
      case "multicollectionreference":
        return To(e.defaultValue) ? e.defaultValue : void 0;
      case "object": {
        let t = U(e.defaultValue) ? e.defaultValue : {};
        return (U(e.controls) && _d(t, e.controls), t);
      }
      case "array":
        return To(e.defaultValue) ? e.defaultValue : void 0;
      case "motionvalue":
      case "file":
      case "image":
      case "richtext":
      case "pagescope":
      case "eventhandler":
      case "changehandler":
      case "segmentedenum":
      case "responsiveimage":
      case "componentinstance":
      case "slot":
      case "ref":
      case "scrollsectionref":
      case "customcursor":
      case "cursor":
      case "trackingid":
      case "vectorsetitem":
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function _d(e, t) {
  for (let o in t) {
    let n = t[o];
    if (!n) continue;
    let r = e[o];
    if (!ct(r) || Ag(n)) continue;
    let i = Eg(n);
    ct(i) || (e[o] = i);
  }
}
function Bg(e) {
  if (U(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function jd(e, t) {
  if (!Mg(e)) return;
  let o = Bg(e);
  _d(o, t);
}
var Ud = "outputControls";
function Fg(e) {
  return (U(e) || Xe(e)) && Ud in e;
}
function Kd(e, t) {
  Object.assign(e, { [Ud]: t });
}
function eM(e) {
  if (Fg(e)) return e.outputControls;
}
function $d(e, t, o) {
  (Object.assign(e, { propertyControls: t }), Og(t), jd(e, t), o !== void 0 && Kd(e, o));
}
function Og(e) {
  for (let t of Object.values(e))
    t?.type !== "sharedtype" ||
      !("definition" in t) ||
      !kn(t.definition) ||
      !Object.isExtensible(t) ||
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function aM(e) {
  return e.propertyControls;
}
function In(e, t = 2) {
  let o = 0;
  if (typeof e == "number") o = e;
  else if (typeof e == "string") o = parseFloat(e);
  else return;
  if (Number.isInteger(o)) return o;
  let n = 1;
  for (; t-- > 0;) n *= 10;
  return (o < 0 && (n *= -1), Math.round(o * n) / n);
}
function Bi(e) {
  let { paddingPerSide: t, paddingTop: o, paddingBottom: n, paddingLeft: r, paddingRight: i } = e;
  return t !== !1 && (o !== void 0 || n !== void 0 || r !== void 0 || i !== void 0);
}
function qd(e) {
  let { padding: t = 0, paddingTop: o, paddingBottom: n, paddingLeft: r, paddingRight: i } = e;
  return Bi(e)
    ? {
        top: o !== void 0 ? o : t,
        bottom: n !== void 0 ? n : t,
        left: r !== void 0 ? r : t,
        right: i !== void 0 ? i : t,
      }
    : { top: t, bottom: t, left: t, right: t };
}
function Xd({ top: e, left: t, bottom: o, right: n }) {
  return e === n && n === o && o === t ? `${e}px` : `${e}px ${n}px ${o}px ${t}px`;
}
function cM(e) {
  if (e === "none") return null;
  let t = e
      .trim()
      .split(/\s+/u)
      .map((a) => In(a)),
    [o, n, r, i] = t;
  switch (t.length) {
    case 1:
      return R(o) ? { top: o, right: o, bottom: o, left: o } : null;
    case 2:
      return !R(o) || !R(n) ? null : { top: o, right: n, bottom: o, left: n };
    case 3:
      return !R(o) || !R(n) || !R(r) ? null : { top: o, right: n, bottom: r, left: n };
    case 4:
      return !R(o) || !R(n) || !R(r) || !R(i) ? null : { top: o, right: n, bottom: r, left: i };
    default:
      return null;
  }
}
var wn = w(ee(), 1);
var Qd = w(te(), 1),
  NM = (() => {
    let e = wn.default.forwardRef(function (o, n) {
      let {
          as: r = "div",
          direction: i = "vertical",
          distribution: a = "start",
          alignment: s = "center",
          gap: l = 10,
          wrap: u = !1,
          children: d,
          style: p,
          className: c,
          willChangeTransform: h,
          __fromCodeComponentNode: y,
          parentSize: x,
          __contentWrapperStyle: T,
          ...m
        } = o,
        g = Ln(i),
        C = Jd(a),
        M = Jd(s),
        B = Bi(m) || m.padding ? Xd(qd(m)) : void 0,
        Ke = B === void 0 ? {} : { padding: B },
        {
          width: se,
          height: le,
          minWidth: ne,
          maxWidth: Re,
          minHeight: br,
          maxHeight: Ta,
          ...Co
        } = T ?? {},
        Pe = {
          ...p,
          display: "flex",
          flexDirection: g,
          flexWrap: u ? "wrap" : "nowrap",
          justifyContent: C,
          alignItems: M,
          alignContent: M,
          ...Ke,
          ...Co,
        };
      (nn.applyWillChange({ willChangeTransform: h }, Pe, !0),
        y &&
          !vt(fn(m)) &&
          ((m.width = "100%"), (m.height = "100%"), (m._constraints = { enabled: !0 })));
      let wp = pn(o),
        { children: Lp, props: Mp } = dn(m, d),
        Va = m.widthType ?? (m.width === "auto" ? 2 : 0),
        Sa = m.heightType ?? (m.height === "auto" ? 2 : 0),
        Ap = Wg(Lp, i, Va, Sa),
        Ep = Qo(Ap, x ?? 1),
        Na = { "data-framer-component-type": "Stack" },
        Ra = m.__fromCanvasComponent;
      if ((Ra && (Na["data-framer-generated"] = !0), zg(l, C, u))) {
        let Pa = Zd(C);
        ((Pa || i !== "horizontal") && (Pe.columnGap = `${l}px`),
          (Pa || i !== "vertical") && (Pe.rowGap = `${l}px`));
      }
      return (
        Pe.width === void 0 && Va === 2 && (Pe.width = "min-content"),
        Pe.height === void 0 && Sa === 2 && (Pe.height = "min-content"),
        (0, Qd.jsx)(Ou, {
          as: r,
          background: Ra ? void 0 : "none",
          ...Mp,
          layoutId: wp,
          ref: n,
          ...Na,
          style: Pe,
          className: c,
          layoutScroll: !0,
          children: Ep,
        })
      );
    });
    return (
      (e.defaultProps = { distribution: "start" }),
      (e.displayName = "Stack"),
      $d(e, {
        direction: {
          type: "segmentedenum",
          options: ["horizontal", "vertical"],
          title: "Direction",
          defaultValue: "vertical",
        },
        distribution: {
          type: "enum",
          options: ["start", "center", "end", "space-between", "space-around", "space-evenly"],
          optionTitles: ["Start", "Center", "End", "Space Between", "Space Around", "Space Evenly"],
          title: "Distribute",
          defaultValue: "space-around",
        },
        alignment: {
          type: "segmentedenum",
          options: ["start", "center", "end"],
          title: "Align",
          defaultValue: "center",
        },
        gap: {
          type: "number",
          min: 0,
          title: "Gap",
          hidden: (t) =>
            t.distribution !== void 0 &&
            ["space-between", "space-around", "space-evenly"].includes(t.distribution),
          defaultValue: 10,
        },
        padding: {
          type: "fusednumber",
          toggleKey: "paddingPerSide",
          toggleTitles: ["Padding", "Padding per side"],
          valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
          valueLabels: ["t", "r", "b", "l"],
          min: 0,
          title: "Padding",
          defaultValue: 0,
        },
      }),
      e
    );
  })();
function Yd(e) {
  return typeof e == "string" && e.endsWith("fr");
}
function Dn(e) {
  let t = parseFloat(e);
  return R(t) ? t : 0;
}
function Wg(e, t, o, n) {
  return wn.default.Children.map(e, (r) => {
    if (!Do(r) || !Io(r)) return;
    let i = t === "vertical",
      a = {},
      s = !1,
      { style: l, size: u } = r.props,
      { width: d, height: p } = r.props;
    u !== void 0 && (d === void 0 && (d = u), p === void 0 && (p = u));
    let c = d,
      h = p;
    if (
      (Yd(d) &&
        ((s = !0),
        (s = !0),
        i
          ? o === 2
            ? ((a.alignSelf = "stretch"), (c = "auto"))
            : (c = `${Dn(d) * 100}%`)
          : ((c = 1), (a.flexGrow = Dn(d)), (a.flexBasis = 0)),
        (a.width = c)),
      Yd(p) &&
        ((s = !0),
        i
          ? ((h = 1), (a.flexGrow = Dn(p)), (a.flexBasis = 0))
          : n === 2
            ? ((a.alignSelf = "stretch"), (h = "auto"))
            : (h = `${Dn(p) * 100}%`),
        (a.height = h)),
      !s)
    )
      return r;
    let y = { ...l, ...a };
    return wn.default.cloneElement(r, { width: c, height: h, style: y });
  });
}
function Zd(e) {
  return e ? !["space-between", "space-around", "space-evenly", "stretch"].includes(e) : !1;
}
function zg(e, t, o) {
  return !(!e || (!o && !Zd(t)));
}
function Ln(e) {
  switch (e) {
    case "vertical":
      return "column";
    case "horizontal":
      return "row";
    default:
      return e;
  }
}
function Jd(e) {
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
var Hg = ["start", "center", "end"],
  Mn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  Fi = [...Mn, "all"];
function ec(e) {
  return P(e) ? `Span ${e}` : "Span all";
}
var tc = Mn.map(ec),
  oc = Fi.map(ec);
function vM(e) {
  return e === "all" ? !0 : P(e) && e > 0;
}
function kM(e) {
  return P(e) && e > 0;
}
function IM(e) {
  return f(e) ? Hg.includes(e) : !1;
}
var DM = {
    gridItemHorizontalAlignment: void 0,
    gridItemVerticalAlignment: void 0,
    gridItemColumnSpan: void 0,
    gridItemRowSpan: void 0,
  },
  Gg = "gridItemHorizontalAlignment";
function wM(e) {
  return Gg in e;
}
var An = ["auto", "pixelated"],
  FM = { imageRendering: void 0 },
  OM = { imageRendering: "auto" },
  _g = "imageRendering";
function WM(e) {
  return Tt(e) && !A(e.htmlContent) ? !1 : _g in e;
}
var jg = new Set(An);
function Ug(e) {
  return f(e) && jg.has(e);
}
function zM(e) {
  return Ug(e) ? e : "auto";
}
function nc(e) {
  switch (e) {
    case "auto":
      return "Smooth";
    case "pixelated":
      return "Sharp";
    default:
      return "Unknown";
  }
}
var En = ["clip", "visible", "hidden", "auto"],
  Kg = ["clip", "hidden"],
  $g = ["visible", "auto"],
  KM = { overflow: void 0, overflowX: void 0, overflowY: void 0 },
  rc = "overflow",
  $M = [rc, "overflowX", "overflowY"];
function ic(e) {
  return e ? rc in e : !1;
}
var qg = new Set(En);
function qM(e) {
  return f(e) ? qg.has(e) : !1;
}
var Xg = new Set(Kg);
function XM(e) {
  return f(e) && Xg.has(e);
}
var Yg = new Set($g);
function YM(e) {
  return f(e) && Yg.has(e);
}
function ac(e) {
  return e === "auto" ? "Scroll" : So(e);
}
function JM(e) {
  if (!ic(e)) return !1;
  let t = e.resolveValue("overflow");
  switch (t) {
    case "hidden":
    case "auto":
      return !0;
    case "visible":
    case void 0:
      return e.resolveValue("overflowX") === "clip" && e.resolveValue("overflowY") === "clip";
    case "clip":
      return !(
        e.resolveValue("overflowX") === "visible" || e.resolveValue("overflowY") === "visible"
      );
    default:
      return !1;
  }
}
function ZM(e) {
  return ic(e) ? e.overflow === "auto" || e.overflowX === "auto" || e.overflowY === "auto" : !1;
}
function QM(e, t) {
  return k(t) && !k(e.overflowX) && !A(e.overflowX) && e.overflowX === e.overflowY;
}
var sc = { visible: "clip", clip: "visible", auto: "hidden", hidden: "auto" };
function e0(e, t, o, n = {}) {
  let r = e.resolveValue(t) || e.resolveValue(o);
  return r ? (n.preferSame ? r : sc[r]) : "clip";
}
function t0(e, t) {
  return e === t || k(t) ? !0 : (k(e) && (e = "visible"), sc[e] === t);
}
var Oi = ["default", "reverse"],
  i0 = {
    tickerEffectEnabled: void 0,
    tickerEffectVelocity: void 0,
    tickerEffectHoverModifier: void 0,
    tickerEffectDirectionModifier: void 0,
    tickerEffectDraggable: void 0,
  },
  a0 = {
    tickerEffectEnabled: !0,
    tickerEffectVelocity: 100,
    tickerEffectHoverModifier: 100,
    tickerEffectDirectionModifier: "default",
    tickerEffectDraggable: !1,
  },
  Jg = "tickerEffectEnabled";
function Zg(e) {
  return Jg in e;
}
function s0(e) {
  return Qg(e) && e.tickerEffectEnabled === !0;
}
function Qg(e) {
  return !(
    !Zg(e) ||
    !nt(e) ||
    e.layout !== "stack" ||
    ex(e) ||
    e.stackWrapEnabled ||
    ("carouselEffectEnabled" in e && e.carouselEffectEnabled === !0)
  );
}
function ex(e) {
  return !!e.cache.tickerAncestorId;
}
function l0(e) {
  return !!(e.cache.tickerAncestorId && e.parentid === e.cache.tickerAncestorId);
}
function u0(e) {
  return e === "default" || e === "reverse";
}
function lc(e) {
  switch (e) {
    case "default":
      return "Default";
    case "reverse":
      return "Reverse";
  }
}
function tx(e, t = 0) {
  let o = e.indexOf("var(", t);
  if (o === -1) return null;
  let n = o + 4,
    r = 1,
    i;
  for (let a = n; a < e.length; a++)
    if (e[a] === "(") r++;
    else if (e[a] === ")") {
      if ((r--, r === 0)) return { start: o, end: a + 1, commaIndex: i };
    } else i === void 0 && e[a] === "," && (i = a);
  return null;
}
function ox(e, t) {
  if (!t) return {};
  let { start: o, end: n, commaIndex: r } = t,
    i = e.substring(n).trim();
  return r
    ? {
        customProperty: e.substring(o + 4, r),
        fallback: e.substring(r + 1, n - 1).trim(),
        metadata: i,
      }
    : { customProperty: e.substring(o + 4, n - 1), metadata: i };
}
function Wi(e) {
  let t = tx(e);
  return ox(e, t);
}
var uc = "--token-";
function nx(e) {
  return e ? e.slice(uc.length) : null;
}
function rx(e) {
  let { customProperty: t } = Wi(e);
  return nx(t);
}
function zi(e) {
  return typeof e != "string" ? !1 : e.trim().startsWith(`var(${uc}`);
}
function f0(e) {
  let { customProperty: t, fallback: o } = Wi(e);
  if (t && o) return `var(${t}, ${o})`;
  if (t) return `var(${t})`;
}
function m0(e, t) {
  if (!zi(e)) return;
  let o = rx(e);
  if (o) return t[o];
}
var Hi = "element",
  dc = "collection",
  cc = "collectionItemId",
  pc = "pathVariables",
  Gi = "framer/page-link,";
function Bn(e) {
  return Z(e) && e.startsWith(`data:${Gi}`);
}
function g0(e = null, t = {}) {
  let o = e || "none",
    n = new URL(`data:${Gi}${o}`);
  return (
    t.element && n.searchParams.append(Hi, t.element),
    t.collectionItem &&
      (n.searchParams.append(dc, t.collectionItem.collection),
      n.searchParams.append(cc, t.collectionItem.collectionItemId),
      n.searchParams.append(pc, new URLSearchParams(t.collectionItem.pathVariables).toString())),
    n.href
  );
}
function _i(e) {
  if (Bn(e))
    try {
      let t = new URL(e),
        o = t.pathname.substring(Gi.length),
        n = t.searchParams,
        r = n.has(Hi) ? n.get(Hi) : void 0,
        i,
        a = n.get(dc),
        s = n.get(cc),
        l = n.get(pc);
      if (a && s && l) {
        let u = Object.fromEntries(new URLSearchParams(l).entries());
        i = { collection: a, collectionItemId: s, pathVariables: u };
      }
      return {
        target: o === "none" ? null : o,
        element: r === "none" ? void 0 : r,
        collectionItem: i,
      };
    } catch {
      return;
    }
}
function x0(e) {
  return !Bn(e);
}
function b0(e, t, o) {
  let n = t.getAttribute("data-framer-page-link-target"),
    r,
    i;
  if (n) {
    r = t.getAttribute("data-framer-page-link-element") ?? void 0;
    let s = t.getAttribute("data-framer-page-link-path-variables");
    s && (i = Object.fromEntries(new URLSearchParams(s).entries()));
  } else {
    let s = t.getAttribute("href");
    if (!s) return !1;
    let l = _i(s);
    if (!l?.target) return !1;
    ((n = l.target), (r = l.element ?? void 0), (i = l.collectionItem?.pathVariables));
  }
  let a = r ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(n, r, Object.assign({}, o, i), a), !0);
}
function fc(e) {
  let t = {};
  for (let o in e) {
    let n = e[o];
    k(n) || (t[o] = n);
  }
  return t;
}
function D0(e) {
  for (let t in e) {
    let o = e[t];
    if (o) return o;
  }
}
var Ui = "webPage",
  ix = "webPageId",
  Ki = "url",
  ax = "url";
function it(e) {
  return S(e) && "type" in e && (e.type === Ui || e.type === Ki);
}
var w0 = "/_framer/auth/saml/login",
  L0 = "/_framer/auth/saml/logout";
function ji(e) {
  return it(e) && e.type === Ki;
}
function Et(e) {
  return it(e) && e.type === Ui;
}
function sx(e) {
  if (ax in e) return Ki;
  if (ix in e) return Ui;
  throw new Error("Link: Cannot infer Link type from link provided without a type.");
}
function mc(e) {
  return { ...fc(e), type: sx(e) };
}
function lx(e) {
  if (!e?.pathVariables) return;
  let t = {};
  for (let o in e.pathVariables) {
    let n = e.pathVariables[o];
    if (!n) continue;
    let r = { identifier: e.collection, collectionItemId: e.collectionItemId, key: o, value: n };
    t[o] = r;
  }
  return t;
}
function Fn(e) {
  if (A(e) || it(e)) return e;
  if (Bn(e)) {
    let t = _i(e);
    if (!t?.target) return;
    let o = t.collectionItem,
      n = t.element === "none" ? void 0 : t.element;
    return mc({ webPageId: t.target, hash: n || void 0, pathVariables: lx(o) });
  }
  if (!(!f(e) || !e)) return mc({ url: e });
}
function ux(e, t) {
  if (e === t) return !0;
  try {
    return new URL(e).href === new URL(t).href;
  } catch {
    return !1;
  }
}
function M0(e, t, o) {
  return ji(e) && ji(t)
    ? ux(e.url, t.url)
    : !Et(e) || !Et(t) || e.webPageId !== t.webPageId
      ? !1
      : o?.ignoreHash
        ? he(e.pathVariables, t.pathVariables)
        : e.hash !== t.hash
          ? !1
          : he(e.pathVariables, t.pathVariables) && he(e.hashVariables, t.hashVariables);
}
function A0(e) {
  if (!Et(e)) return (ji(e) || void 0, !1);
  if (e.pathVariables) {
    for (let t in e.pathVariables) if (W(e.pathVariables[t])) return !0;
  }
  if (e.hashVariables) {
    for (let t in e.hashVariables) if (W(e.hashVariables[t])) return !0;
  }
  return !1;
}
function E0(e, t) {
  return Et(e) && !t?.has(e.webPageId);
}
var dx = ["actionIdentifier", "identifier", "controls"];
function On(e) {
  return S(e) && dx.every((t) => t in e);
}
function W0(e) {
  return S(e) && "gamepadId" in e;
}
function z0(e, t) {
  if (!t.has(e.identifier)) return (t.add(e.identifier), e);
  let o = as();
  return (t.add(o), { ...e, identifier: o });
}
var yc = ["nofollow", "noreferrer", "me", "ugc", "sponsored"];
var cx = yc,
  px = new Set(cx),
  $i = (e) => px.has(e),
  hc = (e) => (_(e) ? e.every($i) : !1);
var fx = [
    "default",
    "pointer",
    "progress",
    "copy",
    "no-drop",
    "context-menu",
    "grab",
    "grabbing",
    "cell",
    "crosshair",
    "alias",
    "zoom-in",
    "zoom-out",
    "help",
    "nw-resize",
    "n-resize",
    "ne-resize",
    "w-resize",
    "move",
    "e-resize",
    "sw-resize",
    "s-resize",
    "se-resize",
    "ew-resize",
    "ns-resize",
    "nwse-resize",
    "nesw-resize",
    "col-resize",
    "row-resize",
    "text",
    "vertical-text",
    "not-allowed",
    "none",
  ],
  mx = new Set(fx);
function gc(e) {
  return f(e) && mx.has(e);
}
var q0 = "--framer-custom-cursors";
var yx = "customCursorSmartComponentId";
function X0(e) {
  return S(e) && yx in e;
}
var hx = {
    customCursorSmartComponentId: void 0,
    customCursorVariant: void 0,
    customCursorFollow: void 0,
    customCursorOffsetX: void 0,
    customCursorOffsetY: void 0,
    customCursorTransitionEnabled: void 0,
    customCursorTransition: void 0,
    customCursorPlacement: void 0,
    customCursorAlignment: void 0,
  },
  Y0 = { ...hx, cursor: void 0, customCursorType: void 0 },
  J0 = "default",
  gx = "cursor";
function xc(e) {
  return gx in e;
}
function Z0(e) {
  if (xc(e))
    return {
      customCursorType: e.customCursorType,
      customCursorSmartComponentId: e.customCursorSmartComponentId,
      customCursorVariant: e.customCursorVariant,
      customCursorFollow: e.customCursorFollow,
      customCursorOffsetX: e.customCursorOffsetX,
      customCursorOffsetY: e.customCursorOffsetY,
      customCursorTransitionEnabled: e.customCursorTransitionEnabled,
      customCursorTransition: e.customCursorTransition,
      customCursorPlacement: e.customCursorPlacement,
      customCursorAlignment: e.customCursorAlignment,
    };
}
var Q0 = 20;
function xx(e) {
  return f(e.customCursorSmartComponentId);
}
function eA(e, t) {
  return !t || !xc(t) || t.customCursorType !== "component" || !xx(t)
    ? !1
    : bt(e.get(t.customCursorSmartComponentId));
}
var Cc = [
    "%",
    "px",
    "cap",
    "ch",
    "em",
    "ex",
    "ic",
    "lh",
    "rem",
    "rlh",
    "cm",
    "mm",
    "Q",
    "in",
    "pc",
    "pt",
    "ms",
    "s",
    "Hz",
    "kHz",
    "dpi",
    "dpcm",
    "dppx",
    "x",
    "deg",
    "grad",
    "rad",
    "turn",
    "fr",
    "vh",
    "svh",
    "lvh",
    "dvh",
    "vw",
    "svw",
    "lvw",
    "dvw",
    "vmin",
    "svmin",
    "lvmin",
    "dvmin",
    "vmax",
    "svmax",
    "lvmax",
    "dvmax",
    "vb",
    "svb",
    "lvb",
    "dvb",
    "vi",
    "svi",
    "lvi",
    "dvi",
  ],
  bx = new RegExp(`^([+-]?(?:\\d*\\.)?\\d+(?:e[+-]?\\d+)?)(${Cc.join("|")})?$`, "i"),
  Cx = new Map(Cc.map((e) => [e.toLowerCase(), e]));
function Bt(e, t) {
  let o = e.match(bx);
  if (!o) return [NaN, void 0];
  let [, n, r] = o,
    i = parseFloat(n);
  if (!Number.isFinite(i))
    return (
      dt("CSSDimension").reportWithoutLogging("Non-finite parsed CSS dimension", {
        number: String(i),
        unit: r,
      }),
      [NaN, void 0]
    );
  if (!r) return [i, t];
  let a = Cx.get(r.toLowerCase());
  if (!a) throw Error(`unrecognized CSS unit ${r}`);
  return [i, a];
}
function rA(e) {
  if (!f(e)) return !1;
  let [t] = Bt(e);
  return !Number.isNaN(t);
}
function bc(e, t) {
  return `${e}${t}`;
}
function iA(e, { parentSize: t, viewportSize: o }) {
  if (k(e)) return;
  if (P(e)) return e;
  let [n, r] = Bt(e);
  if (!Number.isNaN(n))
    switch (r) {
      case "px":
        return n;
      case "%":
        return t ? (n / 100) * t : void 0;
      case "vh":
      case "vw":
        return o ? (n / 100) * o : void 0;
      default:
        return;
    }
}
function aA(e) {
  if (!f(e)) return [void 0, void 0, void 0, void 0];
  let t = e.split(" ");
  if (t.length === 1) {
    let [o] = Bt(t[0]),
      n = bc(o, "px");
    return [n, n, n, n];
  }
  return t.length !== 4
    ? [void 0, void 0, void 0, void 0]
    : t.map((o) => {
        let [n] = Bt(o);
        return bc(n, "px");
      });
}
var Tx = /(?<value>\d{1,5})px/gu;
function sA(e, t) {
  return e.replace(Tx, (o, n) => `${t(Number(n))}px`);
}
var Vx = "single",
  Sx = "fused";
function pA(e) {
  return { single: e, fused: [e, e, e, e] };
}
function uo(e) {
  if (!S(e) || !P(e[Vx])) return !1;
  let t = e[Sx];
  return _(t) && t.length === 4 && t.every(P);
}
function fA(e) {
  return _e(e) && e.type === "fusednumber" && uo(e.value);
}
var Nx = "isFused";
function Tc(e) {
  return S(e) && J(e[Nx]);
}
var Rx = "id";
function Px(e) {
  return Rx in e;
}
var vx = "value";
function kx(e) {
  return S(e) && Px(e) && vx in e;
}
function MA(e) {
  return e.type === "array" && Sc(e.value);
}
function AA(e) {
  return e.type === "object" && (S(e.value) || qe(e.value));
}
function Vc(e) {
  return e.type !== "fusednumber" || !Tc(e) ? !1 : uo(e.value);
}
function Ft(e) {
  return $(e) && e.endsWith("px") && P(Number.parseFloat(e));
}
function Ix(e) {
  if (!$(e)) return !1;
  let [t, o] = Bt(e);
  return !Number.isNaN(t) && o === "%";
}
function EA(e) {
  return S(e) && e.type === "image";
}
var Dx = { string: !0, richtext: !0, image: !0, link: !0 };
function BA(e) {
  return e ? e.type in Dx : !1;
}
function Wn(e) {
  return S(e) && P(e.latitude) && P(e.longitude);
}
function FA(e) {
  return !(
    !S(e) ||
    !Wn(e.coordinate) ||
    (e.title !== void 0 && !$(e.title)) ||
    (e.address !== void 0 && !$(e.address))
  );
}
function OA(e) {
  return zt(e) || Sc(e);
}
function Sc(e) {
  return _(e) && e.every(kx);
}
function WA(e) {
  return A(e) || J(e);
}
function zA(e) {
  return A(e) || $(e);
}
function HA(e) {
  return A(e) || $(e) || k(e);
}
function GA(e) {
  return $(e) || W(e);
}
function _A(e) {
  return A(e) || $(e) || J(e) || P(e) || k(e) || qe(e);
}
function jA(e) {
  return A(e) || _(e);
}
function UA(e) {
  return _(e) && e.every(On);
}
function KA(e) {
  return A(e) || $(e) || k(e);
}
function $A(e) {
  return W(e) || hc(e);
}
function qA(e) {
  return W(e) || typeof e == "boolean" || (typeof e == "number" && Number.isFinite(e));
}
function XA(e) {
  return A(e) || P(e);
}
function YA(e) {
  return S(e);
}
function JA(e) {
  return A(e) || rt(e);
}
function ZA(e) {
  return A(e) || $(e);
}
function QA(e) {
  return A(e) || $(e) || k(e);
}
function eE(e) {
  return Et(e) || k(e);
}
function tE(e) {
  return S(e) || k(e);
}
function oE(e) {
  return S(e) || k(e);
}
function nE(e) {
  return W(e) || io(e);
}
function rE(e) {
  return W(e) || gc(e);
}
function iE(e) {
  if (A(e)) return !0;
  if (!$(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? Ft(t[0]) : t.length === 2 && t.every(Ft);
}
function aE(e) {
  if (A(e)) return !0;
  if (!$(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? Ft(t[0]) : t.length === 4 && t.every(Ft);
}
function sE(e) {
  if (A(e)) return !0;
  if (!$(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? Ft(t[0]) || Ix(t[0]) : t.length === 4 && t.every(Ft);
}
function lE(e) {
  return W(e) || $(e) || k(e);
}
function uE(e) {
  return A(e) || (_(e) && e.every($)) || k(e);
}
function dE(e) {
  return ($(e) && Ce(e)) || W(e) || k(e);
}
function cE(e) {
  return W(e) || $(e) || k(e);
}
function pE(e) {
  return _(e);
}
function fE(e) {
  return Wn(e) || W(e) || k(e);
}
function Nc(e) {
  let t = {};
  for (let o in e) {
    let n = e[o];
    if (_e(n))
      if (n.type === "fusednumber")
        P(n.value) ? (t[o] = n.value) : Vc(n) && (t[o] = n.value.single);
      else if (n.type === "object" && S(n.value)) {
        if (!S(n.value)) continue;
        t[o] = Nc(n.value);
      } else
        n.type === "array" && _(n.value)
          ? (t[o] = n.value
              .filter(_e)
              .map((r) => (r.type === "object" ? (S(r.value) ? Nc(r.value) : void 0) : r.value)))
          : (t[o] = n.value);
  }
  return t;
}
function Rc(e) {
  switch (e) {
    case "boolean":
      return !0;
    case "number":
      return 0;
    case "string":
    case "link":
      return "";
    case "richtext":
      return "";
    case "color":
      return "#09F";
    case "fusednumber":
      return { single: 0, fused: [0, 0, 0, 0] };
    case "transition":
      return Ro;
    case "border":
      return Ze;
    case "object":
      return {};
    case "padding":
    case "borderradius":
      return "0px";
    case "array":
      return [];
    default:
      return;
  }
}
var wx = {
  string: !0,
  richtext: !0,
  image: !0,
  file: !0,
  link: !0,
  linkrelvalues: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  array: !0,
  date: !0,
};
function Pc(e) {
  return Object.hasOwn(wx, e.type);
}
var Lx = {
  boolean: !0,
  date: !0,
  string: !0,
  number: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  controlReference: !0,
};
function NE(e) {
  return Vt(e) ? Object.hasOwn(Lx, e.type) : !1;
}
function vc(e, t) {
  let o = { type: e.type, title: t, description: e.description };
  switch (e.valueType) {
    case "number":
      return {
        ...o,
        valueType: e.valueType,
        defaultValue: e.initialValue,
        min: e.options?.min,
        max: e.options?.max,
        step: e.options?.step,
        displayStepper: e.options?.displayStepper,
      };
    case "boolean":
      return { ...o, valueType: e.valueType, defaultValue: e.initialValue };
    default:
      z(e);
  }
}
var Mx = /,(?![^(]*\))/u,
  Ax = /\s(?![^(]*\))/u,
  Ex = /(?:#|0x)(?:[a-f\d]{3}|[a-f\d]{6})\b|(?:rgb|hsl)a?\([^)]*\)/u,
  kc = (e, t) => {
    let o = e.trim().toLowerCase().split(Ax),
      n = o.includes("inset"),
      r = [],
      i = o.find((d) => Ex.test(d)) ?? o[o.length - 1];
    for (let d of o) d !== "inset" && d !== i && r.push(In(d));
    let [a, s, l = 0, u = 0] = r;
    return bn({
      type: "box",
      inset: n,
      x: a,
      y: s,
      blur: l,
      spread: u,
      color: i,
      id: `box-shadow-${t}`,
    });
  };
function LE(e, t) {
  let o = kc(e, 0);
  if (
    o.color === "transparent" ||
    o.color === "rgba(0, 0, 0, 0)" ||
    (o.x === 0 && o.y === 0 && o.spread === 0 && o.blur === 0)
  )
    return;
  let n = b(o.color);
  if (!(!n || n.a <= 0)) return { ...o, id: t };
}
function qi(e) {
  return e
    .split(Mx)
    .map(kc)
    .filter((t) => {
      if (
        t.color === "transparent" ||
        t.color === "rgba(0, 0, 0, 0)" ||
        (t.x === 0 && t.y === 0 && t.spread === 0 && t.blur === 0)
      )
        return !1;
      let o = b(t.color);
      return o ? o.a > 0 : !1;
    });
}
function ME(e) {
  let t = e.boxShadow;
  if (!(!t || t === "none")) return { boxShadows: qi(t) };
}
function zE(e) {
  return xn(e) || A(e) ? e : [];
}
function HE(e) {
  return f(e)
    ? qi(e)
    : _(e) && e.every(au.is)
      ? e.map((t, o) => bn({ ...t, id: `box-shadow-${o}` }))
      : [];
}
function Ic(e) {
  let { id: t, ...o } = e;
  return o;
}
var Bx = "alt";
function Xi(e) {
  return S(e) && Bx in e;
}
var Dc = "altLocalized";
function jE(e) {
  return S(e) && Dc in e && !!e[Dc];
}
function wc(e) {
  return e.embedId !== void 0 ? e.embedId : /-\d+$/u.test(e.id) ? Rd(e.id) : e.id;
}
function qE(e) {
  let t = new Set();
  return Ad(
    e,
    {
      module(o) {
        let n = o.embedId;
        if (n === void 0) return o;
        if (!t.has(n)) return (t.add(n), o);
        let r = xe();
        return (t.add(r), { ...o, embedId: r });
      },
    },
    { normalize: !1 }
  );
}
var Lc = /var\(--variable-reference-(?<variableId>[^)-]*)(?:-(?<providerId>[^)]*))?/;
function QE(e) {
  let t = new RegExp(Lc, "g"),
    o = e.matchAll(t),
    n = [];
  for (let r of o) {
    if (!r.groups) continue;
    let { variableId: i, providerId: a } = r.groups,
      s = Cr(i, a);
    n.push(s);
  }
  return n;
}
function eB(e) {
  return f(e) && e.startsWith("--");
}
function tB(e) {
  let t = Lc.exec(e);
  if (t?.groups) {
    let { variableId: o, providerId: n } = t.groups;
    return Cr(o, n);
  }
}
function Fx(e) {
  let t = e.providerId ? `-${e.providerId}` : "";
  return `--variable-reference-${e.id}${t}`;
}
function Mc(e) {
  return `var(${Fx(e)})`;
}
function oB(e) {
  return `calc(var(${Od}, 1rem) * ${e})`;
}
var Ox = /calc\(var\(--framer-root-font-size,\s*1rem\)\s*\*\s*(?<remValue>\d+(?:\.\d+)?)\)/u;
function nB(e) {
  let t = Ox.exec(e);
  if (t?.groups) {
    let { remValue: o } = t.groups,
      n = parseFloat(o);
    return P(n) ? [n, "rem"] : void 0;
  }
}
var Wx = new Set(["img", "br"]);
function Ac(e, t) {
  return K("ul", { dir: Hn(e.textDirection) }, ...e.childNodes.map(t));
}
function Ec(e, t) {
  return K(
    "ol",
    {
      dir: Hn(e.textDirection),
      start: e.start !== 1 ? e.start : void 0,
      style: e.listStyleType !== "decimal" ? { "--list-style-type": e.listStyleType } : void 0,
    },
    ...e.childNodes.map(t)
  );
}
function Bc(e, t) {
  return K("blockquote", {}, ...e.childNodes.map(t));
}
function Fc(e, t) {
  return K(
    "figure",
    { class: "framer-table-wrapper" },
    K("table", {}, K("tbody", {}, ...e.childNodes.map((o) => zx(o, t))))
  );
}
function zx(e, t) {
  return K("tr", {}, ...e.childNodes.map((o) => Hx(o, t)));
}
function Hx(e, t) {
  return K(
    e.cellType === "header" ? "th" : "td",
    { colspan: e.columnSpan, rowspan: e.rowSpan },
    ...e.childNodes.map(t)
  );
}
function Oc(e) {
  return e.type === "lineBreak" ? K("br", {}) : Gx(e);
}
function Gx(e) {
  let t = jx(e.text);
  return (
    e.bold && (t = K("strong", {}, t)),
    e.italic && (t = K("em", {}, t)),
    e.inlineCode && (t = K("code", {}, t)),
    e.link && (t = K("a", zn(e.link), t)),
    e.highlight && (t = K("mark", { "data-styles-preset": e.highlightStylePreset }, t)),
    t
  );
}
function zn(e) {
  if (!e) return {};
  let {
    link: t,
    id: o,
    openInNewTab: n,
    smoothScroll: r,
    clickTrackingId: i,
    relValues: a,
    preserveParams: s,
    ...l
  } = e;
  return {
    "data-framer-link":
      t.type === "variableReference"
        ? `VariableReference:${JSON.stringify(t)}`
        : `Link:${JSON.stringify(t)}`,
    "data-framer-open-in-new-tab": n === !0 ? !0 : co(n),
    "data-framer-smooth-scroll": r === !0 ? !0 : co(r),
    "data-framer-click-tracking-id": typeof i == "string" ? i : co(i),
    rel: Array.isArray(a) && a.length > 0 ? a.join(" ") : void 0,
    "data-framer-rel": co(a),
    "data-framer-preserve-params": typeof s == "boolean" ? String(s) : co(s),
  };
}
function Hn(e) {
  return e === "inherit" ? "auto" : e;
}
function K(e, t, ...o) {
  let n = "";
  for (let r in t) {
    let i = t[r];
    if (!(i === void 0 || i === !1)) {
      if (typeof i == "object") {
        r === "style" && (n += ` style="${_x(i)}"`);
        continue;
      }
      if (i === !0) {
        n += ` ${r}=""`;
        continue;
      }
      n += ` ${r}="${Wc(String(i))}"`;
    }
  }
  return Wx.has(e) ? `<${e}${n}>` : `<${e}${n}>${o.join("")}</${e}>`;
}
function _x(e) {
  let t = "";
  for (let o in e) {
    let n = e[o];
    n !== void 0 && (t && (t += " "), (t += `${o}: ${Wc(n)};`));
  }
  return t;
}
function jx(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function Wc(e) {
  return e
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function co(e) {
  if (W(e)) return Mc(e);
}
function Ux(e) {
  return Sn(e).childNodes.map(Gn).join("");
}
function Hc(e) {
  return typeof e == "string" ? e : Ux(e);
}
function Gn(e) {
  switch (e.type) {
    case "textBlock":
      return Kx(e);
    case "bulletedList":
      return Ac(e, zc);
    case "numberedList":
      return Ec(e, zc);
    case "blockquote":
      return Bc(e, Gn);
    case "media":
      return $x(e);
    case "module":
      return qx(e);
    case "table":
      return Fc(e, Gn);
    default:
      z(e);
  }
}
function Kx(e) {
  return K(e.tag, { dir: Hn(e.textDirection) }, ...e.childNodes.map(Oc));
}
function zc(e) {
  let t = e.childNodes[0],
    o = t?.type === "textBlock" ? t.tag : "p";
  return K("li", { "data-preset-tag": o }, ...e.childNodes.map(Gn));
}
function $x(e) {
  return e.mediaType === "video"
    ? K("video", { class: "framer-image", src: e.src, ...zn(e.link) })
    : K("img", {
        alt: e.alt,
        "data-framer-width": e.pixelWidth,
        "data-framer-height": e.pixelHeight,
        ...zn(e.link),
        src: e.src,
        class: "framer-image",
      });
}
function qx(e) {
  return K("framer-module", {
    "data-module-identifier": e.identifier,
    "data-module-embed-id": wc(e),
    "data-module-props": JSON.stringify(e.props),
    "data-module-width": e.width,
    "data-module-alignment": e.alignment,
  });
}
var Gc = Symbol("dataIdentifier");
function po(e, t) {
  e[Gc] = t;
}
function fB(e) {
  return e[Gc] ?? null;
}
var _c = ["page", "step", "location", "date", "time", "true", "false"],
  yB = { ariaCurrent: void 0 },
  hB = { ariaCurrent: "page" },
  Xx = "ariaCurrent";
function gB(e) {
  return Xx in e;
}
var jc = ["menu", "listbox", "tree", "grid", "dialog", "true", "false"],
  bB = { ariaHaspopup: void 0 },
  CB = { ariaHaspopup: "menu" },
  Yx = "ariaHaspopup";
function TB(e) {
  return Yx in e;
}
var Uc = ["off", "polite", "assertive"],
  SB = { ariaLive: void 0 },
  NB = { ariaLive: "polite" },
  Jx = "ariaLive";
function RB(e) {
  return Jx in e;
}
var Kc = [
    "alert",
    "alertdialog",
    "application",
    "article",
    "banner",
    "blockquote",
    "button",
    "caption",
    "cell",
    "checkbox",
    "code",
    "columnheader",
    "combobox",
    "complementary",
    "contentinfo",
    "definition",
    "deletion",
    "dialog",
    "document",
    "emphasis",
    "feed",
    "figure",
    "form",
    "grid",
    "gridcell",
    "group",
    "heading",
    "img",
    "insertion",
    "link",
    "list",
    "listbox",
    "listitem",
    "log",
    "main",
    "mark",
    "marquee",
    "math",
    "menu",
    "menubar",
    "menuitem",
    "menuitemcheckbox",
    "menuitemradio",
    "meter",
    "navigation",
    "none",
    "note",
    "option",
    "paragraph",
    "presentation",
    "progressbar",
    "radio",
    "radiogroup",
    "region",
    "row",
    "rowgroup",
    "rowheader",
    "scrollbar",
    "search",
    "searchbox",
    "separator",
    "slider",
    "spinbutton",
    "status",
    "strong",
    "subscript",
    "superscript",
    "switch",
    "tab",
    "table",
    "tablist",
    "tabpanel",
    "term",
    "textbox",
    "time",
    "timer",
    "toolbar",
    "tooltip",
    "tree",
    "treegrid",
    "treeitem",
  ],
  vB = { ariaRole: void 0 },
  kB = { ariaRole: "button" };
function IB(e) {
  return "ariaRole" in e;
}
var _n = [
    "normal",
    "multiply",
    "screen",
    "plus-lighter",
    "overlay",
    "darken",
    "lighten",
    "color-dodge",
    "color-burn",
    "hard-light",
    "soft-light",
    "difference",
    "exclusion",
    "hue",
    "saturation",
    "color",
    "luminosity",
  ],
  LB = "multiply",
  MB = { blendingMode: void 0 },
  Zx = "blendingMode";
function AB(e) {
  return Zx in e;
}
var Qx = new Set(_n);
function EB(e) {
  return f(e) && Qx.has(e);
}
var Yi = ["contain", "none"],
  OB = { overscrollBehavior: void 0 },
  eb = "overscrollBehavior";
function WB(e) {
  return e ? eb in e : !1;
}
function zB(e) {
  return f(e) && (e === "contain" || e === "none");
}
var HB = { overscrollBehavior: "contain" };
var jn = ["none", "auto"],
  jB = { pointerEvents: void 0 },
  UB = { pointerEvents: "none" },
  tb = "pointerEvents";
function KB(e) {
  return tb in e;
}
var $c = new Set(jn);
function $B(e) {
  return f(e.pointerEvents) && $c.has(e.pointerEvents);
}
function qB(e) {
  return f(e) && $c.has(e);
}
var Un = ["none", "auto"],
  JB = { userSelect: void 0 },
  ZB = { userSelect: "none" },
  ob = "userSelect";
function QB(e) {
  return ob in e;
}
var qc = new Set(Un);
function eF(e) {
  return f(e.userSelect) && qc.has(e.userSelect);
}
function tF(e) {
  return f(e) && qc.has(e);
}
var Ji = ["text", "textarea", "email", "number", "tel", "url", "date", "time"],
  Xc = {
    text: "Text",
    textarea: "Text area",
    number: "Number",
    email: "Email",
    tel: "Phone number",
    url: "URL",
    date: "Date",
    time: "Time",
  };
function nb(e) {
  return f(e) && e in Xc;
}
function Yc(e) {
  return nb(e) ? Xc[e] : "Text";
}
function iF(e) {
  return A(e) || e === "date" || e === "time";
}
function aF(e) {
  return A(e) || e === "text";
}
var rb = "formTextInputType";
function ib(e) {
  return rb in e;
}
var sF = {
  formTextInputType: void 0,
  formTextAreaResizable: void 0,
  formTextInputMinNumber: void 0,
  formTextInputMaxNumber: void 0,
  formInputMaxLength: void 0,
};
function lF(e) {
  return ib(e) && e.formTextInputType === "textarea";
}
var Jc = {
  stackDirection: {
    type: "enum",
    defaultValue: Ln(Uu),
    options: mn.map(Ln),
    optionTitles: mn.map(ve),
    displaySegmentedControl: !0,
    optionIcons: ["direction-horizontal", "direction-vertical"],
  },
  stackDistribution: {
    type: "enum",
    defaultValue: hn(Ku),
    options: yn.map(hn),
    optionTitles: yn.map(ve),
  },
  stackAlignment: {
    type: "enum",
    defaultValue: hn($u),
    options: gn.map(Qu),
    optionTitles: gn.map(ve),
  },
  gridItemColumnSpan: { type: "enum", defaultValue: 1, options: Fi, optionTitles: oc },
  gridItemRowSpan: { type: "enum", defaultValue: 1, options: Mn, optionTitles: tc },
  userSelect: {
    type: "enum",
    defaultValue: "auto",
    options: Un.map((e) => e),
    optionTitles: Un.map(ve),
  },
  overscrollBehavior: {
    type: "enum",
    defaultValue: "none",
    options: Yi.map((e) => e),
    optionTitles: Yi.map(ve),
  },
  overflow: {
    type: "enum",
    defaultValue: "auto",
    options: En.map((e) => e),
    optionTitles: En.map(ac),
  },
  pointerEvents: {
    type: "enum",
    defaultValue: "auto",
    options: jn.map((e) => e),
    optionTitles: jn.map(ve),
  },
  blendingMode: {
    type: "enum",
    defaultValue: "multiply",
    options: _n.map((e) => e),
    optionTitles: _n.map(ve),
  },
  formTextInputType: {
    type: "enum",
    defaultValue: "text",
    options: [...Ji],
    optionTitles: Ji.map(Yc),
  },
  imageRendering: {
    type: "enum",
    defaultValue: "auto",
    displaySegmentedControl: !0,
    options: [...An],
    optionTitles: An.map(nc),
  },
  opacity: { type: "number", min: 0, max: 1, step: 0.01, defaultValue: 1, displayStepper: !1 },
  gap: { type: "gap" },
  padding: { type: "padding" },
  radius: { type: "borderradius" },
  tabIndex: { type: "number", min: -1, max: 5, step: 1, defaultValue: 0, displayStepper: !0 },
  ariaExpanded: { type: "boolean", defaultValue: !1 },
  ariaAtomic: { type: "boolean", defaultValue: !1 },
  ariaPressed: { type: "boolean", defaultValue: !1 },
  ariaChecked: { type: "boolean", defaultValue: !1 },
  ariaSelected: { type: "boolean", defaultValue: !1 },
  ariaReadonly: { type: "boolean", defaultValue: !1 },
  ariaRequired: { type: "boolean", defaultValue: !1 },
  ariaBusy: { type: "boolean", defaultValue: !1 },
  ariaModal: { type: "boolean", defaultValue: !0 },
  ariaCurrent: { type: "enum", defaultValue: "page", options: [..._c] },
  ariaHaspopup: { type: "enum", defaultValue: "menu", options: [...jc] },
  ariaHidden: { type: "boolean", defaultValue: !1 },
  ariaDisabled: { type: "boolean", defaultValue: !1 },
  ariaRoleDescription: { type: "string", defaultValue: "" },
  ariaRole: { type: "enum", defaultValue: "button", options: [...Kc] },
  ariaLive: { type: "enum", defaultValue: "polite", options: [...Uc] },
  ariaDescription: { type: "string", defaultValue: "" },
  tickerEffectDirectionModifier: {
    type: "enum",
    defaultValue: "default",
    displaySegmentedControl: !0,
    options: Oi,
    optionTitles: Oi.map(lc),
  },
};
function kF(e) {
  return Object.hasOwn(Jc, e);
}
function Zc(e) {
  let t = Jc[e];
  return (V(t, () => `unknown node property control: ${e}`), t);
}
var DF = "framer/nodePropertyDefinitions",
  ab = [
    "stackDirection",
    "stackDistribution",
    "stackAlignment",
    "gridItemColumnSpan",
    "gridItemRowSpan",
    "userSelect",
    "overscrollBehavior",
    "overflow",
    "pointerEvents",
    "blendingMode",
    "formTextInputType",
    "imageRendering",
    "ariaCurrent",
    "ariaHaspopup",
    "ariaRole",
    "ariaLive",
    "tickerEffectDirectionModifier",
  ],
  sb = new Set(ab);
function Qc(e) {
  return typeof e == "string" && sb.has(e);
}
var lb = "src";
function Kn(e) {
  return S(e) && f(e[lb]);
}
function $n(e, t) {
  switch (e.valueType) {
    case "number":
      return typeof t == "number" && Number.isFinite(t);
    case "boolean":
      return typeof t == "boolean";
    default:
      return !1;
  }
}
function BF(e, t) {
  if ($n(e, t)) return t;
  if ($n(e, e.defaultValue)) return e.defaultValue;
  switch (e.valueType) {
    case "number":
      return 0;
    case "boolean":
      return !1;
    default:
      return 0;
  }
}
var rr = w(np(), 1);
function nO(e, t) {
  if (e.type === "motionvalue") return W(t) || $n(e, t);
  if (!ea(e.type, t)) return !1;
  switch (e.type) {
    case "enum":
    case "segmentedenum":
      return W(t) || (zt(t) && t.outputType === "enum") ? !0 : e.options.some((o) => o === t);
  }
  return !0;
}
function ea(e, t) {
  if (W(t)) return !0;
  if (zt(t)) return t.outputType === e;
  switch (e) {
    case "motionvalue":
      return J(t) || (P(t) && Number.isFinite(t));
    case "boolean":
      return J(t);
    case "number":
      return P(t);
    case "string":
    case "dimension":
    case "color":
    case "componentinstance":
      return f(t);
    case "slot":
      return f(t) || _(t);
    case "richtext":
      return rt(t) || (0, rr.isElement)(t);
    case "responsiveimage":
      return Kn(t);
    case "file":
    case "image":
      return f(t) || k(t);
    case "enum":
    case "segmentedenum":
      return !!(t === void 0 || t === null || J(t) || P(t) || f(t));
    case "fusednumber":
      return uo(t);
    case "eventhandler":
      return _(t) && t.every(On);
    case "transition":
      return Za(t);
    case "border":
      return io(t);
    case "link":
      return it(Fn(t));
    case "linkrelvalues":
      return _(t) && t.every($i);
    case "date":
      return t === void 0 ? !0 : f(t);
    case "object":
      return S(t);
    case "cursor":
      return f(t);
    case "boxshadow":
      return xn(t);
    case "gap":
    case "padding":
    case "borderradius":
      return f(t);
    case "collectionreference":
    case "sharedtype":
      return f(t);
    case "multicollectionreference":
      return _(t) && t.every(f);
    case "trackingid":
      return f(t);
    case "array":
      return _(t);
    case "vectorsetitem":
      return (f(t) && Ce(t)) || (0, rr.isValidElementType)(t);
    case "ref":
    case "changehandler":
      return !1;
    case "location":
      return Wn(t);
    case "font":
    case "pagescope":
    case "customcursor":
    case "scrollsectionref":
    case null:
      return !1;
    default:
      z(e);
  }
}
function ce(e, t) {
  return ea(e, t) && !A(t) ? t : Rc(e);
}
function I(e) {
  return e.name || "Unknown";
}
function fO(e, t) {
  switch (e.type) {
    case "boolean":
      return ta(e, t);
    case "number":
      return oa(e, t);
    case "color":
      return na(e);
    case "string":
      return ra(e, t);
    case "image":
      return ia(e);
    case "link":
      return aa(e);
    case "date":
      return sa(e, t);
    default:
      return z(e);
  }
}
function ta(e, t) {
  let { enabledTitle: o, disabledTitle: n } = e.options ?? {};
  return {
    type: e.type,
    title: I(e),
    enabledTitle: o,
    disabledTitle: n,
    description: e.description,
    optional: X(e, t) ? !0 : void 0,
  };
}
function oa(e, t) {
  let { min: o, max: n, step: r, unit: i, displayStepper: a } = e.options ?? {};
  return {
    type: e.type,
    title: I(e),
    min: o,
    max: n,
    step: r,
    unit: i,
    displayStepper: a,
    description: e.description,
    optional: X(e, t) ? !0 : void 0,
  };
}
function na(e) {
  return { type: e.type, title: I(e), description: e.description };
}
function ra(e, t) {
  let { placeholder: o, displayTextArea: n } = e.options ?? {};
  return {
    type: e.type,
    title: I(e),
    placeholder: o,
    displayTextArea: n,
    description: e.description,
    preventLocalization: e.preventLocalization,
    optional: X(e, t) ? !0 : void 0,
  };
}
function ia(e) {
  return { type: "responsiveimage", title: I(e), description: e.description };
}
function aa(e) {
  return { type: e.type, title: I(e), description: e.description };
}
function sa(e, t) {
  let o = {
    type: e.type,
    title: I(e),
    description: e.description,
    optional: X(e, t) ? !0 : void 0,
  };
  return (e.options?.displayTime && (o.displayTime = !0), o);
}
function UO(e) {
  return e === "enum" || e === "file";
}
function KO(e) {
  return e.type === "controlReference"
    ? e.expectedType === "segmentedenum"
      ? "enum"
      : e.expectedType
    : e.type;
}
var cb = {
  responsiveimage: "image",
  fusednumber: null,
  slot: null,
  changehandler: null,
  font: null,
  pagescope: null,
};
function $O(e) {
  return qa(e) ? e : cb[e];
}
var pb = ["eventhandler"];
function qO(e) {
  return pb.includes(e.type);
}
function XO(e) {
  return Pc(e) ? (e.required ?? !1) : !1;
}
var fb = {
  number: !0,
  enum: !0,
  boolean: !0,
  string: !0,
  richtext: !0,
  color: !0,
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
  gap: !0,
  padding: !0,
  borderradius: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  trackingid: !0,
  location: !0,
  vectorsetitem: !0,
  eventhandler: !0,
};
function ip(e) {
  return Object.hasOwn(fb, e.type);
}
function YO(e) {
  return e?.type === "array" && e.control.type === "object";
}
function JO(e) {
  return e.type === "array";
}
function mb(e, t, o, n) {
  let r = {},
    i = Fr(o);
  for (let s of o.itemVariables) {
    if (!Vt(s)) continue;
    let l = la(e, t, s, n);
    l &&
      (V(ip(l), "Expected array item property control to be usable in an object"),
      i && l.type === "responsiveimage" ? (r[s.id] = gb(l)) : (r[s.id] = l));
  }
  let a = o.initialValue?.map((s) => {
    let l = {};
    if (!s || s.type !== "object" || !S(s.value)) return l;
    for (let u in s.value) {
      let d = s.value[u];
      if (!d) continue;
      let p = ap(d);
      k(p) || (l[u] = p);
    }
    return l;
  });
  return {
    type: o.type,
    control: { type: "object", controls: r },
    title: I(o),
    description: o.description,
    minCount: o.minCount,
    maxCount: o.maxCount,
    displayGalleryAsArray: o.displayGalleryAsArray === !0 ? !0 : void 0,
    __vekterDefault: a,
  };
}
function yb(e, t, o, n) {
  let r = {};
  for (let a of o.fieldVariables) {
    let s = la(e, t, a, n);
    s && (V(ip(s), "Expected object field control to be usable in an object"), (r[a.id] = s));
  }
  let i = X(o, n);
  return {
    type: o.type,
    controls: r,
    title: I(o),
    description: o.description,
    optional: i ? !0 : void 0,
    __vekterDefault: i ? void 0 : hb(o),
  };
}
function hb(e) {
  let t = {};
  for (let o of e.fieldVariables) {
    let n = ap(e.initialValue[o.id]);
    k(n) || (t[o.id] = n);
  }
  return t;
}
function gb(e) {
  let { __defaultAssetReference: t, __vekterDefault: o, ...n } = e;
  return n;
}
function ap(e) {
  if (!_e(e)) return;
  let t = e.type;
  if (No(t))
    switch (t) {
      case "image": {
        if (!f(e.value)) return;
        let o, n, r;
        return (
          Xi(e) && (o = e.alt),
          Di(e) && ((n = e.positionX), (r = e.positionY)),
          { assetReference: e.value, alt: o, positionX: n, positionY: r }
        );
      }
      case "boolean":
        return J(e.value) ? e.value : void 0;
      case "number":
        return P(e.value) ? e.value : void 0;
      case "string":
      case "color":
      case "date":
      case "file":
        return f(e.value) ? e.value : void 0;
      case "richtext":
        return rt(e.value) ? e.value : void 0;
      case "link":
        return it(e.value) ? e.value : void 0;
      case "vectorsetitem":
        return f(e.value) && Ce(e.value) ? e.value : void 0;
      default:
        z(t);
    }
}
function ZO(e, t, o) {
  if (!Fr(e)) return xb(t, o);
}
function xb(e, t) {
  if (!X(e, t)) return bb(e);
}
function bb(e) {
  switch (e.type) {
    case "image":
      return f(e.initialValue) ? { type: "image", value: e.initialValue } : e.initialValue;
    case "boolean":
      return { type: "boolean", value: e.initialValue };
    case "number":
      return { type: "number", value: e.initialValue };
    case "string":
      return { type: "string", value: e.initialValue };
    case "richtext":
      return { type: "richtext", value: e.initialValue };
    case "color":
      return { type: "color", value: e.initialValue };
    case "date":
      return { type: "date", value: e.initialValue };
    case "file":
      return { type: "file", value: e.initialValue };
    case "link":
      return { type: "link", value: Fn(e.initialValue) };
    case "vectorsetitem":
      return { type: "vectorsetitem", value: e.initialValue.identifier };
    default:
      z(e);
  }
}
function Cb(e, t) {
  let o = X(e, t);
  return { ...ta(e, t), defaultValue: o ? void 0 : ce(e.type, e.initialValue) };
}
function at(e, t) {
  let o = X(e, t);
  return { ...oa(e, t), defaultValue: o ? void 0 : ce(e.type, e.initialValue) };
}
function Tb(e) {
  let t = zi(e.initialValue) ? e.initialValue : en.toFormatString(e.initialValue);
  return { ...na(e), defaultValue: ce(e.type, t) };
}
function Vb(e, t) {
  let { min: o, max: n, step: r, units: i, literals: a } = e.options ?? {},
    s = X(e, t);
  return {
    type: e.type,
    title: I(e),
    defaultValue: s ? void 0 : ce(e.type, e.initialValue),
    min: o,
    max: n,
    step: r,
    units: i,
    literals: a,
    description: e.description,
    optional: s ? !0 : void 0,
  };
}
function Sb(e, t) {
  let o = X(e, t);
  return {
    ...ra(e, t),
    defaultValue: o ? void 0 : ce(e.type, e.initialValue),
    maxLength: e.options?.maxLength,
  };
}
function Nb(e) {
  let { placeholder: t, maxLength: o } = e.options ?? {};
  return {
    type: e.type,
    title: I(e),
    defaultValue: Hc(ce(e.type, e.initialValue)),
    placeholder: t,
    maxLength: o,
    description: e.description,
    preventLocalization: e.preventLocalization,
  };
}
function Rb(e) {
  let t = ia(e);
  if (
    (f(e.initialValue) && (t.__defaultAssetReference = e.initialValue),
    _e(e.initialValue) && f(e.initialValue.value))
  ) {
    let o = e.initialValue.value;
    t.__defaultAssetReference = o;
    let n = { assetReference: o };
    ((t.__vekterDefault = n),
      Xi(e.initialValue) && f(e.initialValue.alt) && (n.alt = e.initialValue.alt),
      Di(e.initialValue) &&
        ((n.positionX = e.initialValue.positionX), (n.positionY = e.initialValue.positionY)));
  }
  return t;
}
function Pb(e) {
  let t = e.allowedFileTypes.map((r) => r.extension),
    o = new Set(t),
    n = Array.from(o).filter(Boolean);
  return {
    type: "file",
    title: I(e),
    allowedFileTypes: n,
    __defaultAssetReference: ce(e.type, e.initialValue),
    description: e.description,
  };
}
function vb(e, t, o, n) {
  let r = Db(e, t, o, n);
  return r ? { type: o.type, title: I(o), payload: r } : { type: o.type, title: I(o) };
}
var kb = {
  boolean: !0,
  number: !0,
  string: !0,
  color: !0,
  date: !0,
  link: !0,
  image: !0,
  responsiveimage: !0,
};
function Ib(e) {
  return Object.hasOwn(kb, e.type);
}
function Db(e, t, o, n) {
  if (!o.payload) return;
  let r = {};
  for (let i of o.payload) {
    let a = la(e, t, i, n);
    a && Ib(a) && (r[i.id] = a);
  }
  return os(r) ? void 0 : r;
}
function wb(e) {
  return { type: e.type, title: I(e), description: e.description };
}
function Lb(e) {
  return { type: e.type, title: I(e), description: e.description };
}
function Mb(e) {
  return { type: e.type, title: I(e), description: e.description, defaultValue: e.initialValue };
}
function Ab(e) {
  let t = ce(e.type, e.initialValue);
  return {
    type: e.type,
    title: I(e),
    defaultValue: t ? Qa(t) : void 0,
    description: e.description,
  };
}
function Eb(e) {
  return { type: e.type, title: I(e), defaultValue: e.initialValue, description: e.description };
}
function Bb(e) {
  let t = ce(e.type, e.initialValue),
    o = t ? cd(t) : void 0;
  return { type: e.type, title: I(e), description: e.description, defaultValue: o };
}
function Fb(e) {
  return {
    type: e.type,
    title: I(e),
    defaultValue: e.initialValue.map(Ic),
    description: e.description,
  };
}
function Ob(e) {
  return { type: e.type, title: I(e), description: e.description, defaultValue: e.initialValue };
}
function Wb(e) {
  return { type: e.type, title: I(e), description: e.description, defaultValue: e.initialValue };
}
function zb(e) {
  return { type: e.type, title: I(e), description: e.description, defaultValue: e.initialValue };
}
function Hb(e, t) {
  let o = X(e, t);
  return {
    type: e.type,
    title: I(e),
    description: e.description,
    dataIdentifier: e.dataIdentifier,
    defaultValue: o ? void 0 : e.initialValue,
    optional: o ? !0 : void 0,
  };
}
function Gb(e, t) {
  let o = X(e, t);
  return {
    type: e.type,
    title: I(e),
    description: e.description,
    dataIdentifier: e.dataIdentifier,
    defaultValue: o ? void 0 : e.initialValue,
    optional: o ? !0 : void 0,
  };
}
function _b(e) {
  return { type: e.type, title: I(e), description: e.description };
}
function jb(e) {
  return {
    type: e.type,
    title: I(e),
    description: e.description,
    setModuleId: e.setModuleId,
    defaultValue: e.initialValue,
  };
}
function Ub(e) {
  return aa(e);
}
function Kb(e) {
  return { type: e.type, title: I(e), description: e.description, defaultValue: e.initialValue };
}
function $b(e, t) {
  let o = X(e, t);
  return { ...sa(e, t), defaultValue: o ? void 0 : ce(e.type, e.initialValue) };
}
function qb(e, t) {
  let o = X(e, t),
    n,
    r = [],
    i = [],
    a = [];
  e.cases.forEach((l) => {
    (r.push(l.id),
      i.push(l.name),
      a.push(l.nameLocalized),
      !o && e.initialValue === l.id && (n = l.id));
  });
  let s = {
    type: e.type,
    title: I(e),
    defaultValue: n,
    options: r,
    optionTitles: i,
    description: e.description,
    optional: o ? !0 : void 0,
  };
  return (js(e) || no(s, a), s);
}
function rp(e, t) {
  switch (e) {
    case "enum":
    case "sharedtype":
      return t === "enum" || t === "segmentedenum";
    default:
      return e === t;
  }
}
function Xb(e, t) {
  let o = Te(t);
  if (ja(o)) {
    let n = e.getNode(o.moduleId);
    if (n) return n.codeComponentIdentifier;
  }
  return t;
}
function Yb(e, t, o) {
  if (o.type === "nodePropertyControlReference") {
    if (!Qc(o.controlKey)) return null;
    let a = Zc(o.controlKey);
    return (
      V(
        a && rp(a.type, o.expectedType),
        () => `incompatible node property control: ${o.controlKey} ${o.expectedType}`
      ),
      a
    );
  }
  let n = Xb(e, o.entityIdentifier),
    r = t.componentForIdentifier(n);
  if (!r?.properties || (r.type !== "component" && r.type !== "data")) return null;
  let i = r.properties[o.controlKey];
  return !i || !rp(i.type, o.expectedType) ? null : i;
}
function Jb(e, t) {
  let o = X(e, t);
  return {
    type: e.type,
    kind: e.kind,
    moduleIdentifier: e.moduleIdentifier,
    title: I(e),
    description: e.description,
    defaultValue: o ? void 0 : e.initialValue,
    optional: o ? !0 : void 0,
  };
}
function Zb(e, t, o, n) {
  let r = Yb(e, t, o);
  if (!r) return null;
  let i = o.type === "controlReference" && X(o, n);
  switch (o.expectedType) {
    case "enum":
    case "segmentedenum": {
      if (r.type === "sharedtype") {
        if (Ii(r)) return null;
        let s = {
          type: "sharedtype",
          kind: r.kind,
          moduleIdentifier: r.moduleIdentifier,
          title: I(o),
          defaultValue: i || !f(o.initialValue) ? void 0 : o.initialValue,
          description: o.description,
          optional: i ? !0 : void 0,
        };
        return (
          o.type === "controlReference" &&
            po(s, { dataIdentifier: o.entityIdentifier, enumFieldKey: o.controlKey }),
          s
        );
      }
      if (r.type !== "enum") return null;
      let a = {
        type: "enum",
        title: I(o),
        options: r.options,
        optionTitles: r.optionTitles,
        displaySegmentedControl: r.displaySegmentedControl,
        defaultValue: i ? void 0 : ce(o.expectedType, o.initialValue),
        optionIcons: r.optionIcons,
        description: o.description,
        optional: i ? !0 : void 0,
      };
      if (o.type === "controlReference") {
        let s = Qb(e, t, o, r.options);
        s && no(a, s);
      }
      return a;
    }
    case "file":
      return r.type !== "file"
        ? null
        : {
            type: "file",
            title: I(o),
            allowedFileTypes: r.allowedFileTypes,
            description: o.description,
            __defaultAssetReference: f(o.initialValue) ? o.initialValue : void 0,
          };
    default:
      throw Error("Unsupported control reference type");
  }
}
function Qb(e, t, o, n) {
  if (!Ce(o.entityIdentifier)) return null;
  let i = Hs(e, o.entityIdentifier)?.getPropertyControls(e, t)[o.controlKey];
  if (i?.type !== "enum") return null;
  let a = nd(i);
  return a ? n.map((s) => a[i.options.indexOf(s)]) : null;
}
function eC(e, t) {
  return {
    type: "string",
    title: I(t),
    description: t.description,
    preventLocalization: e.root.translatePagePaths === "no",
  };
}
var tC = { string: !0, richtext: !0 };
function QO(e) {
  return e.type in tC;
}
function la(e, t, o, n) {
  switch (o.type) {
    case "array":
      return mb(e, t, o, n);
    case "object":
      return yb(e, t, o, n);
    case "boolean":
      return Cb(o, n);
    case "number":
      return at(o, n);
    case "motionvalue":
      return vc(o, I(o));
    case "dimension":
      return Vb(o, n);
    case "color":
      return Tb(o);
    case "string":
      return Sb(o, n);
    case "richtext":
      return Nb(o);
    case "image":
      return Rb(o);
    case "eventhandler":
      return vb(e, t, o, n);
    case "link":
      return Ub(o);
    case "linkrelvalues":
      return Kb(o);
    case "date":
      return $b(o, n);
    case "enum":
      return qb(o, n);
    case "file":
      return Pb(o);
    case "ref":
      return { type: o.type, title: I(o), description: o.description };
    case "scrollsectionref":
      return wb(o);
    case "customcursor":
      return Lb(o);
    case "cursor":
      return Mb(o);
    case "transition":
      return Ab(o);
    case "border":
      return Bb(o);
    case "location":
      return Eb(o);
    case "boxshadow":
      return Fb(o);
    case "gap":
      return Ob(o);
    case "padding":
      return Wb(o);
    case "borderradius":
      return zb(o);
    case "collectionreference":
      return Hb(o, n);
    case "multicollectionreference":
      return Gb(o, n);
    case "trackingid":
      return _b(o);
    case "vectorsetitem":
      return jb(o);
    case "sharedtype":
      return Jb(o, n);
    case "nodePropertyControlReference":
    case "controlReference":
      return Zb(e, t, o, n);
    case "slug":
      return eC(e, o);
    default:
      z(o);
  }
}
function eW(e) {
  switch (e) {
    case "motionvalue":
      return "Motion Value";
    case "array":
      return "Array";
    case "object":
      return "Object";
    case "boolean":
      return "Featured";
    case "color":
      return "Tint";
    case "image":
      return "Image";
    case "number":
      return "Count";
    case "dimension":
      return "Size";
    case "string":
      return "Name";
    case "richtext":
      return "Content";
    case "link":
      return "Link";
    case "linkrelvalues":
      return "Link Rel";
    case "date":
      return "Date";
    case "sharedtype":
    case "enum":
      return "Option";
    case "file":
      return "File";
    case "gap":
      return "Gap";
    case "padding":
      return "Padding";
    case "borderradius":
      return "Radius";
    case "collectionreference":
      return "Reference";
    case "location":
      return "Location";
    case "multicollectionreference":
      return "Multi-Reference";
    case "trackingid":
      return "Tracking";
    case "vectorsetitem":
      return "Icon";
    case "eventhandler":
      return "Click";
    case "ref":
      return "Ref";
    case "scrollsectionref":
      return "Scroll Section";
    case "customcursor":
    case "cursor":
      return "Cursor";
    case "transition":
      return "Transition";
    case "border":
      return "Border";
    case "boxshadow":
      return "Shadow";
    case "nodePropertyControlReference":
    case "controlReference":
      return "Control Reference";
    case "slug":
      return "Slug";
  }
}
function tW(e) {
  return e ? bt(e) || Ct(e) || ks(e) || Fe(e) : !1;
}
var j = class extends Map {};
var sp = "carousel_source_identifier",
  ir = "carousel_provider_id",
  D = {
    activeItemIndex: "carousel_active_item_index",
    totalItems: "carousel_total_items",
    hasNext: "carousel_has_next",
    hasPrevious: "carousel_has_previous",
    dots: "carousel_dots",
    nextPage: "carouselNextPage",
    previousPage: "carouselPreviousPage",
    goToPage: "carouselGoToPage",
  },
  da = "page",
  ar = {
    id: D.activeItemIndex,
    name: "Active Index",
    type: "number",
    initialValue: 1,
    options: { min: 1, step: 1 },
  },
  sr = {
    id: D.totalItems,
    name: "Total Items",
    type: "number",
    initialValue: 0,
    options: { min: 0, step: 1 },
  },
  fo = { id: D.hasNext, name: "Has Next", type: "boolean", initialValue: !1 },
  mo = { id: D.hasPrevious, name: "Has Previous", type: "boolean", initialValue: !1 },
  lr = { id: D.dots, name: "Pagination", type: "array", initialValue: [], itemVariables: [] },
  ur = { id: D.nextPage, name: "Next", type: "eventhandler", initialValue: void 0 },
  dr = { id: D.previousPage, name: "Previous", type: "eventhandler", initialValue: void 0 },
  oC = { id: da, name: "Page", type: "number", initialValue: 1, options: { min: 1, step: 1 } },
  cr = { id: D.goToPage, name: "Go to", type: "eventhandler", initialValue: void 0, payload: [oC] },
  ua = {
    [D.activeItemIndex]: ar,
    [D.totalItems]: sr,
    [D.hasNext]: fo,
    [D.hasPrevious]: mo,
    [D.dots]: lr,
    [D.nextPage]: ur,
    [D.previousPage]: dr,
    [D.goToPage]: cr,
  };
function iW(e) {
  if (e in ua) return ua[e];
}
function aW(e) {
  return e in ua;
}
var nC = "$control__";
function lp(e) {
  return `${nC}${e}`;
}
var up = w(Bp(), 1),
  st = "previousItemId";
function fW(e) {
  return pr(st, "Previous", e.instanceIdentifier);
}
function mW({ name: e, dataIdentifier: t }) {
  return [
    {
      id: "id",
      name: e ? (0, up.singular)(e) : "Unknown",
      type: "collectionreference",
      dataIdentifier: t,
      initialValue: void 0,
      exposeInProps: !0,
    },
    aC(),
    lC(),
    pr(st, "Previous", t),
    pr(lt, "Next", t),
  ];
}
function pr(e, t, o) {
  return {
    type: "collectionreference",
    name: t,
    id: e,
    dataIdentifier: o,
    initialValue: void 0,
    exposeInProps: !0,
  };
}
var lt = "nextItemId";
function yW(e) {
  return pr(lt, "Next", e.instanceIdentifier);
}
function hW(e) {
  return e === st || e === lt;
}
var iC = "createdAt";
function aC() {
  return { type: "date", name: "Created", id: iC, initialValue: void 0, exposeInProps: !0 };
}
var sC = "updatedAt";
function lC() {
  return { type: "date", name: "Updated", id: sC, initialValue: void 0, exposeInProps: !0 };
}
function dp(e, t, o) {
  let n = e.get(t);
  if (n !== void 0) return n;
  let r = o();
  return (e.set(t, r), r);
}
var SW = { hooks: void 0 },
  uC = "hooks";
function dC(e) {
  return !!(e && uC in e);
}
function ho(e) {
  return dC(e) && e.hasHooks();
}
var cC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
function pC(e) {
  return { id: Po(cC, 1) + vl(7), identifier: e };
}
function go(e, t) {
  return e?.find((o) => o.id === t);
}
function cp(e, t) {
  return e?.find((o) => o.identifier === t);
}
function NW(e, t) {
  let o = new Set();
  for (let n of e) {
    if (!ho(n)) continue;
    let r = cp(n.hooks, t);
    r && o.add(r.id);
  }
  return [...o];
}
function RW(e, t) {
  return e && cp(e, t) ? e : [...(e ?? []), pC(t)];
}
function fC(e, t) {
  let o = e?.filter((n) => n.id !== t);
  return o && o.length > 0 ? o : void 0;
}
function PW(e, t) {
  let o = fC(e.hooks, t),
    n = { hooks: o };
  for (let r in e.getRawControlProps()) mC(r, o) && (n[lp(r)] = void 0);
  e.set(n);
}
function vW(e, t) {
  let o = ca(e)?.hookId;
  return o !== void 0 && go(t, o) !== void 0;
}
function mC(e, t) {
  let o = ca(e)?.hookId;
  return o !== void 0 && !go(t, o);
}
var yo = "hook:";
function yC(e, t) {
  return `${yo}${e}:${t}`;
}
function ca(e) {
  if (!e.startsWith(yo)) return;
  let t = e.indexOf(":", yo.length);
  if (!(t <= yo.length)) return { hookId: e.slice(yo.length, t), inputKey: e.slice(t + 1) };
}
function kW(e, t) {
  return e.cache.getHookCache().getInputControls(e.hooks, t);
}
function IW(e, t) {
  let o = {};
  for (let [n, r] of e.entries()) {
    let i = t(r, n);
    for (let a in i) {
      let s = i[a];
      s && (o[yC(r.id, a)] = s);
    }
  }
  return o;
}
function DW(e) {
  let t = new Map();
  for (let o in e) {
    let n = ca(o);
    n && (dp(t, n.hookId, () => ({}))[n.inputKey] = e[o]);
  }
  return t;
}
var ut = ".";
function WW(e, t, o) {
  return e === st || e === lt ? o.length === 0 : !o.includes(t);
}
function hC(e, t) {
  return e === t || gC(e, t);
}
function gC(e, t) {
  return e.endsWith(t) && e[e.length - t.length - 1] === ut;
}
function pp(e, t) {
  return e.startsWith(t) && e[t.length] === ut;
}
function zW(e) {
  return pp(e, st) || pp(e, lt);
}
function Ot(e) {
  return e.includes(ut);
}
function HW(e) {
  return Ot(e.id);
}
function fr(e, t) {
  return e ? e + ut + t : t;
}
function GW(e) {
  let t = e.lastIndexOf(ut);
  if (!(t < 0)) return e.slice(0, t);
}
function _W(e, t, o) {
  let n = fr(e, t);
  return Xa(n, o);
}
function xC(e) {
  return e === "id";
}
function jW(e) {
  return hC(e, "id");
}
function UW(e) {
  let t = Object.entries(e.properties);
  for (let [o, n] of t)
    if (!xC(o) && (n?.type === "collectionreference" || n?.type === "multicollectionreference"))
      return !0;
  return !1;
}
function bC(e) {
  return e.split(ut);
}
function CC(e) {
  return e.join(ut);
}
function KW(e) {
  if (Zl(e) && W(e.fillImage) && Ot(e.fillImage.id)) return e.fillImage;
  if (Tt(e)) {
    if (Ya(e.textContent) && Ot(e.textContent.startValue.id)) return e.textContent.startValue;
    if (W(e.htmlContent) && Ot(e.htmlContent.id)) return e.htmlContent;
    if (W(e.textContent) && Ot(e.textContent.id)) return e.textContent;
  }
}
function $W(e, t, o, n) {
  if (!Ot(t)) return { collectionItemNode: o, collectionNode: n, variableId: t };
  let r = pa(e, t, o, n);
  if (r.length === 0) return;
  let i;
  r.length === 1 ? (i = r[0]) : r.length > 1 && (i = r[r.length - 2]);
  let { collectionItemNode: a, variableId: s } = i ?? {};
  if (!a || !s) return;
  let l = e.getNodeWithTrait(a.parentid, Mo);
  if (l) return { collectionItemNode: a, collectionNode: l, variableId: s };
}
function qW(e, t, o, n) {
  return pa(e, t, o, n).at(-1);
}
function pa(e, t, o, n) {
  let r = bC(t),
    i = r[0] === lt,
    a = r[0] === st;
  if (i || a) {
    let u = i ? 1 : -1,
      d = n.getSortedChildren("public-only", "group-drafts"),
      p = d.findIndex((h) => h.id === o.id);
    if (p === -1) return [];
    let c = d[p + u];
    return c ? pa(e, CC(r.slice(1)), c, n) : [];
  }
  let s = [{ collectionItemNode: o, variableId: r[0] }],
    l = o;
  for (let u = 0; u < r.length; u++) {
    let d = r[u];
    if (!d) break;
    let p = l.getControlProp(d);
    if (p?.type !== "collectionreference") break;
    V(!W(p.value), "Collections don't support variables");
    let c = e.getNodeWithTrait(p.value, ws);
    if (!c) break;
    l = c;
    let h = r[u + 1];
    if (!h) break;
    s.push({ collectionItemNode: l, variableId: h });
  }
  return s;
}
function TC(e) {
  return e.title
    ? e.title
    : ve(e.name.replace(new RegExp("^use(?=\\p{Uppercase_Letter})", "u"), ""));
}
function nz(e) {
  let t = e?.annotations?.framerRole?.trim();
  if (t) return t;
}
function rz(e) {
  return e.replace(/^\.\/(.*)\.(?:tsx|ts|js)$/u, "$1");
}
function iz(e) {
  let t = new j();
  for (let o in e) {
    let n = e[o];
    if (n && (t.set(o, n), n.type === "object"))
      for (let r in n.controls) {
        let i = n.controls[r];
        i && t.set(fr(o, r), { ...i, title: i.title ?? So(r) });
      }
  }
  return t;
}
function az(e, t) {
  let o = new j();
  for (let n in e) {
    let r = e[n];
    if (!r) continue;
    let i = "defaultValue" in r ? r.defaultValue : void 0,
      a = t ? t[n] : i;
    if ((o.set(n, a), r.type === "object"))
      for (let s in r.controls) {
        let l = r.controls[s];
        if (!l) continue;
        let u = "defaultValue" in l ? l.defaultValue : void 0,
          d = S(a) ? a[s] : void 0;
        o.set(fr(n, s), t ? d : (d ?? u));
      }
  }
  return o;
}
var fa = "_hook";
function fp(e, t) {
  return `${e}_${t}${fa}`;
}
function VC(e) {
  return !!e?.endsWith(fa);
}
function mr(e) {
  if (!e || !VC(e)) return;
  let t = e.slice(0, -fa.length),
    o = t.lastIndexOf("_");
  if (!(o <= 0)) return { nodeId: t.slice(0, o), hookId: t.slice(o + 1) };
}
function sz(e) {
  return mr(e)?.nodeId;
}
function lz(e, t) {
  let o = mr(e);
  if (!o) return;
  let n = t.get(o.nodeId);
  if (n) return fp(n, o.hookId);
}
function SC(e, t) {
  if (e.getPrimaryId() === t) return e;
  for (let o of e.ancestors()) if (o.getPrimaryId() === t) return o;
}
function mp(e, t) {
  let o = mr(t);
  if (!o) return;
  let n = SC(e, o.nodeId);
  if (!ho(n)) return;
  let r = go(n.hooks, o.hookId);
  if (r) return { provider: n, hook: r };
}
function uz(e, t) {
  return mp(e, t)?.hook.identifier;
}
function dz(e, t, o, n) {
  if (!t) return;
  let r = mp(e, t);
  if (!r) return;
  let i = r.provider.cache.getHookCache().getMaps(r.hook, o);
  if (!i) return;
  let a = n?.get(t);
  return a ? { ...i, valueMap: a } : i;
}
function yp(e, t, o) {
  if (!ho(e)) return [];
  let n = [];
  for (let r of e.hooks) {
    let i = e.cache.getHookCache().getMaps(r, t);
    if (!i) continue;
    let a = fp(e.getPrimaryId(), r.id),
      s = o?.get(a) ?? i.valueMap;
    n.push({
      providerId: a,
      sourceIdentifier: r.identifier,
      variableMap: i.variableMap,
      controlMap: i.controlMap,
      valueMap: s,
    });
  }
  return n;
}
function cz(e, t, o) {
  let n = mr(o);
  if (!n) return;
  let r = e.get(n.nodeId);
  if (!ho(r)) return;
  let i = go(r.hooks, n.hookId);
  if (!i) return;
  let a = t.hookForIdentifier(i.identifier);
  if (a) return TC(a);
}
function hp(e) {
  let t = el(e);
  if (t) return t.intrinsicSize;
  let o = e.split("?")[1];
  if (!o) return;
  let n = new URLSearchParams(o),
    r = parseInt(n.get("width") ?? "", 10),
    i = parseInt(n.get("height") ?? "", 10);
  if (!(!P(r) || !P(i))) return { width: r, height: i };
}
var NC = "type",
  RC = "webPageId";
function gp(e, t) {
  return e.type !== "link" || !S(t) || NC in t ? !1 : RC in t;
}
function PC(e, t) {
  let o = t;
  for (; Kt(o);) {
    if (o.dataIdentifier) return o.dataIdentifier;
    o = e.getParent(o.id);
  }
}
function vC(e, t) {
  if (t.unresolvedPathSlugs)
    for (let o in t.unresolvedPathSlugs) {
      let n = t.unresolvedPathSlugs[o];
      if (!S(n)) continue;
      let r = n.collectionItemId;
      if (!f(r)) continue;
      let i = Nl(e, t.webPageId);
      if (!i) return;
      let a = PC(e, i);
      if (!a) return;
      let s = { identifier: a, collectionItemId: r, key: o, value: "" };
      return { [o]: s };
    }
}
function xp(e, t) {
  return { type: "webPage", webPageId: t.webPageId, pathVariables: vC(e, t) };
}
function yr(e, t, o) {
  if (gp(t, o)) return xp(e, o);
  let n = ce(t.type, o);
  if (t.type === "array") {
    if (!_(n)) return n;
    let r = t.control;
    return r ? n.map((i) => yr(e, r, i)) : n;
  }
  if (t.type === "object") {
    if (!S(n)) return n;
    let r = {};
    for (let i in n) {
      let a = t.controls[i];
      ((r[i] = n[i]), a && (r[i] = yr(e, a, n[i])));
    }
    return r;
  }
  if (t.type === "responsiveimage" && Kn(n)) {
    let r = hp(n.src);
    return r ? { ...n, pixelWidth: r.width, pixelHeight: r.height } : n;
  }
  return n;
}
var hr = class {
  constructor(t, o, n) {
    this.tree = t;
    this.controlMap = o;
    this.data = n;
  }
  tree;
  controlMap;
  data;
  cache = new Map();
  has(t) {
    return this.controlMap.has(t);
  }
  get(t) {
    if (this.cache.has(t)) return this.cache.get(t);
    let o = this.controlMap.get(t);
    if (!o) return;
    let n = this.data?.[t],
      r = yr(this.tree, o, n);
    return (this.cache.set(t, r), r);
  }
  *[Symbol.iterator]() {
    for (let [t] of this.controlMap) {
      let o = this.get(t);
      yield [t, o];
    }
  }
};
var Ue = class {
  constructor(t, o) {
    this.leftMap = t;
    this.rightMap = o;
  }
  leftMap;
  rightMap;
  has(t) {
    return !!(this.rightMap.has(t) || this.leftMap.has(t));
  }
  get(t) {
    if (this.rightMap.has(t)) return this.rightMap.get(t);
    if (this.leftMap.has(t)) return this.leftMap.get(t);
  }
  *[Symbol.iterator]() {
    for (let t of this.leftMap) {
      let o = t[0];
      this.rightMap.has(o) || (yield t);
    }
    yield* this.rightMap;
  }
};
var xo = "repeater_item_index",
  me = "repeater_item_count";
function Fz(e, t, o, n, r) {
  let i = new hr(e, t, o);
  return new ma(i, n, r);
}
var ya = {
    id: xo,
    name: "Item Index",
    type: "number",
    initialValue: 1,
    options: { min: 1, step: 1 },
  },
  kC = at(ya, "WebPage"),
  gr = {
    id: me,
    name: "Visible Items",
    type: "number",
    initialValue: 0,
    options: { min: 0, step: 1 },
  },
  Oz = [ya, gr],
  ha = at(gr, "WebPage");
function Wz(e) {
  return e === xo || e === me;
}
function zz(e) {
  return e === me;
}
var bp = class extends Ue {
    constructor(t) {
      let o = new j();
      (o.set(me, gr), super(t, o));
    }
  },
  Cp = class extends Ue {
    constructor(t, o) {
      let n = new j();
      (n.set(me, o), super(t, n));
    }
  },
  Tp = class extends Ue {
    constructor(t) {
      let o = new j();
      (o.set(me, ha), super(t, o));
    }
  },
  Vp = class extends Ue {
    constructor(t) {
      let o = new j();
      (o.set(xo, ya), o.set(me, gr), super(t, o));
    }
  },
  ma = class extends Ue {
    constructor(t, o, n) {
      let r = new j();
      (r.set(xo, o + 1), r.set(me, n), super(t, r));
    }
  },
  Sp = class extends Ue {
    constructor(t) {
      let o = new j();
      (o.set(xo, kC), o.set(me, ha), super(t, o));
    }
  };
function Hz(e, t, o, n) {
  let r = new Map(e),
    i = new Map(t),
    a = new j(),
    s = new j();
  return (
    a.set(me, ha),
    s.set(me, n),
    r.set(o, a),
    i.set(o, s),
    { nonRepeatedChildCombinedControlMap: r, nonRepeatedChildCombinedValueMap: i }
  );
}
function e1(e) {
  let t = e;
  for (let o of e.ancestors()) {
    if (Ri(o)) return Pi(t);
    t = o;
  }
  return !1;
}
var IC = at(ar, "WebPage"),
  DC = at(sr, "WebPage"),
  wC = { type: "boolean", title: fo.name, defaultValue: fo.initialValue },
  LC = { type: "boolean", title: mo.name, defaultValue: mo.initialValue },
  MC = { type: "array", title: lr.name, control: { type: "object", controls: {} } },
  AC = { type: "number", title: "Page", defaultValue: 1, min: 1, step: 1, displayStepper: !0 },
  EC = { type: "eventhandler", title: ur.name },
  BC = { type: "eventhandler", title: dr.name },
  FC = { type: "eventhandler", title: cr.name, payload: { [da]: AC } },
  OC = zC(),
  WC = HC();
function zC() {
  let e = new j();
  return (
    e.set(D.activeItemIndex, ar),
    e.set(D.totalItems, sr),
    e.set(D.hasNext, fo),
    e.set(D.hasPrevious, mo),
    e.set(D.dots, lr),
    e.set(D.nextPage, ur),
    e.set(D.previousPage, dr),
    e.set(D.goToPage, cr),
    e
  );
}
function HC() {
  let e = new j();
  return (
    e.set(D.activeItemIndex, IC),
    e.set(D.totalItems, DC),
    e.set(D.hasNext, wC),
    e.set(D.hasPrevious, LC),
    e.set(D.dots, MC),
    e.set(D.nextPage, EC),
    e.set(D.previousPage, BC),
    e.set(D.goToPage, FC),
    e
  );
}
function GC(e) {
  return Array.from({ length: e }, (t, o) => ({ id: String(o + 1) }));
}
function _C(e) {
  let t = new j();
  return (
    t.set(D.activeItemIndex, 1),
    t.set(D.totalItems, e),
    t.set(D.hasNext, e > 1),
    t.set(D.hasPrevious, !1),
    t.set(D.dots, GC(e)),
    t
  );
}
function jC() {
  return OC;
}
function UC() {
  return WC;
}
function KC(e, t) {
  let o = t?.get(me),
    n = P(o) ? e.tree() : void 0,
    r = 0;
  for (let i of Es(e))
    if (!(oo(i) && i.position !== void 0)) {
      if (P(o) && n && Mt(n, i)) {
        r += o;
        continue;
      }
      r++;
    }
  return r;
}
function t1(e, t) {
  let o = e.cache.carouselAncestorId;
  if (!o) return;
  let n = e.tree();
  if (!n) return;
  let r = n.get(o);
  if (r) return Np(e, r, t);
}
function Np(e, t, o) {
  let n = KC(t, o?.get(t.getPrimaryId())),
    r = e.cache.carouselValueMap;
  if (r?.itemCount === n) return r.valueMap;
  let i = _C(n);
  return ((e.cache.carouselValueMap = { itemCount: n, valueMap: i }), i);
}
function Rp(e, t) {
  if (!oo(e) || e.position === void 0) return;
  let o = e.tree()?.get(e.parentid);
  if (!(!o || !Ri(o)))
    return {
      providerId: ir,
      sourceIdentifier: sp,
      variableMap: jC(),
      controlMap: UC(),
      valueMap: Np(e, o, t),
    };
}
var $C = "getProvidedVariableMap";
function n1(e) {
  return !!e && $C in e;
}
function ga(e) {
  return e.root.getDefaultLocaleName("Default locale");
}
function Pp(e, t) {
  return !t || !e ? "ltr" : zo(e.code);
}
var xa = "global_locale",
  vp = "global_layout_direction",
  xr = "locale_provider_id",
  kp = "locale_source_identifier",
  qC = "Left to Right",
  XC = "Right to Left";
function g1(e) {
  return e.id === xa;
}
function x1(e) {
  return Fe(e) || bt(e) || Ct(e);
}
var ba = (() => {
    let e, t, o;
    return (n) => {
      let r = n.root.locales;
      if (!r || r.length === 0) return null;
      let i = ga(n);
      return (
        (o && i === e && r === t) ||
          ((e = i),
          (t = r),
          (o = {
            id: xa,
            type: "enum",
            name: "Locale",
            initialValue: void 0,
            cases: [{ id: St, name: ga(n) }, ...r.map((a) => ({ id: a.id, name: a.name }))],
          })),
        o
      );
    };
  })(),
  YC = {
    id: vp,
    type: "enum",
    name: "Layout Direction",
    initialValue: void 0,
    cases: [
      { id: "ltr", name: qC },
      { id: "rtl", name: XC },
    ],
  };
function Ca(e) {
  let t = e.root.locales;
  return !t || t.length === 0 ? null : YC;
}
var b1 = Oe((e) => (e ? Ip(e) : null)),
  JC = Oe((e, t) => {
    if (!e && !t) return;
    let o = new j();
    return (e && o.set(e.id, e), t && o.set(t.id, t), o);
  });
function C1(e) {
  let t = ba(e),
    o = Ca(e);
  return JC(t, o);
}
function Ip(e) {
  let t = [],
    o = [];
  for (let r of e.cases) (t.push(r.id), o.push(r.name));
  let n = { type: "enum", title: "Locale", options: t, optionTitles: o };
  return (po(n, { dataIdentifier: kp, enumFieldKey: xa }), n);
}
function ZC(e) {
  let t = [],
    o = [];
  for (let r of e.cases) (t.push(r.id), o.push(r.name));
  let n = { type: "enum", title: "Layout Direction", options: t, optionTitles: o };
  return (po(n, { dataIdentifier: kp, enumFieldKey: vp }), n);
}
var QC = Oe((e, t) => {
  if (!e && !t) return;
  let o = new j();
  return (e && o.set(e.id, Ip(e)), t && o.set(t.id, ZC(t)), o);
});
function eT(e) {
  let t = ba(e),
    o = Ca(e);
  return QC(t, o);
}
var tT = Oe((e) => {
  if (!e) return;
  let t = new Map();
  return (t.set(xr, e), t);
});
function T1(e) {
  let t = eT(e);
  return tT(t);
}
var oT = Oe((e, t, o, n) => {
  if (!e && !t) return;
  let r = new j();
  (e && r.set(e.id, o?.id ?? St), t && r.set(t.id, Pp(o, n)));
  let i = new Map();
  return (i.set(xr, r), i);
});
function V1(e, t) {
  let o = ba(e),
    n = Ca(e);
  return oT(o, n, t, e.root.adaptLayoutToTextDirection);
}
var Dp = "default",
  bo = class {
    has(t) {
      return !1;
    }
    get(t) {}
    *[Symbol.iterator]() {}
  },
  N1 = new bo(),
  R1 = new bo(),
  P1 = new bo();
var nT = vo();
function A1(e, t, o) {
  let n = [],
    r = Rp(e, t);
  r && n.push(r);
  for (let i of yp(e, o, t)) n.push(i);
  return n.length > 0 ? n : nT;
}
function E1(e) {
  return e === xr || e === ir;
}
function B1(e, t, o, n, r) {
  if (!t && o.length === 0) return e;
  let i;
  e
    ? ((i = new Map(e)), t && i.set(r, t))
    : t
      ? (i = new Map([
          [r, t],
          [Dp, t],
        ]))
      : (i = new Map());
  for (let a of o) i.set(a.providerId, n(a));
  return i;
}
function F1(e) {
  return e.map(rT);
}
function O1(e) {
  return e.map(iT);
}
function rT(e) {
  return e.valueMap;
}
function iT(e) {
  return e.controlMap;
}
function W1(e, t) {
  if (t.length === 0) return e;
  let o = new Map(e ?? []);
  for (let n of t) o.set(n.providerId, n.valueMap);
  return o;
}
export {
  _t as a,
  sT as b,
  Sr as c,
  ls as d,
  ke as e,
  cs as f,
  ko as g,
  oe as h,
  Ie as i,
  us as j,
  et as k,
  N as l,
  R as m,
  vT as n,
  de as o,
  Io as p,
  Do as q,
  ET as r,
  Lo as s,
  xt as t,
  BT as u,
  Rr as v,
  jt as w,
  Pr as x,
  vt as y,
  ai as z,
  Zm as A,
  Ql as B,
  ey as C,
  eu as D,
  ty as E,
  ou as F,
  si as G,
  vu as H,
  ui as I,
  nu as J,
  di as K,
  We as L,
  qr as M,
  Ml as N,
  Xt as O,
  $o as P,
  XR as Q,
  b as R,
  ru as S,
  iu as T,
  en as U,
  tt as V,
  my as W,
  tn as X,
  on as Y,
  wu as Z,
  yy as _,
  Fv as $,
  au as aa,
  du as ba,
  Gv as ca,
  pu as da,
  nn as ea,
  fi as fa,
  ek as ga,
  Nu as ha,
  Pu as ia,
  ku as ja,
  Iu as ka,
  hs as la,
  WT as ma,
  KT as na,
  Cs as oa,
  qp as pa,
  xy as qa,
  yu as ra,
  Ly as sa,
  Du as ta,
  hu as ua,
  wt as va,
  sk as wa,
  lk as xa,
  pn as ya,
  sn as za,
  Qt as Aa,
  hi as Ba,
  hk as Ca,
  gk as Da,
  bu as Ea,
  Su as Fa,
  kk as Ga,
  Fy as Ha,
  Ou as Ia,
  Ss as Ja,
  Ir as Ka,
  Xp as La,
  Dr as Ma,
  Rs as Na,
  QT as Oa,
  eV as Pa,
  tV as Qa,
  oV as Ra,
  v as Sa,
  aV as Ta,
  sV as Ua,
  lV as Va,
  uV as Wa,
  wr as Xa,
  Ps as Ya,
  vs as Za,
  dV as _a,
  Lr as $a,
  Yp as ab,
  De as bb,
  bt as cb,
  Ct as db,
  ks as eb,
  Fe as fb,
  cV as gb,
  Is as hb,
  pV as ib,
  fV as jb,
  Tt as kb,
  Jp as lb,
  mV as mb,
  yV as nb,
  Ds as ob,
  Mo as pb,
  ws as qb,
  hV as rb,
  gV as sb,
  Ao as tb,
  Zp as ub,
  Qp as vb,
  ef as wb,
  tf as xb,
  of as yb,
  nf as zb,
  rf as Ab,
  xV as Bb,
  bV as Cb,
  CV as Db,
  TV as Eb,
  VV as Fb,
  SV as Gb,
  NV as Hb,
  RV as Ib,
  PV as Jb,
  vV as Kb,
  kV as Lb,
  Ls as Mb,
  IV as Nb,
  DV as Ob,
  wV as Pb,
  af as Qb,
  LV as Rb,
  MV as Sb,
  AV as Tb,
  EV as Ub,
  Mr as Vb,
  BV as Wb,
  FV as Xb,
  OV as Yb,
  Ms as Zb,
  WV as _b,
  zV as $b,
  HV as ac,
  GV as bc,
  _V as cc,
  jV as dc,
  Kt as ec,
  UV as fc,
  As as gc,
  Eo as hc,
  KV as ic,
  $V as jc,
  qV as kc,
  XV as lc,
  YV as mc,
  JV as nc,
  ZV as oc,
  QV as pc,
  eS as qc,
  tS as rc,
  sf as sc,
  oS as tc,
  nS as uc,
  rS as vc,
  zI as wc,
  Wu as xc,
  Lt as yc,
  Uy as zc,
  HI as Ac,
  Hu as Bc,
  Gu as Cc,
  UI as Dc,
  Ky as Ec,
  KI as Fc,
  $I as Gc,
  _u as Hc,
  qI as Ic,
  $y as Jc,
  Mt as Kc,
  XI as Lc,
  YI as Mc,
  JI as Nc,
  ZI as Oc,
  QI as Pc,
  rD as Qc,
  iD as Rc,
  aD as Sc,
  eh as Tc,
  th as Uc,
  sD as Vc,
  Uu as Wc,
  Ku as Xc,
  $u as Yc,
  nt as Zc,
  lD as _c,
  nh as $c,
  uD as ad,
  Xu as bd,
  dD as cd,
  rh as dd,
  cD as ed,
  pD as fd,
  ih as gd,
  mn as hd,
  Yu as id,
  fD as jd,
  yn as kd,
  Ni as ld,
  hn as md,
  lh as nd,
  gn as od,
  Zu as pd,
  Qu as qd,
  mD as rd,
  yD as sd,
  ch as td,
  xD as ud,
  bD as vd,
  oo as wd,
  ND as xd,
  RD as yd,
  PD as zd,
  yh as Ad,
  Ri as Bd,
  Pi as Cd,
  gh as Dd,
  vD as Ed,
  Ar as Fd,
  Er as Gd,
  Bo as Hd,
  dS as Id,
  uf as Jd,
  Es as Kd,
  nd as Ld,
  ed as Md,
  td as Nd,
  ED as Od,
  rd as Pd,
  bh as Qd,
  BD as Rd,
  jD as Sd,
  Ii as Td,
  UD as Ud,
  sd as Vd,
  Ch as Wd,
  KD as Xd,
  $D as Yd,
  Th as Zd,
  vc as _d,
  Jt as $d,
  Xo as ae,
  ql as be,
  ri as ce,
  uP as de,
  dP as ee,
  ld as fe,
  JD as ge,
  ZD as he,
  dd as ie,
  rw as je,
  io as ke,
  iw as le,
  Ze as me,
  cd as ne,
  aw as oe,
  sw as pe,
  lw as qe,
  uw as re,
  In as se,
  Rh as te,
  xn as ue,
  mw as ve,
  bn as we,
  yw as xe,
  hw as ye,
  LE as ze,
  qi as Ae,
  ME as Be,
  zE as Ce,
  HE as De,
  Ic as Ee,
  fd as Fe,
  md as Ge,
  Tw as He,
  _e as Ie,
  Pw as Je,
  Xi as Ke,
  jE as Le,
  Di as Me,
  Iw as Ne,
  Ew as Oe,
  rt as Pe,
  Bw as Qe,
  _w as Re,
  jw as Se,
  Uw as Te,
  Kw as Ue,
  Oh as Ve,
  Hh as We,
  wi as Xe,
  xe as Ye,
  Sn as Ze,
  iL as _e,
  eg as $e,
  cL as af,
  cg as bf,
  pL as cf,
  Ad as df,
  wc as ef,
  qE as ff,
  yS as gf,
  hS as hf,
  gS as if,
  xS as jf,
  bS as kf,
  CS as lf,
  TS as mf,
  Oo as nf,
  gL as of,
  Ai as pf,
  Sg as qf,
  xL as rf,
  TL as sf,
  Ed as tf,
  Bs as uf,
  DS as vf,
  Os as wf,
  Ws as xf,
  wS as yf,
  zs as zf,
  LS as Af,
  At as Bf,
  kL as Cf,
  IL as Df,
  Fd as Ef,
  NL as Ff,
  RL as Gf,
  Bd as Hf,
  Od as If,
  GL as Jf,
  QE as Kf,
  eB as Lf,
  tB as Mf,
  Fx as Nf,
  Mc as Of,
  oB as Pf,
  nB as Qf,
  Ac as Rf,
  Ec as Sf,
  Bc as Tf,
  Fc as Uf,
  Oc as Vf,
  zn as Wf,
  Hn as Xf,
  K as Yf,
  Ux as Zf,
  Hc as _f,
  Hs as $f,
  mf as ag,
  po as bg,
  fB as cg,
  KL as dg,
  kn as eg,
  $L as fg,
  eM as gg,
  $d as hg,
  aM as ig,
  qd as jg,
  Xd as kg,
  cM as lg,
  NM as mg,
  Yd as ng,
  Dn as og,
  zg as pg,
  Ln as qg,
  Jd as rg,
  _c as sg,
  yB as tg,
  hB as ug,
  gB as vg,
  jc as wg,
  bB as xg,
  CB as yg,
  TB as zg,
  Uc as Ag,
  SB as Bg,
  NB as Cg,
  RB as Dg,
  Kc as Eg,
  vB as Fg,
  kB as Gg,
  IB as Hg,
  _n as Ig,
  LB as Jg,
  MB as Kg,
  AB as Lg,
  EB as Mg,
  Hg as Ng,
  Mn as Og,
  Fi as Pg,
  ec as Qg,
  vM as Rg,
  kM as Sg,
  IM as Tg,
  DM as Ug,
  wM as Vg,
  An as Wg,
  FM as Xg,
  OM as Yg,
  WM as Zg,
  Ug as _g,
  zM as $g,
  nc as ah,
  En as bh,
  KM as ch,
  $M as dh,
  ic as eh,
  qM as fh,
  XM as gh,
  YM as hh,
  ac as ih,
  JM as jh,
  ZM as kh,
  QM as lh,
  sc as mh,
  e0 as nh,
  t0 as oh,
  Yi as ph,
  OB as qh,
  WB as rh,
  zB as sh,
  HB as th,
  jn as uh,
  jB as vh,
  UB as wh,
  KB as xh,
  $B as yh,
  qB as zh,
  i0 as Ah,
  a0 as Bh,
  Zg as Ch,
  s0 as Dh,
  ex as Eh,
  l0 as Fh,
  u0 as Gh,
  Un as Hh,
  JB as Ih,
  ZB as Jh,
  QB as Kh,
  eF as Lh,
  tF as Mh,
  Ji as Nh,
  nb as Oh,
  Yc as Ph,
  iF as Qh,
  aF as Rh,
  ib as Sh,
  sF as Th,
  lF as Uh,
  kF as Vh,
  Zc as Wh,
  DF as Xh,
  Qc as Yh,
  tx as Zh,
  Wi as _h,
  uc as $h,
  nx as ai,
  rx as bi,
  zi as ci,
  f0 as di,
  m0 as ei,
  Bn as fi,
  g0 as gi,
  _i as hi,
  x0 as ii,
  b0 as ji,
  fc as ki,
  D0 as li,
  it as mi,
  w0 as ni,
  L0 as oi,
  ji as pi,
  Et as qi,
  mc as ri,
  Fn as si,
  M0 as ti,
  A0 as ui,
  E0 as vi,
  Kn as wi,
  On as xi,
  W0 as yi,
  z0 as zi,
  cx as Ai,
  $i as Bi,
  hc as Ci,
  fx as Di,
  gc as Ei,
  q0 as Fi,
  X0 as Gi,
  hx as Hi,
  Y0 as Ii,
  J0 as Ji,
  xc as Ki,
  Z0 as Li,
  Q0 as Mi,
  xx as Ni,
  eA as Oi,
  Bt as Pi,
  rA as Qi,
  bc as Ri,
  iA as Si,
  aA as Ti,
  sA as Ui,
  pA as Vi,
  uo as Wi,
  fA as Xi,
  Tc as Yi,
  Px as Zi,
  kx as _i,
  MA as $i,
  AA as aj,
  EA as bj,
  BA as cj,
  Wn as dj,
  FA as ej,
  OA as fj,
  Sc as gj,
  WA as hj,
  zA as ij,
  HA as jj,
  GA as kj,
  _A as lj,
  jA as mj,
  UA as nj,
  KA as oj,
  $A as pj,
  qA as qj,
  XA as rj,
  YA as sj,
  JA as tj,
  ZA as uj,
  QA as vj,
  eE as wj,
  tE as xj,
  oE as yj,
  nE as zj,
  rE as Aj,
  iE as Bj,
  aE as Cj,
  sE as Dj,
  lE as Ej,
  uE as Fj,
  dE as Gj,
  cE as Hj,
  pE as Ij,
  fE as Jj,
  $n as Kj,
  BF as Lj,
  np as Mj,
  nO as Nj,
  ea as Oj,
  Nc as Pj,
  Rc as Qj,
  ce as Rj,
  _S as Sj,
  Gs as Tj,
  jS as Uj,
  gf as Vj,
  xf as Wj,
  X as Xj,
  Vt as Yj,
  US as Zj,
  KS as _j,
  $S as $j,
  qS as ak,
  bf as bk,
  Cf as ck,
  XS as dk,
  Tf as ek,
  YS as fk,
  JS as gk,
  Vf as hk,
  ZS as ik,
  Nf as jk,
  Fr as kk,
  Pf as lk,
  js as mk,
  QS as nk,
  fO as ok,
  Pc as pk,
  NE as qk,
  UO as rk,
  KO as sk,
  $O as tk,
  qO as uk,
  XO as vk,
  YO as wk,
  JO as xk,
  ZO as yk,
  xb as zk,
  bb as Ak,
  Fb as Bk,
  Xb as Ck,
  Yb as Dk,
  QO as Ek,
  la as Fk,
  eW as Gk,
  tW as Hk,
  j as Ik,
  sp as Jk,
  ir as Kk,
  D as Lk,
  da as Mk,
  oC as Nk,
  iW as Ok,
  aW as Pk,
  Us as Qk,
  If as Rk,
  uN as Sk,
  Qs as Tk,
  dN as Uk,
  cN as Vk,
  el as Wk,
  hp as Xk,
  Hr as Yk,
  HN as Zk,
  GN as _k,
  Uf as $k,
  Gr as al,
  $f as bl,
  _N as cl,
  qf as dl,
  St as el,
  tl as fl,
  fN as gl,
  nl as hl,
  wf as il,
  xN as jl,
  bN as kl,
  al as ll,
  CN as ml,
  TN as nl,
  hl as ol,
  _r as pl,
  gl as ql,
  xl as rl,
  bl as sl,
  jr as tl,
  oR as ul,
  _o as vl,
  nR as wl,
  rR as xl,
  Cl as yl,
  Tl as zl,
  Wf as Al,
  sl as Bl,
  dl as Cl,
  RN as Dl,
  zf as El,
  PN as Fl,
  vN as Gl,
  cl as Hl,
  zo as Il,
  Oe as Jl,
  Wr as Kl,
  EN as Ll,
  BN as Ml,
  FN as Nl,
  Vl as Ol,
  gR as Pl,
  cm as Ql,
  Nl as Rl,
  hr as Sl,
  Ue as Tl,
  xo as Ul,
  me as Vl,
  Fz as Wl,
  Oz as Xl,
  Wz as Yl,
  zz as Zl,
  bp as _l,
  Cp as $l,
  Tp as am,
  Vp as bm,
  ma as cm,
  Sp as dm,
  Hz as em,
  e1 as fm,
  AC as gm,
  UC as hm,
  t1 as im,
  nC as jm,
  lp as km,
  Rl as lm,
  PR as mm,
  vl as nm,
  dp as om,
  SW as pm,
  dC as qm,
  ho as rm,
  pC as sm,
  go as tm,
  cp as um,
  NW as vm,
  RW as wm,
  PW as xm,
  vW as ym,
  mC as zm,
  yC as Am,
  ca as Bm,
  kW as Cm,
  IW as Dm,
  DW as Em,
  Uo as Fm,
  $t as Gm,
  wl as Hm,
  Ll as Im,
  qo as Jm,
  ZR as Km,
  oP as Lm,
  nP as Mm,
  Yt as Nm,
  rP as Om,
  iP as Pm,
  aP as Qm,
  wm as Rm,
  Xl as Sm,
  xP as Tm,
  Yo as Um,
  bP as Vm,
  Mm as Wm,
  TP as Xm,
  VP as Ym,
  Am as Zm,
  Zt as _m,
  vP as $m,
  FP as an,
  OP as bn,
  Pt as cn,
  ii as dn,
  WP as en,
  zP as fn,
  Yl as gn,
  Gm as hn,
  HP as in,
  Jl as jn,
  GP as kn,
  _P as ln,
  jP as mn,
  Zl as nn,
  _m as on,
  UP as pn,
  KP as qn,
  $P as rn,
  qP as sn,
  Um as tn,
  $m as un,
  XP as vn,
  st as wn,
  fW as xn,
  mW as yn,
  lt as zn,
  yW as An,
  hW as Bn,
  iC as Cn,
  aC as Dn,
  sC as En,
  lC as Fn,
  ut as Gn,
  WW as Hn,
  hC as In,
  pp as Jn,
  zW as Kn,
  Ot as Ln,
  HW as Mn,
  fr as Nn,
  GW as On,
  _W as Pn,
  xC as Qn,
  jW as Rn,
  UW as Sn,
  bC as Tn,
  CC as Un,
  KW as Vn,
  $W as Wn,
  qW as Xn,
  TC as Yn,
  nz as Zn,
  rz as _n,
  iz as $n,
  az as ao,
  fp as bo,
  VC as co,
  mr as do,
  sz as eo,
  lz as fo,
  uz as go,
  dz as ho,
  cz as io,
  n1 as jo,
  ga as ko,
  Pp as lo,
  xa as mo,
  vp as no,
  xr as oo,
  kp as po,
  qC as qo,
  XC as ro,
  g1 as so,
  x1 as to,
  ba as uo,
  YC as vo,
  Ca as wo,
  b1 as xo,
  C1 as yo,
  eT as zo,
  T1 as Ao,
  V1 as Bo,
  Dp as Co,
  N1 as Do,
  R1 as Eo,
  P1 as Fo,
  A1 as Go,
  E1 as Ho,
  B1 as Io,
  F1 as Jo,
  O1 as Ko,
  rT as Lo,
  iT as Mo,
  W1 as No,
};
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! Bundled license information:

react-is/cjs/react-is.production.min.js:
  (**
   * @license React
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=https://app.framerstatic.com/chunk-BCFF2FHF.mjs.map
