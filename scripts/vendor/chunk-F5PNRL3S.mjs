import { Te as V, Ue as A, pa as W } from "./chunk-RCNYBJAV.mjs";
import { n as N, o as k, r as P } from "./chunk-F6WRW4OO.mjs";
import { $f as v, fb as C, qb as b } from "./chunk-BCFF2FHF.mjs";
import { f as u } from "./chunk-UG4USCCD.mjs";
import { b as E } from "./chunk-UF2F6AK6.mjs";
import { a as p } from "./chunk-NCNMTHT5.mjs";
import { a as I } from "./chunk-2FCXHKEL.mjs";
import { a as x } from "./chunk-SWYZG2NI.mjs";
import { e as f } from "./chunk-WLHSDIGQ.mjs";
var c = f(x(), 1);
var F = Symbol("uninitialized");
function z(e) {
  return e + 1;
}
function B(e, t, o, r) {
  let n = E(),
    [, s] = (0, c.useReducer)(z, 0),
    i = (0, c.useRef)(F);
  i.current === F && (i.current = t());
  let l = (0, c.useRef)(t);
  l.current = t;
  let g = (0, c.useRef)(o);
  if (!u(o, g.current)) {
    g.current = o;
    let m = i.current,
      a = l.current();
    (r ? !p(m, a) : !u(m, a)) && (i.current = a);
  }
  let h = Array.isArray(e) ? e : [e];
  return (
    (0, c.useEffect)(() => {
      let m = () => {
          let y = i.current,
            d = l.current();
          (r ? p(y, d) : u(y, d)) || ((i.current = d), s());
        },
        a = [...h, m],
        R = n.scheduler.changes.observe(...a);
      return () => n.scheduler.changes.removeObserver(R);
    }, h),
    i.current
  );
}
var S = f(I());
function Z(e) {
  return (0, S.jsx)("svg", {
    "aria-hidden": "true",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    ...e,
    children: (0, S.jsx)("path", {
      d: "M 5.036 1.497 C 5.072 0.992 5.493 0.6 5.999 0.6 C 6 0.6 6 0.6 6 0.6 C 6.507 0.6 6.928 0.992 6.964 1.497 C 6.967 1.539 6.97 1.581 6.973 1.625 C 7.103 3.447 8.553 4.897 10.375 5.027 C 10.419 5.03 10.461 5.033 10.503 5.036 C 11.008 5.072 11.4 5.493 11.4 5.999 C 11.4 6 11.4 6 11.4 6 C 11.4 6.507 11.008 6.928 10.503 6.964 C 10.461 6.967 10.419 6.97 10.375 6.973 C 8.553 7.103 7.103 8.553 6.973 10.375 C 6.97 10.419 6.967 10.461 6.964 10.503 C 6.928 11.008 6.507 11.4 6 11.4 C 6 11.4 6 11.4 5.999 11.4 C 5.493 11.4 5.072 11.008 5.036 10.503 C 5.033 10.461 5.03 10.419 5.027 10.375 C 4.897 8.553 3.447 7.103 1.625 6.973 C 1.581 6.97 1.539 6.967 1.497 6.964 C 0.992 6.928 0.6 6.507 0.6 6 C 0.6 6 0.6 6 0.6 5.999 C 0.6 5.493 0.992 5.072 1.497 5.036 C 1.539 5.033 1.581 5.03 1.624 5.027 C 3.447 4.897 4.897 3.447 5.027 1.624 C 5.03 1.581 5.033 1.539 5.036 1.497 Z",
      fill: "transparent",
      stroke: "currentColor",
      strokeWidth: "1",
    }),
  });
}
function T(e, t, o) {
  let r = W(t, o);
  (e.stores.analyticsStore.addFilter("collectionItemId", o.id, r), e.stores.analyticsStore.open());
}
function w(e, t) {
  let o = M(e, t);
  if (o) return T(e, o.collection, o.collectionItem);
  let r = N(e.tree, t),
    n = k(e.tree, t);
  if (!r || !n) return;
  let s = P(r);
  (r !== "/" && e.stores.analyticsStore.addFilter("routePath", n, s),
    e.stores.analyticsStore.open());
}
function M(e, t) {
  if (!t.dataIdentifier) return null;
  let o = v(e.tree, t.dataIdentifier);
  if (!o) return null;
  let r = e.stores.scopeStore.getSelectedCollectionItemForWebPage(t);
  if (r) {
    let s = e.tree.getNodeWithTrait(r, b);
    return s ? { collection: o, collectionItem: s } : null;
  }
  let n = o.getUnsortedChildren()[0];
  return n ? { collection: o, collectionItem: n } : null;
}
function ee(e) {
  e.stores.chromeStore.mainView === 5 && e.stores.chromeStore.setLocalizationsVisible(!1);
  let t = O(e);
  if (t) return T(e, t.collection, t.collectionItem);
  let o = D(e);
  if (o) return (e.stores.siteSettingsStore.close(), w(e, o));
  if (e.stores.siteSettingsStore.isOpen) {
    (e.stores.siteSettingsStore.close(), e.stores.analyticsStore.open());
    return;
  }
  let r = e.stores.scopeStore.active;
  if (!C(r)) {
    e.stores.analyticsStore.open();
    return;
  }
  w(e, r);
}
function O(e) {
  let { treeStore: t, chromeStore: o } = e.stores,
    { mainView: r, contentManagementOverlayStack: n } = o,
    s = n.at(-1);
  if (r === 2 && s) {
    let i = V({ stackElement: s, tree: e.tree }),
      l = A({ treeStore: t, stackElement: s });
    return !i || !l ? void 0 : { collection: i, collectionItem: l };
  }
}
function D(e) {
  if (e.stores.siteSettingsStore.isOpen && e.stores.siteSettingsStore.active?.tab === "page") {
    let t = e.stores.siteSettingsStore.active.id;
    return e.tree.getNodeWithTrait(t, C);
  }
  return null;
}
export { Z as a, B as b, w as c, ee as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-F5PNRL3S.mjs.map
