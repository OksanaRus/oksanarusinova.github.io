import { a as x } from "./chunk-QDPC5T6L.mjs";
import { a as c } from "./chunk-2FCXHKEL.mjs";
import { a as d } from "./chunk-SWYZG2NI.mjs";
import { e as s } from "./chunk-WLHSDIGQ.mjs";
var y = s(x(), 1);
function k(e, ...t) {
  if (!e) throw Error("Assertion Error" + (t.length > 0 ? ": " + t.join(" ") : ""));
}
function T(e) {
  throw new Error(`Unexpected value: ${e}`);
}
var a = s(d(), 1),
  u = s(c(), 1),
  p = "local-module:layoutTemplate/preview-placeholder:default";
function g(e) {
  return e === p;
}
function P() {
  return p;
}
var f = { flex: "1 0 0px", background: "transparent" },
  w = a.default.memo(function () {
    return (0, u.jsx)("div", { style: f });
  });
function S(e) {
  let t = [];
  for (let o in e) t.push({ key: o, value: e[o] });
  return t;
}
function E(e) {
  let t = {};
  for (let { key: o, value: r } of e) t[o] = r;
  return t;
}
function m(e, t, o) {
  for (let [r, n] of Object.entries(t)) {
    let i = e[r];
    if (typeof n == "number") {
      e[r] = o(n, i);
      continue;
    }
    l(i, n, o);
  }
}
function l(e, t, o) {
  if (typeof t != "number") {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let n = 0; n < e.length; n++) {
        let i = e[n];
        typeof r == "number" ? (e[n] = o(r, i)) : l(i, r, o);
      }
      return;
    }
    e === null || typeof e != "object" || Array.isArray(e) || m(e, t, o);
  }
}
export { m as a, k as b, T as c, y as d, g as e, P as f, w as g, S as h, E as i };
//# sourceMappingURL=https://app.framerstatic.com/chunk-TFE32XR2.mjs.map
