import { f as s } from "./chunk-SVSO5KTQ.mjs";
import { a as i } from "./chunk-5PZ3RZ75.mjs";
import { b as r } from "./chunk-667IITAK.mjs";
function g(e) {
  return { teamId: e.ownerId, currentMember: { role: e.role }, license: e.license };
}
function c(e) {
  return !!e && i(e.license.type);
}
function n(e) {
  return e?.currentMember.role === "admin";
}
function t(e) {
  return e?.currentMember.role === "editor";
}
function S(e) {
  return n(e);
}
function T(e) {
  return n(e) || t(e);
}
function b(e) {
  return c(e) ? n(e) : n(e) || t(e);
}
function A(e) {
  return !!e && !s(e.currentMember.role);
}
function f(e) {
  return r(e) && e.role === "admin";
}
function M(e) {
  return !!e && (n(e) || t(e));
}
export { g as a, S as b, T as c, b as d, A as e, f, M as g };
//# sourceMappingURL=https://app.framerstatic.com/chunk-4Q44G2GB.mjs.map
