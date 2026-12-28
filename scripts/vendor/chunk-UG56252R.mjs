import { a as S } from "./chunk-AYNVEX5D.mjs";
import { b as u } from "./chunk-4JY5UMT2.mjs";
function g(t) {
  return !Number.isNaN(t.getTime());
}
function $(t) {
  return t.match(/^\d{2}:\d{2}$/gu) !== null;
}
function p(t) {
  return t.toISOString().split("T")[0];
}
function T(t) {
  let n = new Date(t);
  return g(n) ? p(n) : "";
}
function f(t) {
  let n = new Date(t);
  return g(n)
    ? `${n.getUTCHours().toString().padStart(2, "0")}:${n.getUTCMinutes().toString().padStart(2, "0")}`
    : "";
}
var b = (() => {
    let t = null;
    return () => {
      if (S(t)) return t;
      let n = document.createElement("input"),
        e = "a";
      return (n.setAttribute("type", "date"), n.setAttribute("value", e), (t = n.value !== e), t);
    };
  })(),
  x = (() => {
    let t = null;
    return () => {
      if (S(t)) return t;
      let n = document.createElement("input"),
        e = "a";
      return (n.setAttribute("type", "time"), n.setAttribute("value", e), (t = n.value !== e), t);
    };
  })(),
  l = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})\.(\d{3})Z$/u;
function s(t) {
  return l.test(t);
}
function w(t) {
  if (!t) return;
  if (s(t)) return t;
  let n = new Date(t).toISOString();
  return (u(s(n), "Date format is not valid"), n);
}
function D(t) {
  l.exec(t);
  let n = l.exec(t);
  u(n, "The provided date cannot have conformed to StandardZuluDateString");
  let [, e, r, i, o, d, a, m] = n;
  return [e, r, i, o, d, a, m];
}
function v([t, n, e, r, i, o, d]) {
  let a = `${t}-${n}-${e}T${r}:${i}:${o}.${d}Z`;
  return (u(s(a)), a);
}
function y(t) {
  let [n, e, r] = D(t);
  return `${r}/${e}/${n}`;
}
export { g as a, $ as b, T as c, f as d, b as e, x as f, w as g, D as h, v as i, y as j };
//# sourceMappingURL=https://app.framerstatic.com/chunk-UG56252R.mjs.map
