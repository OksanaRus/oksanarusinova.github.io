import { _a as s } from "./chunk-PRAQNHGP.mjs";
import { b as p } from "./chunk-ZX3PTFKG.mjs";
import { a as c, b as f } from "./chunk-UF2F6AK6.mjs";
import { a as i } from "./chunk-2FCXHKEL.mjs";
import { a as g } from "./chunk-SWYZG2NI.mjs";
import { j as u } from "./chunk-ZXPZRVKN.mjs";
import { b as d } from "./chunk-ARJ7WQTJ.mjs";
import { e as r } from "./chunk-WLHSDIGQ.mjs";
var t = r(g(), 1);
var E = u("usePreloadedScope");
function a(e, o) {
  if (!o || !d(e)) return;
  let n = o.tree.get(e);
  !s(n) || n.isLoaded() || (E.debug("Loading scope node", e), n.load());
}
function l(e, o) {
  if (!o || !d(e)) return !1;
  let n = o.tree.get(e);
  return s(n) && !n.isLoaded();
}
function D(e) {
  let o = f(),
    n = l(e, o);
  (0, t.useEffect)(() => {
    n && a(e, o);
  }, [e, o, n]);
}
function R(e) {
  let o = (0, t.useContext)(c),
    n = l(e, o);
  (0, t.useEffect)(() => {
    n && a(e, o);
  }, [e, o, n]);
}
var m = r(i(), 1);
function P(e) {
  return (0, m.jsx)(p, { "aria-hidden": "true", focusable: "false", ...e });
}
export { D as a, R as b, P as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-Q7KP5AGJ.mjs.map
