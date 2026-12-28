import { f as Z } from "./chunk-XAWZUW37.mjs";
import { b as X } from "./chunk-P6Q3LWLD.mjs";
import { b as Y } from "./chunk-TS24LVSZ.mjs";
import { a as Q } from "./chunk-VD6KMVU6.mjs";
import { d as J } from "./chunk-2VCLZHP2.mjs";
import { a as G } from "./chunk-QFU6OGL3.mjs";
import { d as fe } from "./chunk-3WKMMIQB.mjs";
import { a as q } from "./chunk-2FCXHKEL.mjs";
import { a as V } from "./chunk-SWYZG2NI.mjs";
import { k as $ } from "./chunk-7TIAP3O4.mjs";
import { e as b } from "./chunk-WLHSDIGQ.mjs";
var W = b(V());
var _ = "i1v4gay9";
var j = b(V());
function ee(o, t) {
  return (0, j.useMemo)(() => {
    if (o) return o;
    if (t) return `nofill-${Math.random().toString(16).slice(2)}`;
  }, [o, t]);
}
function te(o) {
  return o !== "off" ? o : $() ? "off" : "nope";
}
var r = b(V());
var ne = b(fe());
function re(o) {
  return new ne.default("LTR").getDirection(o) === "RTL" ? "rtl" : "ltr";
}
function oe({
  ref: o,
  value: t,
  enabled: p = !0,
  autoFocus: C,
  constantChange: R,
  stopUpDownKeyPropagation: H = !0,
  stopUpDownKeyHandling: E = !0,
  changeOnBlur: I = !0,
  blurOnEnter: D = !1,
  newlinesOnEnter: S = !1,
  selectOnFocus: k = !0,
  direction: O,
  truncate: F = !1,
  onChange: m,
  onBlur: x,
  onFocus: y,
  onKeyDown: L,
  onScroll: M,
}) {
  let h = r.default.useRef(null),
    P = Q(o, h),
    [s, c] = r.default.useState(t),
    v = r.default.useRef(!1),
    a = r.default.useRef(),
    f = r.default.useRef(),
    u = r.default.useCallback(() => {
      ((a.current = void 0), c(t));
    }, [t]),
    l = r.default.useCallback(
      (e, i, n) => {
        if (!p) return;
        let g = a.current;
        (n === "blur" && g !== e) ||
          (n === "enter" && g !== e && f.current === e) ||
          (m(e, !0, u, i), (a.current = void 0), (f.current = e));
      },
      [p, m, u]
    ),
    d = X(),
    [A, K] = r.default.useState(d);
  (d !== A && (K(d), c(t)),
    r.default.useLayoutEffect(() => {
      ((a.current = void 0), (f.current = void 0));
    }, [d]));
  let [B, N] = r.default.useState(t);
  t !== B && (N(t), c(t));
  let w = r.default.useRef(t);
  r.default.useLayoutEffect(() => {
    t !== w.current &&
      ((w.current = t),
      a.current !== t && (a.current = void 0),
      f.current !== t && (f.current = void 0));
  }, [t]);
  let T = (0, r.useMemo)(() => O ?? re(s), [O, s]);
  r.default.useEffect(() => {
    if (!p || !C) return;
    let e = h.current;
    e && setTimeout(() => e.focus(), 0);
  }, [p, C]);
  let ie = r.default.useCallback(
      (e) => {
        let n = e.currentTarget.value;
        (c(n), (a.current = n === t && !R ? void 0 : n), R && m(n, !1, u, e));
      },
      [m, u, R, t]
    ),
    se = r.default.useCallback(
      (e) => {
        let i = v.current;
        i ? u() : I && l(s, e, "blur");
        let n = document.getSelection(),
          g = e.currentTarget;
        (n && g && n.anchorNode && g.parentNode === n.anchorNode && n.empty(), x && x(e, i));
      },
      [I, x, u, l, s]
    ),
    ue = r.default.useCallback(
      (e) => {
        if (k) {
          let i = e.currentTarget;
          (setTimeout(function () {
            (document.activeElement === i && i.select(), y?.(e));
          }, 0),
            (v.current = !1));
        } else y?.(e);
      },
      [y, k]
    ),
    le = r.default.useCallback(
      (e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) {
          e.stopPropagation();
          return;
        }
        let n = e.currentTarget,
          z = (n.selectionEnd || 0) - (n.selectionStart || 0) === 0;
        switch (e.key) {
          case "ArrowUp":
          case "ArrowDown":
            (H && e.stopPropagation(), E && e.preventDefault());
            break;
          case "ArrowLeft": {
            let U = T === "ltr" ? 0 : n.value.length;
            (n.selectionStart === U && z && e.preventDefault(), e.stopPropagation());
            break;
          }
          case "ArrowRight": {
            let U = T === "ltr" ? n.value.length : 0;
            (n.selectionEnd === U && z && e.preventDefault(), e.stopPropagation());
            break;
          }
          case "Enter": {
            if (n instanceof HTMLTextAreaElement) {
              if (S || e.shiftKey) break;
              e.preventDefault();
            }
            (l(n.value, e, "enter"), D && n.blur());
            break;
          }
          case "Escape":
            ((a.current = void 0),
              c(t),
              (v.current = !0),
              (n.value = t),
              n.blur(),
              e.preventDefault());
            break;
        }
        L?.(e);
      },
      [L, H, E, l, t, D, S, T]
    ),
    ce = r.default.useCallback(
      (e) => {
        (F && document.activeElement !== e.currentTarget && (e.currentTarget.scrollLeft = 0),
          M?.(e));
      },
      [M, F]
    );
  return {
    elementRef: P,
    internalValue: s,
    internalDirection: T,
    changeHandler: ie,
    blurHandler: se,
    focusHandler: ue,
    keyDownHandler: le,
    scrollHandler: ce,
  };
}
var ae = b(q()),
  ke = W.default.memo(
    W.default.forwardRef(function (t, p) {
      let {
          value: C,
          enabled: R = !0,
          readOnly: H,
          autoFocus: E,
          constantChange: I,
          changeOnBlur: D = !0,
          blurOnEnter: S = !1,
          onChange: k,
          onBlur: O,
          onFocus: F,
          onKeyDown: m,
          onContextMenu: x,
          onScroll: y,
          className: L,
          stopUpDownKeyPropagation: M = !0,
          truncate: h = !0,
          disabledIsReadOnly: P = !0,
          autoComplete: s = "off",
          selectOnFocus: c,
          name: v,
          ...a
        } = t,
        f = ee(v, s === "off"),
        u = Y(H),
        l = R && !u,
        {
          elementRef: d,
          internalValue: A,
          changeHandler: K,
          blurHandler: B,
          focusHandler: N,
          keyDownHandler: w,
          scrollHandler: T,
        } = oe({
          ref: p,
          value: C,
          enabled: l,
          autoFocus: E,
          constantChange: I,
          changeOnBlur: D,
          blurOnEnter: S,
          stopUpDownKeyPropagation: M,
          selectOnFocus: c,
          truncate: h,
          onChange: k,
          onBlur: O,
          onFocus: F,
          onKeyDown: m,
          onScroll: y,
        });
      return (0, ae.jsx)("input", {
        ref: d,
        type: "text",
        className: G(Z, _, h && J, L),
        value: A,
        onChange: K,
        readOnly: P ? !l : void 0,
        disabled: P && A.length > 0 ? void 0 : !l,
        onBlur: B,
        onFocus: N,
        onKeyDown: w,
        onScroll: T,
        onContextMenu: x,
        autoFocus: E,
        name: f,
        autoComplete: te(s),
        autoCorrect: "off",
        spellCheck: !1,
        "data-1p-ignore": !0,
        ...a,
      });
    })
  );
export { ee as a, te as b, re as c, oe as d, ke as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-QDRY7D6I.mjs.map
