import { a as s } from "./chunk-SWYZG2NI.mjs";
import { e as c } from "./chunk-WLHSDIGQ.mjs";
var t = c(s(), 1);
function d(n, o) {
  let u = (0, t.useRef)(o);
  ((u.current = o),
    (0, t.useEffect)(() => {
      function e(r) {
        n.current && !n.current.contains(r.target) && u.current(r);
      }
      return (
        document.addEventListener("mousedown", e),
        document.addEventListener("touchstart", e),
        () => {
          (document.removeEventListener("mousedown", e),
            document.removeEventListener("touchstart", e));
        }
      );
    }, [n]));
}
export { d as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-5ZOIZXFM.mjs.map
