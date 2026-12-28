import { a as f } from "./chunk-BLSKQ6TG.mjs";
import { d as c } from "./chunk-2VCLZHP2.mjs";
import { a } from "./chunk-QFU6OGL3.mjs";
import { a as o } from "./chunk-2FCXHKEL.mjs";
import { a as h } from "./chunk-SWYZG2NI.mjs";
import { e as l } from "./chunk-WLHSDIGQ.mjs";
var t = l(h());
var u = l(o());
function g({ children: e, title: p, ...r }) {
  let [m, T] = (0, t.useState)(!1),
    s = (0, t.useRef)(null),
    i = (0, t.useCallback)(() => {
      let n = s.current;
      n &&
        (0, t.startTransition)(() => {
          T(n.offsetWidth < n.scrollWidth);
        });
    }, []);
  (f(s, i),
    (0, t.useEffect)(() => {
      i();
    }, [i, e]));
  let d = p ?? (typeof e == "string" ? e : void 0);
  return (0, u.jsx)("span", {
    ...r,
    ref: s,
    className: a(c, r.className),
    title: m ? d : void 0,
    children: e,
  });
}
export { g as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-SLIYVOQ7.mjs.map
