import { a as v } from "./chunk-V6ZL5FTB.mjs";
import { a as g } from "./chunk-YHTAXIZS.mjs";
import { a as I } from "./chunk-SJ7DPF6D.mjs";
import { b as h } from "./chunk-MLLVM74B.mjs";
import { e as b } from "./chunk-QDRY7D6I.mjs";
import { e as x } from "./chunk-XAWZUW37.mjs";
import { a as d } from "./chunk-VD6KMVU6.mjs";
import { a as p } from "./chunk-QFU6OGL3.mjs";
import { a } from "./chunk-2FCXHKEL.mjs";
import { a as q } from "./chunk-SWYZG2NI.mjs";
import { e as r } from "./chunk-WLHSDIGQ.mjs";
var o = r(a());
function C(c) {
  return (0, o.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    viewBox: "0 0 12 12",
    ...c,
    children: [
      (0, o.jsx)("path", {
        d: "M 5.25 1 C 7.597 1 9.5 2.903 9.5 5.25 C 9.5 7.597 7.597 9.5 5.25 9.5 C 2.903 9.5 1 7.597 1 5.25 C 1 2.903 2.903 1 5.25 1 Z",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, o.jsx)("path", {
        d: "M 8.5 8.5 L 10.5 10.5",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
}
var n = r(q());
var y = "svpr0nh",
  T = "s1px9f5q";
var B = "cxrvkbb",
  L = "spbz6cs",
  M = "c1t4ivzv";
var e = r(a()),
  K = () => {},
  ae = n.default.forwardRef(function (S, w) {
    let {
        value: i,
        onChange: s,
        enabled: k,
        large: R,
        className: E,
        autoFocus: H,
        onKeyDown: W,
        isIconVisible: l = !0,
        placeholder: z = "Search",
        customTextStyle: D = !1,
        showClearButton: P = !1,
        testId: u = "search-bar",
        inputId: N,
        tabIndex: V,
        ...F
      } = S,
      f = n.default.useRef(null),
      G = d(w, f),
      O = n.default.useCallback(() => {
        let t = f.current;
        t && t.focus();
      }, []),
      j = n.default.useCallback(
        (t) => {
          (t.preventDefault(), t.stopPropagation(), s("", !0, K));
        },
        [s]
      ),
      m = P && i.length > 0;
    return (0, e.jsxs)(x, {
      className: p(l && y, m && B, E),
      large: R,
      "data-testid": `${u}-input-wrapper`,
      onClick: O,
      ...F,
      children: [
        l &&
          (0, e.jsx)(h, {
            className: T,
            children: (0, e.jsx)(C, { role: "img", "aria-label": "Search" }),
          }),
        (0, e.jsx)(b, {
          id: N,
          ref: G,
          placeholder: z,
          constantChange: !0,
          value: i,
          onChange: s,
          enabled: k,
          className: p(L, D && M),
          autoFocus: H,
          onKeyDown: W,
          "data-testid": `${u}-input`,
          tabIndex: V,
        }),
        m &&
          (0, e.jsx)(v, {
            icon: (0, e.jsx)(I, {}),
            className: g,
            onMouseDown: j,
            label: "Clear search filter",
            tabIndex: -1,
          }),
      ],
    });
  });
export { C as a, ae as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-MW4ZZDFU.mjs.map
