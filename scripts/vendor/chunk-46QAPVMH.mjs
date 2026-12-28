import { A as ee, B as ne } from "./chunk-4SL6N6RU.mjs";
import { n as w, o as J } from "./chunk-JFTSLDIS.mjs";
import { r as oe } from "./chunk-5UYBTLUS.mjs";
import { J as $, Pc as H, Zc as A, qb as G, yc as X, yd as Z } from "./chunk-FJMPHGH3.mjs";
import { G as W } from "./chunk-F6WRW4OO.mjs";
import { K as q } from "./chunk-2KLOV3QS.mjs";
import { c as b } from "./chunk-4COKSSTX.mjs";
import { B as te, F as re } from "./chunk-UZS3JYJM.mjs";
import { _a as v } from "./chunk-PRAQNHGP.mjs";
import { Gl as l, Sl as N, Xl as K, cm as j, we as B } from "./chunk-4PJ76OJM.mjs";
import { qb as I, ul as U, zl as F } from "./chunk-BCFF2FHF.mjs";
import { a as Q } from "./chunk-PR6TEORB.mjs";
import { a as Y } from "./chunk-24G7FGVN.mjs";
import { a as O } from "./chunk-2SJNZB5P.mjs";
import { a as V } from "./chunk-MSHSIAEI.mjs";
import { j as _ } from "./chunk-ZXPZRVKN.mjs";
import { b as E } from "./chunk-ARJ7WQTJ.mjs";
import { b as p } from "./chunk-4JY5UMT2.mjs";
var me = { valueLocalized: !0, altLocalized: !0 };
function R(i, e) {
  let t = {};
  for (let r in i) {
    if (!B(r)) continue;
    let n = i[r];
    Z(n) && (t[r] = se(n, e));
  }
  return t;
}
function se(i, e) {
  switch (i.type) {
    case "array":
      return i.value
        ? { ...i, value: i.value.map((t) => t && { ...t, value: ie(t.value, e) }) }
        : i;
    case "object":
      return { ...i, value: ie(i.value, e) };
    default: {
      let t = i,
        r = {};
      for (let n of O(me)) {
        let o = t[n];
        o && (r[n] = U(o, e));
      }
      return { ...i, ...r };
    }
  }
}
function ie(i, e) {
  if (!i) return i;
  let t = {};
  for (let [r, n] of Object.entries(i)) t[r] = se(n, e);
  return t;
}
var pe = 3,
  c = _("PartialTreeSender"),
  S = V();
function ce(i) {
  if (E(i)) return i.length;
  if (typeof i != "object" || i === null) return 8;
  let e = 0;
  for (let t of Object.values(i)) e += ce(t);
  return e;
}
function ae() {
  return new Promise((i, e) => {
    if (typeof MessageChannel < "u") {
      let t = new MessageChannel();
      ((t.port1.onmessage = () => i()),
        (t.port1.onmessageerror = () => e()),
        t.port2.postMessage(null));
    } else setTimeout(i, 0);
  });
}
var de = class {
  constructor(e, t, r, n = {}) {
    this.treeUpdater = e;
    this.options = n;
    ((this.name = t + "-" + String(Math.round(Math.random() * 1e3))),
      (this.stopKeepingScopes = e.keepScopes(() => this.scopesToKeep())),
      (this.chunkingConfig = {
        maxNodesPerChunk: r?.maxNodesPerChunk ?? 1e3,
        maxSizePerChunk: r?.maxSizePerChunk ?? 5e7,
      }));
  }
  treeUpdater;
  options;
  name;
  currentScopeId = "";
  timelineCursor;
  scopeBufferMap = new Map();
  changedCollectionIds = new Set();
  shallowContentManagementCursor;
  chunkQueue = [];
  chunkIndex = 0;
  chunkingConfig;
  drainingPromise;
  localesToSend = [];
  needsFullResend = !1;
  stopKeepingScopes;
  *scopesToKeep() {
    if (this.scopeBufferMap.size !== 0)
      for (let e of new Set([...this.scopeBufferMap.keys(), ...g()]))
        yield { id: e, omitCollectionItems: this.omitsCollectionItems(e) };
  }
  dispose() {
    this.stopKeepingScopes();
  }
  get crdtStore() {
    return this.treeUpdater.store;
  }
  setActiveLocale(e) {
    let t = this.treeUpdater.tree.root,
      r = t.getNonDefaultLocale(e),
      n = r ? G(r, t.locales ?? []) : [];
    (n.length === this.localesToSend.length &&
      n.every((s, d) => s.id === this.localesToSend[d]?.id)) ||
      ((this.localesToSend = n), (this.needsFullResend = !0));
  }
  getScopeAsValue(e, t) {
    let r = e.get(t);
    if (r) return this.scopeAsValue(e, r);
  }
  scopeAsValue(e, t) {
    if (e.driver instanceof X) {
      let n = this.omitsCollectionItems(t.id);
      for (let { node: o, skipChildren: s } of t.walkWithSkipChildren())
        n && o.parentid === t.id && s();
    }
    let r = this.serializeScope(t, e.root.id, e.getService("metadata")?.version !== void 0);
    return t.id !== l ? r : ue(r, (n) => ue(n, (o) => ({ ...o, ...R(o, this.localesToSend) })));
  }
  serializeScope(e, t, r) {
    p(e.parentid === t, "Scope must be a direct child of the root");
    let n =
      e.id === l &&
      v(e) &&
      !e.isLoaded() &&
      !r &&
      !e.treeState.serialized?.hadError &&
      this.crdtStore.hasDefinedObjectKey(l, "__class");
    if (
      (v(e) && !n && p(e.isLoaded(), "Scope must be loaded"),
      n
        ? (this.shallowContentManagementCursor = w(this.crdtStore))
        : e.id === l && (this.shallowContentManagementCursor = void 0),
      this.omitsCollectionItems(e.id))
    )
      return this.contentManagementWithoutItemsAsValue(e, r);
    let o = e.treeState.getSerializedCache(e);
    if (o) return o;
    if (!r) {
      let s = this.crdtStore,
        d = e.treeState.serialized?.hadError;
      if (s && !d) {
        let a = s.getObject(e.id);
        if (a && a.parentid !== b) return a;
      }
    }
    return A.valueFromNode(e);
  }
  omitsCollectionItems(e) {
    return !!this.options.omitCollectionItems && e === l;
  }
  contentManagementWithoutItemsAsValue(e, t) {
    let r =
        t || e.treeState.serialized?.hadError
          ? void 0
          : this.crdtStore.getObjectWithShallowChildren(e.id, 1),
      n = r && r.parentid !== b ? r : A.valueFromNode(e);
    return { ...n, children: (n.children ?? S).map((o) => ({ ...o, children: [] })) };
  }
  takeChangedCollectionIds() {
    let e = this.changedCollectionIds;
    return ((this.changedCollectionIds = new Set()), e);
  }
  recordItemChange(e, t) {
    for (let r of [t.to.parentid, t.from?.parentid, e.get(t.id)?.parentid])
      typeof r == "string" && this.changedCollectionIds.add(r);
  }
  shouldUseChunking(e, t) {
    if (this.timelineCursor) return !1;
    let r = e.chunkingHints;
    if (!r || r.size === 0) return !1;
    let n = g();
    t && n.add(t);
    for (let o of n)
      if (!this.omitsCollectionItems(o) && r.has(o))
        return (c.debug(this.name, `chunking required - large page hint: ${o}`), !0);
    return !1;
  }
  serializeTreeChunks(e, t) {
    let r = [],
      n = crypto.randomUUID(),
      o = new Map(),
      s = new Map(),
      d = 0,
      a = 0,
      u = g();
    t && u.add(t);
    let y = () =>
        o.size >= this.chunkingConfig.maxNodesPerChunk || d >= this.chunkingConfig.maxSizePerChunk,
      f = () => {
        o.size > 0 &&
          (r.push({
            name: this.name,
            timestamp: Date.now(),
            treeChunks: {
              chunkId: n,
              chunkIndex: r.length,
              totalChunks: -1,
              nodes: o,
              childrenMap: s,
              rootId: r.length === 0 ? e.root.id : void 0,
            },
          }),
          (o = new Map()),
          (s = new Map()),
          (d = 0));
      },
      m = (h) => {
        let P = h.children ?? S,
          z = { ...h, children: S },
          x = ce(z);
        (d + x > this.chunkingConfig.maxSizePerChunk && f(),
          o.set(h.id, z),
          s.set(
            h.id,
            P.map((T) => T.id)
          ),
          (d += x),
          a++,
          y() && f());
        for (let T of P) m(T);
      },
      C = e.root,
      k,
      D = {};
    for (k in C) N.has(k) || (D[k] = C[k]);
    let L = e.getNodes(u),
      he = { ...D, __class: "RootNode", id: e.root.id, children: S };
    (o.set(e.root.id, he),
      s.set(
        e.root.id,
        L.map((h) => h.id)
      ),
      a++,
      y() && f());
    for (let h of L) m(this.scopeAsValue(e, h));
    f();
    let fe = r.length;
    for (let h of r) h.treeChunks.totalChunks = fe;
    return (
      c.debug(this.name, `directly chunked tree into ${r.length} chunks with ${a} total nodes`),
      r
    );
  }
  getNextChunk() {
    if (this.chunkQueue.length === 0) return;
    let e = this.chunkQueue[this.chunkIndex];
    return (
      this.chunkIndex++,
      this.chunkIndex >= this.chunkQueue.length && ((this.chunkQueue = []), (this.chunkIndex = 0)),
      e
    );
  }
  hasMoreChunks() {
    return (
      p(this.chunkIndex >= 0, "Chunk index should not be negative"),
      p(this.chunkIndex <= this.chunkQueue.length, "Chunk index should not exceed queue length"),
      this.chunkIndex < this.chunkQueue.length
    );
  }
  async *drainChunks(e) {
    if (!this.hasMoreChunks()) return;
    let t = this.drainingPromise;
    ((this.drainingPromise = new Y()),
      t &&
        (c.debug(this.name, "drainChunks already in progress, waiting for it to finish"), await t),
      c.debug(this.name, "drainChunks started"));
    let r = 0,
      n = performance.now();
    try {
      for (; this.hasMoreChunks();) {
        if (e?.aborted) {
          (c.debug(this.name, "drainChunks aborted, clearing chunk queue"),
            (this.chunkQueue = []),
            (this.chunkIndex = 0));
          return;
        }
        let o = this.getNextChunk();
        (o &&
          (r++,
          c.debug(
            this.name,
            `sending chunk ${o.treeChunks.chunkIndex + 1} of ${o.treeChunks.totalChunks}`
          ),
          yield o),
          await ae());
      }
    } finally {
      await ae();
      let o = performance.now() - n,
        s = o > 1e3 ? `${(o / 1e3).toFixed(2)}s` : `${Math.round(o)}ms`;
      (c.debug(this.name, `completed sending ${r} chunks in ${s}`),
        c.debug(this.name, "drainChunks completed"),
        this.drainingPromise?.resolve(),
        (this.drainingPromise = void 0));
    }
  }
  resetScopeBuffer(e) {
    (this.scopeBufferMap.clear(),
      (this.shallowContentManagementCursor = void 0),
      (this.currentScopeId = e ?? ""),
      e && ((this.timelineCursor = void 0), this.scopeBufferMap.set(e, performance.now())));
  }
  updateScopeBuffer(e) {
    if (this.currentScopeId === e) return [void 0, void 0];
    if (e === l) return [void 0, void 0];
    if (((this.currentScopeId = e), this.scopeBufferMap.has(this.currentScopeId)))
      return (this.scopeBufferMap.set(this.currentScopeId, performance.now()), [void 0, void 0]);
    let t;
    if (this.scopeBufferMap.size >= pe) {
      let r = g(),
        n = 1 / 0,
        o;
      for (let [s, d] of this.scopeBufferMap) r.has(s) || (n > d && ((n = d), (o = s)));
      o && (this.scopeBufferMap.delete(o), (t = o));
    }
    return (this.scopeBufferMap.set(this.currentScopeId, performance.now()), [t, e]);
  }
  reset(e) {
    let t = this.treeUpdater.tree;
    if ((this.resetScopeBuffer(e), this.shouldUseChunking(t, e)))
      return (
        (this.chunkQueue = this.serializeTreeChunks(t, e)),
        (this.chunkIndex = 0),
        c.debug(this.name, "initiated direct chunked transfer for tree"),
        null
      );
    let r = this.serializeTree(t, e);
    return ((this.chunkQueue = []), (this.chunkIndex = 0), r);
  }
  update(e) {
    if (!e) return {};
    if (this.hasMoreChunks() || this.drainingPromise) return {};
    this.needsFullResend && ((this.needsFullResend = !1), (this.timelineCursor = void 0));
    let t = this.treeUpdater.tree,
      r = this.treeUpdater.fetchForwardChanges(this.timelineCursor);
    if (
      (r &&
        this.options.omitCollectionItems &&
        (r = r.filter((a) => (Ce(t, a) ? (this.recordItemChange(t, a), !1) : !0))),
      !r)
    ) {
      if (this.treeUpdater.invalidatedByLoadCompletedDocument(this.timelineCursor))
        return (
          c.debug(
            this.name,
            "cursor invalidated, sending empty update for load completed document"
          ),
          (this.timelineCursor = this.treeUpdater.getChangeTrackingCursor()),
          {}
        );
      if ((this.resetScopeBuffer(e), this.shouldUseChunking(t, e))) {
        ((this.chunkQueue = this.serializeTreeChunks(t, e)), (this.chunkIndex = 0));
        let u = this.getNextChunk();
        if (u)
          return (
            (this.timelineCursor = this.treeUpdater.getChangeTrackingCursor()),
            c.debug(
              this.name,
              `starting direct chunked resend with ${this.chunkQueue.length} chunks`
            ),
            u
          );
      }
      let a = this.serializeTree(t, e);
      return (
        c.debug(this.name, "cursor invalidated, sending tree with scope:", e),
        (this.timelineCursor = this.treeUpdater.getChangeTrackingCursor()),
        { name: this.name, tree: a, timestamp: Date.now() }
      );
    }
    let [n, o] = this.updateScopeBuffer(e);
    (n && (c.debug(this.name, "deleting scope by diff:", n), M(n, r)),
      r.length === 0 && (r = void 0));
    let s;
    if (
      (o && (c.debug(this.name, "adding scope by subtree:", o), (s = this.getScopeAsValue(t, o))),
      r)
    ) {
      let a = this.getAffectedScopeIDsAfterCrossScopeMove(t, r);
      for (let u of a) {
        if (u !== this.currentScopeId) {
          this.scopeBufferMap.has(u) &&
            (c.debug(this.name, "deleting scope due to cross-scope move:", u),
            M(u, r),
            this.scopeBufferMap.delete(u));
          continue;
        }
        s ||
          (c.debug(this.name, "resending tree with scope due to cross-scope move:", u),
          (s = this.getScopeAsValue(t, u)));
      }
    }
    let d = s ? [s] : [];
    if (this.shallowContentManagementCursor !== void 0) {
      let a = t.get(l);
      if (!a) ((this.shallowContentManagementCursor = void 0), r || (r = []), M(l, r));
      else {
        let u = w(this.crdtStore),
          y = v(a) && a.isLoaded(),
          f = J(l, this.shallowContentManagementCursor, u);
        if (
          (y
            ? (this.shallowContentManagementCursor = void 0)
            : f || (this.shallowContentManagementCursor = u),
          f)
        ) {
          let m = d.find((C) => C.id === l);
          m || ((m = this.scopeAsValue(t, a)), d.push(m));
          for (let C of m.children ?? []) this.changedCollectionIds.add(C.id);
        }
      }
    }
    return {
      changes: r?.map((a) => this.changeForLocalesToSend(t, a)),
      scopes: d.length > 0 ? d : void 0,
      timestamp: Date.now(),
    };
  }
  changeForLocalesToSend(e, t) {
    if (!(t.added === "CollectionItemNode" || I(e.get(t.id)))) return t;
    let n = R(t.to, this.localesToSend);
    return { ...t, to: { ...t.to, ...n } };
  }
  serializeTree(e, t) {
    let r = g();
    t && r.add(t);
    let n = [];
    for (let a of r) {
      let u = this.getScopeAsValue(e, a);
      u && n.push(u);
    }
    let o = e.root,
      s,
      d = {};
    for (s in o) N.has(s) || (d[s] = o[s]);
    return { version: H, root: { ...d, __class: "RootNode", id: e.root.id, children: n } };
  }
  getAffectedScopeIDsAfterCrossScopeMove(e, t) {
    let r = new Set();
    for (let n of t) {
      if (!n.previousScope || !n.to.parentid) continue;
      r.add(n.previousScope);
      let o = e.get(n.id),
        s = e.getScopeNodeFor(o);
      s && r.add(s.id);
    }
    return r;
  }
};
function ue(i, e) {
  return i.children ? { ...i, children: i.children.map(e) } : i;
}
function Ce(i, e) {
  let t = "CollectionItemNode";
  return e.added === t || e.removed === t ? !0 : I(i.get(e.id));
}
function M(i, e) {
  e.push({ id: i, removed: "CanvasNode", to: {} });
}
function g() {
  return new Set([q, W, F, j, K, l, $]);
}
var le = class {
  constructor(e, t, r, n) {
    this.getTree = e;
    ((this.reader = new ne(e, r, n, ge(r))), (this.serverQueries = new ee(t)));
  }
  getTree;
  reader;
  serverQueries;
  serverQueriesTree;
  markAllCollectionsChanged() {
    this.reader.markAllCollectionsChanged();
  }
  async subscribe(e) {
    return Promise.all(
      e.map(async (t) => {
        if (te(t)) return this.serverQueries.subscribe(re(t), t);
        let [r] = await this.reader.subscribe([t]);
        return (p(r, "Every read is answered"), r);
      })
    );
  }
  async unsubscribe(e) {
    (this.serverQueries.unsubscribe(e), await this.reader.unsubscribe(e));
  }
  getChangedReadAnswers(e) {
    let t = { ...this.reader.getChangedReadAnswers(e) },
      r = this.getTree();
    return (
      r !== this.serverQueriesTree &&
        ((this.serverQueriesTree = r), Object.assign(t, this.serverQueries.getChangedAnswers())),
      Q(t) ? void 0 : t
    );
  }
};
function ge(i) {
  return {
    getItemToSlug: (e, t, r) => t.getItemToSlug(r),
    createCollection(e, t, r, n) {
      let o = new oe(e, i, t, n, r.visibility, "lazy");
      return ye(o);
    },
    serializeRows: (e) => e,
  };
}
function ye(i) {
  return {
    schema: i.schema,
    scannedFields: i.scannedFields,
    indexes: i.indexes,
    scanItems: () => i.scanItems(),
    resolveItems: (e) => i.resolveItems(e),
    compareItems: (e, t) => i.compareItems(e, t),
    resolveRichText: (e) => e,
    resolveVectorSetItem: (e) => e,
  };
}
export { de as a, le as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-46QAPVMH.mjs.map
