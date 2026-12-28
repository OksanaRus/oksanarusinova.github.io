import {
  B as Ze,
  C as et,
  D as tt,
  E as he,
  G as rt,
  H as nt,
  I as ot,
  J as it,
  p as Je,
} from "./chunk-QDPC5T6L.mjs";
import { Bl as Qe, Mi as Ke } from "./chunk-PRAQNHGP.mjs";
import { Ia as $e, P as Fe, R as Ie, _h as Be, ia as qe, za as Xe } from "./chunk-BCFF2FHF.mjs";
import { g as re } from "./chunk-WCKYYOJP.mjs";
import {
  $c as _e,
  Ab as Ee,
  If as se,
  Kf as Me,
  Mf as ue,
  Pf as Pe,
  Tf as Ge,
  ed as je,
  gd as Ce,
  ya as B,
} from "./chunk-DPHJW6UJ.mjs";
import { A as Ne, d as We, g as ze } from "./chunk-UZPM4XYH.mjs";
import { a as Ye } from "./chunk-NCNMTHT5.mjs";
import { a as V } from "./chunk-2FCXHKEL.mjs";
import { a as H } from "./chunk-SWYZG2NI.mjs";
import { e as E } from "./chunk-WLHSDIGQ.mjs";
var L = E(H(), 1);
var ve = E(H(), 1),
  ut = E(V(), 1),
  at = (() => {
    let t = (0, ve.createContext)("preview");
    return ((t.displayName = "RenderTargetEnvironmentContext"), t);
  })();
function hr({ children: t, value: e }) {
  return (0, ut.jsx)(at.Provider, { value: e, children: t });
}
function st() {
  return (0, ve.useContext)(at);
}
var ct = E(H(), 1);
var dt = E(V(), 1),
  Se = (0, ct.memo)(function ({ src: e }) {
    return e
      ? (0, dt.jsx)(qe, { image: { src: e, fit: "fill", loading: "lazy" }, draggable: !1, alt: "" })
      : null;
  });
var P = E(H(), 1);
var Le = class {
  loaders = new Map();
  generated = new Map();
  load(e, r) {
    let n = this.loaders.get(e);
    if (n) return n;
    let o = r();
    return (
      o.catch(() => {
        this.loaders.get(e) === o && this.loaders.delete(e);
      }),
      lt(this.loaders, 30),
      this.loaders.set(e, o),
      o
    );
  }
  generate(e, r) {
    let n = this.generated.get(e);
    if (n) return n;
    let o = r();
    if (o) return (lt(this.generated, 20), this.generated.set(e, o), o);
  }
  clear() {
    (this.loaders.clear(), this.generated.clear());
  }
  get loadedSize() {
    return this.loaders.size;
  }
  get generatedSize() {
    return this.generated.size;
  }
};
function lt(t, e) {
  if (t.size < e) return;
  let r = t.keys().next().value;
  r !== void 0 && t.delete(r);
}
var ge = new Le();
var Ue = 1024;
function pt(t, e) {
  if (!Yt(t)) return;
  let r = e?.();
  if (!r) return ft(t);
  let n = ge.generate(r, () => ft(t));
  if (n instanceof HTMLCanvasElement) return n;
}
function ft(t) {
  let e = Gt(t);
  if (!e) return;
  let r = Ue / Math.min(e.width, e.height),
    n = Ue * Ue,
    o = e.width * r * (e.height * r);
  o > n && (r *= Math.sqrt(n / o));
  let i = Math.max(1, Math.round(e.width * r)),
    a = Math.max(1, Math.round(e.height * r)),
    f = document.createElement("canvas");
  ((f.width = i), (f.height = a));
  let y = f.getContext("2d");
  if (!y) return;
  y.drawImage(e.source, 0, 0, i, a);
  let m = y.getImageData(0, 0, i, a).data,
    u = i * a,
    S = new Uint8Array(u);
  for (let l = 0; l < u; l++) S[l] = (m[l * 4 + 3] ?? 0) > 0 ? 1 : 0;
  let v = new Uint8Array(u);
  for (let l = 0; l < u; l++) {
    if (S[l] === 0) continue;
    let C = l % i,
      F = Math.floor(l / i);
    if (C === 0 || C === i - 1 || F === 0 || F === a - 1) continue;
    let M = !1;
    for (let h = -1; h <= 1 && !M; h++)
      for (let T = -1; T <= 1 && !M; T++)
        (T === 0 && h === 0) || (S[(F + h) * i + (C + T)] === 0 && (M = !0));
    M || (v[l] = 1);
  }
  let x = jt(v, i, a),
    s = 0;
  for (let l = 0; l < u; l++) {
    let C = x[l] ?? 0;
    C > s && (s = C);
  }
  let c = document.createElement("canvas");
  ((c.width = i), (c.height = a));
  let p = c.getContext("2d");
  if (!p) return;
  let R = p.createImageData(i, a);
  for (let l = 0; l < u; l++) {
    let C = s > 0 ? (x[l] ?? 0) / s : 0;
    ((R.data[l * 4] = Math.round(C * 255)),
      (R.data[l * 4 + 1] = 255 - (m[l * 4 + 3] ?? 0)),
      (R.data[l * 4 + 2] = S[l] ? 255 : 0),
      (R.data[l * 4 + 3] = 255));
  }
  p.putImageData(R, 0, 0);
  let b = document.createElement("canvas");
  ((b.width = e.width), (b.height = e.height));
  let U = b.getContext("2d");
  if (U) return ((U.imageSmoothingEnabled = !0), U.drawImage(c, 0, 0, e.width, e.height), b);
}
function jt(t, e, r) {
  let n = e * r,
    o = new Float32Array(n),
    i = 1.95,
    a = 0.01,
    f = 50,
    y = [],
    m = [];
  for (let s = 0; s < n; s++) {
    if (t[s] === 0) continue;
    let c = s % e,
      p = Math.floor(s / e);
    ((c + p) % 2 === 0 ? y : m).push(
      s,
      p > 0 ? s - e : -1,
      p < r - 1 ? s + e : -1,
      c > 0 ? s - 1 : -1,
      c < e - 1 ? s + 1 : -1
    );
  }
  let u = new Int32Array(y),
    S = new Int32Array(m),
    v = 1 - i,
    x = i / 4;
  for (let s = 0; s < f; s++) (mt(u, o, v, x, a), mt(S, o, v, x, a));
  return o;
}
function mt(t, e, r, n, o) {
  for (let i = 0; i < t.length; i += 5) {
    let a = t[i] ?? 0,
      f = t[i + 1] ?? -1,
      y = t[i + 2] ?? -1,
      m = t[i + 3] ?? -1,
      u = t[i + 4] ?? -1,
      S = f >= 0 ? (e[f] ?? 0) : 0,
      v = y >= 0 ? (e[y] ?? 0) : 0,
      x = m >= 0 ? (e[m] ?? 0) : 0,
      s = u >= 0 ? (e[u] ?? 0) : 0;
    e[a] = r * (e[a] ?? 0) + n * (o + S + v + x + s);
  }
}
function Gt(t) {
  if (t instanceof HTMLImageElement) {
    let e = t.naturalWidth,
      r = t.naturalHeight;
    return e > 0 && r > 0 ? { source: t, width: e, height: r } : void 0;
  }
  if (t instanceof HTMLCanvasElement)
    return t.width > 0 && t.height > 0 ? { source: t, width: t.width, height: t.height } : void 0;
}
function Yt(t) {
  return t instanceof HTMLImageElement || t instanceof HTMLCanvasElement;
}
var ht = 24,
  ke = class {
    byOwner = new Map();
    acquire(e, r) {
      let n = this.byOwner.get(e);
      n || ((n = new Map()), this.byOwner.set(e, n));
      let o = n.get(r);
      if (o) return o.promise;
      if (this.size >= ht)
        return Promise.reject(
          new Error(`Video decoder pool is full (max ${ht}); "${r}" falls back.`)
        );
      let i = new AbortController(),
        a = he(r, i.signal);
      return (
        a.catch(() => {
          n.get(r)?.promise === a && n.delete(r);
        }),
        n.set(r, { promise: a, controller: i }),
        a
      );
    }
    keepOnly(e, r) {
      let n = this.byOwner.get(e);
      if (n) {
        for (let [o, i] of n) r.has(o) || (n.delete(o), vt(i));
        n.size === 0 && this.byOwner.delete(e);
      }
    }
    releaseAll(e) {
      let r = this.byOwner.get(e);
      if (r) {
        for (let n of r.values()) vt(n);
        this.byOwner.delete(e);
      }
    }
    get size() {
      let e = 0;
      for (let r of this.byOwner.values()) e += r.size;
      return e;
    }
  };
function vt(t) {
  (t.controller.abort(), t.promise.then(et, () => {}));
}
var te = new ke();
var de = { position: "absolute", inset: 0, width: "100%", height: "100%" },
  le = 0.001,
  ce = -999,
  K = { position: [ce, ce, 0, 0], pointerDown: 0, hover: 0 };
function qt(t, e) {
  let r = Be(t);
  if (!r.customProperty) return t;
  if (e) {
    let n = getComputedStyle(e).getPropertyValue(r.customProperty).trim();
    if (n) return Fe.srgbFromValue(n);
  }
  return Fe.srgbFromValue(r.fallback ?? t);
}
function St(t, e) {
  let r = qt(t, e),
    n = Ie.toRgb(Ie(r));
  return [n.r / 255, n.g / 255, n.b / 255, n.a];
}
function Xt(t, e, r) {
  return bt(t)
    ? r
      ? e?.aborted
        ? Promise.reject(new Error("Texture load aborted"))
        : gt(te.acquire(r, t), e)
      : he(t, e)
    : gt(
        ge.load(t, () => Kt(t)),
        e
      );
}
function gt(t, e) {
  return e
    ? new Promise((r, n) => {
        let o = () => n(new Error("Texture load aborted"));
        if (e.aborted) {
          o();
          return;
        }
        (e.addEventListener("abort", o, { once: !0 }),
          t.then(
            (i) => {
              (e.removeEventListener("abort", o), r(i));
            },
            (i) => {
              (e.removeEventListener("abort", o), n(i));
            }
          ));
      })
    : t;
}
var $t = [".mp4", ".m4v"];
function bt(t) {
  return Rt(t, $t);
}
function Bt(t) {
  let { value: e } = t;
  if (We(e)) return e;
  if (ze(e) && "src" in e) return e.src;
}
function yt(t) {
  let e = new Set();
  for (let r of Object.values(t)) r.type === "file" && bt(r.value) && e.add(r.value);
  return e;
}
function Kt(t) {
  return new Promise((e, r) => {
    let n = new Image();
    ((n.crossOrigin = "anonymous"),
      (n.onload = () => e(er(n) ?? n)),
      (n.onerror = (o) => {
        let i =
          o instanceof ErrorEvent && o.message
            ? `Failed to load texture from "${t}": ${o.message}`
            : `Failed to load texture from "${t}"`;
        r(new Error(i));
      }),
      (n.src = t));
  });
}
function Qt(t) {
  if (t instanceof HTMLImageElement) return t.src || void 0;
  if (t instanceof HTMLCanvasElement) return t.dataset.src || void 0;
}
var Jt = ".svg",
  Zt = 4096;
function er(t) {
  if (!tr(t.src)) return;
  let e = t.naturalWidth,
    r = t.naturalHeight;
  if (e <= 0 || r <= 0) return;
  let n = Zt / Math.max(e, r),
    o = Math.max(1, Math.round(e * n)),
    i = Math.max(1, Math.round(r * n)),
    a = document.createElement("canvas");
  ((a.width = o), (a.height = i));
  let f = a.getContext("2d");
  if (f) return (f.drawImage(t, 0, 0, o, i), (a.dataset.src = t.src), a);
}
function Rt(t, e) {
  try {
    let r = new URL(t, "https://placeholder").pathname.toLowerCase();
    return e.some((n) => r.endsWith(n));
  } catch {
    let r = t.toLowerCase();
    return e.some((n) => r.includes(n));
  }
}
function tr(t) {
  return Rt(t, [Jt]);
}
async function rr(t, e, r, n) {
  switch (t.type) {
    case "number":
    case "enum":
      return { type: "float", value: t.value };
    case "boolean":
      return { type: "boolean", value: t.value };
    case "color":
      return { type: "vec4", value: St(t.value, e) };
    case "responsiveimage":
    case "file": {
      let o = Bt(t);
      return o ? { type: "sampler2D", value: await Xt(o, r, n) } : void 0;
    }
    case "array":
      return { type: "vec4[]", value: t.value.map((o) => St(o, e)) };
    default:
      Ne(t);
  }
}
async function xt(t, e, r, n) {
  let o = {},
    i = r ? nt(r) : void 0,
    a = e?.current ?? null;
  try {
    for (let [f, y] of Object.entries(t)) {
      let m = await rr(y, a, n, e);
      if (
        m &&
        ((o[f] = m),
        y.type === "array" && (o[ot(f)] = { type: "int", value: y.value.length }),
        r && i && f === i && m.type === "sampler2D")
      ) {
        let u = pt(m.value, () => Qt(m.value));
        u && (o[it(r)] = { type: "sampler2D", value: u });
      }
    }
  } catch (f) {
    throw (e || tt(o), f);
  }
  return o;
}
function Tt(t) {
  return typeof t == "number" ? t : t === "performance" ? 0.75 : t === "consistent" ? 0 : 1;
}
function Oe(t, e, r) {
  let n = t * le,
    o = n - e,
    i = r === e ? 1 / 60 : n - r;
  return { currentTime: n, elapsedTime: o, deltaTime: i };
}
var ne = E(V(), 1),
  wt = {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    inset: 0,
  },
  nr = { position: "absolute", inset: 0 },
  Et = (0, P.memo)(function ({ src: e, hidden: r = !1, onDisplaySrcChange: n }) {
    let [o, i] = (0, P.useState)(e),
      [a, f] = (0, P.useState)(void 0),
      [y, m] = (0, P.useState)(o),
      u = (0, P.useRef)(null);
    o !== y && (f(y), m(o));
    let S = (0, P.useRef)(n);
    (0, P.useLayoutEffect)(() => {
      S.current = n;
    }, [n]);
    let v = (0, P.useRef)(!0);
    if (
      ((0, P.useLayoutEffect)(() => {
        if (v.current) {
          v.current = !1;
          return;
        }
        a || S.current?.();
      }, [o]),
      (0, P.useEffect)(() => {
        if (e === o) return;
        let s = !0;
        if (e) {
          let c = new Image();
          c.src = e;
          let p = () => (s ? (0, P.startTransition)(() => i(e)) : void 0);
          typeof c.decode == "function" ? c.decode().then(p).catch(p) : (c.onload = p);
        } else (0, P.startTransition)(() => i(void 0));
        return () => {
          s = !1;
        };
      }, [e, o]),
      (0, P.useEffect)(() => {
        let s = u.current;
        if (!s || !a) return;
        let c = !1,
          p = s.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 300,
            easing: "ease-in-out",
            fill: "forwards",
          });
        return (
          (p.onfinish = () => {
            c || ((0, P.startTransition)(() => f(void 0)), S.current?.());
          }),
          () => {
            ((c = !0), p.cancel());
          }
        );
      }, [a]),
      !o)
    )
      return null;
    let x = { ...de, opacity: r ? 0 : 1, pointerEvents: r ? "none" : void 0 };
    return (0, ne.jsxs)("div", {
      style: x,
      children: [
        a &&
          (0, ne.jsx)(
            "img",
            { src: a, decoding: "async", style: wt, draggable: !1, alt: "" },
            `prev-${a}`
          ),
        (0, ne.jsx)(
          "div",
          {
            ref: a ? u : void 0,
            style: nr,
            children: (0, ne.jsx)("img", {
              src: o,
              style: wt,
              decoding: "async",
              draggable: !1,
              alt: "",
            }),
          },
          o
        ),
      ],
    });
  });
var k = E(H(), 1);
var d = E(H(), 1);
var Ct = `#version 300 es
precision highp float;

in vec2 a_position;
in vec2 a_texCoord;

out vec2 v_uv;

void main() {
    v_uv = a_texCoord;
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`,
  Mt = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

void main() {
    fragColor = vec4(0.0);
}
`;
var g = E(H(), 1);
var be = E(H(), 1),
  fe = { noSlot: 0, singleFrame: 1, animate: 2 },
  or = (0, be.createContext)(null);
function Pt() {
  return (0, be.useContext)(or);
}
var Ft = E(H(), 1);
function It(t) {
  let e = (0, Ft.useRef)(t);
  return (Ye(e.current, t) || (e.current = t), e.current);
}
function Lt(t, e, r, n, o) {
  let [i, a] = (0, g.useState)({}),
    [f, y] = (0, g.useState)(t === void 0),
    m = It(t);
  return (
    (0, g.useEffect)(() => () => te.releaseAll(e), [e]),
    (0, g.useEffect)(() => {
      if (!m) {
        (te.releaseAll(e),
          (0, g.startTransition)(() => {
            (a({}), y(!0));
          }));
        return;
      }
      let u = new AbortController();
      return (
        xt(m, e, r, u.signal)
          .then((S) => {
            u.signal.aborted ||
              (te.keepOnly(e, yt(m)),
              (0, g.startTransition)(() => {
                (a(S), y(!0));
              }),
              n?.());
          })
          .catch(() => {
            u.signal.aborted || (te.releaseAll(e), o?.());
          }),
        () => u.abort()
      );
    }, [m, e, r, n, o]),
    { resolvedUniforms: i, haveUniformsResolved: f }
  );
}
function Ut(t, e) {
  ((0, g.useEffect)(() => {
    let r = t.current;
    if (!r) return;
    let n = new ResizeObserver(e);
    return (
      n.observe(r),
      () => {
        n.disconnect();
      }
    );
  }, [t, e]),
    ir(e));
}
function ir(t) {
  (0, g.useEffect)(() => {
    let e = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),
      r = () => {
        (t(),
          e.removeEventListener("change", r),
          (e = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)),
          e.addEventListener("change", r));
      };
    return (
      e.addEventListener("change", r),
      () => {
        e.removeEventListener("change", r);
      }
    );
  }, [t]);
}
function kt(t, e, r, n, o, i, a, f) {
  let m = Ge() === !0 || re.current() === re.export,
    u = a || m,
    S,
    v,
    x,
    s;
  if (t !== null) {
    let M = t !== fe.noSlot;
    ((S = !M), (v = (i ?? !0) && e && !r && !m && !f), (x = M && !v), (s = "instant"));
  } else ((S = o === "fallback" || !n), (v = (i ?? !0) && !m && !f), (x = !v), (s = o));
  let [c, p] = (0, g.useState)(!1),
    R = (0, g.useCallback)(() => {
      (0, g.startTransition)(() => p(!0));
    }, []);
  ((0, g.useLayoutEffect)(() => {
    c && e && (0, g.startTransition)(() => p(!1));
  }, [c, e]),
    c && (S = !0));
  let [b, U] = (0, g.useState)(!1),
    l = (0, g.useCallback)(() => {
      (0, g.startTransition)(() => U(!0));
    }, []),
    C = (0, g.useCallback)(() => {
      (0, g.startTransition)(() => U(!1));
    }, []),
    F = (0, g.useRef)(e);
  return (
    (0, g.useLayoutEffect)(() => {
      let M = !F.current && e;
      ((F.current = e), M && b && C());
    }, [b, e, C]),
    b && (S = !0),
    o !== "fallback" && a && !c && !b && n && t !== fe.noSlot && (S = !1),
    {
      isFallbackOnly: S,
      effectiveAnimated: v,
      effectiveSingleFrame: x,
      effectiveMode: s,
      shouldSkipFallbackOverlay: u,
      onContextLost: R,
      onUniformResolutionSucceeded: C,
      onUniformResolutionFailed: l,
    }
  );
}
var ar = 300;
function Ot(t = !0) {
  let [e, r] = (0, g.useState)(!t);
  return (
    Xe(() => {
      if (!t) {
        (0, g.startTransition)(() => r(!0));
        return;
      }
      (0, g.startTransition)(() => r(!1));
      let n = window.setTimeout(() => {
        (0, g.startTransition)(() => r(!0));
      }, ar);
      return () => {
        clearTimeout(n);
      };
    }, [t]),
    e
  );
}
var ye = E(H(), 1);
function sr(t, e) {
  for (let r of Object.values(t)) r.type === "sampler2D" && Ze(r.value) && e(r.value);
}
function Dt(t, e, r) {
  let n = (0, ye.useRef)(!1);
  (0, ye.useLayoutEffect)(() => {
    let o = e && !n.current;
    n.current = e;
    let i = !1;
    (sr(t, (a) => {
      if (e) {
        (o && (a.currentTime = 0), a.play().catch(() => {}));
        return;
      }
      (a.pause(),
        a.currentTime !== 0 &&
          (a.addEventListener("seeked", () => r(), { once: !0 }), (a.currentTime = 0), (i = !0)));
    }),
      i && r());
  }, [t, e, r]);
}
var Ht = E(V(), 1),
  ur = { display: "block", width: "100%", height: "100%" };
function At({
  vertexShader: t = Ct,
  fragmentShader: e = Mt,
  animated: r = !0,
  resolutionScale: n,
  uniforms: o,
  onError: i,
  onReady: a,
  onContextLost: f,
  onUniformResolutionSucceeded: y,
  onUniformResolutionFailed: m,
  singleFrame: u = !1,
  heightmapSource: S,
  mouseDataRef: v,
  buffers: x,
}) {
  let s = (0, d.useRef)(null),
    c = (0, d.useRef)(null),
    p = (0, d.useRef)(0),
    R = (0, d.useRef)(0),
    b = (0, d.useRef)(0),
    U = (0, d.useRef)(null),
    [l, C] = (0, d.useState)(!1),
    F = (0, d.useRef)(a);
  (0, d.useLayoutEffect)(() => {
    F.current = a;
  }, [a]);
  let M = (0, d.useRef)(f);
  (0, d.useLayoutEffect)(() => {
    M.current = f;
  }, [f]);
  let { resolvedUniforms: h, haveUniformsResolved: T } = Lt(o, s, S, y, m),
    D = (0, d.useRef)(h),
    N = (0, d.useRef)(r);
  (0, d.useLayoutEffect)(() => {
    N.current = r;
  }, [r]);
  let O = (0, d.useRef)(u);
  (0, d.useLayoutEffect)(() => {
    O.current = u;
  }, [u]);
  let A = (0, d.useRef)(!1),
    _ = (0, d.useCallback)(() => {
      A.current ||
        !T ||
        ((A.current = !0),
        F.current?.(),
        (U.current = requestAnimationFrame(() => {
          ((U.current = null), performance.mark?.("shader_rendered"));
        })));
    }, [T]),
    X = (0, d.useRef)({ width: 0, height: 0, dpr: 0 }),
    J = (0, d.useRef)({ width: 0, height: 0, dpr: 0 }),
    $ = (0, d.useCallback)(() => {
      let w = s.current;
      w &&
        (X.current = {
          width: w.offsetWidth,
          height: w.offsetHeight,
          dpr: window.devicePixelRatio,
        });
    }, []),
    W = (0, d.useCallback)(() => {
      let w = c.current;
      if (!w) return;
      let I = X.current,
        G = J.current;
      (I.width === G.width && I.height === G.height && I.dpr === G.dpr) ||
        (w.resize(), (J.current = { ...I }));
    }, []),
    Z = (0, d.useCallback)(
      (w) => {
        let I = c.current;
        if (!I) return;
        if (O.current) {
          if (!T) return;
          (W(), I.render(0, 0, D.current, v?.current ?? K), _());
          return;
        }
        if (!T) {
          p.current = requestAnimationFrame(Z);
          return;
        }
        (A.current || ((R.current = w * le), (b.current = R.current)), W());
        let { currentTime: G, elapsedTime: ae, deltaTime: xe } = Oe(w, R.current, b.current);
        ((b.current = G),
          I.render(ae, xe, D.current, v?.current ?? K),
          _(),
          !O.current && N.current && (p.current = requestAnimationFrame(Z)));
      },
      [T, _, v, W]
    ),
    j = (0, d.useCallback)(() => {
      let w = c.current;
      !w || !T || (W(), w.render(0, 0, D.current, v?.current ?? K), _());
    }, [T, v, _, W]);
  ((0, d.useLayoutEffect)(() => {
    ((D.current = h), O.current && c.current && j());
  }, [h, j]),
    Dt(h, r && !u && T && l, j),
    (0, d.useEffect)(() => {
      let w = s.current;
      if (!(!w || !T)) {
        A.current = !1;
        try {
          let I = new rt(w, t, e, Tt(n), M.current, x);
          ((c.current = I),
            (J.current = { width: 0, height: 0, dpr: 0 }),
            $(),
            W(),
            (R.current = performance.now() * le),
            (b.current = R.current),
            O.current ? j() : (p.current = requestAnimationFrame(Z)),
            (0, d.startTransition)(() => C(!0)));
        } catch (I) {
          ((0, d.startTransition)(() => C(!1)), i && I instanceof Error && i(I));
        }
        return () => {
          (cancelAnimationFrame(p.current),
            U.current !== null && cancelAnimationFrame(U.current),
            c.current?.dispose(),
            (c.current = null));
        };
      }
    }, [t, e, n, Z, j, i, x, T, $, W]));
  let oe = (0, d.useRef)(r),
    ie = (0, d.useRef)(u);
  (0, d.useEffect)(() => {
    let w = r && !oe.current,
      I = !u && ie.current;
    ((w || I) &&
      c.current &&
      ((R.current = performance.now() * le),
      (b.current = R.current),
      (p.current = requestAnimationFrame(Z))),
      (oe.current = r),
      (ie.current = u));
  }, [r, u, Z]);
  let pe = (0, d.useCallback)(() => {
    let w = c.current;
    if (!w || !T) return;
    if (($(), O.current)) {
      j();
      return;
    }
    W();
    let {
      currentTime: I,
      elapsedTime: G,
      deltaTime: ae,
    } = Oe(performance.now(), R.current, b.current);
    ((b.current = I), w.render(G, ae, D.current, v?.current ?? K));
  }, [T, v, j, $, W]);
  return (Ut(s, pe), (0, Ht.jsx)("canvas", { ref: s, style: ur, draggable: !1 }));
}
var Y = E(V(), 1),
  cr = 250,
  De = (0, k.memo)(function ({
    mode: e,
    fallbackImage: r,
    skipInitialFallback: n,
    vertexShader: o,
    fragmentShader: i,
    animated: a,
    resolutionScale: f,
    uniforms: y,
    onError: m,
    onReady: u,
    singleFrame: S,
    onContextLost: v,
    onUniformResolutionSucceeded: x,
    onUniformResolutionFailed: s,
    heightmapSource: c,
    mouseDataRef: p,
    buffers: R,
  }) {
    let [b, U] = (0, k.useState)(!1),
      [l, C] = (0, k.useState)(!1),
      F = e === "progressive",
      M = !!r,
      h = !!(n && M),
      T = F && M && !h,
      D = Ot(T),
      N = (0, k.useRef)(u);
    (0, k.useLayoutEffect)(() => {
      N.current = u;
    }, [u]);
    let O = (0, k.useCallback)(() => {
      ((0, k.startTransition)(() => U(!0)), N.current?.());
    }, []);
    (0, k.useEffect)(() => {
      if (!F || !b || !D) return;
      let $ = window.setTimeout(() => {
        (0, k.startTransition)(() => C(!0));
      }, cr);
      return () => {
        clearTimeout($);
      };
    }, [F, D, b]);
    let A = T && !D,
      X = S || A || (F && !h && !l),
      J = M && !h && (!D || !b);
    return (0, Y.jsxs)(Y.Fragment, {
      children: [
        (0, Y.jsx)("div", {
          style: { ...de, opacity: A ? 0 : 1 },
          children: (0, Y.jsx)(At, {
            vertexShader: o,
            fragmentShader: i,
            animated: a,
            resolutionScale: f,
            singleFrame: X,
            uniforms: y,
            onError: m,
            onReady: O,
            onContextLost: v,
            onUniformResolutionSucceeded: x,
            onUniformResolutionFailed: s,
            heightmapSource: c,
            mouseDataRef: p,
            buffers: R,
          }),
        }),
        r &&
          !h &&
          (0, Y.jsx)("div", {
            style: {
              ...de,
              opacity: J ? 1 : 0,
              transition: "opacity 200ms ease-in-out",
              pointerEvents: "none",
            },
            children: (0, Y.jsx)(Se, { src: r }),
          }),
      ],
    });
  });
var q = E(H(), 1);
var me, Re;
function dr() {
  ((me = Ee(0)), (Re = Ee(0)));
  let t = 0,
    e = 0;
  function r() {
    !me || !Re || (me.set(t), Re.set(e));
  }
  typeof window < "u" &&
    (window.addEventListener(
      "pointermove",
      lr((n) => {
        ((t = n.clientX), (e = n.clientY), B.update(r));
      })
    ),
    window.addEventListener("dragover", (n) => {
      ((t = n.clientX), (e = n.clientY), B.update(r));
    }));
}
function Vt(t = !0) {
  return (t && !me && dr(), { x: me, y: Re });
}
function lr(t) {
  return (e) => {
    e.pointerType === "mouse" && t(e);
  };
}
var fr = { duration: 0 };
function mr(t) {
  let e = t ?? fr;
  return e.duration !== void 0 ? { ...e, duration: e.duration * 1e3 } : e;
}
function Wt(t, e, r) {
  if (!t || t.width <= 0 || t.height <= 0) return [ce, ce];
  let n = (e - t.left) / t.width,
    o = 1 - (r - t.top) / t.height;
  return [n, o];
}
function zt(t, e) {
  let r = (0, q.useRef)(K),
    n = e?.enabled ?? !1,
    o = mr(e?.springOptions),
    i = (0, q.useRef)(null),
    a = (0, q.useCallback)(() => {
      let h = t.current;
      h && (i.current = h.getBoundingClientRect());
    }, [t]),
    { x: f, y } = Vt(n),
    m = se(0),
    u = se(0),
    S = f ?? m,
    v = y ?? u,
    x = Me(S, (h) => Wt(i.current, h, v.get())[0]),
    s = Me(v, (h) => Wt(i.current, S.get(), h)[1]),
    c = se(0),
    p = se(0),
    R = ue(x, o),
    b = ue(s, o),
    U = ue(c, o),
    l = ue(p, o),
    C = Pe(R),
    F = Pe(b);
  (0, q.useEffect)(() => {
    if (!n) return;
    let h = t.current;
    if (!h) return;
    a();
    let T = !1;
    window.addEventListener("scroll", a, { passive: !0, capture: !0 });
    let D = Ce(a),
      N = Ce(h, a),
      O = _e(
        h,
        () => (
          a(),
          T || ((T = !0), R.jump(x.get()), b.jump(s.get())),
          B.update(() => p.set(1)),
          () => B.update(() => p.set(0))
        )
      ),
      A = je(h, () => (B.update(() => c.set(1)), () => B.update(() => c.set(0))));
    return () => {
      (window.removeEventListener("scroll", a, { capture: !0 }),
        D(),
        N(),
        O(),
        A(),
        (r.current = K));
    };
  }, [n, t, x, s, c, p, R, b, a]);
  let M = (0, q.useCallback)(() => {
    r.current = {
      position: [R.get(), b.get(), C.get(), F.get()],
      pointerDown: U.get(),
      hover: l.get(),
    };
  }, [R, b, U, l, C, F]);
  return (pr(n, M), r);
}
function pr(t, e) {
  (0, q.useEffect)(() => {
    if (!t) return;
    let r = 0,
      n = performance.now();
    function o(i) {
      (e(i, i - n), (n = i), (r = requestAnimationFrame(o)));
    }
    return ((r = requestAnimationFrame(o)), () => cancelAnimationFrame(r));
  }, [t, e]);
}
var Q = E(H(), 1);
function Nt(t, e, r) {
  let n = Pt(),
    [o, i] = (0, Q.useState)(fe.noSlot);
  return (
    (0, Q.useEffect)(() => {
      if (!n || !t) return;
      (n.register(t, e, r), (0, Q.startTransition)(() => i(n.getSlotStatus(t))));
      let a = n.subscribe(t, () => {
        (0, Q.startTransition)(() => i(n.getSlotStatus(t)));
      });
      return () => {
        a();
      };
    }, [n, t, e, r]),
    (0, Q.useEffect)(() => {
      if (!(!n || !t))
        return () => {
          n.deregister(t);
        };
    }, [n, t]),
    n ? o : null
  );
}
var z = E(V(), 1),
  In = (0, L.forwardRef)(function (
    {
      mode: e = "instant",
      fallbackImage: r,
      skipInitialFallback: n,
      placeholder: o,
      style: i,
      width: a,
      height: f,
      vertexShader: y,
      fragmentShader: m,
      animated: u,
      uniforms: S,
      onError: v,
      onReady: x,
      resolutionScale: s,
      poolId: c,
      isSelected: p = !1,
      isMultiSelected: R = !1,
      isPreviewActive: b = !1,
      heightmapSource: U,
      mouse: l,
      buffers: C,
      ...F
    },
    M
  ) {
    let h = Qe(M),
      T = st(),
      N = re.current() === re.preview && T === "preview",
      O = !!(r && (n || N)),
      A = Ke(),
      _ = zt(h, A ? void 0 : l),
      [X, J] = (0, L.useState)(O),
      $ = (0, L.useCallback)((we) => {
        (0, L.startTransition)(() => J(we.isIntersecting));
      }, []);
    Je(h, $, { threshold: 0, enabled: !0 });
    let W = (0, L.useId)(),
      j = Nt(c ?? W, p, X);
    (0, L.useEffect)(() => {
      performance.mark?.("shader_register");
    }, []);
    let {
        isFallbackOnly: ee,
        effectiveAnimated: oe,
        effectiveSingleFrame: ie,
        effectiveMode: pe,
        shouldSkipFallbackOverlay: w,
        onContextLost: I,
        onUniformResolutionSucceeded: G,
        onUniformResolutionFailed: ae,
      } = kt(j, p, R, X, e, u, O, b),
      [xe, He] = (0, L.useState)(!1);
    (0, L.useLayoutEffect)(() => {
      ee && (0, L.startTransition)(() => He(!1));
    }, [ee]);
    let _t = (0, L.useCallback)(() => {
        ((0, L.startTransition)(() => He(!0)), x?.());
      }, [x]),
      Ve = {
        vertexShader: y,
        fragmentShader: m,
        uniforms: S,
        resolutionScale: s,
        onError: v,
        onContextLost: I,
        onUniformResolutionSucceeded: G,
        onUniformResolutionFailed: ae,
        heightmapSource: U,
        buffers: C,
      },
      Te = { style: i, width: a, height: f, ...F };
    if (A) {
      let we = !ee && (O || xe);
      return (0, z.jsxs)(Ae, {
        ref: h,
        ...Te,
        children: [
          !ee &&
            (0, z.jsx)(De, {
              mode: pe,
              skipInitialFallback: w,
              onReady: _t,
              ...Ve,
              animated: oe,
              singleFrame: ie,
              mouseDataRef: _,
            }),
          (0, z.jsx)(Et, { src: r, hidden: we }),
          ee && !r && o,
        ],
      });
    }
    return ee
      ? (0, z.jsx)(Ae, { ref: h, ...Te, children: w && !X ? null : (0, z.jsx)(Se, { src: r }) })
      : (0, z.jsx)(Ae, {
          ref: h,
          ...Te,
          children: (0, z.jsx)(De, {
            mode: pe,
            fallbackImage: r,
            skipInitialFallback: w,
            onReady: x,
            ...Ve,
            animated: oe,
            singleFrame: ie,
            mouseDataRef: _,
          }),
        });
  }),
  Ae = (0, L.forwardRef)(function ({ children: e, style: r, ...n }, o) {
    let i = { borderRadius: "inherit", cornerShape: "inherit", ...r, overflow: "hidden" };
    return (0, z.jsx)($e, {
      ref: o,
      __fromCanvasComponent: !0,
      style: i,
      ...n,
      componentType: "Shader",
      children: e,
    });
  });
export { xt as a, hr as b, st as c, fe as d, or as e, In as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-TT66AORJ.mjs.map
