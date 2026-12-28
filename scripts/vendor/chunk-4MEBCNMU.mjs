import { a as d } from "./chunk-HOG2UN6V.mjs";
import { Fc as W, Uf as B, bg as O } from "./chunk-RCNYBJAV.mjs";
import { Za as V } from "./chunk-D6S6TQ6U.mjs";
import { Ag as P, di as w, fi as E, hi as F } from "./chunk-PRAQNHGP.mjs";
import { If as v, Jf as N, Ri as b, dd as R, fb as y, kb as T } from "./chunk-BCFF2FHF.mjs";
import { x as u } from "./chunk-VISR7CUW.mjs";
import { a as k } from "./chunk-QD6AFLKE.mjs";
import { a as A, b as g } from "./chunk-IQHFL3FP.mjs";
import { a as l } from "./chunk-P5JW6YGY.mjs";
import { b as p } from "./chunk-UF2F6AK6.mjs";
import { b as S, f } from "./chunk-ARJ7WQTJ.mjs";
function ge() {
  let t = A();
  return d(() => t.stores.canvasStore.interactiveZoom, [], "CanvasZoom");
}
function xe(t, e) {
  let o = p();
  return d(() => B(o.tree, { node: t, renderId: e }), [t, e], "TreeDOMLayoutSync");
}
function Ce(t, e) {
  let o = p();
  return d(() => O(o.tree, { node: t, renderId: e }).toString(), [t, e], "TreeDOMLayoutSync");
}
function he(t, e, o) {
  let a = window.getSelection(),
    s = t.stores.mouseStore.windowMousePosition,
    r = H(s) ?? Z(e);
  if (!a || !r) return;
  let n = e.contains(r.startContainer) && e.contains(r.endContainer),
    m = o === "mouse" && n;
  if (g(t))
    if (m)
      try {
        r.expand?.("word");
      } catch {}
    else r.selectNodeContents(e);
  (a.removeAllRanges(), a.addRange(r));
}
function H(t) {
  if (document.caretRangeFromPoint) return document.caretRangeFromPoint(t.x, t.y);
  if (document.caretPositionFromPoint) {
    let e = document.caretPositionFromPoint(t.x, t.y);
    if (e) {
      let o = document.createRange();
      return (o.setStart(e.offsetNode, e.offset), o.setEnd(e.offsetNode, e.offset), o);
    }
  }
  return null;
}
function Z(t) {
  let e = document.createRange();
  return (e.selectNodeContents(t), e);
}
function _(t) {
  switch (t) {
    case "top":
      return "flex-start";
    case "center":
      return "center";
    case "bottom":
      return "flex-end";
  }
}
function Se(t) {
  let e = window.screen;
  return {
    position: "absolute",
    inset: `${-e.height / t}px ${-e.width / t}px`,
    padding: `${e.height / t}px ${e.width / t}px`,
  };
}
function j(t, e, o) {
  return o
    ? { outlineColor: l.warningTint, backgroundColor: void 0 }
    : e === "selectionBox" && W(t)
      ? { outlineColor: l.onPageHighlightBorder, backgroundColor: l.highlightsBackground }
      : { outlineColor: l.textEditorOutline, backgroundColor: void 0 };
}
function ye({
  scopeNode: t,
  node: e,
  rect: o,
  zoom: a,
  variant: s = "editableText",
  hasValidationWarning: r,
}) {
  let n = p(),
    m = d(() => N(t, n.tree, n.stores.modulesStore, e.id), [e.id], ["Tree", "ActiveBundle"]);
  if (!T(e)) return {};
  let x = e.usesDOMRectCached(),
    I = (x && e.widthType === 2) || e.textFitViewBoxSize,
    L = x && e.heightType === 2,
    C = n.tree.get(e.parentid),
    h = !!C && R(C),
    D = h && e.gridItemFillCellWidth,
    M = h && e.gridItemFillCellHeight,
    { backgroundColor: $, outlineColor: z } = j(n, s, r),
    i = {
      position: "absolute",
      width: I && !D ? "max-content" : o.width,
      height: L && !M ? "max-content" : o.height,
      outline: "1px solid " + z,
      backgroundColor: $,
      opacity: e.resolveValue("opacity"),
      whiteSpace: "pre-wrap",
      borderRadius: g(n) ? 0 : k.css.onPageSelectionOutlineRadius,
      [v]: f(m) ? b(m, "px") : void 0,
      display: u.display,
      flexDirection: u.flexDirection,
      "--vertical-alignment": _(e.textVerticalAlignment),
      justifyContent: `var(--vertical-alignment, ${u.justifyContent})`,
    };
  e.textFitViewBoxSize &&
    ((i.transform = f(e.textFitScale) ? `scale(${e.textFitScale})` : void 0),
    (i.whiteSpace = "pre"));
  let c = { componentLoader: n.componentLoader };
  return (F(e, i, c), G(n.tree, e, i, a), E(e, i, c), V(e, i, c), w(e, i, c), P(e, i, c), i);
}
function G(t, e, o, a) {
  if (e.textFitViewBoxSize) {
    o.maxWidth = void 0;
    return;
  }
  if (!S(o.maxWidth) || !o.maxWidth.includes("%")) return;
  let s = t.get(e.parentid);
  if (y(s)) {
    o.maxWidth = "unset";
    return;
  }
  let r = o.maxWidth.match(/\d/gu)?.join("") ?? "100",
    n = (1 / a) * parseInt(r) + "%";
  o.maxWidth = `calc(${n} + 2px)`;
}
export { ge as a, xe as b, Ce as c, he as d, Se as e, ye as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-4MEBCNMU.mjs.map
