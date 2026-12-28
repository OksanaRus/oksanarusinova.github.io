import { t as se, u as ce } from "./chunk-OLRNF26B.mjs";
import { a as L, o as le, x as fe } from "./chunk-TVHAVWON.mjs";
import { h as $, i as re } from "./chunk-TBABFQHQ.mjs";
import { m as ne, o as ie } from "./chunk-3B7DQ36U.mjs";
import { a as W, c as V, e as ee } from "./chunk-UG56252R.mjs";
import { Al as Q, c as E } from "./chunk-4PJ76OJM.mjs";
import { Ul as K, fe as J } from "./chunk-BCFF2FHF.mjs";
import { na as Y } from "./chunk-3GZKYRCF.mjs";
import { a as pe } from "./chunk-IAW7TGBB.mjs";
import { a as oe } from "./chunk-SJ7DPF6D.mjs";
import { b as R } from "./chunk-MLLVM74B.mjs";
import { a as ae } from "./chunk-ZN6XA7TQ.mjs";
import { f as H } from "./chunk-XAWZUW37.mjs";
import { b as M } from "./chunk-TS24LVSZ.mjs";
import { a as te } from "./chunk-PWRZTSCR.mjs";
import { a as B } from "./chunk-QD6AFLKE.mjs";
import { d as _ } from "./chunk-2VCLZHP2.mjs";
import { b as Z } from "./chunk-IQHFL3FP.mjs";
import { a as b } from "./chunk-QFU6OGL3.mjs";
import { b as X } from "./chunk-UF2F6AK6.mjs";
import { b as S } from "./chunk-AYNVEX5D.mjs";
import { a as w } from "./chunk-2FCXHKEL.mjs";
import { a as j } from "./chunk-SWYZG2NI.mjs";
import { j as q } from "./chunk-ARJ7WQTJ.mjs";
import { b as G } from "./chunk-4JY5UMT2.mjs";
import { e as p } from "./chunk-WLHSDIGQ.mjs";
var z = p(j(), 1);
var v = p(w(), 1);
function de(r) {
  return (0, v.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    ...r,
    children: [
      (0, v.jsx)("path", {
        d: "M 8 4.5 L 8 7.5",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, v.jsx)("path", {
        d: "M 4 2.5 L 4 9.5",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, v.jsx)("path", {
        d: "M 0.5 1 L 0.5 11",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, v.jsx)("path", {
        d: "M 11.5 5.5 L 11.5 6.5",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
}
var me = "by3f1yf",
  ue = "c1locfei",
  be = "ik79ln6",
  ve = "ikobvuw",
  ge = "pz41s9a",
  he = "t11k2f3d",
  ye = "c1wy3we0",
  xe = "m1vt2ra9",
  ke = "b1qrc97t";
var s = p(w(), 1);
function Me(r) {
  return q(r) ? J(r) === "boolean" : r === "boolean";
}
function Ne(r, e, t) {
  if (t.combined.size <= 1) return !1;
  let o = t.combined.keys();
  for (let i of o) {
    if (i === e.id) continue;
    let a = r.getNode(i);
    if (E(a) && a.dataIdentifier === e.dataIdentifier) return !0;
  }
  return !1;
}
function Le(r, e, t, o) {
  if (!t || !o || o.combined.size <= 1) return;
  let i = r.get(t);
  if (!(!E(i) || !Ne(r, i, o) || o.combined.keys().next().value === t))
    return " (" + le(r, e, t, "type") + ")";
}
function Ee(r) {
  let e = Q(r);
  return e || r.name || "Unknown";
}
function Be(r, e, t, o, i, a, c, h) {
  if (i) return Me(o) ? "Condition" : "Transform";
  if (!t) return "Missing";
  let d = Ee(t),
    y = Le(r, e, c, h) ?? "",
    x = d + y;
  return re(x, a);
}
function We(r, e, t) {
  if (t) return (0, s.jsx)(de, {});
  if (r) return ce(r);
  let o = Array.isArray(e) ? e[0] : e;
  return (G(o), se(o));
}
function He(r, e) {
  return Y(e) ? !1 : r?.id !== K;
}
var yr = z.default.memo(
  z.default.forwardRef(function (e, t) {
    let o = X(),
      {
        expectedType: i,
        reference: a,
        onRemove: c,
        className: h,
        onClick: d,
        hasError: y,
        isComputedValue: x = !1,
        isNegated: I = !1,
        buttonTitle: N,
        onShowMenu: D,
        preview: k,
        ...C
      } = e,
      m = M(),
      T = ne(),
      { variable: n, providerId: l, arrayVariableId: P } = ie(a, T),
      f = He(n, a);
    function Ve(u) {
      c &&
        o.stores.contextMenuStore.show(
          [
            {
              label: "Remove",
              enabled: !m,
              click: () => {
                (c(a), L({ variableId: n?.id, variableType: n?.type }));
              },
            },
          ],
          { location: { x: u.clientX, y: u.clientY } }
        );
    }
    let Ie = o.scheduler.wrapHandler(() => {
        Z(o) &&
          n &&
          l &&
          f &&
          $(o, {
            variableId: n.id,
            providerId: l,
            arrayVariableId: P,
            target: o.stores.selectionStore.targets[0] ?? null,
          });
      }),
      De = (u) => {
        !c || m || (u.stopPropagation(), c(a), L({ variableId: n?.id, variableType: n?.type }));
      },
      U = Be(o.tree, o.componentLoader, n, i, x, I, l, T),
      Te = k ?? We(n, i, x),
      Pe = !k,
      A = !!D && !m,
      Se = (u) => {
        m || (u.stopPropagation(), D?.(u));
      };
    return (0, s.jsxs)(te, {
      ref: t,
      role: "button",
      direction: "row",
      alignItems: "center",
      className: b(me, fe, d || f || A ? ue : void 0, y && ke, h),
      tabIndex: 0,
      onContextMenu: Ve,
      paddingLeft: B.css.inputLeadingIconInset,
      gap: 0,
      onClick: n ? (d ?? Ie) : void 0,
      title: N ?? U,
      ...C,
      children: [
        (0, s.jsx)(R, { className: b(be, ve, Pe && ge), children: Te }),
        (0, s.jsx)(pe, { size: B.css.inputLeadingIconGap }),
        (0, s.jsx)("div", { className: b(_, he), children: U }),
        c &&
          !m &&
          (0, s.jsx)(R, {
            className: ye,
            onClick: De,
            onMouseDown: we,
            title: "Remove",
            children: (0, s.jsx)(oe, {}),
          }),
        A &&
          (0, s.jsx)(R, {
            className: xe,
            onMouseDown: Se,
            onClick: we,
            children: (0, s.jsx)(ae, {}),
          }),
      ],
    });
  })
);
function we(r) {
  r.stopPropagation();
}
var g = p(j());
var F = "i1vo679o",
  Ce = "h12d9czd";
var O = p(w()),
  Sr = g.default.memo(function ({
    value: e,
    onChange: t,
    className: o,
    preserveTime: i = !1,
    enabled: a = !0,
    readOnly: c,
    required: h,
    min: d,
    max: y,
    hideIcon: x = !1,
    ...I
  }) {
    let N = M(c),
      D = a && !N,
      k = g.default.useRef(null),
      C = g.default.useRef(e),
      m = g.default.useCallback(() => {
        let n = k.current;
        if (!n) return;
        let l = n.valueAsDate;
        if (!l) {
          if (h) return;
          t(void 0);
          return;
        }
        if (!W(l)) return;
        if (i && S(e)) {
          let f = new Date(e);
          W(f) &&
            l.setUTCHours(
              f.getUTCHours(),
              f.getUTCMinutes(),
              f.getUTCSeconds(),
              f.getUTCMilliseconds()
            );
        }
        let P = l.toJSON();
        ((C.current = P), t(P));
      }, [t, h, e, i]);
    g.default.useEffect(() => {
      if (!S(e) || C.current === e) return;
      let n = k.current;
      n && ((C.current = e), (n.value = V(e)));
    }, [e]);
    let T = g.default.useMemo(() => (S(e) ? V(e) : ""), [e]);
    return ee()
      ? (0, O.jsx)("input", {
          ...I,
          ref: k,
          type: "date",
          onChange: m,
          defaultValue: T,
          min: d ? V(d) : "0000-01-01",
          max: y ? V(y) : "9999-12-31",
          disabled: !D,
          className: b(H, F, x && Ce, o),
        })
      : (0, O.jsx)("input", {
          ...I,
          value: "",
          placeholder: "Incompatible",
          readOnly: !0,
          className: b(H, F, o),
        });
  });
export { de as a, yr as b, Sr as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-6JZPP3OK.mjs.map
