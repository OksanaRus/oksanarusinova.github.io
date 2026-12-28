import { a as C, b as k, d as l, f as F } from "./chunk-UG56252R.mjs";
import { f as m } from "./chunk-XAWZUW37.mjs";
import { b as T } from "./chunk-TS24LVSZ.mjs";
import { a as f } from "./chunk-QFU6OGL3.mjs";
import { b as o, c } from "./chunk-AYNVEX5D.mjs";
import { a as y } from "./chunk-2FCXHKEL.mjs";
import { a as R } from "./chunk-SWYZG2NI.mjs";
import { e as p } from "./chunk-WLHSDIGQ.mjs";
var r = p(R());
var d = "ires2f3";
var h = p(y()),
  J = r.default.memo(function ({
    value: e,
    onChange: i,
    className: g,
    enabled: V = !0,
    readOnly: I,
    required: w,
    ...D
  }) {
    let E = T(I),
      H = V && !E,
      a = r.default.useRef(null),
      s = r.default.useRef(e),
      M = r.default.useCallback(() => {
        let t = a.current;
        if (!t) return;
        if (!t.value) {
          if (w) return;
          i(void 0);
          return;
        }
        if (!k(t.value)) return;
        let u = new Date();
        if (o(e)) {
          let n = new Date(e);
          C(n) && (u = n);
        }
        let [b, v] = t.value.split(":").map((n) => parseInt(n, 10));
        if (!c(b) || !c(v)) return;
        u.setUTCHours(b, v, 0, 0);
        let x = u.toJSON();
        ((s.current = x), i(x));
      }, [i, w, e]);
    r.default.useEffect(() => {
      if (!o(e) || s.current === e) return;
      let t = a.current;
      t && ((s.current = e), (t.value = l(e)));
    }, [e]);
    let O = r.default.useMemo(() => (!e || !o(e) ? "" : l(e)), [e]);
    return F()
      ? (0, h.jsx)("input", {
          ...D,
          ref: a,
          type: "time",
          onChange: M,
          defaultValue: O,
          disabled: !H,
          className: f(m, d, g),
        })
      : (0, h.jsx)("input", {
          ...D,
          value: "",
          placeholder: "Incompatible",
          readOnly: !0,
          className: f(m, d, g),
        });
  });
export { J as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-7QTFW3LV.mjs.map
