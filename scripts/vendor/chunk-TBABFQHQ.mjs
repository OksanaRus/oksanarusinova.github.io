import { b as Re, c as Pe } from "./chunk-CJPQ6SMR.mjs";
import { df as Ne, h as j } from "./chunk-RCNYBJAV.mjs";
import { b as pe } from "./chunk-D6S6TQ6U.mjs";
import { Dd as xe } from "./chunk-PRAQNHGP.mjs";
import { c as U } from "./chunk-4PJ76OJM.mjs";
import { a as q } from "./chunk-2VUE2QRU.mjs";
import {
  $a as ce,
  $f as z,
  $i as he,
  Bd as be,
  Gn as ve,
  In as ge,
  Kk as Ie,
  Tn as Ve,
  Wn as Ce,
  bb as fe,
  eo as Se,
  fb as x,
  hk as W,
  ik as ye,
  jo as Oe,
  kk as $,
  oo as De,
  qb as Z,
  yc as me,
} from "./chunk-BCFF2FHF.mjs";
import { g as de } from "./chunk-JXSHCXNA.mjs";
import { fa as ue } from "./chunk-3GZKYRCF.mjs";
import { a as Ae } from "./chunk-QD6AFLKE.mjs";
import { o as we } from "./chunk-72INWGMI.mjs";
import { f as Te } from "./chunk-H255EMJE.mjs";
import { a as Ue } from "./chunk-SWYZG2NI.mjs";
import { m as se } from "./chunk-ARJ7WQTJ.mjs";
import { b as Q } from "./chunk-4JY5UMT2.mjs";
import { e as Qe } from "./chunk-WLHSDIGQ.mjs";
var Y = Qe(Ue(), 1);
function ke(e) {
  return e != null && typeof e == "object" && e.nodeType === 1;
}
function Ee(e, t) {
  return t && e === "hidden" ? !1 : e !== "visible" && e !== "clip";
}
function ee(e, t) {
  if (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) {
    let r = getComputedStyle(e, null);
    return Ee(r.overflowY, t) || Ee(r.overflowX, t);
  }
  return !1;
}
function X(e, t, r, o, n, i, a, s) {
  return (i < e && a > t) || (i > e && a < t)
    ? 0
    : (i <= e && s <= r) || (a >= t && s >= r)
      ? i - e - o
      : (a > t && s < r) || (i < e && s > r)
        ? a - t + n
        : 0;
}
function te(e, t) {
  let { scrollMode: r, block: o, inline: n, boundary: i, skipOverflowHiddenElements: a } = t,
    s = typeof i == "function" ? i : (m) => m !== i;
  if (!ke(e)) throw new TypeError("Invalid target");
  let f = document.scrollingElement || document.documentElement,
    l = [],
    d = e;
  for (; ke(d) && s(d);) {
    if (((d = d.parentNode), d === f)) {
      l.push(d);
      break;
    }
    (d === document.body && ee(d) && !ee(document.documentElement)) || (ee(d, a) && l.push(d));
  }
  let I = window.visualViewport,
    V = I?.width ?? innerWidth,
    u = I?.height ?? innerHeight,
    v = window.scrollX || pageXOffset,
    g = window.scrollY || pageYOffset,
    { height: C, width: w, top: p, right: D, bottom: S, left: T } = e.getBoundingClientRect(),
    c = o === "start" || o === "nearest" ? p : o === "end" ? S : p + C / 2,
    y = n === "center" ? T + w / 2 : n === "end" ? D : T,
    O = [];
  for (let m of l) {
    let { height: K, width: G, top: R, right: _, bottom: J, left: P } = m.getBoundingClientRect();
    if (
      r === "if-needed" &&
      p >= 0 &&
      T >= 0 &&
      S <= u &&
      D <= V &&
      p >= R &&
      S <= J &&
      T >= P &&
      D <= _
    )
      return O;
    let k = getComputedStyle(m),
      E = parseInt(k.borderLeftWidth, 10),
      F = parseInt(k.borderTopWidth, 10),
      M = parseInt(k.borderRightWidth, 10),
      B = parseInt(k.borderBottomWidth, 10),
      b = 0,
      h = 0,
      H = "offsetWidth" in m ? m.offsetWidth - m.clientWidth - E - M : 0,
      L = "offsetHeight" in m ? m.offsetHeight - m.clientHeight - F - B : 0;
    if (f === m)
      (o === "start"
        ? (b = c)
        : o === "end"
          ? (b = c - u)
          : o === "nearest"
            ? (b = X(g, g + u, u, F, B, g + c, g + c + C, C))
            : (b = c - u / 2),
        n === "start"
          ? (h = y)
          : n === "center"
            ? (h = y - V / 2)
            : n === "end"
              ? (h = y - V)
              : (h = X(v, v + V, V, E, M, v + y, v + y + w, w)),
        (b = Math.max(0, b + g)),
        (h = Math.max(0, h + v)));
    else {
      (o === "start"
        ? (b = c - R - F)
        : o === "end"
          ? (b = c - J + B + L)
          : o === "nearest"
            ? (b = X(R, J, K, F, B + L, c, c + C, C))
            : (b = c - (R + K / 2) + L / 2),
        n === "start"
          ? (h = y - P - E)
          : n === "center"
            ? (h = y - (P + G / 2) + H / 2)
            : n === "end"
              ? (h = y - _ + M + H)
              : (h = X(P, _, G, E, M + H, y, y + w, w)));
      let { scrollLeft: ae, scrollTop: le } = m;
      ((b = Math.max(0, Math.min(le + b, m.scrollHeight - K + L))),
        (h = Math.max(0, Math.min(ae + h, m.scrollWidth - G + H))),
        (c += le - b),
        (y += ae - h));
    }
    O.push({ el: m, top: b, left: h });
  }
  return O;
}
function Fe(e) {
  return e === Object(e) && Object.keys(e).length !== 0;
}
function Ze(e, t = "auto") {
  let r = "scrollBehavior" in document.body.style;
  e.forEach(({ el: o, top: n, left: i }) => {
    o !== document.body &&
      (o.scroll && r
        ? o.scroll({ top: n, left: i, behavior: t })
        : ((o.scrollTop = n), (o.scrollLeft = i)));
  });
}
function ze(e) {
  return e === !1
    ? { block: "end", inline: "nearest" }
    : Fe(e)
      ? e
      : { block: "start", inline: "nearest" };
}
function re(e, t) {
  let r = !e.ownerDocument.documentElement.contains(e);
  if (Fe(t) && typeof t.behavior == "function") return t.behavior(r ? [] : te(e, t));
  if (r) return;
  let o = ze(t);
  return Ze(te(e, o), o.behavior);
}
function mt(e, t) {
  let r = (0, Y.useRef)(null),
    o = typeof e == "function";
  if (
    ((0, Y.useLayoutEffect)(() => {
      t &&
        requestAnimationFrame(() => {
          let n = o ? r.current : e && "current" in e ? e.current : null;
          n && re(n, { scrollMode: "if-needed", block: "center" });
        });
    }, [t, o, e]),
    o)
  )
    return (n) => {
      ((r.current = n), e(n));
    };
}
function bt(e) {
  return { type: "collection", id: `collection:${e}`, collectionId: e };
}
function Me({ collectionId: e, collectionItemId: t, fieldId: r }) {
  return { type: "array", id: `array:${t}:${r}`, collectionId: e, collectionItemId: t, fieldId: r };
}
var Be = "--top-flash-inset",
  He = "--right-flash-inset",
  Le = "--bottom-flash-inset",
  We = "--left-flash-inset",
  $e = "--flash-radius",
  oe = "fh6lfgu",
  ie = "d8eehx6",
  je = "wdvaq7i",
  qe = "ghqxg7a";
var A = 2;
function Xe(e = "default") {
  switch (e) {
    case "glow":
      return [qe];
    case "default":
      return [ie];
    case "warning":
      return [ie, je];
  }
}
function N(e, t, r) {
  e.style.setProperty(t, `${r ?? 0}px`);
}
function Ye(e, t) {
  (N(e, Be, t?.inset?.top),
    N(e, He, t?.inset?.right),
    N(e, Le, t?.inset?.bottom),
    N(e, We, t?.inset?.left),
    t?.radius && N(e, $e, t.radius),
    e.addEventListener("animationend", function r() {
      (e.classList.remove(oe),
        e.classList.remove(...Xe(t?.style)),
        e.removeEventListener("animationend", r));
    }),
    e.classList.add(oe),
    e.classList.add(...Xe(t?.style)));
}
function Ke(e) {
  let t = Ae.values.panelPadding;
  Ye(e, { style: "default", inset: { top: A, right: -(t - A), left: -(t - A), bottom: A } });
}
function ne({ id: e, flash: t }) {
  let r = document.getElementById(e);
  r instanceof HTMLDivElement && (re(r, { scrollMode: "if-needed", block: "start" }), t && Ke(r));
}
function Ge(e) {
  let t = new MouseEvent("mousedown", {
    bubbles: !0,
    cancelable: !0,
    view: document.defaultView,
    detail: 1,
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    ctrlKey: !1,
    altKey: !1,
    shiftKey: !1,
    metaKey: !1,
    button: 0,
    relatedTarget: null,
  });
  e.dispatchEvent(t);
}
var _e = "breadcrumb-collection";
function rt(e, t) {
  return ge(e, t) ? !0 : e.split(ve).includes(t);
}
function ot({ arrayFieldId: e, candidateVariableIds: t, collectionNode: r }) {
  let o = r.getVariable(e);
  if (!(!o || !W(o) || $(o))) {
    for (let n of t)
      if (n) {
        for (let i of o.itemVariables) if (i.type !== "divider" && rt(n, i.id)) return i;
      }
  }
}
function Je(e, t, r) {
  let o = r.providerId;
  if (!o) return null;
  let n = e.getNodeWithTrait(o, Oe);
  if (!n) return null;
  let i = r.id;
  if (!q(n)) return { isReferencedFromArraySource: !0, variableProvider: n, variableId: i };
  let a = n.getVariable(i);
  if (!a || !W(a)) return { isReferencedFromArraySource: !0, variableProvider: n, variableId: i };
  let s = a.itemVariables.find(({ id: f }) => f === t);
  return !s || s.type === "divider"
    ? { isReferencedFromArraySource: !0, variableProvider: n, variableId: a.id }
    : $(a)
      ? { isReferencedFromArraySource: !0, variableProvider: n, variableId: a.id }
      : {
          isReferencedFromArraySource: !0,
          variableProvider: n,
          variableId: a.id,
          childVariableId: s.id,
        };
}
function it(e, t) {
  let { variableId: r, providerId: o } = t,
    n = e.stores.treeStore.getDataTree(),
    i = n.getNode(o);
  if (!i) return null;
  if (me(i)) return Je(n, r, i.repeatArray);
  if (pe(i)) return Je(n, r, i.dataRepeaterArray);
  if (q(i)) {
    let a = t.arrayVariableId ? i.getVariable(t.arrayVariableId) : void 0;
    if (a && W(a) && !$(a)) {
      let d = a.itemVariables.find(({ id: I }) => I === r);
      if (d && d.type !== "divider")
        return {
          isReferencedFromArraySource: !1,
          variableProvider: i,
          variableId: a.id,
          childVariableId: d.id,
        };
    }
    let [s, f] = Ve(r),
      l = f ? i.getVariable(s) : void 0;
    if (l && ye(l)) {
      let d = l.fieldVariables.find(({ id: I }) => I === f);
      if (d)
        return {
          isReferencedFromArraySource: !1,
          variableProvider: i,
          variableId: l.id,
          childVariableId: d.id,
        };
    }
  }
  return { isReferencedFromArraySource: !1, variableProvider: i, variableId: r };
}
function mr(e, t) {
  let {
      chromeStore: r,
      modalStore: o,
      variablesStore: n,
      contentManagementStore: i,
      codeEditorStore: a,
      selectionStore: s,
    } = e.stores,
    { variableId: f, providerId: l, target: d } = t;
  if (l === De) {
    r.setLocalizationsVisible(!0);
    return;
  }
  if (l === Ie) {
    let p = ct(e);
    p && Re(e, p);
    return;
  }
  let I = Se(l);
  if (I) {
    let p = nt(e, I);
    if (!p) return;
    (s.set(p.id), e.scheduler.runAtEndOfFrame(() => ne({ id: "hook-panel", flash: !0 })));
    return;
  }
  let V = it(e, t);
  if (!V) return;
  let {
    variableProvider: u,
    variableId: v,
    childVariableId: g,
    isReferencedFromArraySource: C,
  } = V;
  if (q(u) && u.hasVariable(v)) {
    let p = C && !!g;
    ((n.selectedVariablePath = g && !p ? [v, g] : [v]),
      o.set({ type: "Variables", source: "variableReference" }));
  } else if ((x(u) || ce(u)) && U(u)) {
    let { dataIdentifier: p } = u;
    if (de(p)) {
      if (r.isViewOnly) return;
      o.set({
        type: "Confirmation",
        title: `External ${Te("Collection")}`,
        description: `This is an external ${"Collection".toLowerCase()} preview. To edit, choose a collection to swap in or create a local copy of this collection.`,
        confirmLabel: "View options",
        source: "edit_action",
        onConfirm: () => {
          ((r.chromeIsVisible = !0),
            U(u)
              ? (s.set(u.id),
                e.scheduler.runAtEndOfFrame(() => ne({ id: "data-repeater-panel", flash: !0 })))
              : x(u)
                ? e.scheduler.runAtEndOfFrame(() => {
                    let c = document.getElementById(_e);
                    c && Ge(c);
                  })
                : void 0);
        },
      });
      return;
    }
    let D = e.stores.treeStore.getDataTree(),
      S = z(D, p);
    if (S) {
      x(u) && Q(u.isLoaded(), "Web page node should be loaded");
      let c = lt({ target: d, collectionNode: S, engine: e, variableId: v, variableProvider: u });
      if (c) {
        let y = ot({
            arrayFieldId: c.variableId,
            candidateVariableIds: [g, f],
            collectionNode: c.collectionNode,
          }),
          O = e.tree.getNode(l),
          m;
        if (C && O && ((m = j(e, O, d)), d && m === void 0)) return;
        (e.stores.contentManagementStore.pushExistingItemToOverlayStack(c.collectionItemNode.id),
          at({
            arrayItemId: m,
            arrayFieldId: c.variableId,
            arrayItemVariable: y,
            collectionItemNode: c.collectionItemNode,
            engine: e,
          }));
      } else
        (Ne(e, { type: "collection", nodeId: S.id }), i.setCollectionItemControlToHighlight(v));
      return;
    }
    let T = Pe(e.componentLoader, p);
    T && a.editFile(T.file);
  }
}
function nt(e, t) {
  for (let r of e.stores.selectionStore.nodes) {
    if (r.getPrimaryId() === t) return r;
    for (let o of r.ancestors()) if (o.getPrimaryId() === t) return o;
  }
  return e.tree.get(t) ?? void 0;
}
function at({
  arrayItemId: e,
  arrayFieldId: t,
  arrayItemVariable: r,
  collectionItemNode: o,
  engine: n,
}) {
  let { contentManagementStore: i } = n.stores,
    a = () => i.setCollectionItemControlToHighlight(t);
  if (!r) return a();
  let s = o.getControlProp(t);
  if (!s || !he(s) || !se(s.value)) return a();
  let f = s.value.find((I) => I.type === "object" && (!e || I.id === e));
  if (!f) return a();
  let l = o.parentid;
  if (!l) return a();
  if (r.type !== "richtext") {
    (i.selectItemTableCell(
      Me({ collectionId: l, collectionItemId: o.id, fieldId: t }),
      { rowId: f.id, columnId: r.id },
      "scrollAndFocus"
    ),
      a());
    return;
  }
  let d = {
    arrayFieldId: t,
    arrayItemId: f.id,
    collectionId: l,
    collectionItemId: o.id,
    type: "arrayItem",
  };
  (n.stores.chromeStore.setContentManagementOverlayStack(
    we.push(n.stores.chromeStore.contentManagementOverlayStack, d)
  ),
    i.setCollectionItemControlToHighlight(r.id));
}
function lt({ target: e, collectionNode: t, engine: r, variableId: o, variableProvider: n }) {
  let i = st({ target: e, engine: r, variableProvider: n });
  if (i) return i;
  let a = o.split(".");
  Q(a.length >= 0, "VariableID must not be empty");
  let s = j(r, n, e),
    f = r.stores.treeStore.getDataTree(),
    l = f.getNodeWithTrait(s, Z);
  if (l) return Ce(f, o, l, t);
}
function st({ target: e, engine: t, variableProvider: r }) {
  if (!xe(r)) return;
  let [o, ...n] =
    r.collectionFilters?.filters
      .flatMap((l) => (l?.itemKey !== "id" ? [] : l.transforms))
      .flatMap((l) => dt(l) ?? []) ?? [];
  if (!o?.providerId || n.length > 0) return;
  let i = t.tree.getNode(o.providerId);
  if (!i || !(fe(i) || x(i)) || !i.dataIdentifier) return;
  let a = z(t.tree, i.dataIdentifier);
  if (!a) return;
  let s = j(t, i, e),
    f = t.tree.get(s);
  if (Z(f)) return { collectionItemNode: f, collectionNode: a, variableId: o.id };
}
function dt(e) {
  if (!((e.name !== "equals" && e.name !== "isIncludedIn") || !ue(e.value) || !e.value.providerId))
    return e.value;
}
function ct(e) {
  let t = e.stores.selectionStore.ids;
  if (t.length === 0) return;
  let r;
  for (let o of t) {
    let i = e.tree.get(o)?.cache.carouselAncestorId;
    if (!i || (r && r !== i)) return;
    r = i;
  }
  return e.tree.getNodeWithTrait(r, be) ?? void 0;
}
function hr(e, t = !0) {
  return t ? `Not ${e}` : e;
}
export { re as a, mt as b, bt as c, Me as d, Ye as e, ne as f, _e as g, mr as h, hr as i };
//# sourceMappingURL=https://app.framerstatic.com/chunk-TBABFQHQ.mjs.map
