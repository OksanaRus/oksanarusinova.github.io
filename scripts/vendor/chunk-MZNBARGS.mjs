import {
  I as _,
  J as F,
  K as S,
  L as c,
  M as l,
  N as b,
  O as a,
  W as w,
  ba as u,
  ca as p,
  da as m,
} from "./chunk-F6WRW4OO.mjs";
import { Pm as R, am as g, bm as T, hm as P } from "./chunk-4PJ76OJM.mjs";
import { Jb as A, ic as s, jc as E } from "./chunk-BCFF2FHF.mjs";
import { j as D, q as x, s as y } from "./chunk-ARJ7WQTJ.mjs";
import { b as N } from "./chunk-4JY5UMT2.mjs";
function h(e) {
  if (u(e)) return e.id;
  if (s(e) || E(e)) {
    for (let t of e.ancestors()) if (u(t)) return t.id;
  }
  throw new Error(
    "EntityReferenceNode | EntityFolderNode must have an EntityTypeRootNode as ancestor"
  );
}
function O(e, t, o) {
  if (p(t)) {
    e.has(t) || m(e, t);
    return;
  }
  let r = e.get(t),
    n = r ? h(r) : void 0,
    i = n ? L(e, n, o) : c(o);
  if (e.has(i)) return;
  let d = new a({ id: i });
  e.insertNode(d, t);
}
function ye(e, t, o) {
  p(t) && !e.has(t) && m(e, t);
  let r = S(o) ? b(o) : o,
    n = e.get(t),
    i = n ? L(e, h(n), r) : c(r);
  if (e.has(i)) return i;
  let d = new a({ id: i });
  return (e.insertNode(d, t), i);
}
function X(e, t) {
  let o = e.get(t);
  if (y(o)) return;
  let r = e.get(o.parentid);
  if (!y(r)) return r.children?.findIndex((n) => n.id === t);
}
function le(e, t, o, r) {
  let n = a.get(e, t, r);
  if (y(n)) return;
  let i = n.id === l(t) ? l(o) : c(o),
    d = new a({ id: i }),
    f = X(e, n.id),
    C = x(f) ? f + 1 : void 0;
  e.insertNode(d, n.parentid, C);
}
function ue(e, t) {
  let o = e.get(t);
  y(o) || (e.remove(o.id), $(e, t));
}
function $(e, t, o) {
  let { isCodeFile: r = !1 } = o ?? {},
    n = r ? l(t) : c(t);
  e.remove(n);
}
function L(e, t, o) {
  if (t === w) {
    let r = e.get(o);
    if (P(r)) return l(o);
  }
  return c(o);
}
function j(e) {
  return (t) => s(t) && t.name === e;
}
function V(e, t) {
  return e.children.find(j(t)) ?? null;
}
function v(e) {
  if (F(e)) return T(e.getName());
  let t = e.resolveValue("name");
  return R(e) && t ? T(t) : "Unknown";
}
function Fe(e) {
  if (F(e)) return e.getName() || "Unknown";
  let t = e.resolveValue("name");
  return R(e) && t ? t : "Unknown";
}
function B(e, t) {
  return e.children.find((o) => s(o) && o.getName() === t) ?? null;
}
function Y(e) {
  return u(e) || s(e);
}
function Ve(e, t, o, r) {
  let n = o;
  for (let [i, d] of t.entries()) {
    let f = e.getNode(n);
    if (!f || !Y(f)) return !1;
    if (i === t.length - 1) return G(e, f, d, r);
    let I = B(f, d);
    if (!I) return !1;
    n = I.id;
  }
  return !1;
}
function G(e, t, o, r) {
  for (let n of t.children)
    if (n.getName() === o && ((r === "folder" && s(n)) || (r === "reference" && E(n) && !q(e, n))))
      return !0;
  return !1;
}
function q(e, t) {
  let o = e.get(t.referenceId);
  return o ? A(o) && !!o.softDeleted : !0;
}
function H(e) {
  return e.every((t) => t.length <= 255);
}
function W(e, t, o) {
  let r = 0,
    n = e.get(o);
  for (; s(n);) (r++, (n = e.get(n.parentid)));
  return r + t.length <= 33;
}
function z(e, t, o) {
  return H(t) && W(e, t, o);
}
function J(e, t, o) {
  (N(H(t), `Asset folder name is too long (max ${255} characters).`),
    N(W(e, t, o), `Asset folder path is too deep (max ${33} levels).`));
}
function Q(e, t, o) {
  let r = D(t) ? t : ee(t);
  if (r.length === 0) return o;
  (J(e, r, o), p(o) && !e.has(o) && m(e, o));
  let n = e.get(o);
  N(n && Y(n), "A reference must be in a folder.");
  for (let i of r) {
    let d = V(n, i);
    if (d) {
      n = d;
      continue;
    }
    n = e.insertNode(new _({ name: i }), n.id);
  }
  return n.id;
}
function ke(e, t) {
  let o = e.tree.get(t);
  if (!s(o)) return "";
  let r = [o.name];
  for (let n of o.ancestors()) {
    if (!s(n)) break;
    r.unshift(n.name);
  }
  return `/${r.join("/")}`;
}
function K(e, t, o) {
  return U(t, a.get(e, t.id, o));
}
function U(e, t) {
  let o = [v(e)];
  if (t)
    for (let r of t.ancestors()) {
      if (!s(r)) break;
      o.unshift(v(r));
    }
  return o;
}
function Me(e, t, o) {
  let r = e.get(t);
  return (N(r, "Node must exist"), K(e, r, o));
}
function Ye(e, t, o, r = { leadingSlash: !0 }) {
  let n = e.get(t);
  return (N(n, "Node must exist"), Z(e, n, o, r));
}
function Z(e, t, o, r = { leadingSlash: !0 }) {
  let i = K(e, t, o).join("/");
  return r.leadingSlash ? `/${i}` : i;
}
function He(e, t) {
  return U(t, a.get(e, t.id)).join("/");
}
function ee(e) {
  return g(e).slice(0, -1);
}
function We(e, t, o, r) {
  let n = g(o);
  if (n.length === 0) return;
  let i = n.pop();
  if (!z(e, n, r)) return;
  let d = Q(e, o, r);
  return (O(e, d, t.id), t.set({ name: i }), d);
}
export {
  v as a,
  Fe as b,
  h as c,
  O as d,
  ye as e,
  le as f,
  ue as g,
  $ as h,
  L as i,
  B as j,
  Y as k,
  Ve as l,
  q as m,
  z as n,
  Q as o,
  ke as p,
  Me as q,
  Ye as r,
  Z as s,
  He as t,
  ee as u,
  We as v,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-MZNBARGS.mjs.map
