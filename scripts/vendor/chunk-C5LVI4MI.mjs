import { a as Te, d as jt, h as Ut, i as qt } from "./chunk-JCBBBOI6.mjs";
import { i as $t } from "./chunk-4SL6N6RU.mjs";
import { C as Xt } from "./chunk-7ZRPTU2W.mjs";
import { h as zt, n as Ht } from "./chunk-PGZQJL7J.mjs";
import { l as Zt } from "./chunk-KZJOZXSO.mjs";
import {
  $f as re,
  B as vt,
  If as Dt,
  Jf as _t,
  Ph as Mt,
  Wi as K,
  Z as wt,
  Zc as At,
  ac as Rt,
  ag as Lt,
  df as Ot,
  gi as Bt,
  p as ct,
  pg as Wt,
  qg as Gt,
  v as pt,
  w as Ct,
} from "./chunk-RCNYBJAV.mjs";
import { h as Et, i as kt, k as Ft } from "./chunk-ERHDB2DW.mjs";
import { Db as xt, Tc as bt, i as Tt, oe as ve, wd as Pt } from "./chunk-FJMPHGH3.mjs";
import { W as St } from "./chunk-F6WRW4OO.mjs";
import { Ia as gt, Ja as ht, Ka as It, rd as Nt, w as yt } from "./chunk-D6S6TQ6U.mjs";
import { g as Vt } from "./chunk-BYLR57UX.mjs";
import { T as oe, U as dt, _a as ut, _b as V } from "./chunk-PRAQNHGP.mjs";
import {
  Fk as lt,
  Il as ft,
  Sf as mt,
  Wa as at,
  Z as nt,
  _ as te,
  aa as it,
  ba as st,
  c as _e,
  f as Ie,
  p as rt,
  xa as Ce,
} from "./chunk-4PJ76OJM.mjs";
import {
  $a as le,
  $f as he,
  Cc as qe,
  Gc as Ke,
  Hd as Ze,
  Hf as ge,
  Uk as Je,
  Vl as Qe,
  Xa as D,
  Ya as G,
  Za as Le,
  _a as We,
  bb as Ge,
  cb as Me,
  cn as tt,
  dn as ot,
  eb as Be,
  ed as Xe,
  fb as fe,
  if as ye,
  km as et,
  l as N,
  lb as _,
  sf as Ye,
} from "./chunk-BCFF2FHF.mjs";
import { D as ee, g as ce, i as Oe, r as De } from "./chunk-JXSHCXNA.mjs";
import {
  $a as $e,
  Ab as M,
  Za as He,
  fb as ue,
  ga as q,
  pb as je,
  ya as ze,
  yb as Ue,
} from "./chunk-3GZKYRCF.mjs";
import { d as B } from "./chunk-ZURJI63S.mjs";
import { a as Kt } from "./chunk-KXUCINJJ.mjs";
import { h as b } from "./chunk-BN44CDWY.mjs";
import { g as pe } from "./chunk-353CJT4I.mjs";
import { b as Ae } from "./chunk-TE4NJLC6.mjs";
import { b as Ee, j as ke } from "./chunk-ZXPZRVKN.mjs";
import { f as Q } from "./chunk-ARJ7WQTJ.mjs";
import { b as O, c as Fe } from "./chunk-4JY5UMT2.mjs";
var So = { track: !0 };
function Yt(e) {
  let t = { ...e, event: "import_paste_bitmap" };
  Ae(t, So);
}
var Jt = ke("addImagesToCanvas"),
  No = /\.[^.]+$/u,
  Se = 0;
function Qt(e) {
  return e === "plugin" ? 3 : 1;
}
async function Vr(e, t, o, r, n = !1, i = !1, d) {
  if (!t || t.length === 0) return [];
  if (!Tt(e.stores.scopeStore.active)) return [];
  let c = e.stores.scopeStore.active.id,
    a = d ?? bo(e.stores, t.length, o, n),
    m = new Xt(e, { silent: i, quiet: pe.isOn("quietCanvasImageUploads") }),
    I = new Set(),
    p = [];
  for (let l of t)
    if (l instanceof File && l.type === mt.get("svg")) {
      let E = await l.text();
      Ft(E) ? (m.add(l), I.add(l.name)) : p.push(l);
    } else m.add(l);
  let u = (await m.results()).filter(zt);
  if (!ut(e.tree.get(c))) return [];
  let R = e.scheduler.wrapHandler(Vo(e, c), void 0, Qt(r)),
    v = [],
    { modalStore: s, scopeStore: y } = e.stores;
  for (let { filename: l, originalFilename: E, imageSize: P } of u) {
    let A = I.has(E) ? "svg" : "bitmap",
      { nonZeroNaturalWidth: g, nonZeroNaturalHeight: x } = Et(P);
    v.push(
      ...R(
        l,
        E,
        A,
        {
          width: g / window.devicePixelRatio,
          height: x / window.devicePixelRatio,
          pixelWidth: g,
          pixelHeight: x,
        },
        a,
        r
      )
    );
  }
  if (p.length) {
    if (p.length === 1) return await xo(e, p[0], r, a, c);
    Be(y.active)
      ? s.set({ type: "VectorImport", svgsToImport: p, scopeId: y.active.id, source: "canvas" })
      : At(e, { scope: "assets", assetType: "components" }) ||
        s.set({
          type: "VectorSetCreation",
          source: "canvas",
          onConfirm: (l) => {
            let E = ee();
            s.set({
              type: "VectorImport",
              svgsToImport: p,
              scopeId: E,
              source: "canvas",
              onCreateVectorSet: (P, A) => K.createVectorSet(e, l, !1, null, P, "import", A),
              onSuccess: e.scheduler.wrapHandler((P) => {
                (Ot(e, { type: "page", nodeId: P.id }, { selectScopeOptions: { keepHistory: !0 } }),
                  Mt(e, P.id, St, !1));
              }),
            });
          },
        });
  }
  return [...v];
}
function xo(e, t, o, r, n) {
  return t ? Eo(e, t.name, t, r, o, n) : [];
}
function bo(e, t, o, r) {
  let { selectionStore: n, scopeStore: i, treeStore: d } = e,
    c = { type: "node", parentId: vt(d.tree, i.active, [], o), position: o };
  if (r || n.nodes.length === 0) return [c];
  let a = [];
  for (let m of n.nodes) {
    if (!D(m)) return [c];
    if (m.layout !== void 0) a.push({ type: "node", parentId: m.id });
    else if (!M(m)) a.push({ type: "fill", node: m });
    else return [c];
  }
  return t > 1 && a.some((m) => m.type === "fill") ? [c] : a;
}
function Po([e = "", ...t]) {
  return [e.toUpperCase(), ...t].join("");
}
function wo(e) {
  let t = Po(e.replace("_", " "));
  if (t !== "Graphic") return t;
}
function Vo(e, t) {
  return (o, r, n, i, d, c) => {
    let a = e.tree,
      m = [];
    for (let I of d) {
      let p = I.type === "fill" && n === "svg" ? { type: "node", parentId: I.node.id } : I;
      if (p.type === "node") {
        let u = ee(),
          { baseAttributes: T } = eo(e, p, u, i, r);
        Jt.info("create image:", r, "size:", i);
        let R = {
            ...T,
            fillImagePixelWidth: i.pixelWidth,
            fillImagePixelHeight: i.pixelHeight,
            overflow: "visible",
          },
          v = Te(a, p.parentId, (y, l) => {
            if (!(y && !a.has(y)))
              return (
                e.createImage(
                  o,
                  r,
                  { width: i.pixelWidth, height: i.pixelHeight },
                  y,
                  { ...R, ...l },
                  p.type === "node" ? p.index : void 0,
                  t
                ),
                u
              );
          });
        if (v === void 0) continue;
        Yt({});
        let s = ve(r)[1].toLowerCase();
        (b("insert_image", { imageExtension: s, source: `upload_${c}` }), m.push(v));
      } else if (p.type === "fill") {
        let u = e.tree.get(p.node.id);
        if (!u) continue;
        O(tt(u));
        let T = Je({
          identifier: o,
          intrinsicSize: { width: i.pixelWidth, height: i.pixelHeight },
          originalFilename: r,
        });
        (u.set({ fillImage: T, fillImageOriginalName: r, fillType: "image" }),
          ot(u) && !u.fillEnabled && u.set({ fillEnabled: !0 }),
          m.push(p.node.id));
      } else Fe(p);
    }
    return (
      m.length === 0 ||
        (e.stores.scopeStore.active.id === t &&
          e.stores.selectionStore.set(m, { switchToProperties: !0 })),
      m
    );
  };
}
function Ro(e) {
  return (t, o, r, n, i, d) => {
    let c = e.tree,
      a = [];
    for (let m of n) {
      Jt.info("create svg:", o, "size:", r, "bytes:", t.length, "colorable?", d);
      let I = m.type === "node" ? m : { type: "node", parentId: m.node.id },
        p = ee(),
        { constraints: u } = eo(e, I, p, r, o),
        T = Te(c, I.parentId, () => {
          if (I.parentId && !c.has(I.parentId)) return;
          let v = Rt(t, Pt.createEmpty, r);
          (O(v, "Import SVG failed"), v.setProp("parentid", I.parentId));
          let s = e.cloneNode(v);
          if ((K.scaleVector(e, s.id, r), s.set({ ...u }), pe.isOn("keepSVGViewBox"))) return s.id;
          let y = K.ungroup(e, [s]);
          return y && y.length > 1 ? (K.joinInGroup(e, y) ?? s.id) : (y?.[0] ?? s.id);
        });
      if (T === void 0) continue;
      let R = ve(o)[1].toLowerCase();
      (b("insert_image", { imageExtension: R, source: `upload_${i}` }), a.push(T));
    }
    return (a.length === 0 || e.stores.selectionStore.set(a, { switchToProperties: !0 }), a);
  };
}
function eo(e, t, o, r, n) {
  let i = t.parentId,
    d = t.position ? Ct(e, i, t.position, r) : void 0,
    c = n.replace(No, "");
  return {
    baseAttributes: {
      name: wo(c),
      id: o,
      width: Math.max(1, r.width),
      height: Math.max(1, r.height),
      intrinsicWidth: r.width,
      intrinsicHeight: r.height,
      ...d,
    },
    constraints: d,
  };
}
async function Eo(e, t, o, r, n, i) {
  let d = "run-svgo";
  if (o.size > 1e6)
    return (
      B({
        type: "add",
        variant: "error",
        key: "svg-import-error",
        primaryText: "SVG is too large.",
        secondaryText: "You may need a PNG.",
        duration: 5e3,
      }),
      []
    );
  (Se++,
    B({
      type: "add",
      variant: "progress",
      key: d,
      primaryText: "Optimizing SVG",
      secondaryText: "for performance\u2026",
      duration: 1 / 0,
      showCloseButton: "never",
    }));
  try {
    let a = await ko(o);
    if (e.stores.scopeStore.active.id !== i)
      return (
        B({
          type: "add",
          variant: "error",
          key: "svg-import-error",
          primaryText: "Couldn't add your SVG.",
          secondaryText: "Stay on the same page while SVG is optimized.",
          duration: 5e3,
        }),
        []
      );
    let I = kt(a);
    return e.scheduler.wrapHandler(Ro(e), void 0, Qt(n))(a, t, I, r, n, !0);
  } catch (a) {
    throw (
      console.error("Failed to insert SVG:", a),
      B({
        type: "add",
        variant: "error",
        key: "svg-import-error",
        primaryText: "Failed to insert",
        secondaryText: "your SVG.",
      }),
      a
    );
  } finally {
    (Se--, Se === 0 && B({ type: "remove", key: d }));
  }
}
async function ko(e) {
  let t = new FormData();
  t.set("file", e, "image.svg");
  let o = await fetch("/internal/svgo", { method: "POST", body: t, headers: Kt });
  if (!o.ok) throw new Error("Failed to optimize SVG");
  return await o.text();
}
function oo(e, t, o) {
  if (!_(t)) return;
  let r = t.getSupportedLayout(e),
    n = t.getCurrentVariantSize(e);
  (ye(r.width) &&
    n?.widthType !== 0 &&
    ((o.widthType = 2), o.left !== null && o.right !== null && (o.right = null)),
    ye(r.height) &&
      n?.heightType !== 0 &&
      ((o.heightType = 2), o.top !== null && o.bottom !== null && (o.bottom = null)));
}
var Fo = {
    defaultComponent: { insert: "insert-default", drag: "insert-default-drag" },
    libraryModule: { insert: "insert-library", drag: "insert-library-drag" },
    externalModuleComponent: { insert: "insert", drag: "insert-drag" },
  },
  Ne = "default_component_",
  ne = "external_",
  xe = "local_",
  ro = "legacy_design_component",
  no = "legacy_code_component",
  io = `${xe}${no}`,
  Ao = `${ne}${no}`,
  so = `${xe}${ro}`,
  ao = `${ne}${ro}`;
var Oo = new Set(["form", "frame", "image-frame", "stack", "repeater"]),
  Do = (e) => e.startsWith(Ne),
  mo = (e) => e === so || e === ao,
  _o = (e) => Oo.has(e);
function co({ canvasNode: e, source: t, isDrag: o, engine: r }) {
  let n = Lo(e, r);
  if ((b("component_instance", { componentType: n.type, source: t }), t === "insert_menu")) {
    let i = Wo(n);
    b("insert_menu_add", { type_added: i });
  }
  if (
    (n.type === "local_module_canvasComponent_component" &&
      b("component_canvas_instance", { componentId: e.id }),
    mo(n.type) && b("component_design_instance", {}),
    _(e) && ce(e.codeComponentIdentifier))
  ) {
    let i = n.type.startsWith(Ne)
        ? "defaultComponent"
        : t === "team_library"
          ? "libraryModule"
          : "externalModuleComponent",
      d = Fo[i][o ? "drag" : "insert"];
    r.stores.modulesStore.trackExternalComponentInsert([e.codeComponentIdentifier], d);
  }
}
function Lo(e, t) {
  if (_(e)) {
    let n = e.codeComponentIdentifier,
      i = De(n);
    if (!i)
      return {
        type: e.codeComponentIdentifier.startsWith(".") ? io : Ao,
        codeComponentIdentifier: n,
      };
    if (Oe(i)) return { type: `${xe}module_${i.type}_component`, codeComponentIdentifier: n };
    if (ce(i)) {
      let d = t.stores.treeStore.tree.get(i.moduleId);
      return Vt(t.stores.treeStore.tree, n)
        ? { type: `${Ne}${d?.title}`, codeComponentIdentifier: n }
        : { type: `${ne}module_${d?.type ?? "unknown"}_component`, codeComponentIdentifier: n };
    }
  }
  let r = (e.replicaInfo?.master && t.tree.getNode(e.replicaInfo.master)) || e;
  return He(r)
    ? $e(r)
      ? { type: ao }
      : { type: so }
    : Ge(e)
      ? { type: "repeater" }
      : rt(e)
        ? { type: "form" }
        : G(e)
          ? { type: "stack" }
          : D(e)
            ? e.fillType === "image"
              ? { type: "image-frame" }
              : { type: "frame" }
            : { type: "unknown" };
}
function Wo({ type: e }) {
  return e.startsWith("local_module_") || e === io
    ? "code_component"
    : mo(e)
      ? "design_component"
      : e.startsWith(ne)
        ? "package"
        : Do(e) || _o(e)
          ? e
          : "unknown";
}
function be(e) {
  let t = new Nt({ widthType: 2, heightType: 2, html: "<p>No items</p>" });
  return (
    t.setTextColor("rgb(153, 153, 153)", !1),
    new gt({
      name: "Empty State",
      widthType: 2,
      minWidth: "100%",
      heightType: 0,
      height: 100,
      minHeight: "100%",
      layout: "stack",
      stackDirection: "vertical",
      stackDistribution: "center",
      stackAlignment: "center",
      gap: 10,
      padding: 10,
      fillColor: "rgba(204, 204, 204, 0.2)",
      borderEnabled: !0,
      borderWidth: 1,
      borderPerSide: !1,
      borderTop: 1,
      borderRight: 1,
      borderBottom: 1,
      borderLeft: 1,
      borderColor: "rgba(136, 136, 136, 0.2)",
      borderStyle: "dashed",
      radius: 20,
      children: new Ze([t]),
      visible: ze("boolean", { type: "variableReference", id: Qe, providerId: e.getPrimaryId() }, [
        { ...lt({ name: "equals", input: "number", output: "boolean" }), value: 0 },
      ]),
    })
  );
}
function tn(e, t) {
  let o = be(t);
  (b("repeater_empty_state_create", {}),
    e.scheduler.process(() => {
      let r = qe(e.tree, t),
        n = r ? e.tree.getIndex(r) : -1,
        i = n >= 0 ? n + 1 : void 0;
      (e.tree.insertNode(o, t.getPrimaryId(), i), e.stores.selectionStore.set(o.id));
    }));
}
function fo(e, t) {
  for (let o of Object.values(e.variables))
    if (o?.type === "collectionreference" && o.dataIdentifier === t) return o;
}
function uo(e, t) {
  return Object.values(e.variables).find(
    (o) => o?.type === "multicollectionreference" && o.dataIdentifier === t
  );
}
function Go(e, t) {
  let o = Ke(t);
  if (le(o)) return { dataIdentifier: o.dataIdentifier, providerId: o.id };
  let r = e.tree.getScopeNodeFor(t);
  if (_e(r)) return { dataIdentifier: r.dataIdentifier, providerId: r.id };
}
function Mo(e, t, o) {
  let r = Go(e, t);
  if (!r) return;
  let { dataIdentifier: n, providerId: i } = r,
    d = ft(e.stores.treeStore),
    c = he(d, o.dataIdentifier),
    a = he(d, n);
  if (!c || !a) return;
  let m = fo(c, n),
    I = uo(c, n),
    p = fo(a, o.dataIdentifier),
    u = uo(a, o.dataIdentifier);
  if (u)
    return {
      id: V(),
      itemKey: "id",
      transforms: [{ id: V(), type: "valueTransform", name: "isIncludedIn", value: q(u.id, i) }],
    };
  if (p)
    return {
      id: V(),
      itemKey: "id",
      transforms: [{ id: V(), type: "valueTransform", name: "equals", value: q(p.id, i) }],
    };
  if (I)
    return {
      id: V(),
      itemKey: I.id,
      transforms: [{ id: V(), type: "valueTransform", name: "contains", value: q("id", i) }],
    };
  if (m)
    return {
      id: V(),
      itemKey: m.id,
      transforms: [{ id: V(), type: "valueTransform", name: "equals", value: q("id", i) }],
    };
}
function yo(e, t, o) {
  if (!le(o)) return;
  let r = Mo(e, t, o);
  if (r) {
    o.set({ collectionFilters: { filters: [r] } });
    return;
  }
  e.tree.insertNode(be(o), o.id);
}
function Pe(e, t) {
  let { width: o, height: r } = e.tree.getRect(t);
  return (
    Ce(t) &&
      ge(t) &&
      (t.widthType === 2 && t.width > 0 && (o = t.width),
      t.heightType === 2 && t.height > 0 && (r = t.height)),
    { width: o, height: r }
  );
}
function Bo(e, t, o) {
  let r = Pe(e, t);
  return { ...r, x: o.x - r.width / 2, y: o.y - r.height / 2 };
}
function zo(e, t) {
  let o = Pe(e, t),
    r = e.stores.scopeStore.active,
    n = e.tree.getCommonGroundNode(e.stores.selectionStore.nodes),
    i,
    d;
  if (n) {
    let a = oe(e.tree, n);
    ((i = N.center(a).x - o.width / 2), (d = a.y));
  } else if (fe(r) || Me(r)) {
    let a = r.getPrimaryVariant(),
      m = oe(e.tree, a);
    ((i = N.center(m).x - o.width / 2), (d = m.y));
  } else {
    let a = e.stores.canvasStore.getCanvasCenter();
    ((i = a.x - o.width / 2), (d = a.y - o.height / 2));
  }
  let c = { x: i, y: d };
  for (;;) {
    let a = { ...o, ...c },
      m = yt(e.tree, r, a, !0);
    if (m.length === 0) return a;
    let I = dt(e.tree, m);
    c.x = I.x - o.width - 100;
  }
}
function ti(e, t, o, r = !1) {
  return go(e, t, o, { isLayoutSection: r, allowSecondary: !1 })?.node ?? null;
}
function go(e, t, o, { isLayoutSection: r, allowSecondary: n }) {
  let { tree: i } = e,
    d = $t(n),
    c = i.getPotentialParentRenders(
      e.stores.scopeStore.active,
      e.stores.overlayStore.activeOverlays,
      N.cornerPoints({ ...o, width: 1, height: 1 }),
      o,
      e.componentLoader,
      t,
      d
    );
  return (r && (c = c.filter(({ node: m }) => M(m))), pt(c, i).at(-1) ?? null);
}
var ho = { width: 1, widthType: 1, heightType: 2, left: 0, right: null };
function oi({
  engine: e,
  component: t,
  canvasPoint: o,
  source: r,
  type: n,
  shouldBecomeFullWidthForVariants: i = new Set(),
  isLayoutSection: d = !1,
  notDraggedOntoCanvas: c = !1,
  insertAsGroundNode: a = !1,
  insertAsOverlayType: m,
  imageToUpload: I,
  parentId: p,
}) {
  xt(t) ||
    co({
      canvasNode: t,
      source: n === "libraryModule" ? "team_library" : r,
      isDrag: !0,
      engine: e,
    });
  let { selectionStore: u, canvasStore: T, scopeStore: R } = e.stores,
    v = a ? zo(e, t) : Bo(e, t, o);
  m === 1 &&
    te(t) &&
    t.set({
      floatingPositionEnabled: !0,
      floatingPlacement: it,
      floatingAlignment: st,
      floatingOffsetX: 0,
      floatingOffsetY: 10,
    });
  let s = Bt(e, t),
    y = Ut(e, o, [s], null, d);
  if (c && d && !y) {
    let h = T.getCanvasVisibleRectTakingOverlaysIntoAccount(),
      f = u.ids.length === 1 && u.ids[0] ? e.tree.get(u.ids[0]) : null,
      C = f ? e.tree.getGroundNodeFor(f) : null;
    We(C) && N.intersects(oe(e.tree, C), h) && (y = { node: C, renderId: C.id });
  }
  let l = null;
  if (p) {
    let h = e.tree.getNode(p);
    h && (l = { node: h, renderId: h.id });
  } else l = y ?? go(e, t, o, { isLayoutSection: d, allowSecondary: !0 });
  let E = u.ids.length === 0,
    P = R.active,
    A = Ye(P) ? P.getPrimaryVariant() : null;
  c && d && A && E && (l = { node: A, renderId: A.id });
  let g = l?.node ?? null;
  if (m === 1 && g && te(s) && !M(g)) {
    O(g, "Parent should exist");
    let h = g.getPrimaryId(),
      f = Zt(e.componentLoader, e.stores, "framer/useShowRelativeOverlay", h, s.draftOrCurrent());
    if (!f) return;
    e.tree.move(f.id, h);
    return;
  } else te(s) && s.set(nt);
  if (
    a &&
    ((g = null),
    (l = null),
    (y = null),
    !N.containsRect(T.getCanvasVisibleRectTakingOverlaysIntoAccount(), v))
  ) {
    let h = N.center(v),
      f = T.zoom,
      C = Math.min(f, 1);
    T.scrollToCenter(h, { animate: !0, zoom: C });
  }
  let x = -1,
    ie = null;
  if (g && l) {
    Wt(e, g, t, v);
    let h = g.draftOrCurrent();
    G(h) && (y = { node: h, renderId: l.renderId });
  }
  if ((yo(e, g ?? R.active, t), y)) {
    let h = Pe(e, t);
    if (p) x = y.node.children.length;
    else {
      let { insertionIndex: f, wrap: C } = jt(y, e, o, h);
      (C && (ie = C), Q(f) && (x = f));
    }
    if (c && d) {
      if (((x = y.node.children.length), u.ids.length === 1)) {
        let J = u.ids[0],
          U = J && e.tree.getNode(J);
        if (U) {
          let Ve = new Set([U.id]);
          for (let me of U.ancestors()) Ve.add(me.id);
          let Re = y.node.children.findIndex((me) => Ve.has(me.id));
          Re >= 0 && (x = Re + 1);
        }
      }
      let f,
        C = x > 0 ? y.node.children.at(x - 1) : void 0;
      if (C) {
        let J = Ie(y.renderId, C.id),
          U = { node: C, renderId: J };
        ((f = re(e.tree, U)), (f.y += f.height));
      } else f = re(e.tree, y);
      f.height = h.height;
      let k = re(e.tree, y),
        w = Math.min(f.x, k.x),
        F = Math.max(N.maxX(f), N.maxX(k));
      ((f.x = w), (f.width = F - w));
      let { zoom: z } = T,
        ae = T.getCanvasVisibleRectTakingOverlaysIntoAccount(),
        L = ae.width * z,
        H = ae.height * z,
        W = 40,
        $ = Math.max(L - W * 2, 100),
        de = Math.max(H - W * 2, 100),
        j = $ / (f.width || 1),
        Y = de / (f.height || 1),
        vo = Math.min(j, Y, 0.5),
        To = N.center(f);
      T.scrollToCenter(To, { animate: !0, zoom: vo });
    }
    Gt(e, y.node, t, v);
  }
  let se;
  if (l) {
    let { width: h, height: f } = v,
      C = N.cornerPoints(v),
      k = [];
    for (let F of C) k.push(Lt(e.tree, l, F));
    se = { ...N.boundingRectFromPoints(k), width: h, height: f };
  } else se = v;
  let X = s.updateForRect({
    rect: se,
    parentSizeInfo: null,
    constraintsLocked: !1,
    shouldGuessPinToBottom: g ? ht(e.tree, s, g) : !0,
    shouldGuessPinToRight: g ? It(e.tree, s, g) : !0,
  });
  (g && G(g) && ge(s) && Ce(s) && (X = $o(s, X)), oo(e.componentLoader, s, X), s.set(X, e.tree));
  let Z = s.id,
    we = !1,
    S = null;
  if (g) {
    if (
      ((S = g),
      Ue(g) &&
        ((S = e.tree.getNode(g.originalid)),
        (we = !0),
        O(S, "Fail to insert node into variants: the original parent should exist")),
      ie && !ue(S) && G(S))
    ) {
      let k = { nodeId: S.id, renderId: l?.renderId ?? S.id };
      u.setTargets([k]);
      let w = qt(e, S, ie);
      if (!w) return;
      ((S = w), (l = u.getNodeRender(w)));
    }
    (e.moveNode(s.id, S.id, x),
      we &&
        (O(ue(g), "Fail to insert node into variants: the new parent should be a replica node"),
        (Z = ct(e, s, g, S))));
    let h = e.tree.getGroundNodeFor(S),
      f = h.resolveValue("name"),
      C = !!(f && i.has(f.toLowerCase()));
    if ((D(s) && C && s.set({ left: 0, width: 1, widthType: 1 }, e.tree), _(s) && je(h) && M(h))) {
      let w = { width: s.width, widthType: s.widthType, left: s.left, right: s.right };
      C && s.set(ho);
      let F = Dt(wt(e.componentLoader, e.stores.treeStore), s);
      if (F) {
        let z = e.tree.getScopeNodeFor(h);
        fe(z) &&
          z.getTopLevelReplicaVariants().forEach((L) => {
            let H = L.resolveValue("name");
            if (!H) return;
            let W = _t(H, F);
            if (!W || W === F.defaultVariant) return;
            let $ = { ...L.replicaInfo.overrides },
              de = { ...L.replicaInfo, overrides: $ },
              j = { ...$[s.id] },
              Y = Ho(C, i, H, w);
            (Y && Object.assign(j, Y),
              (j[et(F.key)] = { type: "enum", value: W }),
              ($[s.id] = j),
              L.set({ replicaInfo: de }));
          });
      }
    }
    Le(g) &&
      at(s) &&
      (C || s.set({ gridItemFillCellWidth: !0 }), Xe(g) || s.set({ gridItemFillCellHeight: !0 }));
  }
  if ((I && D(t) && Ht(I, t, e).catch(Ee), p)) return;
  let Io = l ? Ie(l.renderId, Z) : Z,
    Co = { nodeId: Z, renderId: Io };
  u.setTargets([Co], { switchToLayers: !!p, switchToProperties: !0 });
}
function Ho(e, t, o, r) {
  let n = t.has(o.toLowerCase());
  if (e !== n) return n ? ho : r;
}
function $o(e, t) {
  let o = { ...t };
  return (
    (e.widthType === 3 || e.widthType === 1) &&
      Q(t.width) &&
      t.widthType !== e.widthType &&
      (delete o.width, delete o.widthType),
    (e.heightType === 3 || e.heightType === 1) &&
      Q(t.height) &&
      t.heightType !== e.heightType &&
      (delete o.height, delete o.heightType),
    o
  );
}
function ii(e, t) {
  let [o, ...r] = t.stores.selectionStore.ids;
  if (!o || r.length) return null;
  let n = t.tree,
    i = n.get(o),
    d = !1;
  for (; !d && i && ((d = bt(n, i, e, t.stores.scopeStore.active.id, t.componentLoader)), !d);)
    i = n.getParent(i.id);
  return i;
}
export {
  Vr as a,
  ko as b,
  oo as c,
  ii as d,
  co as e,
  Lo as f,
  Wo as g,
  be as h,
  tn as i,
  yo as j,
  Pe as k,
  ti as l,
  go as m,
  oi as n,
  $o as o,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-C5LVI4MI.mjs.map
