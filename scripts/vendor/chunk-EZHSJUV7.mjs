var n = "code-crash:";
function s(r, e) {
  return `${n}${r}:${e}`;
}
function c(r) {
  if (!r.startsWith(n)) return null;
  let e = r.split(":");
  if (e.length !== 3) return null;
  let [, o, t] = e;
  return !o || !t ? null : { scopeId: o, nodeId: t };
}
function u(r, e) {
  return i("component", r, e);
}
function d(r, e) {
  return i("override", r, e);
}
function i(r, e, o) {
  return `A code ${r} crashed while rendering due to the error above. To find and fix it, open the project in the editor \u2192 open Quick Actions (press Cmd+K or Ctrl+K) \u2192 paste this: ${s(e, o)} \u2192 click \u201CShow Layer\u201D.`;
}
export { c as a, u as b, d as c, i as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-EZHSJUV7.mjs.map
