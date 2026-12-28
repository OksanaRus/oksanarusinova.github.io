import { Sj as n } from "./chunk-BCFF2FHF.mjs";
import { m as t } from "./chunk-ARJ7WQTJ.mjs";
var l = {
    motionvalue: ["motionvalue"],
    enum: ["controlReference", "enum"],
    boolean: ["boolean"],
    border: ["border"],
    boxshadow: ["boxshadow"],
    date: ["date"],
    number: ["number"],
    dimension: ["dimension"],
    transition: ["transition"],
    string: ["string", "slug"],
    color: ["color"],
    richtext: ["richtext"],
    link: ["link", "file"],
    linkrelvalues: ["linkrelvalues"],
    ref: ["ref"],
    scrollsectionref: ["scrollsectionref"],
    customcursor: ["customcursor"],
    cursor: ["cursor"],
    file: ["file", "controlReference"],
    gap: ["gap", "number"],
    padding: ["padding", "number"],
    borderradius: ["borderradius", "number"],
    collectionreference: ["collectionreference"],
    location: ["location"],
    multicollectionreference: ["multicollectionreference"],
    vectorsetitem: ["vectorsetitem"],
    trackingid: ["trackingid"],
    image: ["image"],
  },
  p = ["sharedtype", "enum"];
function T(e) {
  if (e === "array") return ["array"];
  if (e === "sharedtype") return p;
  let r = e === "responsiveimage" ? "image" : e;
  return l[r];
}
var m = ["number", { type: "motionvalue", valueType: "number" }],
  d = ["boolean", { type: "motionvalue", valueType: "boolean" }];
function s(e) {
  return (t(e) ? e : [e]).map((o) => (typeof o == "string" ? o : o.type));
}
function C(e) {
  if (!t(e) || !e.includes("motionvalue")) return e;
  let r = e.filter((a) => a !== "motionvalue"),
    [o] = r;
  return r.length === 1 && o !== void 0 ? o : r;
}
function y(e, r) {
  return e.type !== "motionvalue"
    ? !1
    : (t(r) ? r : [r]).some((a) => typeof a != "string" && a.valueType === e.valueType);
}
function R(e, r) {
  return e.type === "motionvalue" ? y(e, r) : s(r).includes(n(e));
}
export { m as a, d as b, s as c, C as d, y as e, R as f, l as g, p as h, T as i };
//# sourceMappingURL=https://app.framerstatic.com/chunk-54MVAQTT.mjs.map
