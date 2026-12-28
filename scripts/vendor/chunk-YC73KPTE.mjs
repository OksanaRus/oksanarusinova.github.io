import { b as g } from "./chunk-4JY5UMT2.mjs";
var c = "2024-11-01",
  x = /^\d{4}-\d{2}-\d{2}$/,
  D = 1440 * 60 * 1e3;
function A(t, e) {
  return !(t === void 0 || (t !== null && t <= 0) || e === void 0 || (e !== null && e <= 0));
}
function C(t) {
  return t === null ? null : t === void 0 || t <= 0 ? 0 : t;
}
function T(t = new Date()) {
  return p(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())));
}
function E(t, e = new Date()) {
  if (t === null) return c;
  let n = T(e);
  if (t === void 0 || t <= 0) return n;
  let r = u(n, -(t - 1));
  return l(r, c, n);
}
function l(t, e, n) {
  return t < e ? e : t > n ? n : t;
}
function b(t, e, n) {
  return t < u(e, -n);
}
function u(t, e) {
  let n = new Date(f(t));
  return (n.setUTCDate(n.getUTCDate() + e), p(n));
}
function d(t) {
  return t === null ? null : t - 1;
}
function U(t, e, n) {
  let { fromDay: r } = m({ ...n, fromDay: t, toDay: e });
  return { fromDay: r };
}
function M(t, e, n, r) {
  return m({ ...r, fromDay: t, toDay: l(n, t, r.maxExportDay) });
}
function h(t, e, n) {
  if (!x.test(t)) throw new Error(`${n} expected '${e}' to be a UTC calendar day (YYYY-MM-DD).`);
  let r = new Date(`${t}T00:00:00.000Z`);
  if (Number.isNaN(r.getTime()) || r.toISOString().slice(0, 10) !== t)
    throw new Error(`${n} expected '${e}' to be a valid UTC calendar day.`);
}
function R(t, e, n, r) {
  if (n === null) return;
  let o = n - 1,
    i = u(e, -o);
  if (t < i) throw new Error(r);
}
function m({ fromDay: t, toDay: e, minDay: n, maxExportDay: r, maxExportInclusiveDays: o }) {
  let i = e > r ? r : e,
    a = l(t, n, i),
    s = d(o);
  return (s !== null && b(a, i, s) && ((a = u(i, -s)), a < n && (a = n)), { fromDay: a, toDay: i });
}
function w(t, e, n, r) {
  return t > e
    ? { canExport: !1, message: "The start date must be before the end date." }
    : t > r || e > r
      ? { canExport: !1, message: "Export dates must be on or before today (UTC)." }
      : t < n
        ? {
            canExport: !1,
            message: `The selected range is outside your analytics retention. Earliest available date is ${n} (UTC).`,
          }
        : { canExport: !0 };
}
function S(t, e, n, r) {
  let o = l(t, e, n),
    i = e,
    a = d(r);
  if (a !== null) {
    let s = u(t, -a);
    s > i && (i = s);
  }
  return (i > o && (i = o), { min: i, max: o });
}
function f(t) {
  let [e, n, r] = t.split("-").map(Number);
  return (g(e && n && r, "day must be a valid yyyy-MM-dd string"), Date.UTC(e, n - 1, r));
}
function p(t) {
  let e = t.getUTCFullYear(),
    n = String(t.getUTCMonth() + 1).padStart(2, "0"),
    r = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${n}-${r}`;
}
function Y(t, e) {
  let n = f(t),
    r = f(e);
  return Math.floor((r - n) / D) + 1;
}
export {
  A as a,
  C as b,
  T as c,
  E as d,
  u as e,
  U as f,
  M as g,
  h,
  R as i,
  m as j,
  w as k,
  S as l,
  Y as m,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-YC73KPTE.mjs.map
