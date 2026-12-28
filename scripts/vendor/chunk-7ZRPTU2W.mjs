import { a as A } from "./chunk-JOW3WTYB.mjs";
import { f as Ze, g as et, h as tt, j as rt } from "./chunk-PGZQJL7J.mjs";
import { yc as Ye } from "./chunk-RCNYBJAV.mjs";
import { l as He } from "./chunk-ERHDB2DW.mjs";
import { c as E } from "./chunk-QPASY3Z3.mjs";
import { Kd as $e, pa as Ke } from "./chunk-FJMPHGH3.mjs";
import { xb as Ge } from "./chunk-D6S6TQ6U.mjs";
import { v as X } from "./chunk-4COKSSTX.mjs";
import {
  Ea as Pe,
  F as De,
  G as ke,
  H as Ve,
  J as Y,
  K as Ee,
  L as Fe,
  _a as je,
} from "./chunk-PRAQNHGP.mjs";
import {
  $j as Oe,
  Sm as qe,
  Uj as We,
  Vf as D,
  ak as _e,
  hj as Le,
  sl as Q,
} from "./chunk-4PJ76OJM.mjs";
import {
  $j as Re,
  Ek as H,
  Sm as x,
  Ze as Se,
  Zj as z,
  aj as w,
  bd as xe,
  bj as Be,
  cb as ye,
  fb as g,
  fj as Ne,
  hc as ve,
  pb as he,
  pl as Ue,
  qb as Ce,
  rl as we,
  vk as $,
  xk as Me,
} from "./chunk-BCFF2FHF.mjs";
import { r as fe } from "./chunk-JXSHCXNA.mjs";
import { Sb as Ae, Ua as T, ob as Ie, pb as Te, sa as be } from "./chunk-3GZKYRCF.mjs";
import { e as Z } from "./chunk-6H7QOMIO.mjs";
import { a as Xe } from "./chunk-D3SZBJZX.mjs";
import { h as Je } from "./chunk-G5F2SAWJ.mjs";
import { d as p } from "./chunk-ZURJI63S.mjs";
import { a as Qe } from "./chunk-DWEQS5LX.mjs";
import { a as ze } from "./chunk-IHYSCPNE.mjs";
import { b as J } from "./chunk-AV3HSSQZ.mjs";
import { k as M, o as U } from "./chunk-SAYJ2K6I.mjs";
import { a as Rt } from "./chunk-M5SNQKMB.mjs";
import { a as k } from "./chunk-REJ2XCEK.mjs";
import { a as V } from "./chunk-RNHTTH2C.mjs";
import { a as me } from "./chunk-2FCXHKEL.mjs";
import { a as b, e as G, g as ge, h as R, i as I } from "./chunk-LSLC6PWZ.mjs";
import { b as q, j as pe } from "./chunk-ZXPZRVKN.mjs";
import { b as f, d as K, f as C, p as v, q as N, x as ce } from "./chunk-ARJ7WQTJ.mjs";
import { b as d, c as h } from "./chunk-4JY5UMT2.mjs";
import { e as j } from "./chunk-WLHSDIGQ.mjs";
var nt = "value";
function it(t, e) {
  let r = t.getObjectKey(e, G);
  return Mt(r, e);
}
function Mt(t, e) {
  let n = typeof t == "object" && t !== null && nt in t ? t[nt] : t;
  return typeof n == "string" && n !== "" ? n : e;
}
function ee(t, e) {
  return t.createdBy === e
    ? !0
    : t.contributors !== void 0
      ? t.contributors.some((r) => r.id === e)
      : t.createdBy === void 0;
}
var ot = [
    "amber",
    "azure",
    "bold",
    "bright",
    "chalky",
    "coral",
    "crisp",
    "dusky",
    "electric",
    "fluid",
    "frosted",
    "glassy",
    "glossy",
    "golden",
    "hazy",
    "indigo",
    "ivory",
    "linen",
    "lucid",
    "matte",
    "mellow",
    "misty",
    "muted",
    "neon",
    "opal",
    "pastel",
    "pearl",
    "plush",
    "polished",
    "satin",
    "sheer",
    "silken",
    "silver",
    "slate",
    "smoky",
    "smooth",
    "soft",
    "solid",
    "sunlit",
    "supple",
    "tactile",
    "velvet",
    "vivid",
    "warm",
    "waxy",
    "woven",
    "airy",
    "crystal",
    "dewy",
    "liquid",
  ],
  st = [
    "anchor",
    "arc",
    "atlas",
    "beacon",
    "bloom",
    "canyon",
    "cove",
    "crest",
    "delta",
    "dome",
    "drift",
    "dune",
    "ember",
    "facet",
    "fjord",
    "flare",
    "foil",
    "glade",
    "glow",
    "grain",
    "grove",
    "harbor",
    "haven",
    "horizon",
    "isle",
    "lagoon",
    "lattice",
    "loop",
    "marble",
    "meadow",
    "mosaic",
    "orbit",
    "pebble",
    "plane",
    "prism",
    "quartz",
    "ridge",
    "ripple",
    "river",
    "shore",
    "slope",
    "spark",
    "spire",
    "stone",
    "tide",
    "vista",
    "wave",
    "willow",
    "halo",
    "thread",
  ];
function F(t) {
  let e = Math.floor(Math.random() * t.length);
  return t[e];
}
function Ut(t) {
  for (let r = 0; r < 5; r++) {
    let n = `${F(ot)}-${F(st)}`;
    if (!t.has(n)) return Q(n);
  }
  let e = `${F(ot)}-${F(st)}`;
  return Q(ze(e, t));
}
var at = "branches";
var wt = "createdBy",
  Dt = "contributors",
  kt = "lastEdited";
function S(t, e) {
  return t.getObjectKey(e, "__class") !== "BranchNode" ? !1 : t.getObjectKey(e, I) === void 0;
}
function lt(t) {
  return t.getObjectKey(at, "__class") !== "BranchesNode"
    ? []
    : t.getChildrenIds(at).filter((e) => S(t, e));
}
function Vt(t, e) {
  if (e === b) return { id: b, title: "main" };
  if (!S(t, e)) return;
  let r = t.getObjectKey(e, kt);
  return {
    id: e,
    title: it(t, e),
    baseId: E(t, e),
    lastEditedAt: r ? new Date(r).toISOString() : void 0,
  };
}
function gr(t, e) {
  let r = [],
    n = e;
  for (; S(t, n) && t.getObjectKey(n, ge) === "automatic";) ((n = E(t, n)), r.push(n));
  return r;
}
function yr(t) {
  let e = [{ id: b, title: "main" }];
  for (let r of lt(t)) {
    let n = Vt(t, r);
    n && e.push(n);
  }
  return e;
}
function hr(t, e) {
  return lt(t).some((r) => E(t, r) === e);
}
function te(t, e) {
  return { createdBy: t.getObjectKey(e, wt), contributors: t.getObjectKey(e, Dt) };
}
function Cr(t, e, r) {
  return e === b ? !0 : ee(te(t, e), r);
}
function vr(t, e, r) {
  if (!S(t, e)) return !1;
  let n = te(t, e);
  return n.createdBy !== void 0 && n.createdBy !== r
    ? !0
    : (n.contributors?.some((i) => i.id !== r) ?? !1);
}
function br(t, e, r) {
  if (!S(t, e)) return !1;
  let n = te(t, e);
  return n.createdBy !== void 0 && n.createdBy !== r && ee(n, r);
}
function Ir(t) {
  return t.trim().toLowerCase().replace(/\s+/gu, "-") || void 0;
}
function Tr(t, e, r, n) {
  t.updateNode(e, { [I]: r, [R]: new X({ kind: "deleted", trigger: n }) });
}
function xr(t, e, r, n, i) {
  t.updateNode(e, { [I]: r, [R]: new X({ kind: "merged", trigger: n, target: i }) });
}
function Ar(t, e) {
  t.updateNode(e, { [I]: void 0, [R]: void 0 });
}
function dt(t, e) {
  let r = t.stores.projectStore.resourceLimits?.fileUploadLimitInMB;
  if ((d(typeof r == "number", "fileUploadLimitInMB is not a number"), e / Z >= Je))
    return t.stores.modalStore.set({
      type: "UpsellEnterprise",
      source: "upsell",
      description:
        "Sign up for an Enterprise plan to increase your file upload limit to 150MB and unlock other powerful features that help scale your site.",
      upsell: "file-limit-enterprise-upsell",
      upsellFeatures: [
        "Advanced permissions",
        "Custom limits",
        "Custom hosting",
        "Custom proxy support",
        "Enterprise security",
        "Dedicated support",
      ],
    });
  let n = r.toLocaleString() + "MB",
    i =
      (e / Z).toLocaleString(void 0, { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + "MB";
  return t.stores.modalStore.set({
    source: "upsell",
    type: "UpsellFeature",
    upsellFeature: "fileUploadLimitInMB",
    title: "File upload limit",
    description: `Your current plan limits file uploads to ${n}, and you\u2019re trying to upload a file that\u2019s ${i}. Upgrade your site to increase the limit and upload your file.`,
  });
}
var re = pe("UploadUserAssetsService");
function Et(t) {
  let e = t.properties?.image?.width,
    r = t.properties?.image?.height;
  return (
    d(e !== void 0 && r !== void 0, "Image asset missing width/height"),
    { naturalWidth: e, naturalHeight: r }
  );
}
var ne = class {
    constructor(e) {
      this.api = e;
    }
    api;
    async uploadImage(e, { silent: r = !1, maxFileSize: n, onExceedsCustomMaxSize: i } = {}) {
      try {
        let o = r ? V : (a) => p(a);
        if (!D.includes(e.type)) {
          o({
            variant: "error",
            duration: 1 / 0,
            primaryText: "Unsupported image type.",
            secondaryText: "Try png or jpg.",
            type: "add",
          });
          return;
        }
        if (e.type === "image/svg+xml") {
          let a = await e.text();
          if (He(a)) return;
        }
        let s = await this.api.uploadUserAsset(e, {
          maxFileSize: n,
          onExceedsCustomMaxSize: i,
          onToast: o,
        });
        return s
          ? {
              type: "image",
              asset: s,
              filename: M(s),
              originalFilename: s.name,
              url: U(s),
              imageSize: Et(s),
            }
          : void 0;
      } catch (o) {
        if (r) throw o;
        (p({
          variant: "error",
          duration: 1 / 0,
          primaryText: "Couldn\u2019t add image.",
          secondaryText: "It may be too large.",
          type: "add",
        }),
          re.reportError(o, { fileName: e.name, fileSize: e.size, fileType: e.type }));
      }
    }
    async uploadVideo(e, { silent: r = !1, maxFileSize: n, onExceedsCustomMaxSize: i } = {}) {
      try {
        let o = r ? V : (l) => p(l),
          [s, a] = await Promise.all([
            Qe(Ze(e), 1e4, "Measuring the video took more than 10 seconds"),
            this.api.uploadUserAsset(e, { maxFileSize: n, onExceedsCustomMaxSize: i, onToast: o }),
          ]);
        return a
          ? {
              type: "video",
              asset: a,
              filename: M(a),
              originalFilename: a.name,
              url: U(a),
              dimensions: s,
            }
          : void 0;
      } catch (o) {
        if (r) throw o;
        (p({
          variant: "error",
          duration: 1 / 0,
          primaryText: "Couldn't add video.",
          secondaryText: "Please retry.",
          type: "add",
        }),
          re.reportError(o, { fileName: e.name, fileSize: e.size, fileType: e.type }));
      }
    }
    async uploadFile(e, { silent: r = !1, maxFileSize: n, onExceedsCustomMaxSize: i } = {}) {
      try {
        let o = r ? V : (a) => p(a),
          s = await this.api.uploadUserAsset(e, {
            maxFileSize: n,
            onExceedsCustomMaxSize: i,
            onToast: o,
          });
        return s
          ? { type: "file", asset: s, filename: M(s), originalFilename: s.name, url: U(s) }
          : void 0;
      } catch (o) {
        if (r) throw o;
        (p({ variant: "error", duration: 1 / 0, primaryText: "Couldn't add file.", type: "add" }),
          re.reportError(o, { fileName: e.name, fileSize: e.size, fileType: e.type }));
      }
    }
    async uploadAssetByURL(e, r = {}) {
      throw new Error(
        "UploadUserAssetsService.uploadAssetByURL is not supported; use uploadImage."
      );
    }
  },
  { service: ut, resolve: Ft } = et();
function zr(t) {
  Ft(new ne(t));
}
function Pt(t) {
  let e = t.type || "unknown type";
  return t.size === 0
    ? `Failed to upload file (empty file, ${e})`
    : `Failed to upload file (${e}, ${t.size} bytes)`;
}
var P = class {
  constructor(
    e,
    { concurrency: r = 5, silent: n = !1, quiet: i = !1, assetOwnerType: o = "project" } = {}
  ) {
    this.engine = e;
    ((this.limiter = new Ye(r)),
      (this.silent = n),
      (this.quiet = i),
      (this.assetOwnerType = o),
      (this.assetUploadService = o === "user" ? ut : rt));
  }
  engine;
  uploads = new Map();
  completed = 0;
  failed = 0;
  generating = !1;
  resolveStatusUpdate;
  limiter;
  silent;
  quiet;
  assetUploadService;
  assetOwnerType;
  add(e) {
    return this.createTask(e, (r) => r)();
  }
  createTask(e, r) {
    let n = this.uploads.get(e);
    n ||
      ((n = {
        task: async () => {
          try {
            return typeof e == "string"
              ? e.startsWith("data:")
                ? await this.uploadFile(await Xe(e, "imported"))
                : await this.assetUploadService.uploadAssetByURL(e, {
                    silent: this.silent,
                    refreshAssetService: !1,
                  })
              : await this.uploadFile(e);
          } catch (s) {
            throw (this.failed++, s);
          } finally {
            (this.completed++, this.resolveStatusUpdate?.());
          }
        },
      }),
      this.uploads.set(e, n));
    let i = n;
    return async () => {
      i.resultPromise ||
        ((i.resultPromise = this.limiter.run(i.task)), this.resolveStatusUpdate?.());
      let o = await i.resultPromise;
      return (
        this.assetOwnerType === "project" &&
          this.engine.stores.assetStore.assetService?.addAssets([o.asset]),
        r ? r(o) : o
      );
    };
  }
  async uploadFile(e) {
    let r = this.engine.stores.projectStore.resourceLimits?.fileUploadLimitInMB ?? void 0,
      n = {
        silent: this.silent,
        quiet: this.quiet,
        maxFileSize: r,
        onExceedsCustomMaxSize: (o) => dt(this.engine, o),
        refreshAssetService: !1,
      },
      i;
    if (
      (e.type.startsWith("image/")
        ? (i = await this.assetUploadService.uploadImage(e, n))
        : e.type.startsWith("video/")
          ? (i = await this.assetUploadService.uploadVideo(e, n))
          : (i = await this.assetUploadService.uploadFile(e, n)),
      !i)
    )
      throw Error(Pt(e));
    return i;
  }
  get active() {
    return [...this.uploads.values()].map(({ resultPromise: e }) => e).filter(N);
  }
  get status() {
    let { active: e, completed: r, failed: n } = this;
    return { started: e.length, completed: r, failed: n };
  }
  async *statusUpdates() {
    if (this.generating) throw Error("`statusUpdates` is in use by another call");
    for (this.generating = !0, yield this.status; this.completed < this.active.length;)
      (await new Promise((e) => {
        this.resolveStatusUpdate = () => {
          (e(), (this.resolveStatusUpdate = void 0));
        };
      }),
        yield this.status);
    (await this.engine.stores.assetStore.assetService?.refresh().catch(q), (this.generating = !1));
  }
  async results() {
    let e = await Promise.allSettled(this.active).then((r) => r.filter(ce).map((n) => n.value));
    return (await this.engine.stores.assetStore.assetService?.refresh().catch(q), e);
  }
  setSilent(e) {
    this.silent = e;
  }
};
var pt = j(Rt(), 1);
var c = j(me(), 1);
async function ln(t, e, r = 1 / 0, n) {
  n ??= new P(t, { silent: !0 });
  let i = [],
    o = [],
    s = [];
  for (let l of e) {
    if (s.length >= r) {
      o.push(l);
      continue;
    }
    if (!D.includes(l.type)) {
      i.push(l);
      continue;
    }
    let u = n.add(l);
    s.push(u);
  }
  return (
    i.length > 0 &&
      p({
        type: "add",
        key: "importUploadImagesUnsupported",
        variant: "warning",
        primaryText: (0, c.jsxs)("span", { className: A, children: ["Skipped ", i.length] }),
        secondaryText: "unsupported images.",
        duration: 1e4,
      }),
    o.length > 0 &&
      p({
        type: "add",
        key: "importUploadImagesSkipped",
        variant: "warning",
        primaryText: (0, c.jsxs)("span", { className: A, children: ["Skipped ", o.length] }),
        secondaryText: "images over field limit.",
        duration: 1e4,
      }),
    Lt(n, s).catch(() => {}),
    (await Promise.all(s)).filter(tt)
  );
}
async function Lt(t, e) {
  let r = "uploadEmbeddedImagesByUrl",
    n = { type: "add", key: r, variant: "progress", duration: 1 / 0, showCloseButton: "never" };
  for await (let { completed: i, started: o } of t.statusUpdates())
    p({
      ...n,
      text: (0, c.jsxs)("span", {
        className: "toast-progress-row",
        children: [
          (0, c.jsx)("span", {
            className: "toast-progress-label toast-emphasis",
            children: "Adding files\u2026",
          }),
          (0, c.jsxs)("span", { className: `toast-progress-value ${A}`, children: [i, "/", o] }),
        ],
      }),
    });
  (await Promise.allSettled(e), Wt(t.status.failed), p({ type: "remove", key: r }));
}
function Wt(t) {
  t <= 0 ||
    p({
      type: "add",
      key: "importUploadImagesFailed",
      variant: "warning",
      primaryText: "Failed to upload",
      secondaryText: (0, c.jsxs)("span", {
        className: A,
        children: [t, " ", (0, pt.default)("file", t), "."],
      }),
      duration: 5e3,
    });
}
function gn(t) {
  let { item: e, mainPreviewSource: r, activeRouteLocation: n } = t.stores.previewStore;
  if (r?.type === "codeFile") return { nodeId: r.localId, explicitSourceId: r.localId };
  let i = r?.nodeId;
  if (e?.type !== "node") return i !== void 0 ? { nodeId: i, explicitSourceId: i } : void 0;
  let o = t.stores.treeStore.getDataTree(),
    s = o.get(e.nodeId),
    a = qe(s),
    l = a || (s && Ie(s)) ? o.getScopeNodeFor(s) : void 0,
    u = s && ye(l) && !Te(s),
    W = i ?? e.nodeId,
    ue = a || u ? e.nodeId : (l?.id ?? W),
    O = g(l) ? l : g(s) ? s : void 0;
  if (n) {
    let y = o.get(n.routeId),
      _ = n.routeId === O?.abTestingParentId,
      Bt = !_ && y?.id !== ue;
    if (g(y) && (y.dataIdentifier || Bt)) {
      let B = _ ? O.id : y.id;
      if (_ && !O.dataIdentifier) return { nodeId: B, scopeId: B };
      let Nt = Ot(t, o, y.dataIdentifier, n);
      return { nodeId: B, scopeId: B, collectionItemId: Nt };
    }
  }
  return {
    nodeId: ue,
    explicitSourceId: i,
    scopeId: l?.id ?? (je(o.get(W)) ? W : void 0),
    collectionItemId: e.collectionItemNodeId,
  };
}
function Ot(t, e, r, { pathVariables: n, localeId: i }) {
  if (!r) return;
  let o = Ge(e, t.componentLoader, r);
  if (!o) return;
  let s = n[o];
  if (s !== void 0) return t.stores.fastPreviewCmsQueryStore.getCollectionItemIdBySlug(r, i, s);
}
function bn(t) {
  d(t.control.type === "object", "Array gallery control must be Array of Object controls");
  let e;
  for (let r in t.control.controls) {
    d(!e, "Multiple item properties found in gallery control");
    let n = t.control.controls[r];
    (d(n?.type === "responsiveimage"), (e = [r, n]));
  }
  return (d(e, "Gallery control must have at least one item property"), e);
}
function ct(t, e) {
  if (!w(e) || !e.value) return;
  let r = e.value[t];
  if (r?.type === "image") return r;
}
function mt(t) {
  if (t.control.type !== "object") return !1;
  let e = Object.values(t.control.controls);
  return e.length !== 1 ? !1 : e[0]?.type === "responsiveimage";
}
function Mn({ itemId: t, imageKey: e, imageControlProp: r }) {
  return { id: t, type: "object", value: { [e]: r } };
}
function oe(t) {
  return t ? t.filter((e) => !_t(e)) : [];
}
function _t(t) {
  if (!w(t) || !t.value) return !1;
  let e = Object.values(t.value);
  if (e.length !== 1) return !1;
  let r = e[0];
  return Be(r) ? v(r.value) : !1;
}
function m(t) {
  return mt(t) && t.displayGalleryAsArray !== !0;
}
function Un(t, e) {
  return t.map((r) => {
    let n = ct(e, r);
    if (n && f(n.value)) return n.value;
  });
}
var se = "Required field",
  Fn = "Missing required fields";
function ft(t, e = !1) {
  return e ? se : `${t ?? "Field"} is required`;
}
function gt(t, e) {
  return `Exceeded max length by ${k(t - e, "character", "characters")}`;
}
function yt(t, e) {
  return `${t}/${e}`;
}
function ht(t, e) {
  let r = m(t);
  return `Must have at least ${L(e, r)}`;
}
function Ct(t, e) {
  return `Min ${L(e, m(t))}`;
}
function vt(t, e) {
  let r = m(t);
  return `Must have at most ${L(e, r)}`;
}
function bt(t, e) {
  return `Max ${L(e, m(t))}`;
}
var jt = "Slug value is already taken and must be unique",
  ae = "Must be unique";
function le(t = !1) {
  return t ? ae : jt;
}
function L(t, e) {
  return e ? k(t, "image", "images") : k(t, "item", "items");
}
function It(t) {
  return typeof t == "string"
    ? Ue(t)
    : Ae(t)
      ? we(Se(t), { preserveTrailingEmptyBlockNewLine: !0 })
      : "";
}
function qn(t, e) {
  let r = e.getItemIds(t.id);
  if (r) return r[0];
}
var qt = Object.freeze(new Map());
function Gn() {
  return qt;
}
function xt(t, e, r) {
  let n = Kt(e);
  return !r || !n
    ? r
    : r.type === "collectionreference" && f(r.value) && !Tt(t, n, r.value)
      ? { ...r, value: void 0 }
      : r.type === "multicollectionreference" && Array.isArray(r.value)
        ? { ...r, value: r.value.filter((i) => Tt(t, n, i)) }
        : r;
}
function Kt(t) {
  if (t.type !== "collectionreference" && t.type !== "multicollectionreference") return null;
  let e = fe(t.dataIdentifier);
  return e?.kind !== "localModuleExport" ? null : e.value;
}
function Tt(t, e, r) {
  let n = t.getNodeWithTrait(r, Ce),
    i = n && t.getNodeParent(n);
  return he(i) && i.instanceIdentifier === e;
}
function Zn(t) {
  for (let e in t.pathVariables) {
    let r = t.pathVariables[e];
    if (Pe(r)) return r;
  }
}
function ii(t, e) {
  let r = t.get(e.webPageId);
  return g(r) ? r : null;
}
function de(t, e) {
  if (!(t <= e)) return { type: "max-length", message: gt(t, e), label: yt(t, e) };
}
function Gt(t, e, r) {
  if (!t) return !1;
  let n = t.get(e);
  return n === void 0 ? !1 : typeof n == "string" ? n !== r : n.size > 1 || !n.has(r);
}
function zt(t, e, r) {
  if (e.type === "slug") return (n) => Gt(t.get(e.id), n, r);
}
function St(t, e, r, n, i, o, s) {
  if (i === "associatedVariable" && t === "string") {
    if (r && f(r.value)) return o && r.value === "" ? { type: "required" } : At(r, e);
    if (o && !n) return { type: "required" };
    if (!n || !H(e)) return;
    let { maxLength: u } = e;
    return C(u) ? de(n.length, u) : void 0;
  }
  if (t === "slug") {
    let u;
    if ((r && K(r.value) ? (u = J(r.value)) : n && (u = J(n)), !u)) return { type: "required" };
    if ((d(s, "isSlugTaken is required for slug fields"), s(u)))
      return { type: "slug-taken", message: le() };
  }
  let a = $t(r, e, o);
  if (a) return a;
  let l = Ht(r, e, o);
  return l || At(r, e);
}
function xi(t) {
  if (t)
    switch (t.type) {
      case "required":
        return se;
      case "slug-taken":
        return ae;
      case "max-length":
      case "min-count":
      case "max-count":
        return t.label;
      default:
        h(t.type);
    }
}
function Ai(t, e, r = !1) {
  if (t)
    switch (t.type) {
      case "required":
        return ft(e.title, r);
      case "slug-taken":
        return le(r);
      default:
        return t.message;
    }
}
function $t(t, e, r) {
  if (!r) return;
  let { type: n } = e;
  switch (n) {
    case "link":
      return t
        ? (d(t.type === "link"),
          !t.value || (t.value.type === "url" && t.value.url === "")
            ? { type: "required" }
            : void 0)
        : { type: "required" };
    case "richtext":
      return t
        ? (d(t.type === "richtext"),
          d(!T(t.value), "Dynamic values are not supported within the CMS."),
          $e(t.value) ? { type: "required" } : void 0)
        : { type: "required" };
    case "image":
    case "responsiveimage": {
      let i = Le(e) && !!e.__defaultAssetReference;
      return t
        ? (d(t.type === "image"), t.value || i ? void 0 : { type: "required" })
        : i
          ? void 0
          : { type: "required" };
    }
    case "string":
      return t
        ? (d(e.type === "string"), !K(t.value) ? { type: "required" } : void 0)
        : e.defaultValue
          ? void 0
          : { type: "required" };
    case "collectionreference": {
      let i = Oe(e, t);
      return v(i) ? { type: "required" } : void 0;
    }
    case "multicollectionreference": {
      let i = _e(e, t);
      return T(i) ? void 0 : v(i) || i.length === 0 ? { type: "required" } : void 0;
    }
    case "file":
    case "date":
      return t?.type === n && !!t.value ? void 0 : { type: "required" };
    case "array": {
      if (!t) return { type: "required" };
      d(t.type === "array");
      let i = We(e, t);
      return (
        d(!T(i), "Dynamic values are not supported within the CMS."),
        (m(e) ? oe(i) : i).length !== 0 ? void 0 : { type: "required" }
      );
    }
    default:
      return;
  }
}
function At(t, e) {
  if (!H(e)) return;
  let { maxLength: r } = e;
  if (C(r))
    switch (e.type) {
      case "string": {
        d(!t || t.type === "string");
        let n = e.defaultValue ?? "",
          i = t?.value && f(t.value) ? t.value : n;
        return de(i.length, r);
      }
      case "richtext": {
        if (!t || T(t.value)) return;
        let n = It(t.value);
        return de(n.length, r);
      }
      default:
        h(e);
    }
}
function Si(t, e, r) {
  return St(t.type, e, r, void 0, void 0, $(t), void 0);
}
function Ht(t, e, r) {
  if (!Me(e) || (N(t?.value) && !Ne(t?.value)) || be(t?.value)) return;
  let i = m(e) ? oe(t?.value) : (t?.value ?? []);
  if (C(e.minCount) && i.length < e.minCount)
    return !r && i.length === 0
      ? void 0
      : { type: "min-count", message: ht(e, e.minCount), label: Ct(e, e.minCount) };
  if (C(e.maxCount) && i.length > e.maxCount)
    return { type: "max-count", message: vt(e, e.maxCount), label: bt(e, e.maxCount) };
}
function Yt(t, e, r, n, i, o, s) {
  let a,
    l,
    u = xt(t, i, s);
  return (
    (z(r) || Re(r)) && (a = Ke(r, n, e)),
    z(r) && (l = r.fallbackValue),
    St(r.type, i, u, a, l, $(r), o)
  );
}
function Jt(t) {
  return t.variables.filter((e) => e.type !== "divider");
}
function Bi(t, e, r, n) {
  let i = r.getPropertyControls(t, e),
    o = Jt(r),
    s = r.getSlugOwners();
  return o.filter((a) => {
    let l = i[a.id];
    if (!l) return !1;
    let u = zt(s, a, n.id);
    return !!Yt(t, n, a, r.variables, l, u, n.getControlProp(a.id));
  });
}
function ki(t, e = "relative") {
  if (ve(t)) return !0;
  if (!xe(t)) return !1;
  switch (e) {
    case "relative":
    case "sticky":
      return !0;
    case "absolute":
    case "fixed":
      return !1;
    default:
      h(e);
  }
}
function Vi(t, e, r) {
  if ((Y(t, e) || (r.onlyNodesWithPositionFixed = !1), e.__unsafeIsSlotPropertyChildNode(t))) {
    r.positionTypes.add("relative");
    return;
  }
  if (Y(t, e) && De(e)) {
    r.positionTypes.add("fixed");
    return;
  }
  if (Fe(e) && Ve(e)) {
    (r.positionTypes.add("sticky"),
      x("positionStickyTop", r, e),
      x("positionStickyRight", r, e),
      x("positionStickyBottom", r, e),
      x("positionStickyLeft", r, e));
    return;
  }
  if (Ee(e) && ke(e)) {
    r.positionTypes.add("absolute");
    return;
  }
  if (e.cache.parentDirected) {
    r.positionTypes.add("relative");
    return;
  }
  r.positionTypes.add("absolute");
}
export {
  ee as a,
  Ut as b,
  Vt as c,
  gr as d,
  yr as e,
  hr as f,
  Cr as g,
  vr as h,
  br as i,
  Ir as j,
  Tr as k,
  xr as l,
  Ar as m,
  bn as n,
  ct as o,
  mt as p,
  Mn as q,
  _t as r,
  m as s,
  Un as t,
  Fn as u,
  ft as v,
  gt as w,
  It as x,
  qn as y,
  dt as z,
  ut as A,
  zr as B,
  P as C,
  ln as D,
  Lt as E,
  Wt as F,
  gn as G,
  Gn as H,
  xt as I,
  Kt as J,
  Tt as K,
  Gt as L,
  zt as M,
  St as N,
  xi as O,
  Ai as P,
  $t as Q,
  At as R,
  Si as S,
  Ht as T,
  Yt as U,
  Jt as V,
  Bi as W,
  ki as X,
  Vi as Y,
  Zn as Z,
  ii as _,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-7ZRPTU2W.mjs.map
