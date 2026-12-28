import { x as R } from "./chunk-JIUFJQQQ.mjs";
import { a as C } from "./chunk-SPK67KWF.mjs";
import { ka as D } from "./chunk-WYIIXWX5.mjs";
import { a as v } from "./chunk-HOG2UN6V.mjs";
import { o as V } from "./chunk-F6WRW4OO.mjs";
import { Ea as b } from "./chunk-PRAQNHGP.mjs";
import {
  $f as P,
  Nn as l,
  fb as u,
  pi as y,
  qi as d,
  wn as L,
  zn as S,
} from "./chunk-BCFF2FHF.mjs";
import { fa as I } from "./chunk-3GZKYRCF.mjs";
import { a as T } from "./chunk-PWRZTSCR.mjs";
import { a } from "./chunk-QD6AFLKE.mjs";
import { a as g } from "./chunk-2FCXHKEL.mjs";
import { e as f } from "./chunk-WLHSDIGQ.mjs";
function N(e, t) {
  return e ? e.getSlugVariable()?.id : t?.annotations?.framerSlug;
}
function k(e, t, m, r) {
  let o = N(e, t);
  if (!o) return;
  let i = r[o];
  if (b(i)) {
    let n = m?.[i.collectionItemId];
    return n || "Missing slug";
  }
  if (I(i)) {
    let n = l(L, o);
    if (i.id === n) return "Previous";
    let s = l(S, o);
    return i.id === s ? "Next" : void 0;
  }
}
function w(e) {
  return e.replace(/^https?:\/\//u, "");
}
function Z(e, t, m = "Link") {
  let r = d(t) ? e.tree.get(t.webPageId) : null,
    o = u(r) ? r.dataIdentifier : void 0,
    i = C(o),
    n = D(o),
    { collectionNode: s } = v(() => ({ collectionNode: P(e.tree, o) }), [o], ["Tree"]);
  if (y(t)) return w(t.url) || m;
  if (!d(t)) return m;
  if (!u(r)) return "Missing";
  if (r.id === e.tree.root.homePageNodeId) return "Home";
  let h = V(e.tree, r);
  if (!s && !i) return h || "Link";
  if (t?.pathVariables) {
    let c = k(s, i, n, t.pathVariables);
    if (c) return c;
  }
  return (s?.resolveValue("name") || i?.name || "Unknown") + " pages";
}
var p = f(g(), 1);
function oe({ ...e }) {
  return (0, p.jsx)(T, {
    paddingTop: a.css.inputSpacing,
    paddingRight: a.css.popoverPadding,
    paddingBottom: a.css.inputSpacing,
    paddingLeft: a.css.popoverPadding,
    children: (0, p.jsx)(R, { ...e }),
  });
}
export { Z as a, oe as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-NNJTDDKV.mjs.map
