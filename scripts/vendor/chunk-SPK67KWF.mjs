import { g as o } from "./chunk-JXSHCXNA.mjs";
import { b as i } from "./chunk-UF2F6AK6.mjs";
import { a as f } from "./chunk-SWYZG2NI.mjs";
import { e as d } from "./chunk-WLHSDIGQ.mjs";
var n = d(f(), 1);
function c(e) {
  let t = i(),
    [a, s] = (0, n.useState)(() => t.componentLoader.dataForIdentifier(e));
  return (
    (0, n.useEffect)(() => {
      let r = () => {
        s(t.componentLoader.dataForIdentifier(e));
      };
      if ((r(), !e)) return;
      let l = t.scheduler.changes.observe("ActiveBundle", r);
      return () => {
        t.scheduler.changes.removeObserver(l);
      };
    }, [e]),
    a
  );
}
function u(e) {
  return o(e.identifier);
}
function E(e) {
  let t = c(e);
  return t && u(t) ? t : null;
}
var g = "My website",
  y = "My description",
  I = "yoursite.url";
var C = () => ({ icon: null, title: void 0, body: "No search results" });
export { c as a, E as b, g as c, y as d, I as e, C as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-SPK67KWF.mjs.map
