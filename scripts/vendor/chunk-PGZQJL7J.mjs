import { c as O, d as ze, g as Ve, h as Ge, l as Ue, p as j } from "./chunk-ERHDB2DW.mjs";
import {
  $d as _,
  Fe as We,
  Ia as s,
  Me,
  Pd as De,
  Ue as _e,
  Xd as Oe,
  Yd as Te,
  Zd as Ae,
  jf as $,
  kf as Le,
  pf as Y,
  qe as L,
  qf as K,
  rd as I,
  we as H,
  ze as Re,
} from "./chunk-D6S6TQ6U.mjs";
import {
  Tk as B,
  Vk as b,
  Wk as Pe,
  Zk as Ce,
  _k as ke,
  ac as D,
  fl as Fe,
} from "./chunk-PRAQNHGP.mjs";
import { Vf as Ne, Ym as u, rj as X } from "./chunk-4PJ76OJM.mjs";
import {
  Ad as q,
  Bd as he,
  Bh as Ie,
  Hd as p,
  Kk as x,
  Lk as w,
  Qh as ve,
  Ri as we,
  Uk as Se,
  Ul as E,
  Xa as fe,
  yd as ge,
} from "./chunk-BCFF2FHF.mjs";
import { D as c, l as ce } from "./chunk-JXSHCXNA.mjs";
import { ga as y, ya as N } from "./chunk-3GZKYRCF.mjs";
import { a as qe } from "./chunk-D3SZBJZX.mjs";
import { d as P } from "./chunk-ZURJI63S.mjs";
import { a as Z } from "./chunk-DWEQS5LX.mjs";
import { k, o as F, p as ye } from "./chunk-SAYJ2K6I.mjs";
import { g as U } from "./chunk-353CJT4I.mjs";
import { a as be } from "./chunk-RNHTTH2C.mjs";
import { b as xe } from "./chunk-AYNVEX5D.mjs";
import { f as ue } from "./chunk-E3TH4M7W.mjs";
import { b as h, j as M } from "./chunk-ZXPZRVKN.mjs";
import { b as v } from "./chunk-4JY5UMT2.mjs";
function J(t, e, o) {
  let { nonZeroNaturalWidth: i, nonZeroNaturalHeight: r } = Ge(t.imageSize);
  return Se({
    identifier: t.filename,
    preferredSize: e,
    intrinsicSize: { width: i, height: r },
    originalFilename: t.originalFilename,
    presetName: o,
  });
}
function Jt(t) {
  let e = t[0];
  return e?.filename ? J(e, e.preferredSize) : null;
}
async function Q(t) {
  let e;
  try {
    let o = document.createElement("video");
    o.preload = "metadata";
    let i;
    return (
      typeof t == "string" ? (i = t) : (e = i = URL.createObjectURL(t)),
      await new Promise((r) => {
        (o.addEventListener("loadedmetadata", () => {
          let { videoWidth: m, videoHeight: n } = o;
          r(m > 0 && n > 0 ? { width: m, height: n } : void 0);
        }),
          o.addEventListener("error", () => r(void 0)),
          (o.src = i));
      })
    );
  } catch {
    return;
  } finally {
    e && URL.revokeObjectURL(e);
  }
}
var gt = M("createService");
function Ee(t) {
  let e = (r) => {
      throw Error("createService Promise not set up");
    },
    o = new Promise((r) => {
      e = (m) => {
        (r(m),
          (e = (n) => {
            gt.warn(
              "Services must only be initialized once, but createService resolve was called twice for promise",
              o
            );
          }));
      };
    });
  return {
    service: new Proxy(
      {},
      {
        get: (r, m) => {
          let n = new Error("Waiting for service timed out");
          return (...a) => {
            let l;
            return new Promise((g, d) => {
              (t !== void 0 &&
                (l = window.setTimeout(() => {
                  d(n);
                }, t * 1e3)),
                o
                  .then((A) => {
                    window.clearTimeout(l);
                    let S = A;
                    typeof S[m] == "function" ? g(S[m](...a)) : g(S[m]);
                  })
                  .catch(d));
            });
          };
        },
      }
    ),
    resolve: e,
  };
}
var ee = M("ChooseFileService");
function te({ silent: t = !1, quiet: e = !1 }) {
  return t
    ? be
    : e
      ? (o) => {
          (o.type === "add" && o.variant !== "error") || P(o);
        }
      : (o) => P(o);
}
function ht(t) {
  return t.type === "image";
}
function go(t) {
  return t.type === "video";
}
function Xe(t) {
  let e = t.properties?.image?.width,
    o = t.properties?.image?.height;
  return (
    v(e !== void 0 && o !== void 0, "Image asset missing width/height"),
    { naturalWidth: e, naturalHeight: o }
  );
}
var oe = class {
    constructor(e, o) {
      this.api = e;
      this.assetService = o;
    }
    api;
    assetService;
    async deleteAssets({ keys: e }) {
      (await this.api.deleteAssets(e), this.assetService.deleteProjectAssets(e));
    }
    async uploadImage(
      e,
      {
        silent: o = !1,
        quiet: i = !1,
        maxFileSize: r,
        onExceedsCustomMaxSize: m,
        refreshAssetService: n = !0,
      } = {}
    ) {
      try {
        let a = te({ silent: o, quiet: i });
        if (!Ne.includes(e.type)) {
          a({
            variant: "error",
            duration: 1 / 0,
            primaryText: "Unsupported image type.",
            secondaryText: "Try png or jpg.",
            type: "add",
          });
          return;
        }
        if (e.type === "image/svg+xml") {
          let g = await e.text();
          if (Ue(g)) return;
        }
        let l = await this.api.uploadAsset(e, {
          maxFileSize: r,
          onExceedsCustomMaxSize: m,
          onToast: a,
        });
        return l
          ? (n && (await this.assetService.refresh().catch(h)),
            {
              type: "image",
              asset: l,
              filename: k(l),
              originalFilename: l.name,
              url: F(l),
              imageSize: Xe(l),
            })
          : void 0;
      } catch (a) {
        if (o) throw a;
        (P({
          variant: "error",
          duration: 1 / 0,
          primaryText: "Couldn\u2019t add image.",
          secondaryText: "It may be too large.",
          type: "add",
        }),
          ee.reportError(a, { fileName: e.name, fileSize: e.size, fileType: e.type }));
      }
    }
    async uploadVideo(
      e,
      {
        silent: o = !1,
        quiet: i = !1,
        maxFileSize: r,
        onExceedsCustomMaxSize: m,
        refreshAssetService: n = !0,
      } = {}
    ) {
      try {
        let a = te({ silent: o, quiet: i }),
          l = await Promise.all([
            Z(Q(e), 1e4, "Measuring the video took more than 10 seconds"),
            this.api.uploadAsset(e, { maxFileSize: r, onExceedsCustomMaxSize: m, onToast: a }),
          ]),
          [g, d] = l;
        return d
          ? (n && (await this.assetService.refresh().catch(h)),
            {
              type: "video",
              asset: d,
              filename: k(d),
              dimensions: g,
              originalFilename: d.name,
              url: F(d),
            })
          : void 0;
      } catch (a) {
        if (o) throw a;
        (P({
          variant: "error",
          duration: 1 / 0,
          primaryText: "Couldn\u2019t add video.",
          secondaryText: "Please retry.",
          type: "add",
        }),
          ee.reportError(a, { fileName: e.name, fileSize: e.size, fileType: e.type }));
      }
    }
    async uploadAssetByURL(e, { silent: o = !1, refreshAssetService: i = !0 } = {}) {
      let r = ye(e),
        n =
          (r && this.assetService.getAssetByFilename(r.filename)) ??
          (await this.api.uploadAssetByURL(e, o ? void 0 : P)),
        a = { asset: n, filename: k(n), originalFilename: n.name, url: F(n) };
      return (
        i && (await this.assetService.refresh().catch(h)),
        n.mimeType.startsWith("image/")
          ? { ...a, type: "image", imageSize: Xe(n) }
          : n.mimeType.startsWith("video/")
            ? {
                ...a,
                type: "video",
                dimensions: await Z(
                  Q(a.url),
                  1e4,
                  "Measuring the video took more than 10 seconds"
                ).catch(() => {}),
              }
            : { ...a, type: "file" }
      );
    }
    async uploadFile(
      e,
      {
        silent: o = !1,
        quiet: i = !1,
        maxFileSize: r,
        onExceedsCustomMaxSize: m,
        refreshAssetService: n = !0,
      } = {}
    ) {
      let a = te({ silent: o, quiet: i }),
        l = await this.api.uploadAsset(e, {
          maxFileSize: r,
          onExceedsCustomMaxSize: m,
          onToast: a,
        });
      if (l)
        return (
          n && (await this.assetService.refresh().catch(h)),
          { type: "file", asset: l, filename: k(l), originalFilename: l.name, url: F(l) }
        );
    }
    async uploadImageByURL(e, { refreshAssetService: o = !0 } = {}) {
      let i = [];
      if (!e) return i;
      try {
        let r = await this.uploadAssetByURL(e.url, { refreshAssetService: o });
        (v(ht(r)), i.push(r));
      } catch (r) {
        ee.warn("Failed to add image by URL:", r);
      }
      return i;
    }
  },
  { service: Be, resolve: yt } = Ee();
function ho(t, e) {
  yt(new oe(t, e));
}
var He = "https://app.framerstatic.com/apple-music@2x-QNINHCQB.png";
var $e = "https://app.framerstatic.com/dotlottie@2x-PO7EYB72.png";
var Ye = "https://app.framerstatic.com/gif@2x-YJLRSG23.png";
var Ke = "https://app.framerstatic.com/image-light@2x-ZNDSNRGK.png";
var je = "https://app.framerstatic.com/image@2x-J24ALEQ5.png";
var Ze = "https://app.framerstatic.com/mp3-light@2x-7JFI5VH3.png";
var Je = "https://app.framerstatic.com/mp3@2x-3HRSK7AW.png";
var Qe = "https://app.framerstatic.com/podcasts@2x-3YVIB6RX.png";
var et = "https://app.framerstatic.com/simplecast@2x-4KWTR2UC.png";
var tt = "https://app.framerstatic.com/soundcloud@2x-A2MP7SBC.png";
var ot = "https://app.framerstatic.com/spotify@2x-FVAZWFD4.png";
var it = "https://app.framerstatic.com/video-light@2x-SALVCONI.png";
var rt = "https://app.framerstatic.com/video@2x-XC7DTFDW.png";
var ie = {
    fillColor: "rgba(187, 187, 187, 0.2)",
    fillType: "color",
    fillEnabled: !0,
    borderEnabled: !0,
    borderPerSide: !1,
    borderWidth: 1,
    borderColor: "rgba(136, 136, 136, 0.2)",
    borderStyle: "solid",
    radius: 4,
    radiusIsRelative: !1,
    radiusPerCorner: !1,
    ...X,
  },
  re = {
    padding: 12,
    paddingPerSide: !1,
    radius: 10,
    fillColor: "rgba(187, 187, 187, 0.15)",
    fillType: "color",
    fillEnabled: !0,
    borderEnabled: !0,
    borderPerSide: !1,
    borderWidth: 1,
    borderColor: "rgba(136, 136, 136, 0.1)",
    borderStyle: "solid",
    formInputFontFamily: "Inter",
    formInputFontWeight: 400,
    formInputFontSize: we(14, "px"),
    formInputFontColor: "rgba(153, 153, 153, 1)",
    formInputFontSelector: "Inter",
    formInputFontStyle: "Regular",
    formInputFontLetterSpacing: 0,
    formInputFontLetterSpacingUnit: "em",
    formInputFontLineHeight: 1.2,
    formInputFontLineHeightUnit: "em",
    ...X,
  },
  nt = { ...re, formInputIconColor: _ };
function Yo(t, e) {
  if (!he(e)) return [];
  let o = e.id;
  return [
    { label: "Previous", click: () => Wt(t, o) },
    { label: "Next", click: () => _t(t, o) },
    { label: "Pagination", click: () => zt(t, o) },
  ];
}
function ne(t, e) {
  let o = t.getNodeWithTrait(e, q);
  if (o?.originalid) {
    let i = t.get(o.originalid);
    if (i && q(i)) return i;
  }
  return o;
}
function Wt(t, e) {
  let o = ne(t.tree, e);
  if (!o) return;
  let i = Mt();
  t.scheduler.process(() => {
    t.tree.insertNode(i, o.id);
  });
}
function T() {
  return N("boolean", y(w.activeItemIndex, x), [
    { type: "valueTransform", id: c(), name: "isSet" },
  ]);
}
function Mt() {
  return new s({
    name: "Previous",
    visible: T(),
    layout: "stack",
    stackAlignment: "center",
    stackDistribution: "center",
    heightType: 2,
    widthType: 2,
    padding: 10,
    position: "absolute",
    onTap: [O("previous")],
    children: new p([new I({ html: "<span>Previous</span>", heightType: 2, widthType: 2 })]),
  });
}
function _t(t, e) {
  let o = ne(t.tree, e);
  if (!o) return;
  let i = Lt();
  t.scheduler.process(() => {
    t.tree.insertNode(i, o.id);
  });
}
function Lt() {
  return new s({
    name: "Next",
    visible: T(),
    layout: "stack",
    stackAlignment: "center",
    stackDistribution: "center",
    heightType: 2,
    widthType: 2,
    padding: 10,
    position: "absolute",
    onTap: [O("next")],
    children: new p([new I({ html: "<span>Next</span>", heightType: 2, widthType: 2 })]),
  });
}
function zt(t, e) {
  let o = ne(t.tree, e);
  if (!o) return;
  let i = Vt();
  t.scheduler.process(() => {
    t.tree.insertNode(i, o.id);
  });
}
function Vt(t = {}, e = {}) {
  let o = c(),
    i = new s({
      id: o,
      name: "Dot",
      repeatArray: y(w.dots, x),
      height: 10,
      width: 10,
      radius: 10,
      opacity: N("number", y(E, o), [
        { id: c(), type: "valueTransform", name: "equals", value: y(w.activeItemIndex, x) },
        {
          id: c(),
          type: "valueTransform",
          name: "convertFromBoolean",
          truthy: 1,
          falsy: 0.5,
          outputType: "number",
        },
      ]),
      fillColor: "rgb(64, 13, 13)",
      onTap: [ze(y(E, o))],
      ...e,
    });
  return new s({
    name: "Progress",
    visible: T(),
    layout: "stack",
    stackAlignment: "center",
    stackDistribution: "center",
    heightType: 2,
    widthType: 2,
    padding: 5,
    gap: 5,
    radius: 20,
    position: "absolute",
    ...t,
    children: new p([i]),
  });
}
function st() {
  return new s({ width: 400, height: 300, fillEnabled: !0, fillType: "image", fillColor: "#333" });
}
function Bi() {
  return new B({
    width: 300,
    height: 500,
    codeComponentIdentifier: "framer/Prototype",
    slotsAreChildNodes: U.isOn("componentSlotsAreChildNodes"),
  });
}
async function Hi(t, e, o) {
  o.stores.chromeStore.notifyTilingImageUploadStarted(e.id);
  let i = await qe(t.imageUrl, t.originalFilename),
    r = await Be.uploadImage(i, { silent: !0 });
  v(r, "Failed to upload the image");
  let m = J(r);
  o.scheduler.process(() => {
    if (!fe(e)) return;
    let n = o.tree.current(e);
    (n &&
      n.set({
        fillImage: m,
        fillImagePixelWidth: r.imageSize.naturalWidth,
        fillImagePixelHeight: r.imageSize.naturalHeight,
        fillImageResize: "tile",
        fillType: "image",
      }),
      o.stores.chromeStore.notifyTilingImageUploadFinished(e.id));
    let a = o.floatingWindowPopoutNavigation;
    a && !a.isPresenting("fill") && a.presentPopout("fill");
  });
}
async function Gt(t, e) {
  if (ue.isTest || t.stores.chromeStore.userIsViewer) return;
  let o = b[e],
    { module: i } = await t.stores.modulesStore.lookUpModule(Pe(o));
  if (i?.files.module)
    return ce(
      i.id,
      i.saveId,
      i.files.module,
      "exportSpecifier" in o && xe(o.exportSpecifier) ? o.exportSpecifier : "default"
    );
}
async function z(t, e) {
  let o = await Gt(t, e);
  if (o)
    return (
      t.stores.modulesStore.preloadExternalModules([o]).catch(h),
      t.stores.modulesStore.addExternalModulesToProject([o], { onTreeUpdate: () => {} }).catch(h),
      o.value
    );
}
async function Ut(t) {
  return z(t, "submitButton");
}
async function $i(t) {
  return z(t, "infiniteScroll");
}
async function Yi(t) {
  return z(t, "loadMoreButton");
}
async function Ki(t) {
  return z(t, "tab");
}
var V = {
  layout: "stack",
  gap: 10,
  stackDirection: "vertical",
  stackDistribution: "start",
  stackAlignment: "start",
  height: 40,
  heightType: 2,
  width: 1,
  widthType: 3,
  padding: 0,
  paddingPerSide: !1,
  fillEnabled: !1,
  htmlTag: "label",
};
function G(t, e = "rgb(136, 136, 136)") {
  return `<p style="--framer-font-family: &quot;Inter&quot;, &quot;Inter Placeholder&quot;, sans-serif; --framer-font-weight: 500; --font-selector: SW50ZXItTWVkaXVt; --framer-text-color: ${e}; --framer-font-size: 12px;">${t}</p>`;
}
function at({ label: t, type: e, placeholder: o, name: i }) {
  let r = ve(e);
  return new s({
    ...V,
    children: new p([
      new I({ heightType: 2, widthType: 2, html: G(t) }),
      new Me({
        ...re,
        formInputPlaceholderColor: Re,
        height: 40,
        heightType: 0,
        width: 1,
        widthType: 3,
        formTextInputType: e,
        formInputPlaceholder: o,
        formInputName: i,
        ...(r ? { formInputIconColor: _ } : {}),
      }),
    ]),
  });
}
function ji() {
  return new s({
    ...V,
    stackDirection: "horizontal",
    stackAlignment: "center",
    children: new p([
      new H({
        height: 16,
        width: 16,
        aspectRatio: 1,
        heightType: 0,
        widthType: 0,
        formBooleanInputType: "checkbox",
        formInputName: "Newsletter",
        formBooleanInputValue: !1,
        ...ie,
        ...Te,
        ...Ae,
      }),
      new I({
        heightType: 2,
        widthType: 2,
        userSelect: "none",
        html: G("Subscribe to Newsletter"),
      }),
    ]),
  });
}
function ae(t, e, o, i = !1) {
  return new s({
    ...V,
    stackDirection: "horizontal",
    stackAlignment: "center",
    children: new p([
      new H({
        formBooleanInputType: "radio",
        height: 16,
        width: 16,
        heightType: 0,
        widthType: 0,
        aspectRatio: 1,
        formInputName: e,
        formInputValue: o,
        formBooleanInputValue: i,
        ...ie,
        radius: 8,
        ...Oe(),
      }),
      new I({ heightType: 2, widthType: 2, userSelect: "none", html: G(t) }),
    ]),
  });
}
function qt() {
  let t = { ...L(), value: "", title: "Select\u2026", disabled: !0 };
  return new s({
    ...V,
    children: new p([
      new I({ heightType: 2, widthType: 2, html: G("Location") }),
      new _e({
        ...nt,
        formInputRequired: !0,
        formInputName: "Location",
        formInputInvalidTextColor: We,
        height: 40,
        heightType: 0,
        width: 1,
        widthType: 3,
        formSelectOptions: [
          t,
          { ...L(), value: "amsterdam", title: "Amsterdam" },
          { ...L(), value: "barcelona", title: "Barcelona" },
        ],
        formInputValue: t.id,
      }),
    ]),
  });
}
function Zi() {
  return new s({
    layout: "stack",
    gap: 10,
    name: "Radio Group",
    stackDirection: "vertical",
    stackDistribution: "start",
    stackAlignment: "start",
    heightType: 2,
    widthType: 3,
    width: 1,
    padding: 0,
    paddingPerSide: !1,
    fillEnabled: !1,
    children: new p([
      new I({
        heightType: 2,
        widthType: 2,
        html: '<p style="--framer-font-family: &quot;Inter&quot;, &quot;Inter Placeholder&quot;, sans-serif; --framer-font-weight: 500; --font-selector: SW50ZXItTWVkaXVt; --framer-text-color: rgb(136, 136, 136); --framer-font-size: 12px;">Radio</p>',
      }),
      ae("Option 1", "Radio", "Option 1", !0),
      ae("Option 2", "Radio", "Option 2"),
      ae("Option 3", "Radio", "Option 3"),
    ]),
  });
}
var Et = { width: 280, height: 333 };
async function Ji(t) {
  let e = c(),
    o = new s({
      isFormContainer: !0,
      formSubmitButtonId: e,
      layout: "stack",
      gap: 20,
      width: Et.width,
      widthType: 0,
      heightType: 2,
      stackDirection: "vertical",
      paddingPerSide: !1,
      padding: 20,
      stackDistribution: "start",
      overflow: "hidden",
      stackAlignment: "start",
      fillEnabled: !1,
      children: new p([
        at({ label: "Name", type: "text", placeholder: "Jane Smith", name: "Name" }),
        at({ label: "Email", type: "email", placeholder: "jane@framer.com", name: "Email" }),
        qt(),
      ]),
    });
  return (Xt(t, o, e), o);
}
function Xt(t, e, o) {
  Ut(t)
    .then((i) => {
      let r = Ht(o, i);
      if (!t.tree.has(e.id)) {
        e.addChild(r);
        return;
      }
      t.scheduler.process(() => {
        t.tree.insertNode(r, e.id);
      });
    })
    .catch(h);
}
var Bt = {
  formButtonSuccessVariant: "kkGSMI0fp",
  formButtonSuccessVariantEnabled: !0,
  formButtonPendingVariant: "zNkuqWxeD",
  formButtonPendingVariantEnabled: !0,
};
function Ht(t, e) {
  return new B({
    id: t,
    widthType: 3,
    heightType: 0,
    width: 1,
    height: 40,
    codeComponentIdentifier: e,
    ...Bt,
    slotsAreChildNodes: U.isOn("componentSlotsAreChildNodes"),
  });
}
function Qi(t) {
  let e = j("horizontal", !1, t),
    o = new s({
      width: 450,
      heightType: 2,
      ...e,
      ...Ie,
      tickerEffectVelocity: 50,
      fillEnabled: !1,
      overflow: "clip",
      radius: 10,
    }),
    i = "rgba(136, 136, 136, 0.1)",
    m = {
      width: 200,
      height: 200,
      ...e,
      stackDistribution: "center",
      fillColor: "rgba(187, 187, 187, 0.1)",
      fillEnabled: !0,
      fillType: "color",
      radius: 10,
    },
    n = new s(m);
  n.addChild(new K({ width: 80, height: 80, fillColor: i, radius: 8 }));
  let a = new s(m);
  a.addChild(new $({ width: 85, height: 85, fillColor: i, fillEnabled: !0, fillType: "color" }));
  let l = new s(m);
  return (
    l.addChild(
      new Y({
        width: 113,
        height: 109,
        polygonSides: 3,
        fillColor: i,
        fillEnabled: !0,
        fillType: "color",
        radius: 3,
        centered: !0,
      })
    ),
    o.addChild(n),
    o.addChild(a),
    o.addChild(l),
    o
  );
}
function er(t) {
  let e = j("horizontal", !1, t),
    o = [
      new D({ x: 9, y: 2 }),
      new D({
        x: 5.75,
        y: 6.063,
        handleInX: 1.158,
        handleInY: -1.448,
        handleOutX: -0.439,
        handleOutY: 0.548,
        handleMirroring: "asymmetric",
      }),
      new D({
        x: 5.75,
        y: 7.937,
        handleInX: -0.439,
        handleInY: -0.548,
        handleOutX: 1.158,
        handleOutY: 1.448,
        handleMirroring: "asymmetric",
      }),
      new D({ x: 9, y: 12 }),
    ],
    i = new s({
      width: 450,
      heightType: 2,
      ...e,
      ...ge,
      carouselEffectLoop: !1,
      fillEnabled: !1,
      overflow: "clip",
      radius: 10,
    }),
    r = "rgba(136, 136, 136, 0.1)",
    n = {
      width: 0.82,
      widthType: 1,
      height: 200,
      ...e,
      stackDistribution: "center",
      fillColor: "rgba(187, 187, 187, 0.1)",
      fillEnabled: !0,
      fillType: "color",
      radius: 10,
    },
    a = new s(n);
  a.addChild(new K({ width: 80, height: 80, fillColor: r, radius: 8 }));
  let l = new s(n);
  l.addChild(new $({ width: 85, height: 85, fillColor: r, fillEnabled: !0, fillType: "color" }));
  let g = new s(n);
  (g.addChild(
    new Y({
      width: 113,
      height: 109,
      polygonSides: 3,
      fillColor: r,
      fillEnabled: !0,
      fillType: "color",
      radius: 3,
      centered: !0,
    })
  ),
    i.addChild(a),
    i.addChild(l),
    i.addChild(g));
  let d = {
      ...e,
      fillEnabled: !1,
      overflow: "clip",
      position: "absolute",
      widthType: 2,
      top: 0,
      bottom: 0,
      left: null,
      right: null,
      pointerEvents: "none",
    },
    A = (ut, R) => {
      let le = R === "next" ? w.hasNext : w.hasPrevious,
        ct =
          R === "previous"
            ? o
            : o.map((W) =>
                W.merge({
                  id: c(),
                  x: 14 - W.x,
                  handleInX: -W.handleInX,
                  handleOutX: -W.handleOutX,
                })
              ),
        [{ pathSegments: ft }, me] = Ve({ pathSegments: ct, pathClosed: !1 }),
        de = new De({ width: 14, height: 14, fillEnabled: !1 });
      de.addChild(
        new Le({
          pathSegments: ft,
          pathClosed: !1,
          ...me,
          x: me.x + (R === "next" ? 1 : -1),
          fillEnabled: !1,
          strokeEnabled: !0,
          strokeWidth: 1,
          strokeColor: "rgba(136, 136, 136, 0.5)",
          lineJoin: "round",
          lineCap: "round",
        })
      );
      let pe = new s({
        name: ut,
        visible: T(),
        backgroundBlur: 2,
        onTap: [O(R)],
        fillEnabled: !0,
        fillType: "color",
        fillColor: "rgba(230, 230, 230, 0.2)",
        layout: "stack",
        stackAlignment: "center",
        stackDistribution: "center",
        padding: 4,
        widthType: 2,
        heightType: 2,
        radius: 40,
        opacity: N("number", y(le, x), [
          {
            type: "valueTransform",
            id: c(),
            name: "convertFromBoolean",
            truthy: 1,
            falsy: 0,
            outputType: "number",
          },
        ]),
        pointerEvents: N("enum", y(le, x), [
          {
            type: "valueTransform",
            id: c(),
            name: "convertFromBoolean",
            truthy: "auto",
            falsy: "none",
            outputType: "enum",
          },
        ]),
      });
      return (pe.addChild(de), pe);
    },
    S = new s({ ...d, name: "Right Controls", right: 12 });
  S.addChild(A("Next", "next"));
  let se = new s({ ...d, name: "Left Controls", left: 12 });
  return (se.addChild(A("Previous", "previous")), i.addChild(S), i.addChild(se), i);
}
function f(t, e, o) {
  let i = t.find((r) => r.key === e);
  return (v(i, `Missing ${o} insert item with key "${e}".`), i);
}
var mt = {
  key: "video",
  title: b.video.title,
  keywords: "player mp4 film trailer",
  previewImage: rt,
  previewImageLight: it,
  previewAssetWidth: 60,
  previewAssetHeight: 40,
  intrinsicWidth: 200,
  intrinsicHeight: 112,
  moduleURL: b.video.moduleURL,
  exportSpecifier: b.video.exportSpecifier,
};
function br() {
  return Fe(mt);
}
var lt = [
    {
      key: "image",
      title: "Image",
      keywords: "image png jpg jpeg webp photo",
      previewImage: je,
      previewImageLight: Ke,
      previewAssetWidth: 60,
      previewAssetHeight: 40,
      intrinsicWidth: 400,
      intrinsicHeight: 300,
      hideTitle: !1,
      generateNodes: st,
    },
    {
      key: "giphy",
      title: "GIF",
      keywords: "gif giphy",
      previewImage: Ye,
      previewAssetWidth: 30,
      previewAssetHeight: 38,
      intrinsicWidth: 400,
      intrinsicHeight: 300,
      moduleURL: u("Gif"),
      exportSpecifier: "Gif",
    },
  ],
  $t = [
    {
      key: "dotlottie",
      title: "Dot Lottie",
      keywords: "animation lottie svg",
      previewImage: $e,
      previewAssetWidth: 41,
      previewAssetHeight: 41,
      intrinsicWidth: 500,
      intrinsicHeight: 350,
      moduleURL: u("DotLottie"),
      exportSpecifier: "default",
    },
  ],
  C = [
    {
      key: "spotify",
      title: "Spotify",
      keywords: "music songs artist player",
      previewImage: ot,
      previewAssetWidth: 40,
      previewAssetHeight: 40,
      intrinsicWidth: 280,
      intrinsicHeight: 350,
      moduleURL: u("Spotify"),
      exportSpecifier: "Spotify",
    },
    {
      key: "apple podcasts",
      title: "Apple Podcasts",
      displayTitle: "Podcasts",
      keywords: "music story radio",
      previewImage: Qe,
      previewAssetWidth: 40,
      previewAssetHeight: 40,
      intrinsicWidth: 460,
      intrinsicHeight: 175,
      moduleURL: u("apple-podcasts"),
    },
    {
      key: "soundcloud",
      title: "SoundCloud",
      keywords: "music songs artist player",
      previewImage: tt,
      previewAssetWidth: 60,
      previewAssetHeight: 40,
      intrinsicWidth: 500,
      intrinsicHeight: 300,
      moduleURL: `${u("soundcloud")}#Soundcloud`,
      exportSpecifier: "SoundCloud",
    },
    {
      key: "apple music",
      title: "Apple Music",
      keywords: "music songs artist player",
      previewImage: He,
      previewAssetWidth: 40,
      previewAssetHeight: 40,
      intrinsicWidth: 400,
      intrinsicHeight: 150,
      moduleURL: u("apple-music"),
    },
    {
      key: "simplecast",
      title: "Simplecast",
      keywords: "podcast",
      previewImage: et,
      previewAssetWidth: 40,
      previewAssetHeight: 40,
      intrinsicWidth: 400,
      intrinsicHeight: 200,
      moduleURL: u("simplecast"),
    },
    {
      key: "audio mp3",
      title: "MP3",
      keywords: "music player",
      previewImage: Je,
      previewImageLight: Ze,
      previewAssetWidth: 72,
      previewAssetHeight: 30,
      intrinsicWidth: 240,
      intrinsicHeight: 50,
      moduleURL: u("Audio"),
      exportSpecifier: "Audio",
    },
  ],
  Pr = [
    f(lt, "image", "image"),
    mt,
    ke,
    f(C, "audio mp3", "audio"),
    f(lt, "giphy", "image"),
    Ce,
    f($t, "dotlottie", "animation"),
    f(C, "spotify", "audio"),
    f(C, "apple music", "audio"),
    f(C, "soundcloud", "audio"),
    f(C, "apple podcasts", "audio"),
    f(C, "simplecast", "audio"),
  ];
var dt = "https://app.framerstatic.com/embed-light@2x-PS76WMQ2.png";
var pt = "https://app.framerstatic.com/embed@2x-6J66YCPC.png";
var Ar = {
  key: "embed",
  title: "Embed",
  keywords: "iframe",
  previewImage: pt,
  previewImageLight: dt,
  previewAssetWidth: 42,
  previewAssetHeight: 42,
  intrinsicWidth: 600,
  intrinsicHeight: 400,
  moduleURL: u("Embed"),
};
export {
  ie as a,
  re as b,
  nt as c,
  J as d,
  Jt as e,
  Q as f,
  Ee as g,
  ht as h,
  go as i,
  Be as j,
  ho as k,
  Yo as l,
  Bi as m,
  Hi as n,
  $i as o,
  Yi as p,
  Ki as q,
  G as r,
  at as s,
  ji as t,
  qt as u,
  Zi as v,
  Et as w,
  Ji as x,
  Xt as y,
  Bt as z,
  Qi as A,
  er as B,
  br as C,
  Pr as D,
  Ar as E,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-PGZQJL7J.mjs.map
