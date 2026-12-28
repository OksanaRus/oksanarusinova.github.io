import { a as S } from "./chunk-HHAOGR3K.mjs";
import { v as h, x as I, z as b } from "./chunk-TVHAVWON.mjs";
import { a as g } from "./chunk-QFU6OGL3.mjs";
import { a as w } from "./chunk-2FCXHKEL.mjs";
import { a as d } from "./chunk-SWYZG2NI.mjs";
import { b as c } from "./chunk-4JY5UMT2.mjs";
import { e as C } from "./chunk-WLHSDIGQ.mjs";
var P = C(d(), 1),
  D = {},
  k = (0, P.createContext)(D);
k.displayName = "ControlPropRowContext";
function N() {
  let o = (0, P.useContext)(k);
  if (!o)
    throw new Error("useControlPropRows must be used within a ControlPropRowContext.Provider");
  return o;
}
var B = C(d(), 1);
var s = C(w(), 1),
  u = /\[([^\]]+)\]\((https?:\/\/[\w./?=#%&-]+)\)/gu,
  y = /\*([^*]+)\*/gu,
  m = /(\n)/gu;
function i(o, t = 0, R = [u, y, m]) {
  let [e, p] = R.map((r) => ((r.lastIndex = t), r.exec(o))).reduce(
    (r, n, a) => {
      let [f] = r;
      if (f && n) {
        if (f.index < n.index) return r;
      } else if (f) return r;
      return [n, R[a]];
    },
    [null, void 0]
  );
  if (!e || !p) return t === o.length ? [] : [o.substring(t)];
  let l = [];
  e.index - t > 0 && l.push(o.substring(t, e.index));
  let T = p.lastIndex;
  if (p === u) {
    let [, r, n] = e;
    c(r !== void 0 && n !== void 0, "Link matches must capture text and URL");
    let a = i(r, 0, [y, m]);
    l.push((0, s.jsx)("a", { href: n, target: "_blank", children: a }, e.index));
  }
  if (p === y) {
    let [, r] = e;
    c(r !== void 0, "Emphasis matches must capture text");
    let n = i(r, 0, [u, m]);
    l.push((0, s.jsx)("em", { children: n }, e.index));
  }
  return (p === m && l.push((0, s.jsx)("br", {}, e.index)), l.push(...i(o, T)), l);
}
var L = "d1ykgdi6",
  M = "w1wgf3m";
var x = C(w(), 1),
  q = B.default.memo(function ({ fullWidth: t = !1, withMargin: R = !0, description: e }) {
    let p = i(e);
    return (0, x.jsx)(h, {
      title: t ? void 0 : " ",
      children: (0, x.jsx)(S, { className: g(L, R ? M : void 0, t ? b : I), children: p }),
    });
  });
function Q(o, t) {
  return {
    type: "image",
    value: t,
    valueLocalized: o.valueLocalized,
    alt: o.alt,
    altLocalized: o.altLocalized,
  };
}
var Y = { gridColumn: "2 / -1" };
export { k as a, N as b, q as c, Q as d, Y as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-U5PC2SJ4.mjs.map
