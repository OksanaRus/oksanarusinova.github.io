import { a as ie } from "./chunk-SLIYVOQ7.mjs";
import { a as ft } from "./chunk-ZWINIKPS.mjs";
import { a as mt } from "./chunk-YHTAXIZS.mjs";
import { j as ct } from "./chunk-QNW6ED2Z.mjs";
import { a as lt } from "./chunk-GVYYDRD3.mjs";
import { a as nt } from "./chunk-DUYSTODU.mjs";
import { a as dt } from "./chunk-OXL3FXK5.mjs";
import { b as Pe } from "./chunk-MLLVM74B.mjs";
import { a as ut } from "./chunk-ZN6XA7TQ.mjs";
import { d as it } from "./chunk-OHGUXAA3.mjs";
import { e as ht } from "./chunk-QDRY7D6I.mjs";
import { e as pt } from "./chunk-XAWZUW37.mjs";
import { a as st } from "./chunk-LXAF5KZK.mjs";
import { b as at } from "./chunk-TS24LVSZ.mjs";
import { a as rt } from "./chunk-VD6KMVU6.mjs";
import { a as We } from "./chunk-PWRZTSCR.mjs";
import { a as T } from "./chunk-QD6AFLKE.mjs";
import { c as Ze, d as et, e as tt, f as ot } from "./chunk-IMG6DEFK.mjs";
import { a as W } from "./chunk-QFU6OGL3.mjs";
import { a as ge } from "./chunk-AYNVEX5D.mjs";
import { a as xe } from "./chunk-2FCXHKEL.mjs";
import { a as be } from "./chunk-SWYZG2NI.mjs";
import { J as Qe, k as Je } from "./chunk-7TIAP3O4.mjs";
import { e as $ } from "./chunk-WLHSDIGQ.mjs";
var h = $(be());
var Ae = T.values.inputHeight,
  bt = 44,
  Fe = `calc(${T.css.panelMinWidth} - ${T.css.panelPadding} * 2)`,
  se = 5;
var xt = Ae * 10,
  gt = "l18ynxwu",
  Ct = "l18so0ry",
  It = "slepa9p",
  ro = 12,
  io = 8,
  yt = ro + io,
  vt = "cskm1h4",
  Ve = "r1optlid",
  Ne = "r14t1omp",
  wt = "r10fzppx",
  Lt = "rtnyaud",
  Bt = "h1twq108",
  St = "dryng7g",
  Rt = "sn2dvvk",
  Q = "rhmoagt",
  Ce = "r17etvq1",
  ze = "r13h07hn",
  Et = "r8ysuk9",
  kt = "r15i2pmv",
  Ie = "rkmlc9c",
  De = "ic8izch",
  Tt = "r1fwez1w",
  Ht = "nghplyg",
  Ot = "i5zyxfp";
var Wt = $(be());
var Ke = $(xe());
function At({
  items: e,
  checkedItems: t,
  highlightedIndex: i,
  scrollToIndex: o,
  scrollToAlignment: l,
  onHighlight: s,
  onSelect: u,
  shrinkCompletionLabel: n,
  large: C,
  stickySectionHeaders: S = !0,
  containOverscroll: B,
}) {
  let d = (0, Wt.useRef)(null);
  return (0, Ke.jsx)(it, {
    className: It,
    items: e,
    heightForItem: Vt,
    marginTopForItem: Nt,
    stickyHeaderLevelForItem: S ? lo : void 0,
    keyForItem: so,
    scrollToIndex: o,
    scrollToAlignment: l,
    onMouseLeave: (r) => s(void 0, -1, r),
    containOverscroll: B,
    scrollPaddingBottom: se * 2,
    stickyHeaderTopOffset: -se,
    children: ({ item: r, index: w }) => {
      let b = zt(r),
        I = b || r.enabled !== !1,
        y = t?.includes(r.value),
        R = r.title ?? r.value;
      return (0, Ke.jsx)(Pt, {
        large: C,
        type: r.type,
        id: r.value,
        index: w,
        title: R,
        titleContent: b ? void 0 : r.titleContent,
        description: b ? R : r.description,
        subtitle: b ? void 0 : r.subtitle,
        label: r.label,
        labelWhenItemHighlighted: r.labelWhenItemHighlighted,
        highlighted: w === i,
        onHighlight: s,
        onSelect: u,
        enabled: I,
        selectable: !b && I,
        prevMousePositionRef: d,
        shrinkLabel: n,
        checked: y,
        onLabelClick: b ? r.onLabelClick : void 0,
        icon: b ? void 0 : r.icon,
      });
    },
  });
}
function Ft(e, t) {
  let i = 0;
  for (let [o, l] of e.entries()) if (((i += Vt(l) + Nt(l, o)), i > t)) return !0;
  return !1;
}
function Vt(e) {
  return e.type === "option" && e.subtitle ? bt : Ae;
}
function Nt(e, t) {
  return zt(e) ? (t === 0 ? 0 : T.values.inputSpacing) : e.subtitle && t > 0 ? 5 : 0;
}
function so(e) {
  return e.value;
}
function zt(e) {
  return e.type === "section";
}
function lo(e) {
  return e.type === "section" ? "primary" : "off";
}
var ye = $(be()),
  Dt = (e, t) => {
    let i = (0, ye.useRef)(null);
    return (0, ye.useCallback)(
      (o) => {
        if (!Je()) return e(o);
        let l = t ?? i,
          { clientX: s, clientY: u } = o,
          n = l.current;
        if (((l.current = { x: s, y: u }), !!n && (n.x !== s || n.y !== u))) return e(o);
      },
      [t, e]
    );
  };
var c = $(be());
var ao = "__no-items-placeholder__";
function _t({
  items: e,
  value: t,
  onChange: i,
  onInsertItem: o,
  scrollItemIntoView: l,
  enabled: s = !0,
  openOnFocus: u = !0,
  showAllWhenOpened: n = !0,
  autoCompleteEnabled: C = !0,
  autoHighlightFirstMatch: S = !0,
  clearSelectionOnEmptySearch: B = !1,
  closeAutoCompleteOnSelect: d = !0,
  searchItemValue: r = !1,
  sortByRelevance: w = !0,
  sortSectionsByRelevance: b,
  getSearchTokens: I,
  noSearchResultsEnabled: y = !1,
  closeAutoCompleteOnEmptySearch: R = !1,
  noItems: H,
}) {
  let K = (0, c.useRef)(t);
  K.current = t;
  let [x, L] = (0, c.useState)(!1),
    [E, N] = (0, c.useState)(t),
    Z = (0, c.useMemo)(() => jt(e), [e]),
    [G, ee] = (0, c.useState)(-1),
    [U, z] = (0, c.useState)(void 0),
    q = (0, c.useMemo)(() => {
      if (H) return { type: "option", value: ao, title: H, enabled: !1 };
    }, [H]),
    [F, le] = (0, c.useState)(() => (e.length === 0 && q ? [q] : Ut(e))),
    V = (0, c.useRef)(null),
    Y = (0, c.useRef)(G);
  Y.current = G;
  let ae = (0, c.useRef)(x);
  ae.current = x;
  let te = (0, c.useRef)(!1),
    ce = (0, c.useRef)(e);
  (c.default.useEffect(() => {
    s || L(!1);
  }, [s]),
    c.default.useEffect(() => {
      if (!x || !V.current) return;
      let a = (m) => {
        m.target instanceof Element &&
          m.target.contains(V.current) &&
          m.target !== V.current &&
          (L(!1), window.removeEventListener("scroll", a, { capture: !0 }));
      };
      return (
        window.addEventListener("scroll", a, { capture: !0 }),
        () => window.removeEventListener("scroll", a, { capture: !0 })
      );
    }, [x]));
  let [ue, we] = (0, c.useState)(t);
  (t !== ue && (we(t), N(t)),
    (0, c.useEffect)(() => {
      let a = ce.current;
      ce.current = e;
      let m = te.current && n && a.length === 0 && e.length > 0;
      (!ae.current && !m) || (V.current && O(V.current.value, "previous"));
    }, [e]));
  let v = (0, c.useCallback)(
      (a, m, f = !0) => {
        (ee(m), z(a), a && f && l(m, x ? "nearest-edge" : "center"));
      },
      [l, x]
    ),
    Le = (0, c.useCallback)(
      (a, m, f) => {
        v(a, m, !1);
      },
      [v]
    ),
    me = (0, c.useCallback)(
      (a, m = !0) => {
        if (!a) return (v(void 0, -1, m), !1);
        let f = F.findIndex((g) => g.value === a);
        return f < 0 ? !1 : (v(a, f, m), !0);
      },
      [F, v, e]
    ),
    oe = (0, c.useRef)(!1),
    O = (0, c.useCallback)(
      (a, m) => {
        let f = a.trim().toLocaleLowerCase();
        if (R && f === "") {
          L(!1);
          return;
        }
        let g = m === "previous" ? oe.current : m;
        if ((ge(m) && (oe.current = m), e.length === 0)) {
          (le(q ? [q] : _e), L(!!q), v(void 0, -1));
          return;
        }
        let D = I ? I(f) : new Set(f.split(" ").filter(Boolean)),
          de = mo(e, f, D, w, b, r, g),
          M = Ut(de),
          X = de.length > 0 || (y && f !== "");
        if ((le(M), L(X), g)) {
          let j = M.findIndex((Oe) => qe(Oe, r).toLocaleLowerCase() === f),
            J = j >= 0 ? j : Y.current,
            He = M[J];
          v(He?.value, J);
        } else {
          let { item: j, index: J } = qt(-1, M, !1, !1);
          !S || !j || (B && !f) ? v(void 0, -1) : v(j.value, J);
        }
      },
      [I, e, w, b, r, v, S, B, y, R, q]
    ),
    Be = (0, c.useCallback)(() => {
      s && C && ((te.current = !0), u && (E || O(E, n)));
    }, [s, C, u, E, O, n]),
    Se = (0, c.useCallback)(() => {
      ((te.current = !1), L(!1));
    }, []),
    Re = (0, c.useCallback)(() => L(!1), []),
    _ = (0, c.useCallback)(() => {
      x || (s && C && O(E, n));
    }, [x, s, C, O, E, n]),
    Ee = (0, c.useCallback)(
      (a) => {
        if (
          x &&
          !(a.target instanceof HTMLInputElement || a.target instanceof HTMLTextAreaElement)
        ) {
          L(!1);
          return;
        }
        (_(), V.current?.focus());
      },
      [_, x]
    ),
    ke = (0, c.useCallback)(
      (a, m, f, g) => {
        (N(a),
          i(
            a,
            m,
            () => {
              N(K.current);
            },
            g
          ),
          m ? L(!1) : O(a, !1));
      },
      [i, O]
    ),
    ne = (0, c.useCallback)(
      (a, m, f) => {
        let g = F[m];
        if (g)
          if (o) g.type === "option" && o(g, f);
          else {
            let D = qe(g, r);
            (N(D),
              i(
                g.value,
                !0,
                () => {
                  N(K.current);
                },
                f
              ));
          }
        d ? L(!1) : (O(K.current, !1), v(g?.value, m, !1));
      },
      [F, O, i, o, r, d, v]
    ),
    Te = (0, c.useCallback)(
      (a) => {
        if (!s || Qe(a)) return;
        if (!x) {
          (a.key === "ArrowDown" || a.key === "ArrowUp") && _();
          return;
        }
        let m = Y.current;
        switch (a.key) {
          case "Enter": {
            if (m < 0) return;
            let f = F[m];
            if (f?.type !== "option") return;
            (ve(a), ne(f.value, m, a));
            return;
          }
          case "ArrowDown":
          case "ArrowUp": {
            let f = a.key === "ArrowUp",
              { item: g, index: D } = qt(m, F, f, !a.repeat);
            if (!S && m >= 0 && D > m && f) {
              (ve(a), v(void 0, -1));
              return;
            }
            if (D < 0 || !g) return;
            (ve(a), v(g.value, D));
            return;
          }
          case "Escape": {
            (ve(a), L(!1));
            return;
          }
        }
      },
      [s, F, v, ne, S, x, _, E]
    );
  return {
    inputRef: V,
    internalValue: E,
    flatList: F,
    isOpen: x,
    highlightedIndex: G,
    highlightedItemId: U,
    longestOption: Z,
    highlightItemByValue: me,
    focusHandler: Be,
    blurHandler: Se,
    closeHandler: Re,
    clickHandler: Ee,
    keydownHandler: Te,
    highlightHandler: Le,
    selectHandler: ne,
    changeHandler: ke,
  };
}
function jt(e) {
  if (e.length < 1) return null;
  function t(o, l) {
    if (!o) return !1;
    if (!l) return !0;
    let s = o.title ?? o.value,
      u = l.title ?? l.value;
    return s.length > u.length;
  }
  let i = null;
  return (
    e.forEach((o) => {
      if (o.type === "section") {
        let l = jt(o.items);
        t(l, i) && (i = l);
        return;
      }
      t(o, i) && (i = o);
    }),
    i
  );
}
function co(e, t) {
  return e.value === t
    ? e.weight * 1e3
    : e.value.startsWith(t)
      ? e.weight * 300
      : e.value.includes(t)
        ? e.weight * 100
        : 0;
}
function uo(e, t, i) {
  let o = 0;
  for (let l of e) o += co(l, t);
  if (o > 0) return o;
  for (let l of i) {
    let s = !1;
    for (let u of e)
      u.value.startsWith(l)
        ? ((o += u.weight * 10), (s = !0))
        : u.value.includes(l) && ((o += u.weight), (s = !0));
    if (!s) return 0;
  }
  return o;
}
function qe(e, t) {
  return !e.title || t ? e.value : e.title;
}
function Kt(e, t, i, o) {
  let u = [{ value: qe(e, o).toLocaleLowerCase(), weight: 3 }];
  e.label &&
    typeof e.label == "string" &&
    u.push({ value: e.label.toLocaleLowerCase(), weight: 1 });
  for (let n of e.searchKeywords ?? []) u.push({ value: n.toLocaleLowerCase(), weight: 1 });
  return uo(u, t, i);
}
function Ue(e) {
  e.sort((t, i) => i.score - t.score);
}
var _e = [];
function Ho(e) {
  return e.type === "section";
}
function mo(e, t, i, o, l, s, u) {
  if (u) return e;
  let n = [],
    C = [];
  for (let r of e) {
    if (r.type === "option") {
      let y = Kt(r, t, i, s);
      y > 0 && n.push({ item: r, score: y });
      continue;
    }
    let w = [],
      b = 0;
    for (let y of r.items) {
      let R = Kt(y, t, i, s);
      if (R === 0) continue;
      let H = { item: y, score: R };
      (w.push(H), (b = Math.max(H.score, b)));
    }
    if (b === 0) continue;
    o && Ue(w);
    let I = w.map((y) => y.item);
    C.push({ item: { ...r, items: I }, score: b });
  }
  o && (Ue(n), l !== !1 && Ue(C));
  let S = n.map(({ item: r }) => r),
    B = C.map(({ item: r }) => r),
    d = [...S, ...B];
  return d.length === 0 ? _e : d;
}
function Ut(e) {
  if (e.length === 0) return _e;
  let t = [];
  return (
    e.forEach((i) => {
      (t.push(i), i.type === "section" && t.push(...i.items));
    }),
    t
  );
}
function qt(e, t, i, o) {
  let l = i ? -1 : 1,
    s = e;
  for (let u = 0; u < t.length; u++) {
    ((s += l), s >= t.length ? (s = o ? 0 : t.length - 1) : s < 0 && (s = o ? t.length - 1 : 0));
    let n = t[s];
    if (n && n.type === "option" && n.enabled !== !1) return { item: n, index: s };
  }
  return { item: null, index: -1 };
}
function ve(e) {
  (e.preventDefault(), e.stopPropagation());
}
var p = $(xe());
function po() {}
var fo = { x: 0, y: T.values.inputSpacing },
  ho = ["bottom", "top"],
  $t = h.default.forwardRef(function (t, i) {
    let {
        id: o,
        items: l,
        value: s,
        large: u,
        searchItemValue: n = !1,
        autoCompleteEnabled: C = !0,
        autoHighlightFirstMatch: S = !0,
        onChange: B,
        onInsertItem: d,
        onBlur: r,
        onFocus: w,
        constantChange: b = !1,
        menuWidth: I = Fe,
        menuMinWidth: y,
        menuClassName: R,
        menuWithin: H,
        menuThemeBehavior: K,
        menuOffset: x = fo,
        enabled: L = !0,
        readOnly: E,
        alignSelf: N = "start",
        openOnFocus: Z,
        showAllWhenOpened: G,
        getSearchTokens: ee,
        shrinkCompletionLabel: U = !0,
        clearSelectionOnEmptySearch: z,
        closeAutoCompleteOnSelect: q,
        sortSectionsByRelevance: F,
        renderInput: le,
        checkedItems: V,
        onOpenChange: Y,
        backdropEnabled: ae = !1,
        stickySectionHeaders: te,
        containOverscroll: ce,
        noSearchResultsEnabled: ue = !1,
        closeAutoCompleteOnEmptySearch: we,
        noItems: v,
        ...Le
      } = t,
      me = at(E),
      oe = L && !me,
      [O, Be] = (0, h.useState)(-1),
      [Se, Re] = (0, h.useState)("nearest-edge"),
      _ = h.default.useCallback((k, P) => {
        (Be(k), Re(P));
      }, []),
      [Ee, ke] = (0, h.useState)(I === "fit-content" || I === "input-width" ? Fe : I),
      [ne, Te] = (0, h.useState)(x),
      a = (0, h.useCallback)(
        (k, P, re, he) => {
          ((P || b) && B(k, P, re, he), P || _(-1, "nearest-edge"));
        },
        [B, b, _]
      ),
      {
        inputRef: m,
        internalValue: f,
        flatList: g,
        highlightedIndex: D,
        highlightedItemId: de,
        isOpen: M,
        longestOption: X,
        focusHandler: j,
        blurHandler: J,
        closeHandler: He,
        clickHandler: Oe,
        keydownHandler: Ge,
        highlightHandler: Xe,
        selectHandler: Xt,
        changeHandler: Yt,
      } = _t({
        items: l,
        value: s,
        searchItemValue: n,
        onChange: a,
        onInsertItem: d,
        autoCompleteEnabled: C,
        autoHighlightFirstMatch: S,
        scrollItemIntoView: _,
        enabled: oe,
        openOnFocus: Z,
        showAllWhenOpened: G,
        clearSelectionOnEmptySearch: z,
        closeAutoCompleteOnSelect: q,
        getSearchTokens: ee,
        sortSectionsByRelevance: F,
        noSearchResultsEnabled: ue,
        closeAutoCompleteOnEmptySearch: we,
        noItems: v,
      });
    h.default.useEffect(() => {
      Y?.(M);
    }, [M, Y]);
    let Jt = (k) => {
        (j(), w && w(k));
      },
      Qt = (k) => {
        (J(), r && r(k));
      },
      pe = (0, h.useRef)(null),
      Zt = rt(i, m),
      fe = `${o ?? "combobox"}_listbox`,
      Ye = V !== void 0;
    return (
      (0, h.useEffect)(() => {
        let k;
        switch (I) {
          case "input-width": {
            let P = pe.current;
            if (!P) return;
            k = P.offsetWidth;
            break;
          }
          case "fit-content": {
            let P = pe.current,
              re = M ? document.getElementById(fe)?.firstElementChild : null;
            if (!X || !P || !re) return;
            let he = W(Ve, u && Ne),
              eo = bo(X, he, re),
              Me = typeof X.label == "string" ? X.label : void 0,
              to = Me ? Gt(Me, W(he, Ie), re) : 0,
              oo = Ye ? yt : 0,
              no = T.values.inputSpacing + (Me ? T.values.inputSpacing * 2 : 5);
            k = Math.min(eo + to + oo + se * 2 + no + 5, P.offsetWidth);
            break;
          }
          default:
            k = I;
        }
        (ke(k), Te({ ...x }));
      }, [I, X, x, u, Ye, M, fe]),
      (0, p.jsxs)(p.Fragment, {
        children: [
          le({
            focusHandler: Jt,
            changeHandler: Yt,
            highlightedItemId: de,
            internalValue: f,
            keydownHandler: Ge,
            isOpen: M,
            enabled: oe,
            readOnly: me,
            ref: Zt,
            blurHandler: Qt,
            closeHandler: He,
            listBoxId: fe,
            clickHandler: Oe,
            inputWrapperRef: pe,
            id: o,
            inputProps: Le,
          }),
          C &&
            M &&
            (0, p.jsxs)(ct, {
              themeBehavior: K,
              id: fe,
              role: "listbox",
              className: W(lt, gt, Ft(g, xt) && Ct, R),
              style: { width: Ee, minWidth: y },
              showArrow: !1,
              focusTrapEnabled: !1,
              containerStyleEnabled: !1,
              anchor: pe.current,
              alignSelf: N,
              offset: ne,
              within: H,
              attachTo: ho,
              animateAppear: !1,
              backdropEnabled: ae,
              onClose: po,
              children: [
                (0, p.jsx)(At, {
                  large: u,
                  items: g,
                  checkedItems: V,
                  highlightedIndex: D,
                  scrollToIndex: O,
                  scrollToAlignment: Se,
                  onSelect: Xt,
                  onHighlight: Xe,
                  shrinkCompletionLabel: U,
                  stickySectionHeaders: te,
                  containOverscroll: ce,
                }),
                ue &&
                  g.length === 0 &&
                  (0, p.jsx)(dt, {
                    className: Ht,
                    icon: null,
                    title: void 0,
                    body: "No search results",
                  }),
              ],
            }),
        ],
      })
    );
  }),
  tn = h.default.memo(
    h.default.forwardRef(function (t, i) {
      let {
          leftSlot: o,
          rightSlot: l,
          rightChevron: s,
          wrapperClassName: u,
          hasError: n,
          warning: C,
          ...S
        } = t,
        B = Ze();
      return (0, p.jsx)($t, {
        ...S,
        ref: i,
        renderInput: (d) =>
          (0, p.jsxs)(pt, {
            ref: d.inputWrapperRef,
            onClick: B ? tt(d.clickHandler) : d.clickHandler,
            className: u,
            hasError: n,
            warning: C,
            onMouseDown: (r) => {
              (xo(r), B && et(r.button) && d.clickHandler(r));
            },
            children: [
              o,
              (0, p.jsx)(ht, {
                id: t.id,
                name: t.name,
                role: "combobox",
                autoComplete: "off",
                "aria-expanded": d.isOpen,
                "aria-controls": d.listBoxId,
                "aria-activedescendant": d.highlightedItemId,
                value: d.internalValue,
                title: d.internalValue,
                constantChange: !0,
                onChange: d.changeHandler,
                onFocus: d.focusHandler,
                onBlur: d.blurHandler,
                onKeyDownCapture: d.keydownHandler,
                className: De,
                readOnly: d.readOnly,
                enabled: d.enabled,
                ...d.inputProps,
                ref: d.ref,
              }),
              l || (s && (0, p.jsx)(Pe, { className: W(mt, Tt), children: (0, p.jsx)(ut, {}) })),
            ],
          }),
      });
    })
  ),
  on = h.default.memo(
    h.default.forwardRef(function (t, i) {
      let { leftSlot: o, rightSlot: l, wrapperClassName: s, ...u } = t;
      return (0, p.jsx)($t, {
        ...u,
        ref: i,
        renderInput: (n) =>
          (0, p.jsxs)("div", {
            onClick: n.clickHandler,
            ref: n.inputWrapperRef,
            className: s,
            children: [
              o,
              (0, p.jsx)(ft, {
                id: t.id,
                role: "combobox",
                autoComplete: "off",
                "aria-expanded": n.isOpen,
                "aria-controls": n.listBoxId,
                "aria-activedescendant": n.highlightedItemId,
                value: n.internalValue,
                title: n.internalValue,
                constantChange: !0,
                onChange: n.changeHandler,
                onFocus: n.focusHandler,
                onBlur: n.blurHandler,
                onKeyDownCapture: n.keydownHandler,
                className: De,
                readOnly: n.readOnly,
                enabled: n.enabled,
                ...n.inputProps,
                rows: t.rows,
                ref: n.ref,
              }),
              l,
            ],
          }),
      });
    })
  ),
  Pt = h.default.memo(function (t) {
    let {
        type: i,
        id: o,
        index: l,
        title: s,
        titleContent: u,
        label: n,
        labelWhenItemHighlighted: C,
        description: S,
        subtitle: B,
        enabled: d,
        selectable: r,
        highlighted: w,
        prevMousePositionRef: b,
        onHighlight: I,
        onSelect: y,
        shrinkLabel: R,
        checked: H,
        large: K,
        testId: x,
        onLabelClick: L,
        icon: E,
      } = t,
      N = (0, h.useCallback)(
        (z) => {
          (je(z), I(r ? o : void 0, r ? l : -1, z));
        },
        [r, o, l, I]
      ),
      Z = (0, h.useCallback)(
        (z) => {
          (je(z), r && y(o, l, z));
        },
        [r, o, l, y]
      ),
      G = ot(Z, je),
      ee = Dt(N, b),
      U = i === "section";
    return (0, p.jsxs)(We, {
      id: o,
      role: "option",
      "aria-selected": w,
      className: W(wt, Ve, K && Ne, U && Rt, w && Bt, !d && St),
      title: S,
      direction: "row",
      alignItems: "center",
      gap: 0,
      paddingRight: n && !U ? T.css.inputSpacing : 5,
      paddingLeft: T.css.inputSpacing,
      justifyContent: "flex-start",
      onMouseMove: ee,
      ...G,
      children: [
        ge(H)
          ? (0, p.jsx)("div", { className: vt, children: H ? (0, p.jsx)(st, {}) : null })
          : null,
        (0, p.jsxs)(We, {
          direction: "row",
          alignItems: "center",
          className: Lt,
          children: [
            E && (0, p.jsx)(Pe, { className: W(Ot, Ce), children: (0, p.jsx)(E, {}) }),
            !U && B
              ? (0, p.jsxs)("div", {
                  className: W(ze, Q, Et),
                  children: [
                    (0, p.jsx)(ie, { id: $e(o), title: s, children: u ?? s }),
                    (0, p.jsx)("div", { className: kt, children: B }),
                  ],
                })
              : (0, p.jsx)(ie, { id: $e(o), className: W(ze, Q), title: s, children: u ?? s }),
            n &&
              (U
                ? (0, p.jsx)(nt, {
                    as: ie,
                    className: Q,
                    variant: L ? void 0 : "neutral",
                    onClick: L,
                    "data-testid": x ? `${x}-label-badge` : void 0,
                    children: n,
                  })
                : typeof n == "string"
                  ? (0, p.jsx)(ie, { className: W(Ie, R ? Q : Ce), children: n })
                  : (0, p.jsx)("div", { className: W(Ie, R ? Q : Ce), children: w && C ? C : n })),
          ],
        }),
      ],
    });
  });
function $e(e) {
  return `${e}_text`;
}
function bo(e, t, i) {
  let o = $e(e.value),
    l = document.getElementById(o);
  return l ? l.scrollWidth : Gt(e.title ?? e.value, t, i);
}
var A = null;
function Gt(e, t, i) {
  let o = 0;
  return (
    A ||
      ((A = document.createElement("span")),
      (A.style.position = "absolute"),
      (A.style.visibility = "hidden"),
      (A.style.whiteSpace = "nowrap")),
    (A.className = t),
    (A.innerText = e),
    i.appendChild(A),
    (o = A.scrollWidth),
    A.parentNode?.removeChild(A),
    o
  );
}
function je(e) {
  (e.preventDefault(), e.stopPropagation());
}
function xo(e) {
  e.target instanceof HTMLInputElement || e.preventDefault();
}
export {
  De as a,
  Tt as b,
  Ht as c,
  Dt as d,
  _t as e,
  Ho as f,
  mo as g,
  Ut as h,
  qt as i,
  $t as j,
  tn as k,
  on as l,
  xo as m,
  At as n,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-ICIRFXS3.mjs.map
