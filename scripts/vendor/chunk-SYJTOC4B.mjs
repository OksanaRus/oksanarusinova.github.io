import { B as V, l as W, n as y, s as T } from "./chunk-BYLR57UX.mjs";
import { Ii as R, Ji as u, lj as b, xi as v } from "./chunk-PRAQNHGP.mjs";
import { Pc as P } from "./chunk-4PJ76OJM.mjs";
import { d as f, g as h, o as k } from "./chunk-UZPM4XYH.mjs";
import { a as S } from "./chunk-AP5M2FJ2.mjs";
import { a as H } from "./chunk-SWYZG2NI.mjs";
import { e as A } from "./chunk-WLHSDIGQ.mjs";
function M(n, e, o, s) {
  return c(n, e, o, void 0, s);
}
function c(n, e, o, s, t, i) {
  let l = u(n) ? n : R(n);
  if (!u(l)) return f(n) ? P(n).href : void 0;
  if (!e.getRoute || !e.currentRouteId) return;
  let a = e.getRoute(e.currentRouteId),
    {
      webPageId: d,
      hash: r,
      pathVariables: p,
      hashVariables: w,
      unresolvedHashSlugs: m,
      unresolvedPathSlugs: L,
    } = l,
    U = e.getRoute(d),
    g = L || m ? i?.(L, m) : void 0;
  if (k(g)) return;
  let x = Object.assign({}, e.currentPathVariables, o, p, g?.path),
    C = Object.assign({}, e.currentPathVariables, o, w, g?.hash);
  return y(U, {
    currentRoutePath: a?.path,
    currentRoutePathLocalized: a?.pathLocalized,
    currentPathVariables: e.currentPathVariables,
    hash: r,
    pathVariables: x,
    hashVariables: C,
    relative: !1,
    preserveQueryParams: e.preserveQueryParams,
    onlyHash: s,
    siteCanonicalURL: e.siteCanonicalURL,
    localeId: t?.id,
    localeSlug: t?.slug,
  });
}
var I = A(H(), 1);
var F = "href";
function ee(n) {
  return h(n) ? F in n && u(n.href) : !1;
}
function O(n, e) {
  let o = v(),
    { activeLocale: s } = b(),
    t = V();
  return S(() => {
    let i = [],
      l = (r) => {
        if (r)
          return f(r) || u(r)
            ? c(r, o, void 0, void 0, s, a)
            : c(r.href, o, r.implicitPathVariables, r.refKey, s, a);
      };
    function a(r, p) {
      return t(r, p, s, i);
    }
    let d = n(l);
    if (i.length > 0) throw Promise.allSettled(i);
    return d;
  }, [o, s, t, ...e]);
}
var ne = T(
  (0, I.forwardRef)(function ({ links: e, children: o, ...s }, t) {
    let i = W(t),
      l = O((d) => e.map(d), [e]),
      a = o(l);
    return i(a, s);
  })
);
export { M as a, ee as b, O as c, ne as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-SYJTOC4B.mjs.map
