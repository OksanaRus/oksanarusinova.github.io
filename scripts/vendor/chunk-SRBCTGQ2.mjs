import { ia as oe, xa as ie } from "./chunk-RCNYBJAV.mjs";
import { Dd as ne, U as Z } from "./chunk-FJMPHGH3.mjs";
import { Eb as ee, Jb as te, bc as re } from "./chunk-D6S6TQ6U.mjs";
import { b as Y, c as ae } from "./chunk-BYLR57UX.mjs";
import { Eg as X, ik as R } from "./chunk-4PJ76OJM.mjs";
import {
  $i as Q,
  Ie as x,
  Nd as J,
  Pe as G,
  Zi as M,
  lb as T,
  lc as E,
  mb as I,
  ol as b,
} from "./chunk-BCFF2FHF.mjs";
import { g as F, k as H, l as K, r as y } from "./chunk-JXSHCXNA.mjs";
import { fb as _ } from "./chunk-3GZKYRCF.mjs";
import { a as se } from "./chunk-RGIVTIJI.mjs";
import { c as U } from "./chunk-UG4USCCD.mjs";
import { a as W } from "./chunk-KASGXAVV.mjs";
import { a as $ } from "./chunk-JZYECHIP.mjs";
import { a as q } from "./chunk-LSLC6PWZ.mjs";
import { k as B } from "./chunk-7TIAP3O4.mjs";
import { b as m, g as L } from "./chunk-ARJ7WQTJ.mjs";
import { b as f, c as j } from "./chunk-4JY5UMT2.mjs";
function We(e) {
  return e === 3;
}
function le(e, t) {
  return `${e ?? ""}.${t}`;
}
function ue(e, t) {
  return `${e ?? ""}[${t}]`;
}
function k(e) {
  let t = [],
    r = e.split(".");
  for (let n of r) {
    let [i, o] = n.split("[");
    if ((i.length !== 0 && t.push({ type: "object", key: i }), o)) {
      let a = o.slice(0, -1);
      (f(a.length > 0), t.push({ type: "array", id: a }));
    }
  }
  return t;
}
var Me = B() && navigator.userAgent.includes("Version/16"),
  Qe = window.CompressionStream && !Me;
async function Xe(e) {
  return new Response(new Blob([e]).stream().pipeThrough(new window.CompressionStream("gzip")), {
    headers: { "Content-Type": "application/gzip" },
  }).blob();
}
async function tt(e, t, r) {
  let n = t && t !== q ? { branchId: t } : void 0;
  return se.get(`/web/v1/sites/hostnames/${e}`, n, r);
}
var ce = class {
  constructor(t) {
    this.scheduler = t;
  }
  scheduler;
};
function Ne(e) {
  return T(e) || I(e);
}
function A(e) {
  if (T(e)) return e.codeComponentIdentifier;
  if (I(e)) return e.shaderModuleIdentifier;
}
function ve(e, t) {
  (T(e) && e.set({ codeComponentIdentifier: t }), I(e) && e.set({ shaderModuleIdentifier: t }));
}
function Se(e, t) {
  return t.moduleId === e.moduleId && t.saveId !== e.saveId;
}
function fe(e, t) {
  switch (t?.type) {
    case "canvasComponent":
    case "codeFile":
    case "shader": {
      if (e.saveId === t.updateSaveId) return !1;
      let r = y(t.codeComponentIdentifier);
      return Se(e, r);
    }
    default:
      return !1;
  }
}
function Le(e, t) {
  let r = y(e),
    n = y(t);
  return (
    f(r.moduleId === n.moduleId, "Module id should be the same"),
    f(r.saveId !== n.saveId, "Module identifier should have a different save id than the instance"),
    K(r.moduleId, n.saveId, r.file, r.exportSpecifier).value
  );
}
function st(e, t) {
  let r = e.tree.getNodeWithTrait(t, Ne);
  if (!r) return;
  f(!_(r), "Module instance node should not be a replica or replica child");
  let n = A(r),
    i = y(n);
  f(i?.kind === "externalModuleExport", "Module identifier should be external");
  let o = e.tree.getNodeWithTrait(i.moduleId, E);
  f(o, "Module node should exist");
  let a = Le(i.value, o.codeComponentIdentifier);
  ve(r, a);
}
function me(e, t, r, n, i) {
  let o = y(e);
  if (!H(o)) return;
  let a = F(o);
  if (a && !o.moduleId) return;
  let s = a ? r.getNodeWithTrait(o.moduleId, E) : null,
    d = a ? (s?.type ?? "codeFile") : o.type,
    c = d === "shader" ? !!t.shaderForIdentifier(o.value) : !!t.componentForIdentifier(o.value);
  return a
    ? {
        type: d,
        hasDefinition: c,
        hasModuleEntry: n.hasModuleForIdentifier(o),
        isAwaitingEvaluation: !1,
        outdatedInstance: fe(o, s),
      }
    : {
        type: d,
        hasDefinition: c,
        hasModuleEntry: !!i.getModuleEntryByLocalId(o.localId),
        isAwaitingEvaluation: i.isLocalModuleAwaitingEvaluation(o.localId),
        outdatedInstance: !1,
      };
}
function Re(e, t, r, n, i) {
  let o = A(e);
  if (!o) return;
  let a = me(o, t, r, n, i);
  if (!a) return;
  let {
    hasDefinition: s,
    hasModuleEntry: d,
    isAwaitingEvaluation: c,
    type: p,
    outdatedInstance: u,
  } = a;
  if (!s || !d)
    switch (p) {
      case "codeFile":
        if (d) {
          if (s) break;
          return { kind: "code", codeError: 2 };
        } else return { kind: "code", codeError: 5 };
      case "shader":
        if (d) {
          if (s) break;
          return { kind: "code", codeError: 4 };
        } else return { kind: "code", codeError: 6 };
      case "canvasComponent":
        return c ? void 0 : { kind: "code", codeError: 3 };
      default:
        return { kind: "code", codeError: 1 };
    }
  if (u) return { kind: "outdatedInstance", originalNodeId: e.getPrimaryId() };
}
function ke(e, t, r, n, i) {
  if (!X(e)) return;
  let o = me(e.codeOverrideIdentifier, t, r, n, i);
  if (!o) return;
  let { hasDefinition: a, hasModuleEntry: s } = o;
  if (!a) return s ? { kind: "code", codeError: 7 } : { kind: "code", codeError: 8 };
}
function Ae(e, t) {
  let r = t[e.id];
  if (r)
    switch (r.type) {
      case "Form":
        return { kind: "form", reason: r.reason };
      case "CodeGeneration":
        return r.reason === "FileTooLarge" ? { kind: "code", codeError: 0 } : void 0;
      default:
        j(r.type);
    }
}
function Tt(e, t, r, n, i, o) {
  return Re(e, t, r, n, i) || ke(e, t, r, n, i) || (o && Ae(e, o));
}
function we(e) {
  switch (e.type) {
    case "Form":
      return !0;
    case "CodeGeneration":
      return e.reason === "FileTooLarge";
    default:
      return !1;
  }
}
var Oe = Object.freeze({}),
  pe = new WeakMap();
function It(e) {
  let t = e.get(Z);
  if (!t) return Oe;
  let r = [];
  t.children?.forEach((o) => r.push(o));
  let n = pe.get(t);
  if (n && U(n.errorNodes, r)) return n.errorsByNodeId;
  let i = {};
  for (let o of r)
    o.nodeId &&
      (!o.type ||
        !we(o) ||
        !o.reason ||
        o.nodeId in i ||
        (i[o.nodeId] = { type: o.type, reason: o.reason }));
  return (pe.set(t, { errorNodes: r, errorsByNodeId: i }), i);
}
var g = new Set();
function Nt(e) {
  let t = {
    resolvedCount: 0,
    unresolvedCountsByModuleType: new Map(),
    unresolvedLocalizableCount: 0,
  };
  g.add(t);
  try {
    return { result: e(), lookups: t };
  } finally {
    g.delete(t);
  }
}
function vt() {
  let e = {
    resolvedCount: 0,
    unresolvedCountsByModuleType: new Map(),
    unresolvedLocalizableCount: 0,
  };
  return (g.add(e), { lookups: e, [$()]: () => g.delete(e) });
}
function St(e) {
  if (e !== 0) for (let t of g) t.unresolvedLocalizableCount += e;
}
function ye(e, t, r) {
  if (g.size === 0) return;
  if (t) {
    for (let a of g) a.resolvedCount++;
    return;
  }
  let n = y(e),
    i = n ? ("type" in n ? n.type : n.kind) : "unparsed",
    o = Ve(r());
  for (let a of g) {
    let s = a.unresolvedCountsByModuleType;
    (s.set(i, (s.get(i) ?? 0) + 1), o && a.unresolvedLocalizableCount++);
  }
}
function Ve(e) {
  for (let t of e)
    switch (t) {
      case void 0:
        continue;
      case null:
      case "string":
      case "richtext":
      case "image":
      case "responsiveimage":
      case "link":
      case "array":
      case "object":
        return !0;
      default:
        continue;
    }
  return !1;
}
var V = "framer-module[data-module-identifier]",
  he = "framer-module-translation-text",
  v = "framer-module-translation-richtext",
  Ce = "data-module-control-key",
  Te = "data-module-control-ancestor-path",
  Ie = "data-module-control-storage-type",
  ze = ee(te),
  C = class extends Error {
    name = "RichTextModuleTranslationError";
  };
function Gt(e) {
  return e instanceof C;
}
function Pe(e, t) {
  let n = b(e).querySelectorAll(V);
  if (n.length === 0) return "";
  let i = [];
  for (let o of n) {
    let a = o.getAttribute("data-module-identifier");
    if (!m(a)) continue;
    let s = o.getAttribute("data-module-props");
    if (!m(s)) continue;
    let d;
    try {
      d = JSON.parse(s);
    } catch {
      continue;
    }
    if (!d) continue;
    let c = z(a, t, d);
    if (!c) continue;
    let p = R(c, d),
      u = [];
    (Ee(p, c, u, { suppressGeneratedIds: !0 }), u.length !== 0 && (u.sort(De), i.push(u)));
  }
  return i.length === 0 ? "" : J(i);
}
function Ut(e, t) {
  let r = oe(e);
  if (!m(e) || !e.includes("data-module-identifier")) return r;
  let n = Pe(e, t);
  return n.length === 0 ? r : W(`${r}:${n}`);
}
function De(e, t) {
  return (
    N(e.controlPropKey, t.controlPropKey) ||
    N(e.ancestorControlKeyPath, t.ancestorControlKeyPath) ||
    N(e.tagName, t.tagName) ||
    N(e.storageType, t.storageType)
  );
}
function N(e, t) {
  let r = e ?? "",
    n = t ?? "";
  return r < n ? -1 : r > n ? 1 : 0;
}
function Qt(e, t) {
  let r = b(e),
    n = r.querySelectorAll(V);
  for (let i of n) {
    let o = i.getAttribute("data-module-identifier");
    if (!m(o)) continue;
    let a = i.getAttribute("data-module-props");
    if (!m(a)) continue;
    let s;
    try {
      s = JSON.parse(a);
    } catch {
      continue;
    }
    if (!s) continue;
    let d = z(o, t, s);
    if (!d) continue;
    let c = R(d, s),
      p = [];
    Ee(c, d, p);
    for (let u of p) {
      let l = r.ownerDocument.createElement(u.tagName);
      (l.setAttribute(Ce, u.controlPropKey),
        u.ancestorControlKeyPath && l.setAttribute(Te, u.ancestorControlKeyPath),
        u.storageType && l.setAttribute(Ie, u.storageType),
        u.tagName === v ? (l.innerHTML = u.value) : (l.textContent = u.value),
        i.append(l));
    }
  }
  return r.innerHTML;
}
function Xt(e, t, { strict: r = !0 } = {}) {
  let n = b(e),
    i = n.querySelectorAll(V);
  for (let o of i) {
    let a = o.getAttribute("data-module-identifier");
    if (!m(a)) continue;
    let s = o.getAttribute("data-module-props");
    if (!m(s)) continue;
    let d = Array.from(o.querySelectorAll(`${he}, ${v}`));
    if (d.length === 0) continue;
    let c;
    try {
      c = JSON.parse(s);
    } catch {
      if (!r) continue;
      throw new C("Translated module props are no longer valid JSON.");
    }
    if (!c || !z(a, t, c)) continue;
    let u = c;
    for (let l of d) {
      if (l.parentElement !== o) {
        if (!r) continue;
        throw new C(
          "Translated module controls must remain direct children of the module element."
        );
      }
      let h = l.getAttribute(Ce);
      if (!m(h) || h.length === 0) {
        if (!r) continue;
        throw new C("Translated module control key is missing or invalid.");
      }
      let P = l.getAttribute(Te) ?? void 0;
      if (l.tagName.toLowerCase() === v) {
        let D = je(l.getAttribute(Ie));
        if (!D) {
          if (!r) continue;
          throw new C("Translated rich text module control storage type is missing or invalid.");
        }
        u = ge(u, h, P, Fe(l.innerHTML, D), "richtext");
      } else u = ge(u, h, P, l.textContent, "string");
      l.remove();
    }
    u !== c && o.setAttribute("data-module-props", JSON.stringify(u));
  }
  return n.innerHTML;
}
function Ee(e, t, r, { suppressGeneratedIds: n = !1 } = {}) {
  for (let [i, o] of Object.entries(e)) {
    if (!o) continue;
    let a = t[i];
    a && w(i, o, a, void 0, r, n);
  }
}
function w(e, t, r, n, i, o) {
  switch (r.type) {
    case "array": {
      if (!Q(t)) return;
      for (let a of t.value) M(a) && w(e, a, r.control, Be(n, a.id, o), i, o);
      return;
    }
    case "object": {
      if (t.type !== "object" || !L(t.value)) return;
      for (let [a, s] of Object.entries(t.value)) {
        let d = r.controls[a];
        d && w(e, s, d, le(n, a), i, o);
      }
      return;
    }
    case "string": {
      if (r.preventLocalization || t.type !== "string" || !m(t.value) || t.value.length === 0)
        return;
      i.push({
        controlPropKey: e,
        ancestorControlKeyPath: n,
        tagName: he,
        storageType: void 0,
        value: t.value,
      });
      return;
    }
    case "richtext": {
      if (r.preventLocalization || t.type !== "richtext" || !G(t.value)) return;
      let a = typeof t.value == "string" ? "html" : "json",
        s = typeof t.value == "string" ? t.value : re(t.value, ze);
      if (s.length === 0) return;
      i.push({
        controlPropKey: e,
        ancestorControlKeyPath: n,
        tagName: v,
        storageType: a,
        value: s,
      });
      return;
    }
    default:
      return;
  }
}
function Be(e, t, r) {
  return r ? `${e ?? ""}[]` : ue(e, t);
}
function je(e) {
  return e === "html" || e === "json" ? e : null;
}
function z(e, t, r) {
  ye(e, t.componentForIdentifier(e) !== null, () => Object.values(r).map((i) => i?.type));
  let n = t.reactComponentForIdentifier(e);
  return n ? ae(Y(n, "onlyNonPresets")) : null;
}
function Fe(e, t) {
  return t === "json" ? ne(e, "collectionControlPropLocalized") : e;
}
function ge(e, t, r, n, i) {
  let o = e[t];
  if (!o) {
    if (!r) return { ...e, [t]: { type: i, value: n } };
    let s = k(r);
    return { ...e, [t]: S(s, i, n) };
  }
  let a = He(o, r, n, i);
  return a === o ? e : { ...e, [t]: a };
}
function S(e, t, r) {
  if (e.length === 0) return { type: t, value: r };
  let [n, ...i] = e;
  f(n);
  let o = S(i, t, r);
  return n.type === "array"
    ? { type: "array", value: [{ ...o, id: n.id }] }
    : { type: "object", value: { [n.key]: o } };
}
function He(e, t, r, n) {
  return t ? O(e, k(t), r, n) : xe(e, r, n);
}
function O(e, t, r, n) {
  let [i, ...o] = t;
  if (!i) return xe(e, r, n);
  if (i.type === "array") {
    if ((e.type !== "array" && e.type !== null) || !Array.isArray(e.value)) return e;
    let d = e.value,
      c = !1,
      p = !1,
      u = ie(d, (l) => {
        if (!x(l) || !M(l) || l.id !== i.id) return l;
        c = !0;
        let h = O(l, o, r, n);
        return ((p ||= h !== l), h);
      });
    if (!c && d.some((l) => x(l) && !M(l))) return e;
    if (!c) {
      let l = S(o, n, r);
      return { ...e, value: [...d, { ...l, id: i.id }] };
    }
    return p ? { ...e, value: u } : e;
  }
  if ((e.type !== "object" && e.type !== null) || !L(e.value)) return e;
  let a = e.value[i.key];
  if (!x(a)) {
    let d = S(o, n, r);
    return { ...e, value: { ...e.value, [i.key]: d } };
  }
  let s = O(a, o, r, n);
  return s === a ? e : { ...e, value: { ...e.value, [i.key]: s } };
}
function xe(e, t, r) {
  return e.type !== r && e.type !== null
    ? e
    : r === "string"
      ? typeof t == "string" && e.value !== t
        ? { ...e, type: r, value: t }
        : e
      : e.value !== t
        ? { ...e, type: r, value: t }
        : e;
}
function er(e, t) {
  f(t > 0, "Invalid chunk size");
  let r = [],
    n = 0;
  for (; n < e.length;) {
    let i = n + t,
      o = e.slice(n, i);
    (r.push(o), (n = i));
  }
  return r;
}
function tr(e, { maxCount: t, maxSize: r, getSize: n }) {
  f(t > 0, "Invalid chunk size");
  let i = [],
    o = [],
    a = 0;
  for (let s of e) {
    let d = n(s);
    ((o.length === t || (o.length > 0 && a + d > r)) && (i.push(o), (o = []), (a = 0)),
      o.push(s),
      (a += d));
  }
  return (o.length > 0 && i.push(o), i);
}
export {
  le as a,
  ue as b,
  k as c,
  Nt as d,
  vt as e,
  St as f,
  ye as g,
  Gt as h,
  Ut as i,
  Qt as j,
  Xt as k,
  er as l,
  tr as m,
  Qe as n,
  Xe as o,
  tt as p,
  ce as q,
  st as r,
  Tt as s,
  It as t,
  We as u,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-SRBCTGQ2.mjs.map
