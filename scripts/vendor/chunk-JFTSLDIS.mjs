import { lb as F, mb as W, nb as A, qb as g, rb as D, sb as I } from "./chunk-RCNYBJAV.mjs";
import { wd as P } from "./chunk-FJMPHGH3.mjs";
import { h as B } from "./chunk-UQUELCNB.mjs";
import { c as h, n as k } from "./chunk-4COKSSTX.mjs";
import { dl as R } from "./chunk-4PJ76OJM.mjs";
import { Nd as M } from "./chunk-BCFF2FHF.mjs";
import { f as H, i as f, j as T, r as m } from "./chunk-JXSHCXNA.mjs";
import { a as w } from "./chunk-KASGXAVV.mjs";
import { b as _ } from "./chunk-TZKD73DV.mjs";
import { j as v } from "./chunk-ZXPZRVKN.mjs";
import { b, g as N } from "./chunk-ARJ7WQTJ.mjs";
import { b as E } from "./chunk-4JY5UMT2.mjs";
function G(e) {
  return typeof e.versionHostname == "string";
}
function J(e) {
  return ["ssg-pipeline-failed", "ssg-user-code-failed"].includes(e);
}
function j(e) {
  return (
    e.status === "ssg-ready-with-warnings" ||
    e.searchIndexStatus === "failed" ||
    !!(e.status === "ssg-ready" && e.messages?.length)
  );
}
function Q(e) {
  let t = j(e);
  return { ...e, hasWarnings: t };
}
function C({ identifier: e, file: t, error: n, custom: o }) {
  let r = q(t);
  return {
    depth: e.startsWith(".") ? 0 : 1,
    error: n,
    file: t,
    identifier: e,
    name: r,
    packageIdentifier: "<unknown>",
    properties: {},
    type: "component",
    update: 0,
    ...o,
  };
}
function q(e) {
  return e.startsWith("./") ? e.slice(2) : e;
}
var L = v("componentloader");
function O(e) {
  return w(
    M({
      type: e.type,
      name: e.name,
      title: "title" in e ? e.title : void 0,
      annotations: e.annotations,
      properties: e.properties,
      ...(g(e) ? { outputs: e.outputs } : void 0),
    })
  );
}
var U = class {
  environment = "editor";
  activeBundleHash = void 0;
  modulesRevision = -1;
  _modulesUpdateSequence = 0;
  entities = new Map();
  definitionHashes = new Map();
  readTrackers = new Set();
  constructor(t) {
    t &&
      ((this.entities = new Map(t.entities)),
      (this.definitionHashes = new Map(t.definitionHashes)),
      (this.activeBundleHash = t.activeBundleHash),
      (this.modulesRevision = t.modulesRevision),
      (this._modulesUpdateSequence = t.modulesUpdateSequence));
  }
  localPackageIdentifier() {
    return "|local|";
  }
  getAllEntities() {
    return this.entities.values();
  }
  *getAllLocalModules() {
    for (let t of this.entities.values()) t.packageIdentifier === "|local|" && (yield t);
  }
  get modulesUpdateSequence() {
    return this._modulesUpdateSequence;
  }
  setModuleRevision(t, n) {
    ((this.activeBundleHash = `${t}_${n}`),
      (this.modulesRevision = t),
      (this._modulesUpdateSequence += 1));
  }
  updateEntity(t, n) {
    (L.trace("updateEntity:", t, n),
      E(n.properties, () => `Entities must have properties: ${JSON.stringify(n)}`),
      this.entities.set(t, n),
      this.definitionHashes.set(t, O(n)));
  }
  deleteEntity(t) {
    (L.trace("deleteEntity:", t), this.entities.delete(t), this.definitionHashes.delete(t));
  }
  componentForIdentifier(t) {
    for (let n of this.readTrackers) n.add(t);
    return this.entities.get(t) ?? null;
  }
  getDefinitionHash(t) {
    return this.definitionHashes.get(t) ?? 0;
  }
  trackEntityReads(t, n) {
    this.readTrackers.add(t);
    try {
      return n();
    } finally {
      this.readTrackers.delete(t);
    }
  }
  reactComponentForIdentifier(t) {
    let n = this.componentForIdentifier(t);
    return !n || !W(n) ? null : n;
  }
  shaderForIdentifier(t) {
    let n = this.componentForIdentifier(t);
    return !n || !F(n) ? null : n;
  }
  getPropertyControlsForIdentifier(t) {
    return this.componentForIdentifier(t)?.properties ?? null;
  }
  hookForIdentifier(t) {
    let n = this.componentForIdentifier(t);
    return g(n) ? n : null;
  }
  actionForIdentifier(t) {
    let n = this.componentForIdentifier(t);
    return !n || !A(n) ? null : n;
  }
  dataForIdentifier(t) {
    if (!t) return null;
    let n = this.componentForIdentifier(t);
    return !n || !D(n) ? null : n;
  }
  getData() {
    let t = [];
    for (let n of this.entities.values()) D(n) && t.push(n);
    return t;
  }
  errorForIdentifier(t) {
    let n = this.entities.get(t);
    if (n) return I(n) ? n : null;
    let o = m(t);
    if (!o)
      return C({ identifier: t, file: t, error: "Components that are not modules do not exist." });
    let r = H(o),
      i = o.value === r,
      a = this.entities.get(r);
    if (I(a)) return a;
    if (f(o) || i) {
      let s = "Component does not exist.";
      return (
        f(o) && o.type === "codeFile" && (s = "Component file does not exist."),
        C({ identifier: t, file: o.value, error: s })
      );
    }
    return null;
  }
  testing = {
    setEntity: (t) => {
      let n = { properties: {}, ...t };
      (this.entities.set(n.identifier, n),
        this.definitionHashes.set(n.identifier, O(n)),
        (this.activeBundleHash = Math.random().toString(36).substring(2)));
    },
    clearEntities: () => {
      (this.entities.clear(), this.definitionHashes.clear(), (this.activeBundleHash = void 0));
    },
  };
};
var S = Symbol("backingDataTree");
function ue(e) {
  return e[S];
}
function le(e) {
  let t = P.createEmpty(),
    n = {
      [S]: e,
      isDataTree: () => !0,
      equals: (r) => {
        let i = r?.[S];
        return i ? e.equals(i) : !1;
      },
      getAccessor: (r) => e.getAccessor(r),
      get: (r) => e.get(r),
      getLoaded: (r) => e.get(r),
      getLinks: (r) => e.getLinks(r),
      getNode: (r) => e.getNode(r),
      getNodeAtStart: (r) => e.getCommittedNode(r),
      getNodeAsDraft: (r) => e.getNodeAsDraft(r),
      getCurrentOrDraft: (r) => e.getCommittedNode(r) ?? e.get(r),
      has: (r) => e.has(r),
      hasNodeAnywhere: (r) => e.hasNodeAnywhere(r),
      getSubtreeChecksum: (r) => e.getSubtreeChecksum(r),
      latestTree: () => e.latestTree(),
      get editClosed() {
        return e.editClosed;
      },
      get isViewOnly() {
        return e.isViewOnly;
      },
      get inEditor() {
        return e.inEditor;
      },
      insertNode: (r, i, a) => e.insertNode(r, i, a),
      unsafeInsertNode: (r, i) => e.insertReplicaChild(r, i),
      unsafeRemoveNode: (r) => e.removeReplicaChild(r),
      size: () => e.hierarchy.sizeWithoutReplicas(),
      sizeAtStart: () => e.hierarchy.sizeWithoutReplicas(),
      hasUncommittedChanges: () => e.hasUncommittedChanges(),
      unsafeGetDraftNodes: () => [],
      getNodesChangedByCommit: () => [],
      withPersistedCaches: (r) => e.withPersistedCaches(r),
      persistCaches: () => e.persistCaches(),
    },
    o = new Proxy(t, {
      get(r, i, a) {
        if (i === "isLoaded") return () => !0;
        if (i === "root" || i === "rootAtStart") return e.root;
        if (i === "commit") return () => a;
        if (i === "remove") return (d) => (e.remove(d), a);
        if (i === "move")
          return (d, l, y, c) => {
            let u = e.get(d);
            return (l || (l = e.root.id), u && e.move(u.id, l, y, c), a);
          };
        if (i in n) return n[i];
        let s = Reflect.get(r, i, a);
        return typeof s == "function" ? s.bind(a) : s;
      },
    });
  return ((t.lineage.latestTree = o), o);
}
function me(e) {
  return new URL(`/multiplayer${e}`, _().api).href;
}
function pe(e) {
  try {
    return new URL(e).pathname.startsWith("/multiplayer");
  } catch {
    return !1;
  }
}
function Ie(e) {
  let t = [];
  for (let n = e; n; n = n.base)
    t.push({
      store: n,
      nextRowIndex: n.branchData.columns.length,
      hierarchyCursor: n.getHierarchy().getInvalidationCursor(),
    });
  return t;
}
function Ce(e, t, n) {
  let o = z(t, n, new Set());
  if (!o) return !0;
  let r = new Map([[e, !0]]);
  for (let i of o) if (V(n, i, r)) return !0;
  return !1;
}
function z(e, t, n) {
  let o = t[0]?.store;
  if (!o || e.length !== t.length) return;
  let r = o.getHierarchy(),
    i = new Set();
  for (let [a, s] of t.entries()) {
    let d = e[a];
    if (d?.store !== s.store) return;
    let l = s.store.branchData.columns,
      y = s.store.getHierarchy();
    if (s.nextRowIndex < d.nextRowIndex || s.hierarchyCursor < d.hierarchyCursor) return;
    for (let u = d.nextRowIndex; u < s.nextRowIndex; u++) {
      if (n.has(l.key.get(u))) continue;
      let x = k(r, l.id.get(u));
      x !== void 0 && i.add(x);
    }
    if (d.hierarchyCursor === s.hierarchyCursor) continue;
    let c = y.getInvalidatedNodeIdsSince(d.hierarchyCursor);
    if (c === void 0) return;
    for (let u of c) i.add(u);
  }
  return i;
}
function V(e, t, n) {
  let o = n.get(t);
  if (o !== void 0) return o;
  n.set(t, !1);
  let r = K(e, t),
    i = r === void 0 || r.some((a) => V(e, a, n));
  return (n.set(t, i), i);
}
function K(e, t) {
  let n = [];
  for (let [o, { store: r }] of e.entries()) {
    let i = r.getHierarchy();
    if (o === 0) {
      let s = i.getParentId(t),
        d = s === h ? i.getLastParentId(t) : s;
      if (s === h && d === void 0) return;
      d !== void 0 && n.push(d);
    }
    let a = r.branchData.columns.value;
    for (let s of i.getOwnNodeData(t)?.parentIdHistory ?? []) {
      let d = B(a.get(s));
      d !== void 0 && n.push(d);
    }
  }
  return n;
}
function xe(e, t, n) {
  let o = e.getObject(t);
  return $(o, n) ? o : void 0;
}
function $(e, t) {
  return e?.__class === t;
}
function p(e, t, n) {
  return e.getObjectKey(t, "__class") === n;
}
function Me(e, t, n) {
  let o = m(n);
  if (!f(o) || p(e, o.localId, "LocalModuleNode")) return n;
  if (!p(e, t, "ExternalModuleNode")) return;
  let r = e.getObjectKey(t, "annotations");
  if (!N(r)) return;
  let i = r.framerVectorSet;
  if (!R(i)) return;
  let a = i.items.find((d) => d.id === o.localIdName);
  if (!a || !p(e, a.moduleId, "ExternalModuleNode")) return;
  let s = e.getObjectKey(a.moduleId, "codeComponentIdentifier");
  if (!(!b(s) || !T(s))) return s;
}
export {
  O as a,
  U as b,
  G as c,
  J as d,
  j as e,
  Q as f,
  ue as g,
  le as h,
  xe as i,
  p as j,
  Me as k,
  me as l,
  pe as m,
  Ie as n,
  Ce as o,
  z as p,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-JFTSLDIS.mjs.map
