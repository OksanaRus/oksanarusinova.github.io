import { d as p } from "./chunk-PGZQJL7J.mjs";
import { h as m } from "./chunk-ERHDB2DW.mjs";
import { Wk as r, Xa as o, dn as s, mn as n } from "./chunk-BCFF2FHF.mjs";
import { b as a } from "./chunk-ARJ7WQTJ.mjs";
function z(e, l, f, d) {
  let { imageSize: t, originalFilename: c } = l,
    g = a(e.fillImage) ? r(e.fillImage)?.preferredSize : void 0,
    i = {
      fillType: "image",
      fillImage: p(l, d ?? g, f),
      fillImageOriginalName: c,
      fillImagePixelWidth: t.naturalWidth,
      fillImagePixelHeight: t.naturalHeight,
      ...F(e),
    };
  if ((s(e) && e.fillEnabled === !1 && (i.fillEnabled = !0), o(e))) {
    let { nonZeroNaturalWidth: u, nonZeroNaturalHeight: h } = m(t);
    ((i.intrinsicWidth = u), (i.intrinsicHeight = h));
  }
  e.set(i);
}
function F(e) {
  if (n(e)) return { fillImagePositionX: void 0, fillImagePositionY: void 0 };
}
export { z as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-2CSKTVW2.mjs.map
