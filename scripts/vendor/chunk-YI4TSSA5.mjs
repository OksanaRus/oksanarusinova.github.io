import { Si as c, Ti as u, xi as s } from "./chunk-PRAQNHGP.mjs";
import { a as o } from "./chunk-AV3HSSQZ.mjs";
import { a as i } from "./chunk-SWYZG2NI.mjs";
import { e as a } from "./chunk-WLHSDIGQ.mjs";
var n = a(i(), 1);
var d = a(i(), 1),
  l = d.default.createContext(null);
var m = /[^\p{Letter}\p{Number}()]+/gu;
function I(e) {
  return o(e.toLowerCase().replace(m, "-"));
}
function E() {
  let e = s(),
    r = (0, n.useContext)(l);
  return (0, n.useCallback)(
    (t) => {
      if (e.pageviewEventData?.current) {
        if (!u(t)) throw new Error(`Invalid tracking ID: ${t}`);
        e.pageviewEventData.current instanceof Promise
          ? e.pageviewEventData.current.then((g) => p(g, r, t))
          : p(e.pageviewEventData.current, r, t);
      }
    },
    [e, r]
  );
}
function p(e, r, t) {
  c("published_site_custom_event", { ...e, nodeId: r, trackingId: t || null }, "eager");
}
export { l as a, I as b, E as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-YI4TSSA5.mjs.map
