import { a as Un } from "./chunk-W6HLZXZ7.mjs";
import { i as Mn } from "./chunk-TBABFQHQ.mjs";
import {
  a as En,
  d as wn,
  e as Fn,
  f as kn,
  g as Bn,
  h as Wn,
  i as Ln,
  j as Hn,
  k as Gn,
} from "./chunk-BVG6DLSM.mjs";
import { ca as xn, m as An, p as fr, s as Sn } from "./chunk-3B7DQ36U.mjs";
import { n as Rn, o as Dn } from "./chunk-TKMS3VKI.mjs";
import { a as Pn } from "./chunk-U26FO2AV.mjs";
import { c as Re, d as vn, e as On } from "./chunk-54MVAQTT.mjs";
import { a as hn } from "./chunk-SA6GT3WH.mjs";
import {
  Nf as gn,
  Of as pr,
  Zc as dr,
  _i as Cn,
  b as xr,
  f as dn,
  ij as In,
} from "./chunk-RCNYBJAV.mjs";
import { c as Vn } from "./chunk-M6ZK3B26.mjs";
import { fb as yn } from "./chunk-D6S6TQ6U.mjs";
import { Dk as cn, Ek as fe, Fk as ge, b as Er, nh as pn, ok as fn } from "./chunk-4PJ76OJM.mjs";
import { a as ce } from "./chunk-2VUE2QRU.mjs";
import {
  Bn as lr,
  Hn as nn,
  Jn as Ne,
  Kk as rn,
  Oj as Zr,
  Rn as tn,
  Tn as on,
  Ud as _r,
  Un as an,
  Vh as zr,
  Wd as $r,
  Wh as Xr,
  Xh as Yr,
  bb as wr,
  cb as Je,
  co as sn,
  fb as Oe,
  hk as Jr,
  ho as ln,
  io as un,
  oo as mn,
  rk as Qr,
  sk as en,
  wk as ar,
  wn as ir,
  yc as Kr,
  zn as sr,
} from "./chunk-BCFF2FHF.mjs";
import {
  E as Br,
  I as Wr,
  K as Ie,
  L as Lr,
  M as de,
  P as Hr,
  Q as Y,
  S as pe,
  T as er,
  U as Z,
  V as rr,
  W as nr,
  X as Gr,
  Y as tr,
  fa as K,
  fb as jr,
  ga as or,
  ma as Ur,
  ra as ie,
  sa as se,
  ta as Fe,
  u as Qe,
  ua as qr,
  v as kr,
  ya as be,
} from "./chunk-3GZKYRCF.mjs";
import { a as qn } from "./chunk-7KKYY2BS.mjs";
import { a as Nn } from "./chunk-B53T2HMY.mjs";
import { b as le } from "./chunk-TS24LVSZ.mjs";
import { a as Tn } from "./chunk-4HRYW54D.mjs";
import { d as bn } from "./chunk-2VCLZHP2.mjs";
import { b as Ce } from "./chunk-IQHFL3FP.mjs";
import { h as ke } from "./chunk-BN44CDWY.mjs";
import { a as me } from "./chunk-QFU6OGL3.mjs";
import { f as ur } from "./chunk-H255EMJE.mjs";
import { a as Fr } from "./chunk-ZW375ATV.mjs";
import { b as Te } from "./chunk-UF2F6AK6.mjs";
import { a as X } from "./chunk-2FCXHKEL.mjs";
import { b as Sr } from "./chunk-TE4NJLC6.mjs";
import { a as Ze } from "./chunk-SWYZG2NI.mjs";
import { a as Ar, b as J, f as we, j as Q, m as ee, p as Xe, r as Ye } from "./chunk-ARJ7WQTJ.mjs";
import { b as R, c as Pr } from "./chunk-4JY5UMT2.mjs";
import { e as H } from "./chunk-WLHSDIGQ.mjs";
var he = H(X());
function jn() {
  return (0, he.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "10",
    height: "10",
    fill: "none",
    children: [
      (0, he.jsx)("path", {
        d: "M 5 0 C 7.761 0 10 2.239 10 5 C 10 7.761 7.761 10 5 10 C 2.239 10 0 7.761 0 5 C 0 2.239 2.239 0 5 0 Z",
        fill: "rgba(136, 136, 136, 0.2)",
      }),
      (0, he.jsx)("path", {
        d: "M 5 2.5 L 5 7.5",
        fill: "transparent",
        stroke: "rgb(153, 153, 153)",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, he.jsx)("path", {
        d: "M 2.5 5 L 7.5 5",
        fill: "transparent",
        stroke: "rgb(153, 153, 153)",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
}
var ye = H(X(), 1);
function Kn({
  title: e,
  className: r,
  displayPlusIcon: n,
  primaryMenuIsOpen: t,
  overridden: o,
  warning: a,
  ...i
}) {
  return (0, ye.jsxs)("div", {
    className: me(kn, a && Bn, n && Ln, o ? Gn : t && Hn, r),
    ...i,
    children: [
      n && (0, ye.jsx)(jn, {}),
      (0, ye.jsx)("div", { className: me(bn, Wn), children: (0, ye.jsx)(Tn, { children: e }) }),
      a && (0, ye.jsx)(qn, { children: a }),
    ],
  });
}
var De = H(X(), 1),
  _n = ({
    title: e,
    titleClassName: r,
    warning: n,
    children: t,
    className: o,
    style: a,
    reorderColumnCount: i,
    reorderControlHidden: s,
    withButtonCursor: l = !1,
    displayPlusIcon: u = !1,
    isOverridden: d = !1,
    primaryMenuIsOpen: p = !1,
    onMouseDown: f,
    onContextMenu: y,
    ReorderControl: S,
    ...D
  }) => {
    let C = S !== void 0;
    C && we(i) && (a = { ...a, "--reorder-column-count": i });
    let h = {};
    l && ((h.role = "button"), e && (h["aria-label"] = e));
    let m = y ? { onContextMenu: y, ...h } : {},
      b = f ? { onMouseDown: f, ...h } : {};
    return (0, De.jsxs)("div", {
      className: me(En, C && wn, o, l && Fn),
      style: a,
      tabIndex: -1,
      ...m,
      ...b,
      ...D,
      children: [
        e &&
          (0, De.jsx)(Kn, {
            overridden: d,
            title: e,
            className: r,
            displayPlusIcon: u,
            warning: n,
            onMouseDown: f,
            primaryMenuIsOpen: p,
          }),
        t,
        C && !s && (0, De.jsx)(S, {}),
      ],
    });
  };
var $ = H(Ze(), 1);
var $n = "ib75oye",
  zn = "dnxepni";
var cr = H(X(), 1);
function Xn() {
  let e = le();
  return (0, cr.jsx)("div", {
    title: "Drag to reorder or remove",
    className: me($n, e && zn),
    children: (0, cr.jsx)(Un, {}),
  });
}
var Nt = { track: !0 };
function Yn(e) {
  let r = { ...e, event: "variable_reference_delete" };
  Sr(r, Nt);
}
function Zn(e) {
  return e.tree.getNodes(e.stores.selectionStore.ids).every(jr);
}
function Jn(e, r, n) {
  if (!r && !n) return !1;
  let t = e.tree.getNodes(e.stores.selectionStore.ids),
    o = pn.overrideKeys(e.tree, t, !0);
  return Pn(o, r, n);
}
function Qn(e, r, n) {
  In(e.tree, e.tree.getNodes(e.stores.selectionStore.ids), r, n);
}
var et = H(Ze(), 1);
function rt(e) {
  let r = Te(),
    { supportsFetchDataValues: n, onSelectFetchDataValue: t } = e,
    o = le(),
    a = (0, et.useCallback)(() => {
      if (n)
        return [
          {
            label: "Add fetch",
            click: () => {
              R(t);
              let i = t();
              ke("fetch_computed_value_create", { outputType: i.outputType });
            },
            enabled: !o && !(Ce(r) && Vn(r.tree, r.stores.selectionStore.ids)),
            submenu: void 0,
          },
        ];
    }, [t, o, n]);
  if (!(!n || !t)) return a;
}
var pt = H(Ze(), 1);
function We(e) {
  return e?.type === "transform";
}
function Rt(e) {
  return We(e) || Dt(e);
}
function zo(e) {
  return e?.type === "unknownTransform";
}
function Dt(e) {
  return e?.type === "transformWarning";
}
function Mt(e) {
  return e?.type === "typeError";
}
function Xo(e) {
  return Mt(e) && "key" in e;
}
function re(e, r) {
  return Q(r) ? r.includes(e) : e === r;
}
function Pt(e) {
  let r = -1,
    n = -1;
  for (let a = 0, i = e.length; a < i; a++) {
    let s = e[a];
    s &&
      (s.name === "greaterThan" && s.isNegated
        ? (r = a)
        : s.name === "lessThan" && !s.isNegated && (n = a));
  }
  if (r === -1 || n === -1) return;
  let t = e[r];
  R(t);
  let o = e[n];
  (R(o), (e[r] = o), (e[n] = t));
}
function Le(e, r) {
  (e.sort((n, t) => (n.outputType === t.outputType ? 0 : n.outputType === r ? -1 : 1)), Pt(e));
}
function Yo(e, r, n) {
  let t = e.at(-1);
  if (!t) return;
  let o = pe(t);
  if (o === n) return;
  let a = Ie(o);
  if (a)
    for (let i of a) {
      let s = Y(i);
      if (s && s.includes(n)) {
        e.push(ge({ name: i, input: o, output: r ?? n }));
        return;
      }
    }
}
var Vr = 2;
function At(e, r, n) {
  let t = [{ transformName: e, depth: 1 }],
    a = n === "boolean" && r === n ? 1 : Vr,
    i = new Set();
  for (; t.length > 0;) {
    let { transformName: s, depth: l } = t.shift();
    if (i.has(s)) continue;
    i.add(s);
    let u = Y(s);
    if (u) {
      if (u.includes(n)) return !0;
      if (a !== l && !tr(s))
        for (let d of u) {
          let p = Ie(d);
          if (p) for (let f of p) t.push({ transformName: f, depth: l + 1 });
        }
    }
  }
  return !1;
}
var br = (() => {
  let e = new Map();
  return (r, n, t) => {
    let o = r + n + t,
      a = e.get(o);
    if (Ar(a)) return a;
    let i = At(r, n, t);
    return (e.set(o, i), i);
  };
})();
function Be({
  input: e,
  output: r,
  currentTransform: n,
  currentTransformOutput: t,
  transformBefore: o,
  variableConsumesNegated: a,
  supportedTransformNames: i,
  arrayMappingCanBeAdded: s,
}) {
  let l = [];
  return (
    i.forEach((u) => {
      if (u === "arrayToArray" && !s && n !== "arrayToArray") return;
      let d = de(u);
      if ((!d || !d.includes(e)) && u !== n) return;
      let p = Y(u);
      if (u !== n && Gr(u) && !p.includes(r)) return;
      let f;
      if (p.includes(r)) f = r;
      else if (t && p.includes(t)) f = t;
      else {
        if (!br(u, e, r)) return;
        let D = Y(u);
        f = D.includes(r) ? r : D[0];
      }
      if (o === u && n !== u && !nr(u)) return;
      let y = !!(o && Z(o));
      (y && u === "negate") ||
        (y && u === "isSet") ||
        (!o && a && u === "negate") ||
        (l.push({ name: u, isNegated: !1, outputType: f }),
        Z(u) && l.push({ name: u, isNegated: !0, outputType: f }));
    }),
    Le(l, r),
    l.length > 0 ? l : null
  );
}
function nt(e, r, n) {
  if ((R(r >= 0), r === 0 || (r === 1 && n))) return null;
  let t,
    o = n ? 1 : 0;
  for (let a = r - 1; a >= o; a--) {
    let i = e[a];
    if ((R(i), i.name === "negate")) {
      t = i;
      continue;
    }
    return t && !Z(i.name) ? t : i;
  }
  return (R(t), t);
}
function St(e) {
  if (!ee(e)) return e;
  for (let r of e) if (ie(r)) return r;
  throw Error("Expected type must be a computed value type");
}
function tt({
  mainInputType: e,
  inputControl: r,
  variableIsNegated: n,
  transforms: t,
  expectedType: o,
  supportedTransformNames: a,
  outputControl: i,
  computedValueOutputType: s,
}) {
  let l = St(o),
    u = s !== void 0 && cn(s, t, i),
    d = ar(r) && ar(i),
    p = t?.filter((I) => I.name === "arrayToArray").length ?? 0,
    f = p > 0,
    y = d && !f,
    D = re(e, o) && e !== "enum",
    C = e === "boolean",
    h = {
      sections: [],
      errorBefore: null,
      errorAfter: null,
      transformAdditionOptions: [],
      variableIsNegated: n,
      canRemoveAllTransforms: D && !d && (t?.length ?? 0) > 0,
    },
    m = e;
  if (t) {
    let I = n ? 1 : 0;
    for (let M = I, v = t.length; M < v; M++) {
      let N = nt(t, M, n),
        g = t[M];
      if ((R(g), !Wr(g.name))) {
        h.sections.push({ type: "unknownTransform", transform: g });
        continue;
      }
      let c = de(g.name);
      (R(c),
        re(m, c) ||
          (M === 0
            ? (h.errorBefore = {
                type: "typeError",
                expected: c,
                received: m,
                replaceOptions: Be({
                  input: m,
                  output: l,
                  currentTransformOutput: null,
                  currentTransform: null,
                  transformBefore: null,
                  variableConsumesNegated: C,
                  supportedTransformNames: a,
                  arrayMappingCanBeAdded: y,
                }),
              })
            : (R(N),
              h.sections.push({
                type: "typeError",
                key: `${g.id}-error`,
                expected: c,
                received: m,
                replaceOptions: Be({
                  input: m,
                  output: l,
                  currentTransformOutput: null,
                  currentTransform: null,
                  transformBefore: N.name,
                  variableConsumesNegated: C,
                  supportedTransformNames: a,
                  arrayMappingCanBeAdded: y,
                }),
                transformBefore: N,
                transformAfter: g,
              }))));
      let w = h.sections[h.sections.length - 1];
      if (g.name === "negate" && Rt(w) && Z(w.transform.name))
        We(w) && (w.isNegated = !w.isNegated);
      else {
        let z = pe(g),
          ne = h.sections.some((k) => {
            if (k.type === "typeError" || k.type === "unknownTransform") return !0;
            let P = pe(k.transform);
            return re(P, o);
          }),
          U = d && g.name === "arrayToArray" && p === 1,
          q = !U && (D || ne || !!N);
        if (u && g.name === "arrayToArray") {
          (h.sections.push({
            type: "transformWarning",
            key: `${g.id}-warning`,
            message: "Incompatible",
            transform: g,
          }),
            (m = z));
          continue;
        }
        (h.sections.push({
          type: "transform",
          transform: g,
          inputType: m,
          inputControl: I === M || g.name === "arrayToArray" ? r : void 0,
          consumesNegated: Z(g.name),
          isNegated: !1,
          canBeDeleted: q,
          replaceOptions: U
            ? null
            : Be({
                input: m,
                output: l,
                currentTransformOutput: z,
                currentTransform: g.name,
                transformBefore: N?.name ?? null,
                variableConsumesNegated: C,
                supportedTransformNames: a,
                arrayMappingCanBeAdded: y,
              }),
        }),
          (m = z));
      }
    }
  }
  if (d && !f && t && t.length > 0) {
    let I = t.at(-1);
    (R(I),
      h.sections.push({
        type: "transformWarning",
        key: `${I.id}-missing-array-mapping`,
        message: "Needs a map",
        transform: I,
      }));
  }
  let b = t ? nt(t, t.length, n) : null,
    T = b ? b.name : null,
    O = T === "negate",
    F = T ? Z(T) : !1,
    x = !re(m, o);
  return (
    x &&
      (h.errorAfter = {
        type: "typeError",
        expected: o,
        received: m,
        replaceOptions: Be({
          input: m,
          output: l,
          currentTransformOutput: null,
          currentTransform: null,
          transformBefore: T,
          variableConsumesNegated: C,
          supportedTransformNames: a,
          arrayMappingCanBeAdded: y,
        }),
      }),
    xt(h, b, o, x) &&
      (a.forEach((I) => {
        if (
          (I === "arrayToArray" && !y) ||
          (T === I && !nr(I)) ||
          (I === "negate" && (!b || O || F))
        )
          return;
        let M = de(I);
        if (!M || !M.includes(m)) return;
        let v = Y(I),
          N = v.find((g) => re(g, o)) ?? v[0];
        (re(m, o) && !re(N, o)) ||
          (tr(I) && !re(N, o)) ||
          (h.transformAdditionOptions.push({ name: I, isNegated: !1, outputType: N }),
          Z(I) && h.transformAdditionOptions.push({ name: I, isNegated: !0, outputType: N }));
      }),
      Le(h.transformAdditionOptions, l)),
    h
  );
}
function xt(e, r, n, t) {
  return t
    ? !0
    : n === "boolean"
      ? r?.name !== "equals"
      : re("enum", n)
        ? !r || !r.name
          ? !0
          : !Y(r.name).includes("enum")
        : !0;
}
function ot(e, r, n) {
  switch (n.name) {
    case "equals":
      switch (r.name) {
        case "equals":
        case "startsWith":
        case "endsWith":
        case "contains":
        case "lessThan":
        case "greaterThan":
        case "isAfter":
        case "isBefore":
          switch (e) {
            case "string":
            case "boolean":
            case "number":
            case "enum":
            case "date":
            case "collectionreference":
              Zr(e, r.value) && (n.value = r.value);
              break;
          }
      }
      return;
    case "isAfter":
    case "isBefore":
      switch (r.name) {
        case "isBefore":
        case "isAfter":
        case "equals":
          J(r.value) && (n.value = r.value);
          break;
      }
      break;
    case "lessThan":
    case "greaterThan":
      switch (r.name) {
        case "lessThan":
        case "greaterThan":
          n.value = r.value;
          break;
        case "equals":
          we(r.value) && (n.value = r.value);
          break;
      }
      break;
    case "startsWith":
    case "endsWith":
    case "contains":
      switch (r.name) {
        case "startsWith":
        case "endsWith":
        case "contains":
        case "equals":
          J(r.value) && (n.value = r.value);
      }
      break;
    case "prefix":
    case "suffix":
      switch (r.name) {
        case "prefix":
        case "suffix":
          ((n.value = r.value), (n.valueLocalized = r.valueLocalized));
      }
      break;
    case "isIncludedIn":
      r.name === "isIncludedIn" && Q(r.value) && r.value.every(J) && (n.value = r.value);
      break;
    case "containsAny":
    case "containsAll":
      switch (r.name) {
        case "containsAny":
        case "containsAll":
          (K(r.value) || (Q(r.value) && r.value.every(J))) && (n.value = r.value);
      }
      break;
  }
}
function at(e, r) {
  if (Dn(r)) {
    let n = Rn(r);
    if (!n) return null;
    let t = e.getNodeWithTrait(n.providerId, ce),
      o = t?.getVariable(n.variableId);
    return !t || !o || !Jr(o)
      ? null
      : { type: "scopeArrayItemField", scopeId: t.id, arrayVariableId: o.id };
  }
  for (let n of r.providerIds) {
    let t = e.get(n);
    if (!Kr(t)) continue;
    let o = Cn(t);
    if (o)
      return {
        type: "repeatArrayItemField",
        repeatNodeId: t.getPrimaryId(),
        arrayVariableId: o.arrayVariable.id,
      };
  }
  return null;
}
function Et({ tree: e, componentLoader: r, node: n }) {
  let t = dn(n);
  if (t?.providerId)
    return sn(t.providerId)
      ? ln(n, t.providerId, r, void 0)?.variableMap.get(t.id)?.name
      : e.getNodeWithTrait(t.providerId, ce)?.getVariable(t.id)?.name;
}
function wt(e, r, n) {
  let t = Et({ tree: e, componentLoader: r, node: n });
  if (t) return t;
  if (Je(n)) return n.resolveValue("name") || "Component";
  if (Er(n) && n.dataIdentifier) {
    let o = r.dataForIdentifier(n.dataIdentifier);
    if (o) return Fr(o.name);
  }
  return n.resolveValue("name") || yn(r, n);
}
function Ft(e) {
  return wr(e) ? "List" : Oe(e) ? "Page" : Je(e) ? "Component" : "";
}
function kt(e) {
  if (e === mn) return "Localization";
  if (e === rn) return "Carousel";
}
function it(e, r, n, t = "long") {
  let o = kt(n);
  if (o) return o;
  let a = un(e, r, n);
  if (a) return a;
  let i = e.get(n);
  if (!i) return "Unknown";
  let s = wt(e, r, i),
    l = Ft(i);
  return t === "type" ? l : !l || s === l ? s : `${s} ${l}`;
}
function Tr(e, r) {
  return !e || !r || K(e) || Fe(e)
    ? !1
    : (se(e) || Pr(e),
      R(e.startValue.id === r.id),
      r.type === "boolean" && e.transforms[0]?.name === "negate");
}
function gr(e, r) {
  return Tr(e, r) && e.transforms.length === 1;
}
function Pe(e, r, n, t, { allowMotionValueCreation: o = !1 } = {}) {
  return r === "motionvalue" && !o
    ? !1
    : r !== "controlReference"
      ? e.canCreateVariable({ type: r })
      : !n || !t
        ? !1
        : (ee(n) ? n : [n]).some(
            (i) =>
              Qr(i) &&
              e.canCreateVariable({
                type: "controlReference",
                expectedType: i,
                entityIdentifier: t,
              })
          );
}
function Bt(e, r, n, t, o) {
  return o && Pe(e, o, n, t, { allowMotionValueCreation: o === "motionvalue" })
    ? [o]
    : ee(r)
      ? r.filter((a) => Pe(e, a, n, t) && a !== "enum")
      : Pe(e, r, n, t)
        ? [r]
        : [];
}
function Wt({
  engine: e,
  dynamicValue: r,
  canCreateVariable: n,
  canChooseVariable: t,
  additionalCreateVariableLabel: o,
  createVariableLabel: a,
  onAdditionalCreateVariable: i,
  variableCreationProviderId: s,
  variableType: l,
  variableCreationType: u,
  variableInfo: d,
  onCreateVariable: p,
  variableReferenceType: f,
  supportsComputedValues: y,
  referencedModuleIdentifier: S,
  controlSourceIdentifier: D,
  vectorSetIdentifier: C,
  isReadOnly: h,
  controlKey: m,
  allowedFileTypes: b,
  displayTransformOptions: T,
  enabledValueTransformNames: O,
  onSelectVariable: F,
  onSelectComputedValue: x,
  onRemoveDynamicValue: V,
  computedValuePopoutId: I,
  variableFilter: M,
  hideCollectionNavigationVariables: v,
}) {
  let N = typeof l == "string" ? l : Re(l),
    g = ct(l, M),
    c = [],
    w = h || dr(e, { node: e.stores.scopeStore.active.id }),
    z = (k) => !w && !dr(e, "canEditVariables", { nodeId: k });
  if (n) {
    R(d, "variableInfo should be defined");
    let k = e.tree.getNodeWithTrait(s ?? d.idOfMutableVariableProvider, ce);
    R(k, "variableProviderNode should exist when creating variables");
    let P = Bt(k, N, f, D, u);
    if (P.length === 1) {
      let E = P[0];
      R(Qe(E), "onlyVariableType should be defined");
      let B = z(Me(e, E, d, k).scopeId);
      (c.push({
        label: a ?? "Create variable",
        enabled: B,
        click: () => {
          R(p, "onCreateVariable should be defined");
          let A = Me(e, E, d, k);
          p(A.scopeId, E, A.context);
        },
      }),
        o &&
          i &&
          c.push(
            {
              label: o,
              enabled: B,
              click: () => {
                let A = Me(e, E, d, k);
                i(A.scopeId, E, A.context);
              },
            },
            { type: "separator" }
          ));
    } else if (P.length > 1) {
      let E = P.map((B) => ({
        label: `Create ${hn(B).toLocaleLowerCase()} variable`,
        enabled: z(Me(e, B, d, k).scopeId),
        click: () => {
          R(p, "onCreateVariable should be defined");
          let A = Me(e, B, d, k);
          p(A.scopeId, B, A.context);
        },
      }));
      c.push(...E);
    }
  }
  let ne = Xt(e, d, N, f, y, S, C, D, m, b, T, g, v),
    U = t
      ? Qt({
          engine: e,
          variableInfo: d,
          compatibleVariablesByProvider: ne,
          variableType: N,
          dynamicValue: r,
          variableReferenceType: f,
          referencedModuleIdentifier: S,
          vectorSetIdentifier: C,
          controlSourceIdentifier: D,
          controlKey: m,
          allowedFileTypes: b,
          supportsComputedValues: y,
          onSelectVariable: F,
          onSelectComputedValue: x,
          onRemoveDynamicValue: V,
          readonly: w,
          variableFilter: g,
          enabledValueTransformNames: O,
        })
      : [];
  U.length > 0 && c.push({ label: "Set variable", submenu: U });
  let q = no({
    engine: e,
    variableInfo: d,
    dynamicValue: r,
    variableType: vn(N),
    supportsComputedValues: y,
    onSelectComputedValue: x,
    computedValuePopoutId: I,
    displayTransformOptions: T,
    controlSourceIdentifier: D,
    controlKey: m,
    enabledValueTransformNames: O,
    readonly: w,
  });
  return (q && c.push(q), c);
}
function Me(e, r, n, t) {
  let o = at(e.tree, n);
  return !o || !kr(r)
    ? { scopeId: t.id, context: void 0 }
    : o.type === "repeatArrayItemField"
      ? { scopeId: o.repeatNodeId, context: void 0 }
      : { scopeId: o.scopeId, context: { arrayItemVariableParentId: o.arrayVariableId } };
}
function ft(e) {
  let r = Te(),
    {
      additionalCreateVariableLabel: n,
      createVariableLabel: t,
      onAdditionalCreateVariable: o,
      variableCreationProviderId: a,
      variableType: i,
      variableCreationType: s,
      variableReferenceType: l,
      dynamicValue: u,
      onCreateVariable: d,
      onSelectVariable: p,
      onRemoveDynamicValue: f,
      referencedModuleIdentifier: y,
      controlSourceIdentifier: S,
      vectorSetIdentifier: D,
      controlKey: C,
      allowedFileTypes: h,
      supportsComputedValues: m,
      onSelectComputedValue: b,
      displayTransformOptions: T = !0,
      computedValuePopoutId: O,
      variableFilter: F,
      hideCollectionNavigationVariables: x,
    } = e,
    V = An(),
    I = Br(),
    { canCreateVariable: M, canChooseVariable: v, canAssignVariable: N } = Lt(r, V, e),
    g = le(),
    c = (0, pt.useCallback)(() => {
      if (V && i)
        return Wt({
          engine: r,
          variableInfo: V,
          additionalCreateVariableLabel: n,
          createVariableLabel: t,
          onAdditionalCreateVariable: o,
          variableCreationProviderId: a,
          variableType: i,
          variableCreationType: s,
          variableReferenceType: l,
          supportsComputedValues: m,
          referencedModuleIdentifier: y,
          controlSourceIdentifier: S,
          vectorSetIdentifier: D,
          controlKey: C,
          allowedFileTypes: h,
          displayTransformOptions: T,
          enabledValueTransformNames: I,
          dynamicValue: u,
          onSelectComputedValue: b,
          onSelectVariable: p,
          isReadOnly: g,
          onRemoveDynamicValue: f,
          onCreateVariable: d,
          canCreateVariable: M,
          canChooseVariable: v,
          computedValuePopoutId: O,
          variableFilter: F,
          hideCollectionNavigationVariables: x,
        });
    }, [n, h, M, v, y, O, C, S, t, T, u, I, g, x, d, o, f, b, p, m, s, a, V, l, i, D, F]);
  return N ? c : void 0;
}
function ct(e, r) {
  return !e || !Re(e).includes("motionvalue")
    ? r
    : (n, t) => (n.type !== "motionvalue" || On(n, e)) && (!r || r(n, t));
}
function Lt(e, r, n) {
  let { variableType: t, variableFilter: o } = n,
    a = t && (typeof t == "string" ? t : Re(t)),
    i = !!n.supportsVariables,
    s = r
      ? {
          assignableCollectionNavigationProviderId: Zt(e, r),
          hasCollectionNavigationVariables: r.ids.has(ir) || r.ids.has(sr),
          hideCollectionNavigationVariables: n.hideCollectionNavigationVariables,
        }
      : void 0,
    l =
      i &&
      $t(
        r,
        a,
        n.variableReferenceType,
        n.supportsComputedValues,
        n.referencedModuleIdentifier,
        n.vectorSetIdentifier,
        n.controlSourceIdentifier,
        n.controlKey,
        n.allowedFileTypes,
        ct(t, o),
        s
      ),
    u = e.tree.getNodeWithTrait(n.variableCreationProviderId ?? r?.idOfMutableVariableProvider, ce),
    p = Ht(u, n) && !!n.onCreateVariable,
    f = l && !!n.onSelectVariable;
  return { canCreateVariable: p, canChooseVariable: f, canAssignVariable: p || f };
}
function mt(e, r, n, t) {
  return (n && !n(e, r)) || (t?.hideCollectionNavigationVariables && st(e.id))
    ? !1
    : t?.hasCollectionNavigationVariables && st(e.id)
      ? r === t.assignableCollectionNavigationProviderId
      : !0;
}
function Ht(e, r) {
  if (!e || !r.supportsVariables || !r.variableType) return !1;
  let n = Re(r.variableType);
  if (r.variableCreationType)
    return Pe(e, r.variableCreationType, r.variableReferenceType, r.controlSourceIdentifier, {
      allowMotionValueCreation: r.variableCreationType === "motionvalue",
    });
  for (let t of n) if (Pe(e, t, r.variableReferenceType, r.controlSourceIdentifier)) return !0;
  return !1;
}
function st(e) {
  return lr(e) || Ne(e, ir) || Ne(e, sr);
}
function Gt(e) {
  return K(e) ? e : qr(e) ? e.startValue : null;
}
function Ut(e, r) {
  return e.type !== "vectorsetitem" || !r ? !1 : e.setModuleId === r;
}
function lt(e, r) {
  let n = [{ type: e, depth: 1 }];
  for (; n.length > 0;) {
    let { type: t, depth: o } = n.shift(),
      a = o === Vr,
      i = Hr(t);
    if (i)
      for (let s of i) {
        let l = de(s);
        if (l)
          for (let u of l)
            r.has(u) || (r.add(u), Qe(u) && (a || n.push({ type: u, depth: o + 1 })));
      }
  }
}
function qt(e) {
  return ee(e) ? Array.from(e).sort().join() : e;
}
var yt = (() => {
  let e = new Map();
  return (r) => {
    let n = qt(r),
      t = e.get(n);
    if (t) return t;
    let o = new Set();
    if (ee(r)) for (let a of r) lt(a, o);
    else lt(r, o);
    return (e.set(n, o), o);
  };
})();
function Vt(e, r, n) {
  if (!r || !n) return;
  if (n === Yr) return (R(zr(r)), Xr(r));
  let t = e.reactComponentForIdentifier(n);
  if (t) return t.properties[r];
}
function Ae(e, r, n, t, o, a) {
  let i = J(r) ? r : r.type;
  for (let s of a) {
    let l = de(s);
    if (!l || !l.includes(i)) continue;
    let u = Y(s),
      d = ee(n) ? n.find((f) => u.includes(f)) : u.find((f) => f === n);
    if (!ie(d)) continue;
    let p = Vt(e, t, o);
    return {
      outputType: d,
      valueTransform: ge({ name: s, input: r, output: p?.type === d ? p : d }),
    };
  }
  return null;
}
function jt(e, r, n, t, o, a, i) {
  let s = J(r) ? r : r.type,
    l = s === "enum" ? i.filter((f) => f !== "isSet") : i,
    u = Ae(e, r, n, t, o, l);
  if (u) return be(u.outputType, a, [u.valueTransform]);
  let d = Ae(e, r, "boolean", t, o, l),
    p = Ae(e, "boolean", n, void 0, void 0, i);
  if (d && p) return be(p.outputType, a, [d.valueTransform, p.valueTransform]);
  throw new Error(
    `Could not generate computed value with input: ${s}, and output: ${Q(n) ? n.join(", ") : n}`
  );
}
function Kt(e, r) {
  for (let n of e) if (r.has(n)) return !0;
  return !1;
}
function ut(e, r, n, t, o, a, i, s, l, u) {
  if (e === "enum")
    return !a || !i ? !1 : r.enums.some(({ variable: d, sourceIdentifier: p }) => pr(d, p, a, i));
  for (let [d, p] of r.combined) {
    let f = r.variableSourceIdentifiers[d];
    for (let [, y] of p) if (mt(y, d, l, u) && He(y, d, f, e, n, t, o, a, i, s, l)) return !0;
  }
  return !1;
}
function _t(e, r, n, t) {
  for (let [o, a] of e.combined) for (let [, i] of a) if (mt(i, o, n, t) && r.has(_(i))) return !0;
  return !1;
}
function $t(e, r, n, t, o, a, i, s, l, u, d) {
  if (!r || !e) return !1;
  if (ee(r)) {
    if (r.some((f) => ut(f, e, n, o, a, i, s, l, u, d))) return !0;
  } else if (ut(r, e, n, o, a, i, s, l, u, d)) return !0;
  if (t) {
    let p = yt(r);
    return p
      ? u || d?.hasCollectionNavigationVariables || e.types.has("sharedtype")
        ? _t(e, p, u, d)
        : Kt(p, e.types)
      : !1;
  }
  return !1;
}
function He(e, r, n, t, o, a, i, s, l, u, d) {
  return d && !d(e, r)
    ? !1
    : Q(t)
      ? t.some((p) => He(e, r, n, p, o, a, i, s, l, u, d))
      : t === "collectionreference"
        ? e.type === "collectionreference" && e.dataIdentifier === a
        : t === "multicollectionreference"
          ? e.type === "multicollectionreference" && e.dataIdentifier === a
          : t === "sharedtype"
            ? e.type === "sharedtype" && e.moduleIdentifier === a
            : t === "vectorsetitem"
              ? Ut(e, i)
              : t === "file"
                ? fn(e, u)
                : t === "controlReference" || e.type === "nodePropertyControlReference"
                  ? gn(e, o, s, l)
                  : e.type === "enum"
                    ? pr(e, n, s, l)
                    : e.type === t;
}
function bt(e, r, n) {
  return !n || !r ? !1 : (yt(r)?.has(_(e)) ?? !1);
}
function zt(e) {
  let r = { children: {} };
  for (let [n, t] of e) {
    let o = on(n),
      a = r;
    for (let i = 0; i < o.length; i++) {
      let s = o[i];
      Xe(s) || ((a.children ??= {}), (a = a.children[s] ??= { id: an(o.slice(0, i + 1)) }));
    }
    a.variable = t;
  }
  return r;
}
function Xt(e, r, n, t, o, a, i, s, l, u, d, p, f = !1) {
  let y = [],
    S = r.providerIds[0];
  function D(C, h, m, b, T) {
    let O = [];
    for (let F in h) {
      let x = h[F];
      if (!x) continue;
      let { variable: V, children: I } = x;
      if (Xe(V)) {
        let v = r.combinedControls.get(C)?.get(x.id ?? "");
        C === Ur &&
          x.id &&
          I &&
          v?.type === "object" &&
          O.push({
            type: "group",
            id: x.id,
            label: v.title ?? F,
            getCompatibleNestedVariables: () => D(C, I, m, b, T),
          });
        continue;
      }
      if (
        (V.type === "collectionreference" && !nn(F, V.dataIdentifier, b)) ||
        (lr(V.id) && (f || !Yt(C, T, S)))
      )
        continue;
      if (He(V, C, m, n, t, a, i, s, l, u, p)) {
        (O.push({ type: "variable", variable: V, isNegated: !1, transforms: null }),
          o &&
            V.type === "boolean" &&
            O.push({ type: "variable", variable: V, isNegated: !0, transforms: null }));
        continue;
      }
      let M;
      if (I && V.type === "collectionreference") {
        let v = V.dataIdentifier,
          N = [...b, v];
        M = () => D(C, I, v, N, T);
      } else I && V.type === "object" && (M = () => D(C, I, m, b, T));
      if (!tn(V.id)) {
        if (bt(V, n, o)) {
          let v = Tt(V, n);
          if (!d) {
            if (V.type === "object" && M) {
              O.push({
                type: "variable",
                variable: V,
                isNegated: !1,
                transforms: null,
                getCompatibleNestedVariables: M,
              });
              continue;
            }
            if ((O.push({ type: "variable", variable: V, isNegated: !1, transforms: null }), v)) {
              let N = v.valueTransformOptions.filter((g) => !er.has(g.name));
              o &&
                V.type === "boolean" &&
                N.length > 0 &&
                O.push({ type: "variable", variable: V, isNegated: !0, transforms: null });
            }
            continue;
          }
          if (v && v.valueTransformOptions.length > 0) {
            O.push({
              type: "variable",
              variable: V,
              isNegated: !1,
              transforms: v.valueTransformOptions,
              getCompatibleNestedVariables: M,
            });
            let N = v.valueTransformOptions.filter((g) => !er.has(g.name));
            o &&
              V.type === "boolean" &&
              N.length > 0 &&
              O.push({ type: "variable", variable: V, isNegated: !0, transforms: N });
          }
          continue;
        }
        M &&
          O.push({
            type: "variable",
            variable: V,
            isNegated: !1,
            transforms: null,
            getCompatibleNestedVariables: M,
          });
      }
    }
    if (O.length !== 0) return O;
  }
  for (let [C, h] of r.combined) {
    let { children: m } = zt(h);
    R(m, "Variable tree should have children");
    let b = r.variableSourceIdentifiers[C];
    if (!b) continue;
    let T = e.tree.get(C),
      O = D(C, m, b, [], T);
    O &&
      y.push({
        providerId: C,
        providerTitle: r.providerTitles?.get(C) ?? it(e.tree, e.componentLoader, C),
        compatibleVariables: O,
      });
  }
  return y;
}
function Yt(e, r, n) {
  return Oe(r) ? e === n : !1;
}
function Zt(e, r) {
  let n = r.providerIds[0],
    t = n ? e.tree.get(n) : void 0;
  return Oe(t) ? n : void 0;
}
function Jt(e, r, n, t, o, a) {
  if (!se(e) || !n || !r) return null;
  let s = tt({
    mainInputType: _(n),
    inputControl: o,
    variableIsNegated: t,
    transforms: se(e) ? e.transforms : null,
    expectedType: r,
    supportedTransformNames: a,
  }).sections.find(We);
  return s ? { name: s.transform.name, isNegated: s.isNegated } : null;
}
function dt(e) {
  return e.transforms.find((r) => r.name !== "negate");
}
function Cr(e, r, n, t) {
  if (!n || !t) return;
  let o = n.providerId ?? r.fallbackProvider;
  if (!o) return;
  let a = r.combinedControls.get(o)?.get(n.id);
  if (!a) return;
  let i = $r(e, a) ?? a;
  return i.type === _(t) ? i : void 0;
}
function _(e) {
  return _r(e) ? "enum" : en(e);
}
function Qt({
  engine: e,
  variableInfo: r,
  compatibleVariablesByProvider: n,
  variableType: t,
  dynamicValue: o,
  variableReferenceType: a,
  referencedModuleIdentifier: i,
  vectorSetIdentifier: s,
  controlSourceIdentifier: l,
  controlKey: u,
  allowedFileTypes: d,
  supportsComputedValues: p,
  onSelectVariable: f,
  onSelectComputedValue: y,
  onRemoveDynamicValue: S,
  readonly: D,
  variableFilter: C,
  enabledValueTransformNames: h,
}) {
  let m = [],
    b = r.fallbackProvider,
    T = Gt(o),
    O = T ? fr(T, r) : void 0,
    F = Tr(o, O),
    x = Jt(o, t, O, F, Cr(e.tree, r, T, O), h);
  function V(M, v, N) {
    return M.map((g) => {
      if (g.type === "group") {
        let P = g.id;
        return {
          label: g.label,
          checked: K(T) && (T.providerId ?? b) === v && Ne(T.id, P),
          submenu: () => {
            let E = g.getCompatibleNestedVariables();
            if (E) return V(E, v, N);
          },
        };
      }
      let { variable: c, isNegated: w, transforms: z, getCompatibleNestedVariables: ne } = g,
        U = to(g, v, T, F, b),
        q = z?.map((P) => ({
          label: rr(P.name, P.isNegated),
          enabled: !D,
          checked: U && x?.name === P.name && x.isNegated === P.isNegated,
          click: () => k(P),
        }));
      if (ne) {
        R(
          c.type === "collectionreference" || c.type === "array" || c.type === "object",
          "Invalid variable type"
        );
        let P = c.type === "collectionreference" ? c.dataIdentifier : N,
          E = K(T) && (T.providerId ?? b) === v && Ne(T.id, c.id);
        return {
          label: c.name,
          checked: E,
          submenu: () => {
            let B = ne(),
              A = B ? V(B, v, P) : [];
            if (q) return A.length > 0 ? [...q, { type: "separator" }, ...A] : q;
            if (A.length > 0) return A;
          },
        };
      }
      function k(P) {
        if (U && !P) {
          (o && S?.(o), Yn({ variableId: c.id, variableType: c.type }));
          return;
        }
        let E = or(c.id, v);
        if (se(o) && o.transforms.length > 0 && O !== void 0 && _(O) === _(c) && !gr(o, O) && !P) {
          let L = { ...o, startValue: E };
          if (w !== F) {
            R(c.type === "boolean");
            let W = Array.from(L.transforms);
            ((L.transforms = W), w ? W.unshift(fe()) : (R(W[0]?.name === "negate"), W.shift()));
          }
          y?.(L);
          return;
        }
        if (He(c, v, N, t, a, i, s, l, u, d, C) && !P) {
          if (w) {
            (R(c.type === "boolean"), y?.(be("boolean", E, [fe()])));
            return;
          }
          (f?.(or(c.id, v), c.type), xr({ variableId: c.id, variableType: c.type }));
          return;
        }
        (R(bt(c, t, p), "Selected variable should be assignable using a computed value"),
          R(t, "Variable type should be defined"));
        let B = Cr(e.tree, r, E, c) ?? _(c),
          A;
        if (P) {
          let L = Vt(e.componentLoader, u, l),
            W = P.outputType,
            te = [ge({ name: P.name, input: B, output: L?.type === W ? L : W })];
          P.isNegated && te.push(fe());
          let oe = Q(t) ? t.find(ie) : t;
          if ((R(ie(oe)), P.outputType !== oe)) {
            let Ve = Ae(e.componentLoader, P.outputType, oe, u, l, h);
            Ve && te.push(Ve.valueTransform);
          }
          A = be(oe, E, te);
        } else A = jt(e.componentLoader, B, t, u, l, E, h);
        if (se(o)) {
          let L = dt(o),
            W = dt(A);
          if (L && W) {
            let Se = O ? _(O) : void 0,
              te = _(c);
            Se === te && ot(te, L, W);
            let oe = pe(L),
              Ve = pe(W);
            if (oe === Ve) {
              let Ge = o.transforms.findIndex((G) => G === L),
                j = o.transforms.slice(Ge + 1);
              if (j.length > 0) {
                let G = A.transforms.findIndex((Ue) => Ue === W),
                  ue = A.transforms.slice(0, G + 1);
                (ue.push(...j), (A.transforms = ue));
              }
            }
          }
        }
        (w && (R(c.type === "boolean"), (A.transforms = [fe(), ...A.transforms])),
          y?.(A),
          ke("computed_value_create", {
            initialTransformName: A.transforms[0]?.name,
            inputType: c.type,
            outputType: A.outputType,
            source: "property_panel_row",
          }));
      }
      return {
        label: Mn(c.name || "Unknown", w),
        checked: U,
        enabled: !D,
        click: () => k(),
        submenu: q,
      };
    });
  }
  let I = n.entries();
  for (let [M, { providerId: v, providerTitle: N, compatibleVariables: g }] of I) {
    let c = r.variableSourceIdentifiers[v];
    if (!c) continue;
    let w = V(g, v, c);
    M === 0
      ? m.push(...w)
      : (M === 1 && m.push({ type: "separator" }),
        m.push({ label: N, submenu: w, checked: K(T) && (T.providerId ?? b) === v }));
  }
  return m;
}
function eo(e, r) {
  let n = new Map(),
    t = Ie(e);
  if (!t) return n;
  let o = e === "array" && r === "array";
  for (let a of t) {
    if ((o && a !== "arrayToArray") || !br(a, e, r)) continue;
    let s = Y(a),
      l = s.includes(r) ? r : s[0];
    n.set(a, l);
  }
  return n;
}
var ro = (() => {
  let e = new Map();
  return (r, n) => {
    let t = r + n;
    if (e.has(t)) return e.get(t);
    let o = eo(r, n),
      a = [];
    for (let [s, l] of o)
      (s === "negate" && r === "boolean") ||
        (a.push({ name: s, isNegated: !1, outputType: l }),
        Z(s) && a.push({ name: s, isNegated: !0, outputType: l }));
    if (a.length === 0) {
      e.set(t, void 0);
      return;
    }
    Le(a, n);
    let i = { valueTransformOptions: a, outputType: n };
    return (e.set(t, i), i);
  };
})();
function Tt(e, r) {
  let n = _(e);
  if (!Lr(n)) return;
  let t = Array.isArray(r) ? r.find(ie) : r;
  if (ie(t)) return ro(n, t);
}
function no({
  engine: e,
  variableInfo: r,
  dynamicValue: n,
  variableType: t,
  supportsComputedValues: o,
  onSelectComputedValue: a,
  computedValuePopoutId: i,
  displayTransformOptions: s,
  controlSourceIdentifier: l,
  controlKey: u,
  enabledValueTransformNames: d,
  readonly: p,
}) {
  if (!o || !a || !t || !n || Fe(n) || !s) return;
  let f = K(n) ? n : n.startValue,
    y = fr(f, r);
  if (!y || y.type === "motionvalue") return;
  let S = gr(n, y),
    D = t === "boolean";
  if (se(n) && !S)
    return {
      label: `Edit ${ur(D ? "Condition" : "Transform")}`,
      click: () => {
        (R(i), xn.navigation.presentPopout(i));
      },
    };
  if (!K(n) && !S) return;
  let C = Tt(y, t);
  if (!C) return;
  let { valueTransformOptions: h, outputType: m } = C;
  return {
    label: `Add ${ur(D ? "Condition" : "Transform")}`,
    submenu: h.map((b) => ({
      label: rr(b.name, b.isNegated),
      enabled: !p,
      click: () => {
        let T = [];
        S && T.push(fe());
        let O = Cr(e.tree, r, f, y),
          F = ge({ name: b.name, input: O ?? _(y), output: b.outputType });
        if ((T.push(F), b.isNegated && T.push(fe()), J(t) && b.outputType !== t)) {
          let V = Ae(e.componentLoader, b.outputType, t, u, l, d);
          V && T.push(V.valueTransform);
        }
        let x = be(m, f, T);
        a(x);
      },
    })),
  };
}
function to(e, r, n, t, o) {
  return !n || n.id !== e.variable.id || e.isNegated !== t ? !1 : (n.providerId || o) === r;
}
var gt = H(X(), 1);
function gi({
  onContextMenu: e,
  children: r,
  onAdd: n,
  onDelete: t,
  onResetToDefault: o,
  onCopy: a,
  onPaste: i,
  onSetAsDefault: s,
  deleteTitle: l,
  copyTitle: u,
  pasteTitle: d,
  addEnabled: p = !0,
  deleteEnabled: f = !0,
  pasteEnabled: y,
  copyEnabled: S,
  resetToDefaultEnabled: D,
  setAsDefaultVisible: C = !1,
  withReorderControl: h = !1,
  traitTypes: m,
  traitTypeKeys: b,
  variableType: T,
  variableCreationType: O,
  additionalCreateVariableLabel: F,
  createVariableLabel: x,
  onAdditionalCreateVariable: V,
  variableCreationProviderId: I,
  variableReferenceType: M,
  variableFilter: v,
  hideCollectionNavigationVariables: N,
  dynamicValue: g,
  onCreateVariable: c,
  onSelectVariable: w,
  onRemoveDynamicValue: z,
  supportsVariables: ne = !1,
  referencedModuleIdentifier: U,
  vectorSetIdentifier: q,
  controlSourceIdentifier: k,
  controlKey: P,
  allowedFileTypes: E,
  supportsComputedValues: B = !1,
  onSelectComputedValue: A,
  displayTransformOptions: L,
  computedValuePopoutId: W,
  supportsFetchDataValues: Se,
  onSelectFetchDataValue: te,
  className: oe,
  panelRowApiRef: Ve,
  ...Ge
}) {
  let j = Te(),
    G = le(),
    ue = Sn(b, m),
    [Ue, vr] = $.default.useState(!1),
    Ct = oo(),
    xe = ft({
      variableType: T,
      variableCreationType: O,
      additionalCreateVariableLabel: F,
      createVariableLabel: x,
      onAdditionalCreateVariable: V,
      variableCreationProviderId: I,
      variableReferenceType: M,
      dynamicValue: g,
      onCreateVariable: c,
      onSelectVariable: w,
      onRemoveDynamicValue: z,
      supportsVariables: ne,
      referencedModuleIdentifier: U,
      vectorSetIdentifier: q,
      controlSourceIdentifier: k,
      controlKey: P,
      allowedFileTypes: E,
      supportsComputedValues: Ct && B,
      onSelectComputedValue: A,
      displayTransformOptions: L,
      computedValuePopoutId: W,
      variableFilter: v,
      hideCollectionNavigationVariables: N,
    }),
    Ee = rt({ supportsFetchDataValues: Se ?? !1, onSelectFetchDataValue: te }),
    Or = !!xe || !!Ee,
    qe = !!(n && p && !G),
    je = !!(t && f && !G),
    Ir = !!o,
    ht = (0, $.useCallback)(
      async (ae) => {
        let { clientX: _e, clientY: $e } = ae;
        (qe || je || a || i || Ir || (s && C)) &&
          (ae.preventDefault(),
          j.stores.contextMenuStore.show(
            [
              { label: u || "Copy", click: a, visible: !!a, enabled: Ye(S) ? S() : S },
              {
                label: d ? await d() : "Paste",
                click: i,
                visible: !!i,
                enabled: !G && (Ye(y) ? await y() : y),
              },
              { type: "separator" },
              { label: "Add", click: n, visible: qe },
              { label: l || "Remove", click: t, visible: je },
              { label: "Reset to default", click: o, enabled: !G && D, visible: !!o },
              { label: "Set as default", click: s, enabled: !G && !!s, visible: !!s && C },
            ],
            { location: { x: _e, y: $e } }
          ));
      },
      [qe, je, a, i, Ir, s, C, u, S, d, G, y, n, l, t, o, D]
    ),
    Ke = (0, $.useCallback)(
      async (ae, _e = !1) => {
        let { target: $e, currentTarget: Nr } = ae,
          Rr = Ce(j) && Zn(j),
          vt = Rr && !!(m || b);
        if (!_e && (!Nn.isLeftMouseClick(ae) || $e !== Nr)) return;
        let ze = xe?.();
        if (!xe && !ue && !Ee) return;
        let ve = [];
        ze && ve.push(...ze);
        let Dr = Ee?.();
        (Dr && (ze && ve.push({ type: "separator" }), ve.push(...Dr)),
          ve.push(
            { type: "separator" },
            {
              label: "Reset override",
              click() {
                Ce(j) && Qn(j, m, b);
              },
              enabled: !G && Rr && Jn(j, m, b),
              visible: Ce(j) && vt,
            }
          ));
        let Mr = ae.currentTarget.getBoundingClientRect(),
          Ot = { x: Mr.left, y: Mr.bottom };
        (vr(!0),
          j.stores.contextMenuStore.show(ve, {
            location: Ot,
            onDone: () => vr(!1),
            submenuPlacement: "left-start",
          }));
      },
      [m, b, xe, ue, Ee, G]
    );
  return (
    (0, $.useImperativeHandle)(Ve, () => ({ displayPrimaryMenu: (ae) => Ke(ae, !0) }), [Ke]),
    (0, gt.jsx)(_n, {
      withButtonCursor: ue || Or,
      displayPlusIcon: Or,
      onMouseDown: Ke,
      isOverridden: ue,
      primaryMenuIsOpen: Ue,
      onContextMenu: e ?? ht,
      ReorderControl: h ? Xn : void 0,
      className: oe,
      ...Ge,
      children: r,
    })
  );
}
var hr = (0, $.createContext)(!1);
hr.displayName = "ComputedValuesSupportedContext";
var Ci = hr.Provider;
function oo() {
  return (0, $.useContext)(hr);
}
var Ni = "dt2vdl5",
  Ri = "dc4gvpv",
  Di = "s1dpgfha";
export {
  Yn as a,
  Zn as b,
  Jn as c,
  Qn as d,
  We as e,
  zo as f,
  Dt as g,
  Mt as h,
  Xo as i,
  re as j,
  Yo as k,
  St as l,
  tt as m,
  ot as n,
  it as o,
  Tr as p,
  gr as q,
  ft as r,
  zt as s,
  Xt as t,
  _n as u,
  gi as v,
  Ci as w,
  Ni as x,
  Ri as y,
  Di as z,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-TVHAVWON.mjs.map
