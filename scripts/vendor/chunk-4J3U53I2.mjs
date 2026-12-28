import { a as G } from "./chunk-MS5M2Q5P.mjs";
import { b as L, c as z } from "./chunk-6JZPP3OK.mjs";
import { a as J } from "./chunk-7QTFW3LV.mjs";
import { v, x as R } from "./chunk-TVHAVWON.mjs";
import { a as V } from "./chunk-BU5JPNVS.mjs";
import { g as b } from "./chunk-54MVAQTT.mjs";
import { hj as A } from "./chunk-RCNYBJAV.mjs";
import { rb as x } from "./chunk-D6S6TQ6U.mjs";
import { Ua as C, fa as y, sa as k } from "./chunk-3GZKYRCF.mjs";
import { a as j } from "./chunk-V6ZL5FTB.mjs";
import { a as q } from "./chunk-YHTAXIZS.mjs";
import { a as F } from "./chunk-SJ7DPF6D.mjs";
import { e as O } from "./chunk-XAWZUW37.mjs";
import { b as H } from "./chunk-P6Q3LWLD.mjs";
import { b as S } from "./chunk-TS24LVSZ.mjs";
import { a as c } from "./chunk-ZW375ATV.mjs";
import { b as W } from "./chunk-UF2F6AK6.mjs";
import { a as M } from "./chunk-2FCXHKEL.mjs";
import { a as se } from "./chunk-SWYZG2NI.mjs";
import { b as i } from "./chunk-ARJ7WQTJ.mjs";
import { b as N } from "./chunk-4JY5UMT2.mjs";
import { e as f } from "./chunk-WLHSDIGQ.mjs";
var l = f(se(), 1);
var Q = "d1459fj1";
var t = f(M(), 1),
  T = "date";
function Le({
  control: o,
  controlKey: a,
  controlProp: U,
  onContextMenu: X,
  sortable: s,
  traitTypeKeys: Y,
  timeRowTitle: Z,
  supportsVariables: D = !1,
  preserveTime: _ = o.displayTime,
  onChange: g,
  deleteEnabled: $,
  deleteTitle: K,
  onDelete: ee,
}) {
  let P = W(),
    oe = S(),
    { value: e } = U,
    { defaultValue: p } = o,
    I = H(),
    r = (0, l.useCallback)(
      (n) => {
        g({ type: o.type, value: n }, a);
      },
      [g, a, o.type]
    ),
    m = (0, l.useCallback)(() => {
      (N(o.optional, "Only optional controls can be cleared"), r(void 0));
    }, [r, o]),
    te = (0, l.useCallback)(
      (n) => {
        (G(n), m());
      },
      [m]
    ),
    re = V(
      (n) => {
        let d = o.title || c(a),
          le = i(e) ? e : void 0,
          B = A({ engine: P, scopeId: n, type: T, name: d, initialValue: le });
        B && r(B);
      },
      [o.title, a, e, r]
    ),
    h = V(() => {
      if (C(e))
        if (y(e)) {
          let n = x(P, e),
            d = i(n) ? n : void 0;
          r(d);
        } else k(e) ? r(void 0) : void 0;
    }, [r, e]),
    ne = (0, l.useCallback)(() => {
      r(p);
    }, [r, p]),
    E = i(e) ? e : "",
    ae = s ? void 0 : o.title || c(a),
    w = y(e) && D,
    ie = i(p) && e !== p,
    u = o.optional === !0 && e !== void 0;
  return (0, t.jsxs)(t.Fragment, {
    children: [
      (0, t.jsx)(v, {
        title: ae,
        onContextMenu: X,
        variableType: b[T],
        resetToDefaultEnabled: ie,
        onResetToDefault: ne,
        onCreateVariable: re,
        onRemoveDynamicValue: h,
        dynamicValue: C(e) ? e : null,
        onSelectVariable: r,
        traitTypeKeys: Y,
        withReorderControl: s,
        supportsVariables: D,
        deleteEnabled: $ ?? (o.optional === !0 && e !== void 0),
        deleteTitle: K ?? "Clear",
        onDelete: ee ?? m,
        children: w
          ? (0, t.jsx)(L, { expectedType: b[T], reference: e, onRemove: h })
          : (0, t.jsxs)(O, {
              className: s ? void 0 : R,
              children: [
                (0, t.jsx)(
                  z,
                  {
                    value: E,
                    onChange: r,
                    className: u ? Q : void 0,
                    required: o.optional !== !0,
                    preserveTime: _,
                    hideIcon: u,
                  },
                  I
                ),
                u &&
                  (0, t.jsx)(j, {
                    icon: (0, t.jsx)(F, {}),
                    onMouseDown: te,
                    label: "Clear",
                    className: q,
                    enabled: !oe,
                  }),
              ],
            }),
      }),
      !w &&
        o.displayTime &&
        !s &&
        (0, t.jsx)(v, {
          title: Z,
          children: (0, t.jsx)(
            J,
            { value: E, onChange: r, required: o.optional !== !0, className: R },
            I
          ),
        }),
    ],
  });
}
export { Le as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-4J3U53I2.mjs.map
