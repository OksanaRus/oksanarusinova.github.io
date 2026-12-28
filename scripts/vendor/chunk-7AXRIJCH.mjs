import { g as e } from "./chunk-UZPM4XYH.mjs";
function y(r) {
  return (
    Array.isArray(r) && r.every((t) => e(t) && Object.values(t).every((o) => o === null || n(o)))
  );
}
function n(r) {
  return e(r) && typeof r.type == "string" && "value" in r;
}
export { y as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-7AXRIJCH.mjs.map
