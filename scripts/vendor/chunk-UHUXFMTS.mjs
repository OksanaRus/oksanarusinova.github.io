import { a as O } from "./chunk-OGQCKB6U.mjs";
import { b as I, d as z } from "./chunk-JGOXISBR.mjs";
import { d as x } from "./chunk-JISO7MHF.mjs";
import { a as h } from "./chunk-QFU6OGL3.mjs";
import { a as R } from "./chunk-2FCXHKEL.mjs";
import { a as u } from "./chunk-SWYZG2NI.mjs";
import { c as P } from "./chunk-7TIAP3O4.mjs";
import { c as E } from "./chunk-4JY5UMT2.mjs";
import { e as l } from "./chunk-WLHSDIGQ.mjs";
var B = l(u()),
  k = B.default.createContext("visible");
k.displayName = "ModalVisibilityContext";
var H = l(u()),
  g = (0, H.createContext)(void 0);
g.displayName = "ModalZIndexContext";
var e = l(u());
var N = "m1yqxjr3",
  V = "mda3r23",
  K = "h1hpwl3p",
  S = "m3ez42g",
  W = "mdwzgzi",
  q = "h1qy9kpq",
  L = "m1vb3zu0";
var A = "c8u6gve";
var m = l(u()),
  p = (0, m.createContext)(null);
p.displayName = "ModalIdContext";
function y(o) {
  return `${o}-title`;
}
function Me() {
  let o = (0, m.useContext)(p);
  if (o) return y(o);
}
var a = l(R()),
  M = "data-is-modal",
  Ne = `[${M}="true"]`;
function Ve() {
  return !!document.activeElement?.closest(`[${M}]`);
}
var Ke = e.default.forwardRef(function (
  {
    visible: n,
    onDismiss: t,
    children: f,
    focusTrapEnabled: b = !0,
    animationEnabled: d = !0,
    style: s,
    noPointerEvents: c,
    backdropClassName: j,
    className: Z,
    hasBackdrop: $,
    zIndex: F,
    mountedWhenHidden: U = !1,
    mode: Y,
    variant: w = "default",
    darkOnDark: G = !1,
    fixPositionAfterMount: J = !1,
    ...Q
  },
  X
) {
  let T = (0, e.useId)(),
    i = (0, e.useContext)(k) === "visible" && n,
    C = e.default.useRef(),
    _ = (0, e.useContext)(g),
    D = F ?? _,
    ee = de(w),
    oe = se(w, G),
    re = (0, e.useCallback)((r) => {
      r.key === "Escape" && (C.current = document.activeElement);
    }, []),
    te = (0, e.useCallback)(
      (r) => {
        if (r.key === "Escape" && t) {
          if (document.activeElement !== C.current) return;
          (t("escapeKey"), r.stopPropagation());
        }
      },
      [t]
    ),
    v = (0, e.useRef)(!1),
    ae = (0, e.useCallback)((r) => {
      v.current = r.target === r.currentTarget;
    }, []),
    ne = (0, e.useCallback)(
      (r) => {
        v.current && ((v.current = !1), r.target === r.currentTarget && t && t("backdropClick"));
      },
      [t]
    );
  return !i && !U
    ? null
    : (0, a.jsx)(I, {
        mode: Y,
        children: (0, a.jsx)(x, {
          mode: ee,
          children: (0, a.jsx)(x, {
            mode: oe,
            children: (0, a.jsx)("div", {
              className: h(N, i && $ && K, c && S, j),
              onMouseDown: ae,
              onMouseUp: ne,
              onKeyDown: te,
              onKeyDownCapture: re,
              style: O(D) ? { zIndex: D } : void 0,
              children: (0, a.jsx)(ce, {
                fixPositionAfterMount: J,
                visible: i,
                children: (0, a.jsx)(z, {
                  focusTrapActive: i && b,
                  ref: X,
                  className: h(W, !i && q, Z, !P() && A, d && i && L),
                  style: s,
                  onClick: le,
                  role: "dialog",
                  "aria-modal": !0,
                  "aria-labelledby": y(T),
                  [M]: "true",
                  ...Q,
                  children: (0, a.jsx)(p.Provider, { value: T, children: f }),
                }),
              }),
            }),
          }),
        }),
      });
});
function le(o) {
  o.stopPropagation();
}
function de(o) {
  switch (o) {
    case "default":
      return "modalVariantDefault";
    case "darker":
      return "modalVariantDarker";
    default:
      E(o, "Invalid modal variant");
  }
}
function se(o, n) {
  if (!(o !== "darker" || !n)) return "darkOnDarkModal";
}
function ce({ children: o, fixPositionAfterMount: n, visible: t }) {
  let [f, b] = (0, e.useState)(null),
    d = e.default.useRef(null);
  return (
    (0, e.useLayoutEffect)(() => {
      if (!n || !t) return;
      let s = ue(d);
      if (!s) return;
      let c = s.getBoundingClientRect().height;
      c && b(c);
    }, [n, t]),
    n ? (0, a.jsx)("div", { ref: d, style: { height: f || "auto" }, className: V, children: o }) : o
  );
}
function ue(o) {
  if (o && typeof o == "object") return o.current;
}
export { A as a, Me as b, k as c, g as d, Ne as e, Ve as f, Ke as g };
//# sourceMappingURL=https://app.framerstatic.com/chunk-UHUXFMTS.mjs.map
