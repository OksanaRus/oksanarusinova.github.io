import { L as c } from "./chunk-4SL6N6RU.mjs";
import { L as d } from "./chunk-7ZRPTU2W.mjs";
import { s as p } from "./chunk-FJMPHGH3.mjs";
import { $j as m } from "./chunk-BCFF2FHF.mjs";
import { a as f } from "./chunk-IHYSCPNE.mjs";
import { b as u } from "./chunk-AV3HSSQZ.mjs";
import { b as n } from "./chunk-ARJ7WQTJ.mjs";
function V({ variables: i, collectionItem: e }) {
  if (!e.hasData()) return !1;
  for (let o of i) {
    if (o.type === "divider") continue;
    let r = e.getControlProp(o.id);
    if (!(!r || !p(r.value)) && !y(e, r, o)) return !0;
  }
  return !1;
}
function y(i, e, o) {
  if (o.type !== "date" || e.type !== "date" || !n(e.value) || !i.createdAt) return !1;
  let r = new Date(i.createdAt);
  return Number.isNaN(r.getTime()) ? !1 : e.value === c(r, o.options?.displayTime);
}
function C(i, e) {
  let o = u(i);
  return o.length ? f(o, e, { withDash: !0 }) : "";
}
function U(i, e, o, r) {
  for (let t of i.variables) {
    if (t.type === "divider" || !m(t)) continue;
    let l = r?.get(t.id) ?? e.getControlProp(t.id);
    if ((!l || !n(l.value) || !l.value.length) && t.associatedStringVariable) {
      let a = r?.get(t.associatedStringVariable) ?? e.getControlProp(t.associatedStringVariable);
      if (a && n(a.value)) {
        let s = C(a.value, (g) => d(o.get(t.id), g, e.id));
        if (s.length)
          return (
            e.setControlProp(t.id, { type: "string", value: s }),
            { changedControlProp: t.id }
          );
      }
    }
  }
  return !1;
}
export { V as a, C as b, U as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-GAGHXB5D.mjs.map
