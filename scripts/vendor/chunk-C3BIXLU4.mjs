import { sc as h, wc as I, xc as O } from "./chunk-FJMPHGH3.mjs";
import { Cg as m } from "./chunk-4PJ76OJM.mjs";
import { bb as v } from "./chunk-3GZKYRCF.mjs";
import { a as g } from "./chunk-PR6TEORB.mjs";
import { a as u } from "./chunk-NCNMTHT5.mjs";
function x(e, n) {
  if (e.master !== n.master || e.inheritsFrom !== n.inheritsFrom) return !1;
  let r = e.overrides,
    t = n.overrides;
  if (r === t) return !0;
  if (!r || !t) return !1;
  let o = Object.keys(r),
    f = Object.keys(t);
  if (o.length !== f.length) return !1;
  for (let s of o) {
    let i = r[s],
      c = t[s];
    if (i !== c && (!i || !c || !D(i, c))) return !1;
  }
  return !0;
}
function D(e, n) {
  let r = Object.keys(e),
    t = Object.keys(n);
  if (r.length !== t.length) return !1;
  for (let o of r) if (!y(o, e[o], n[o])) return !1;
  return !0;
}
function _(e) {
  return e instanceof m ? e.toJS() : e;
}
function R(e, n) {
  return u(_(e), _(n));
}
function y(e, n, r) {
  return n === r
    ? !0
    : !n || !r
      ? n !== n && r !== r
      : e === "replicaInfo"
        ? x(n, r)
        : e === "styledText"
          ? R(n, r)
          : u(n, r);
}
function P(e) {
  return e === "_deleted" ? "__deleted" : e;
}
function a(e) {
  return e === "__deleted" ? "_deleted" : e;
}
function W(e, n) {
  let { _deleted: r, ...t } = e,
    o = {};
  for (let i in t) o[a(i)] = t[i];
  for (let i of r ?? []) o[i] = n;
  if (!("_deleted" in o)) return o;
  let { _deleted: f, ...s } = o;
  return { ...s, _deleted: f };
}
function b(e, n) {
  return `override/${e}/${n}`;
}
function A(e) {
  return e.startsWith("override/");
}
function F(e) {
  let [n, r, t] = e.split("/");
  return n !== "override" || !r || !t ? [void 0, void 0] : [r, t];
}
function $(e, n, r, t) {
  let o = n.replicaInfo;
  if (!o) return null;
  let f = o.overrides,
    s = f[r],
    i = s ? void 0 : {};
  for (let d in t)
    d !== "_deleted" &&
      (y(d, s?.[d], t[d]) ||
        (i || (i = { ...s }),
        d === "masks"
          ? (i[a(d)] = O(t[d]))
          : d === "styledText"
            ? (i[a(d)] = I(t[d]))
            : (i[a(d)] = h(t[d]))));
  let c = t._deleted;
  if (c && s) for (let d of c) s[d] !== void 0 && (i || (i = { ...s }), delete i[d]);
  if (!i) return null;
  let l = n.asDraft(e),
    p = { ...f };
  return (
    g(i) ? delete p[r] : (p[r] = i),
    l.setProp("replicaInfo", { ...o, overrides: p }),
    (l.cache.rebuildReplica = !0),
    l
  );
}
function z(e, n, r) {
  let t = n.replicaInfo;
  if (!t) return;
  let o = t.overrides;
  if (!o?.[r]) return;
  let f = { ...o };
  delete f[r];
  let s = n.asDraft(e);
  return (s.setProp("replicaInfo", { ...t, overrides: f }), (s.cache.rebuildReplica = !0), s);
}
function C(e, n) {
  return e === "styledText" && n?.toJS ? n.toJS() : n;
}
function T(e, n, r, t, o) {
  return n === r || ((n = C(e, n)), (r = C(e, r)), u(n, r))
    ? !1
    : (n === void 0 ? (t._deleted || (t._deleted = []), t._deleted.push(e)) : (t[P(e)] = n),
      r === void 0 ? (o._deleted || (o._deleted = []), o._deleted.push(e)) : (o[P(e)] = r),
      !0);
}
function k(e, n, r, t) {
  let o = !1,
    f = {},
    s = {};
  for (let i in t) o = T(i, r[i], t[i], s, f) || o;
  for (let i in r) i in t || (o = T(i, r[i], t[i], s, f) || o);
  if (o) return { id: b(e, n), from: s, to: f };
}
function G(e, n, r) {
  if (!(v(n) || v(r))) return;
  let t = n ? n.id : r ? r.id : "",
    o = n?.replicaInfo?.overrides ?? {},
    f = r?.replicaInfo?.overrides ?? {};
  for (let s in f) {
    let i = f[s];
    if (!i) continue;
    let c = k(t, s, o[s] ?? {}, i);
    c && e.push(c);
  }
  for (let s in o) {
    if (f[s]) continue;
    let i = o[s];
    if (!i) continue;
    let c = k(t, s, i, {});
    c && e.push(c);
  }
}
export { W as a, A as b, F as c, $ as d, z as e, G as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-C3BIXLU4.mjs.map
