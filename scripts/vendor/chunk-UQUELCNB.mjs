import { a as A, b as f, c as d, f as c, l as m, v as D, w as g } from "./chunk-4COKSSTX.mjs";
import { b as S } from "./chunk-PBRF42YU.mjs";
import { c as L } from "./chunk-LSLC6PWZ.mjs";
import { b as s } from "./chunk-4JY5UMT2.mjs";
var U = ((i) => (
    (i[(i.Unknown = 0)] = "Unknown"),
    (i[(i.User = 1)] = "User"),
    (i[(i.Agent = 2)] = "Agent"),
    (i[(i.Plugin = 3)] = "Plugin"),
    (i[(i.System = 4)] = "System"),
    (i[(i.Mixed = 5)] = "Mixed"),
    i
  ))(U || {}),
  y = 27,
  u = 2 ** y - 1,
  E = 1,
  T = 23,
  x = 2 ** T - 1,
  l = 1,
  w = 3,
  P = 2 ** w - 1,
  N = 2 ** y,
  p = 2 ** T,
  B = 2 ** (y + T);
function G({ batchNo: t, rowCount: e, origin: o = 0 }) {
  return (
    s(e >= E && e <= u, () => `rowCount out of range: ${e}`),
    s(t >= l && t <= x, () => `batchNo out of range: ${t}`),
    s(o >= 0 && o <= P, () => `origin out of range: ${o}`),
    s(Number.isSafeInteger(t), () => `batchNo is not a safe integer: ${t}`),
    s(Number.isSafeInteger(e), () => `rowCount is not a safe integer: ${e}`),
    s(Number.isSafeInteger(o), () => `origin is not a safe integer: ${o}`),
    (o * p + t) * N + e
  );
}
function ye(t) {
  if (!Number.isSafeInteger(t) || t < 0) return !1;
  let e = R(t),
    o = Math.floor(e / p),
    r = e % p,
    n = t - e * N;
  return o <= P && r >= l && r <= x && n >= E && n <= u;
}
function R(t) {
  return (
    s(Number.isSafeInteger(t), () => `batchId not safe integer: ${t}`),
    s(t >= 0, () => `batchId is negative: ${t}`),
    Math.floor(t / N)
  );
}
function ue(t) {
  return R(t) % p;
}
function Te(t) {
  let e = R(t);
  return { rowCount: t - e * N, batchNo: e % p, origin: K(t) };
}
function K(t) {
  let e = Math.floor(t / B);
  return e <= 5 ? e : 0;
}
var xe = {
  ROW_COUNT_MIN: E,
  ROW_COUNT_MAX: u,
  BATCH_NO_MIN: l,
  BATCH_NO_MAX: x,
  MIN_BATCH_ID: G({ batchNo: l, rowCount: E }),
};
function Oe(t, e = 0) {
  if (t.length === 0) return e;
  for (let o = 0, r = t.length; o < r; o++) {
    let n = t.charCodeAt(o);
    e = ((e << 5) - e + n) | 0;
  }
  return e;
}
var O = "__$$framerCrdtNativeField$$__",
  $ = new Map([...m].map(([t, e]) => [e, t]));
function j(t) {
  return typeof t == "object" && t !== null && O in t;
}
function Le(t) {
  return { [O]: m.get(t) };
}
function z(t) {
  return $.get(t[O]);
}
function Ae(t) {
  return j(t) ? z(t) : t;
}
var X = "abTestsEntityRoot",
  V = "agentSkills",
  W = "analyticsScope",
  Z = "assetsEntityRoot",
  q = "colorStyles",
  J = "contentManagementEntityRoot",
  Q = "contentManagement",
  ee = "customCodeScope",
  te = "databases",
  oe = "designPageEntityRoot",
  re = "errors",
  ne = "externalModules",
  ie = "funnelsEntityRoot",
  se = "localModules",
  ae = "localizationGlossary",
  de = "presets",
  ce = "routeSegmentRoot",
  pe = "routes",
  Ie = "sharedEnums",
  Pe = {
    [X]: "AbTestsEntityTypeRootNode",
    [V]: "AgentSkillsListNode",
    [W]: "AnalyticsScopeNode",
    [Z]: "AssetsEntityTypeRootNode",
    [L]: "BranchesNode",
    [q]: "ColorStyleTokenListNode",
    [J]: "ContentManagementEntityTypeRootNode",
    [Q]: "ContentManagementNode",
    [ee]: "CustomCodeScopeNode",
    [te]: "DatabaseListNode",
    [oe]: "DesignPageEntityTypeRootNode",
    [re]: "ErrorListNode",
    [ne]: "ExternalModulesListNode",
    [ie]: "FunnelsEntityTypeRootNode",
    [se]: "LocalModulesListNode",
    [ae]: "LocalizationGlossaryNode",
    [de]: "PresetsListNode",
    [ce]: "RouteSegmentRootNode",
    [pe]: "RoutesNode",
    [Ie]: "SharedEnumListNode",
  },
  be = ["LayoutTemplateNode", "SmartComponentNode", "VectorSetNode"],
  Me = "CollectionNode",
  fe = "CollectionItemNode",
  He = ["CodeComponentNode", "WebPageNode"],
  Fe = "CustomCodeNode",
  Se = "EntityFolderNode",
  ke = [Se, "EntityReferenceNode"],
  ve = "EntityTypeRootNode",
  Ye = ["CanvasPageNode", "DesignPageNode", "WebPageNode"],
  Ue = ["WebPageNode", fe],
  we = "RichTextNode",
  Be = ["sorting", "sortingRules"],
  Ge = "$control__",
  Ke = ["string", "richtext", "image"],
  $e = "link",
  je = "object",
  ze = "array",
  b = "Localized",
  M = "localeConfig",
  Xe = "replicaInfo",
  Ve = "_deleted",
  We = "textFitViewBoxSizeLocalized",
  Ze = ["width", "height"],
  H = "pageEffects";
var qe = [
    "stylePresetHeading1",
    "stylePresetHeading2",
    "stylePresetHeading3",
    "stylePresetHeading4",
    "stylePresetHeading5",
    "stylePresetHeading6",
    "stylePresetParagraph",
    "stylePresetLink",
    "stylePresetAnchorLink",
    "stylePresetBlockquote",
    "stylePresetTable",
    "stylePresetInlineCode",
    "stylePresetImage",
  ],
  Je = "codeComponentIdentifier",
  Qe = new Set([
    "YlKU53CdDss9o1Y3l19z",
    "qgKrcTz11pu4nW7H5xZG",
    "DeOFaQSEkzad7IWREtaG",
    "1lofHncT5UMejpOdRtrp",
    "omo5LdjL4LRSZXvwvWOk",
    "jAryj41zMRjFVLfQkTnf",
    "T6VkRB7Dx9n1d0xgenAM",
    "Yz08ek2o6422ER9HVflJ",
  ]);
var Ee = ["blockquote", "table", "tableRow", "bulletedList", "numberedList"],
  le = new Set(Ee);
function h(t) {
  return t === "richText";
}
function Ne(t) {
  return h(t.type);
}
function nt(t) {
  s(Ne(t), "Only rich-text documents can be packed");
  let e = (o) => {
    if (!Array.isArray(o.childNodes)) return o;
    let r;
    for (let n = 0; n < o.childNodes.length; n++) {
      let a = o.childNodes[n];
      if (!S(a) || a instanceof D) continue;
      let i = le.has(a.type) ? e(a) : new g(a);
      i !== a && ((r ??= o.childNodes.slice()), (r[n] = i));
    }
    return r ? { ...o, childNodes: r } : o;
  };
  return e(t);
}
function _e(t, e) {
  return (
    h(t) && (e === "collectionControlProp" || (typeof e == "string" && e.endsWith("Localized")))
  );
}
function ct(t) {
  return S(t) && _e(t.type, t.variant);
}
function pt(t) {
  return t.endsWith(b) || t === M || t === H;
}
var F = class {
  map;
  constructor(e) {
    this.map = f(e?.map);
  }
  iterateMasterIds() {
    return this.map.keys();
  }
  *iterateReplicaOwners(e) {
    let o = this.map.get(e);
    o && (yield* o);
  }
  has(e, o) {
    return this.map.get(e)?.has(o) ?? !1;
  }
  syncChangedField(e, o, r, n, a, i) {
    if (o === "replicaInfoMaster") {
      if (i) {
        (r && this.map.reset(r, e), n && this.map.reset(n, e));
        return;
      }
      r !== n && (r && this.map.deleteOwn(r, e), n && this.map.add(n, e, !0));
    }
  }
};
var I = "@";
function Nt(t) {
  return t !== void 0 && t !== d && t !== c;
}
function _t(t) {
  if (t === d || t === c) return !0;
  if (typeof t != "string") return !1;
  let e = t.lastIndexOf(I);
  return e > 0 && e < t.length - 1;
}
function mt(t, e) {
  return `${t}${I}${e}`;
}
function yt(t) {
  (s(t !== d, "trying to get positionId of deleted child"),
    s(t !== c, "trying to get positionId of inherited child"));
  let e = t.lastIndexOf(I);
  return t.slice(e + 1);
}
function ut(t) {
  if (t === d) return d;
  if (t === c) return c;
  let e = t.lastIndexOf(I);
  return t.slice(0, e);
}
function Tt(t) {
  if (typeof t != "string") return;
  let e = t.lastIndexOf(I);
  if (!(e <= 0 || e >= t.length - 1)) return t.slice(0, e);
}
function Rt(t, e) {
  if (e < 0 || e >= t.length) throw new Error(`Index ${e} out of bounds`);
  let o = t[e];
  if (o === void 0) throw new Error(`Index ${e} not present`);
  return o;
}
var k = class {
  map;
  constructor(e) {
    this.map = f(e?.map);
  }
  *iterateByIdentifier(e) {
    let o = this.map.get(e);
    o && (yield* o);
  }
  has(e, o) {
    return this.map.get(e)?.has(o) ?? !1;
  }
  syncAddedNode(e, o, r) {
    o.dataIdentifier && this.map.add(o.dataIdentifier, e, r);
  }
  syncRemovedNode(e, o) {
    o.dataIdentifier && this.map.remove(o.dataIdentifier, e, !1, !0);
  }
  syncChangedField(e, o, r, n, a) {
    o === "dataIdentifier" &&
      (r && this.map.remove(r, e, !1, !0),
      n && (a.inTree ? this.map.add(n, e) : this.map.remove(n, e, !1, !0)));
  }
};
function _(t) {
  return new C(t);
}
var C = class {
  ids;
  base;
  constructor(e) {
    ((this.base = e), (this.ids = e ? new A(e) : new Set()));
  }
  get size() {
    return this.ids.size;
  }
  has(e) {
    return this.ids.has(e);
  }
  values() {
    return this.ids.values();
  }
  keys() {
    return this.ids.keys();
  }
  entries() {
    return this.ids.entries();
  }
  forEach(e, o) {
    this.ids.forEach(e, o);
  }
  [Symbol.iterator]() {
    return this.ids[Symbol.iterator]();
  }
  add(e, o = !1) {
    !o && (this.base?.has(e) ?? !1) ? this.ids.reset?.(e) : this.ids.add(e);
  }
  remove(e, o = !1) {
    if (!this.base) {
      this.ids.delete(e);
      return;
    }
    !o && (this.base?.has(e) ?? !1) ? this.ids.delete(e) : this.ids.reset?.(e);
  }
};
var v = class {
  set;
  constructor(e) {
    this.set = _(e?.set);
  }
  *iterateAll() {
    yield* this.set;
  }
  has(e) {
    return this.set.has(e);
  }
  syncAddedNode(e, o, r) {
    o.isFormContainer && this.set.add(e, r);
  }
  syncRemovedNode(e) {
    this.set.remove(e);
  }
  syncChangedField(e, o, r, n, a) {
    if (o === "isFormContainer") {
      if (!a.inTree) {
        (r || n) && this.set.remove(e);
        return;
      }
      n ? this.set.add(e) : this.set.remove(e);
    }
  }
};
var Y = class {
  set;
  constructor(e) {
    this.set = _(e?.set);
  }
  *iterateAll() {
    yield* this.set;
  }
  has(e) {
    return this.set.has(e);
  }
  syncAddedNode(e, o, r) {
    o.dataIdentifier !== void 0 && this.set.add(e, r);
  }
  syncRemovedNode(e) {
    this.set.remove(e);
  }
  syncChangedField(e, o, r, n, a) {
    if (o === "dataIdentifier") {
      if (!a.inTree) {
        (r !== void 0 || n !== void 0) && this.set.remove(e);
        return;
      }
      r === void 0 && n !== void 0
        ? this.set.add(e)
        : r !== void 0 && n === void 0 && this.set.remove(e);
    }
  }
};
export {
  Oe as a,
  F as b,
  Nt as c,
  _t as d,
  mt as e,
  yt as f,
  ut as g,
  Tt as h,
  Rt as i,
  k as j,
  v as k,
  Y as l,
  U as m,
  G as n,
  ye as o,
  ue as p,
  Te as q,
  K as r,
  j as s,
  Le as t,
  z as u,
  Ae as v,
  X as w,
  V as x,
  W as y,
  Z as z,
  q as A,
  J as B,
  Q as C,
  ee as D,
  oe as E,
  re as F,
  ne as G,
  ie as H,
  se as I,
  ae as J,
  de as K,
  ce as L,
  pe as M,
  Ie as N,
  Pe as O,
  be as P,
  Me as Q,
  fe as R,
  He as S,
  Fe as T,
  Se as U,
  ke as V,
  ve as W,
  Ye as X,
  Ue as Y,
  we as Z,
  Be as _,
  Ge as $,
  Ke as aa,
  $e as ba,
  je as ca,
  ze as da,
  b as ea,
  M as fa,
  Xe as ga,
  Ve as ha,
  We as ia,
  Ze as ja,
  qe as ka,
  Je as la,
  Qe as ma,
  Ee as na,
  Ne as oa,
  nt as pa,
  ct as qa,
  pt as ra,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-UQUELCNB.mjs.map
