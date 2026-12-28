import { D as v } from "./chunk-FJMPHGH3.mjs";
import { H as m } from "./chunk-F6WRW4OO.mjs";
import { he as f } from "./chunk-D6S6TQ6U.mjs";
import { Fh as g, ya as a } from "./chunk-PRAQNHGP.mjs";
import { Ik as y, ei as C, el as d, qb as k } from "./chunk-BCFF2FHF.mjs";
import { b as T } from "./chunk-4JY5UMT2.mjs";
function M(t, o, r, e, s) {
  if (!e) return;
  if (e === d) return e;
  let n = t.get(s);
  return k(n)
    ? v(t, n, e)
      ? e
      : d
    : !r || f(t, o, r, s, e) !== void 0
      ? e
      : f(t, o, r, s, d) !== void 0
        ? d
        : e;
}
function L(t) {
  let o = {};
  for (let r of m.getTokenNodes(t)) {
    o[a] || (o[a] = {});
    let e = o[a];
    (T(e, "Tokens entry must exist"), (e[r.id] = r));
  }
  return o;
}
function I(t) {
  let o = {};
  for (let r of m.getAllTokenNodes(t)) o[r.id] = r;
  return o;
}
function E(t, o, r) {
  let e = t.cloneWithIds(),
    s = Object.values(I(o));
  for (let n of e.walk()) n.assign(g(n, s, r));
  return e;
}
function h(t, o, r) {
  if (!o) return;
  let e = Object.values(I(t)),
    s = {};
  for (let n of e) {
    let i = n.colorForMode(r);
    if (!i) return;
    s[n.id] = i;
  }
  for (let [n, i] of o) {
    let l = new y();
    for (let [p, u] of i) {
      let c = C(u, s);
      c ? l.set(p, c) : l.set(p, u);
    }
    o.set(n, l);
  }
}
export { L as a, I as b, E as c, h as d, M as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-NPVUKTKF.mjs.map
