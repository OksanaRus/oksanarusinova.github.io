import { a as L } from "./chunk-SWYZG2NI.mjs";
import { c as l } from "./chunk-4JY5UMT2.mjs";
import { a as m } from "./chunk-GLASEPUO.mjs";
import { e as y } from "./chunk-WLHSDIGQ.mjs";
function d(e) {
  switch (e) {
    case "small":
      return 512;
    case "medium":
      return 1024;
    case "large":
      return 2048;
    case "full":
      return;
    case "lossless":
    case "auto":
    case void 0:
      return;
    default:
      l(e);
  }
}
var b = [512, 1024, 2048, 4096];
function g(e, t) {
  if (e === void 0 || t === void 0) return;
  let n = e,
    s = t,
    r = 0;
  t > e && ((n = t), (s = e), (r = 1));
  let o = n / s,
    i = [];
  for (let u of b) {
    if (n <= u) return i;
    i.push({ maxSideSize: u, width: r === 0 ? u : Math.trunc(u / o) });
  }
  return i;
}
function c(e, t, n, s, r) {
  let o = new URL(`${e}/images/${t}`);
  return (
    Number.isFinite(n) && o.searchParams.set("scale-down-to", `${n}`),
    s && o.searchParams.set("lossless", "1"),
    r &&
      (o.searchParams.set("width", r.width.toString()),
      o.searchParams.set("height", r.height.toString())),
    o.toString()
  );
}
function U(e, t, n, s) {
  let r = d(s),
    o = r === void 0 ? void 0 : g(n?.width, n?.height)?.find(({ maxSideSize: i }) => i >= r);
  return c(e, t, o?.maxSideSize, s === "lossless", n);
}
function E(e) {
  return typeof e == "string";
}
function T(e) {
  return Number.isFinite(e);
}
function f(e) {
  return e.key + e.extension;
}
function R(e, t, n, s) {
  return c(m().userContent, e, t, n, s);
}
function Z(e, t, n) {
  return R(
    f(e),
    t,
    n,
    e.properties?.image
      ? { width: e.properties.image.width, height: e.properties.image.height }
      : void 0
  );
}
function x(e) {
  return `${m().userContent}/assets/${e}`;
}
function $(e) {
  return x(f(e));
}
function D(e) {
  let t = m(),
    n = new URL(e);
  if (n.origin !== t.userContent) return;
  let [, s, r, ...o] = n.pathname.split("/");
  if (!(s !== "images" && s !== "assets") && !(r === void 0 || r === "" || o.length > 0))
    return { filename: r, searchParams: n.searchParams };
}
var p = new Set();
function S(e, ...t) {
  p.has(e) || (p.add(e), console.warn(e, ...t));
}
var h = y(L(), 1),
  A = (e) => () => {
    S(e);
  },
  F = () => () => {},
  I = {
    isSelectorLoaded() {
      return !0;
    },
    async loadFonts() {
      return { newlyLoadedFontCount: 0 };
    },
    async loadWebFontsFromSelectors() {
      return [];
    },
    async loadMissingFonts() {},
  },
  v = {
    imagePlaceholderSvg:
      '<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>',
    useImageSource(e) {
      return e.src ?? "";
    },
    useImageElement(e, t, n) {
      let s = a.useImageSource(e, t, n);
      return (0, h.useMemo)(() => {
        let r = new Image();
        return ((r.src = s), e.srcSet && (r.srcset = e.srcSet), r);
      }, [s, e.srcSet]);
    },
    canRenderOptimizedCanvasImage() {
      return !1;
    },
    fontStore: I,
    isOnPageCanvas: !1,
  },
  w = !1,
  P = {
    get(e, t, n) {
      return Reflect.has(e, t)
        ? Reflect.get(e, t, n)
        : ["getLogger"].includes(String(t))
          ? F()
          : A(
              w
                ? `${String(t)} is not available in this version of Framer.`
                : `${String(t)} is only available inside of Framer. https://www.framer.com/`
            );
    },
  },
  a = new Proxy(v, P),
  q = {
    isSelectorLoaded(e) {
      return a.fontStore.isSelectorLoaded(e);
    },
    loadFonts(e) {
      return a.fontStore.loadFonts(e);
    },
    loadWebFontsFromSelectors(e) {
      return a.fontStore.loadWebFontsFromSelectors(e);
    },
    loadMissingFonts(e, t) {
      return a.fontStore.loadMissingFonts(e, t);
    },
  };
function _(e) {
  (Object.assign(v, e), (w = !0));
}
export {
  S as a,
  a as b,
  q as c,
  _ as d,
  d as e,
  g as f,
  c as g,
  U as h,
  E as i,
  T as j,
  f as k,
  R as l,
  Z as m,
  x as n,
  $ as o,
  D as p,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-SAYJ2K6I.mjs.map
