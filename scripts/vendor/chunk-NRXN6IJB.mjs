import { c as I, n as k } from "./chunk-ICIRFXS3.mjs";
import { j as y } from "./chunk-QNW6ED2Z.mjs";
import { a as B } from "./chunk-OXL3FXK5.mjs";
import { a as g } from "./chunk-QD6AFLKE.mjs";
import { a as w } from "./chunk-QFU6OGL3.mjs";
import { a as C } from "./chunk-2FCXHKEL.mjs";
import { a as A } from "./chunk-SWYZG2NI.mjs";
import { e as v } from "./chunk-WLHSDIGQ.mjs";
var o = v(A());
var P = "p1j5whaq",
  O = "i190xtw4",
  N = "sptrpar",
  q = "s1laaeki",
  V = "ir4tltr",
  z = "pvix4vs",
  W = "i1tmo59k",
  D = "e1ojgdqj",
  K = "i1wtmfop",
  F = "slyvz40",
  G = "h166ubuf",
  J = "p1797vmk",
  S = "d13gkfvk",
  L = "ltrjzs0";
var a = v(C()),
  T = ["bottom", "top"];
function $({ enabled: e, defaultOpen: n }) {
  let [t, i] = (0, o.useState)(null),
    [s, l] = (0, o.useState)(n),
    r = (0, o.useCallback)(() => {
      e && (l(!0), t?.setAttribute("aria-expanded", "true"));
    }, [e, t]),
    p = (0, o.useCallback)(() => {
      (l(!1), t?.removeAttribute("aria-expanded"));
    }, [t]);
  return { anchorElement: t, setAnchorElement: i, isPopoverOpen: s, open: r, close: p };
}
function ee(e) {
  return (0, o.useMemo)(() => {
    let n = new Map();
    return (e.forEach((t) => R(t, n)), n);
  }, [e]);
}
function R(e, n) {
  if (e.type === "section") {
    e.items.forEach((t) => R(t, n));
    return;
  }
  n.set(e.value, e);
}
function oe() {
  let [e, n] = (0, o.useState)(-1),
    [t, i] = (0, o.useState)("nearest-edge"),
    s = (0, o.useCallback)((l, r) => {
      (n(l), i(r));
    }, []);
  return { scrollToIndex: e, scrollToAlignment: t, scrollItemIntoView: s };
}
function te({ inputRef: e, focusHandler: n, initialInputValue: t, changeHandler: i }) {
  (0, o.useLayoutEffect)(() => {
    let r = e.current;
    r && (r.focus(), n());
  }, [n, e]);
  let s = o.default.useRef(!1);
  return (
    (0, o.useLayoutEffect)(() => {
      s.current || ((s.current = !0), t && i(t, !1, () => {}));
    }),
    {
      handleInputChange: (0, o.useCallback)(
        (r, p, d, c) => {
          p || i(r, p, d, c);
        },
        [i]
      ),
    }
  );
}
function ne({
  anchorElement: e,
  isOpen: n,
  menuClassName: t,
  menuWidth: i,
  menuMinWidth: s,
  alignSelf: l = "start",
  attachTo: r = T,
  onClose: p,
  children: d,
}) {
  let [c, f] = (0, o.useState)(0);
  (0, o.useLayoutEffect)(() => {
    if (!e) return;
    let u = () => {
      let x = e.getBoundingClientRect().height;
      f(x);
    };
    u();
    let m = new ResizeObserver(u);
    return (m.observe(e), () => m.disconnect());
  }, [e]);
  let h = (0, o.useMemo)(
    () =>
      e
        ? { x: g.values.popoverAnchorInset, y: -(c - g.values.popoverAnchorInset) }
        : { x: 0, y: 0 },
    [e, c]
  );
  return !n || !e
    ? null
    : (0, a.jsx)(y, {
        className: w(P, t),
        style: { width: i, minWidth: s },
        showArrow: !1,
        focusTrapEnabled: !1,
        anchor: e,
        alignSelf: l,
        attachTo: r,
        offset: h,
        animateAppear: !1,
        backdropEnabled: !0,
        onClose: p,
        children: d,
      });
}
function re({
  listBoxId: e,
  showList: n,
  large: t,
  displayItems: i,
  checkedItems: s,
  highlightedIndex: l,
  scrollToIndex: r,
  scrollToAlignment: p,
  onSelect: d,
  onHighlight: c,
  stickySectionHeaders: f,
  noSearchResultsEnabled: h,
  isOpen: u,
  flatList: m,
}) {
  let x = h && u && m.length === 0,
    b = n && !x;
  return (0, a.jsxs)(a.Fragment, {
    children: [
      b && (0, a.jsx)("div", { className: S }),
      b &&
        (0, a.jsx)("div", {
          id: e,
          role: "listbox",
          className: L,
          children: (0, a.jsx)(k, {
            large: t,
            items: i,
            checkedItems: s,
            highlightedIndex: l,
            scrollToIndex: r,
            scrollToAlignment: p,
            onSelect: d,
            onHighlight: c,
            shrinkCompletionLabel: !0,
            stickySectionHeaders: f,
          }),
        }),
      x && (0, a.jsx)(B, { className: I, icon: null, title: void 0, body: "No search results" }),
    ],
  });
}
function ie(e) {
  e.target instanceof HTMLInputElement || e.preventDefault();
}
export {
  O as a,
  N as b,
  q as c,
  V as d,
  z as e,
  W as f,
  D as g,
  K as h,
  F as i,
  G as j,
  J as k,
  T as l,
  $ as m,
  ee as n,
  oe as o,
  te as p,
  ne as q,
  re as r,
  ie as s,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-NRXN6IJB.mjs.map
