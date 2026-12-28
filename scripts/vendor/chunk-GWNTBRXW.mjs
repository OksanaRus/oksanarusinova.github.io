import { b as hr, c as br, f as Cr, g as xr, h as Ir, i as Pr } from "./chunk-WCFJT64K.mjs";
import {
  A as Br,
  B as Y,
  C as Nr,
  D as Rr,
  r as wr,
  w as H,
  x as Dr,
  y as Sr,
  z as Pe,
} from "./chunk-IDWBF32A.mjs";
import { A as yr, ka as kr } from "./chunk-JIUFJQQQ.mjs";
import { F as dr, m as tr, o as He, r as nr } from "./chunk-GHASBMXL.mjs";
import { b as ir, c as ar } from "./chunk-MHNQW3AB.mjs";
import { e as gr } from "./chunk-SPK67KWF.mjs";
import { ja as fr } from "./chunk-WYIIXWX5.mjs";
import { c as ur } from "./chunk-6JZPP3OK.mjs";
import { a as vr } from "./chunk-7QTFW3LV.mjs";
import {
  a as Ho,
  b as Mo,
  c as qo,
  d as Uo,
  e as jo,
  f as Ko,
  k as Go,
  l as _o,
  m as $o,
  n as Xo,
  o as Yo,
  p as Zo,
  q as Jo,
  r as Qo,
  s as Ie,
} from "./chunk-NRXN6IJB.mjs";
import { b as zo } from "./chunk-6QUG67LZ.mjs";
import { Ga as de, J as Ro, L as Vo, za as To } from "./chunk-VTT6F5VS.mjs";
import { a as Oo } from "./chunk-HOG2UN6V.mjs";
import { d as Bo } from "./chunk-PGZQJL7J.mjs";
import {
  Ec as Co,
  jf as xo,
  kf as Io,
  lf as Po,
  mf as ko,
  nf as wo,
  of as Do,
  sf as So,
} from "./chunk-RCNYBJAV.mjs";
import { n as yo } from "./chunk-F6WRW4OO.mjs";
import {
  Uj as so,
  Vj as lo,
  Wj as po,
  Xj as co,
  Yj as mo,
  bk as uo,
  fk as ze,
  hk as fo,
  jk as Ae,
  nk as go,
} from "./chunk-4PJ76OJM.mjs";
import {
  $d as oo,
  $i as ro,
  Rl as ao,
  Tk as to,
  Wk as Fe,
  ec as eo,
  el as no,
  fb as Oe,
  pb as Qe,
} from "./chunk-BCFF2FHF.mjs";
import { Ua as N } from "./chunk-3GZKYRCF.mjs";
import { a as Ee, b as or } from "./chunk-6PFZIZK4.mjs";
import { a as rr } from "./chunk-IAW7TGBB.mjs";
import { a as Ao } from "./chunk-DDQLQGIS.mjs";
import { a as Wo } from "./chunk-PLZKQ22A.mjs";
import { e as Eo } from "./chunk-ICIRFXS3.mjs";
import { a as er } from "./chunk-7KKYY2BS.mjs";
import { a as be } from "./chunk-SJ7DPF6D.mjs";
import { a as Lo } from "./chunk-DHZWEIEI.mjs";
import { d as ho } from "./chunk-ZURJI63S.mjs";
import {
  a as sr,
  b as lr,
  c as pr,
  e as cr,
  f as mr,
  g as Me,
  h as qe,
} from "./chunk-2CEPD4YR.mjs";
import { b as ne } from "./chunk-MLLVM74B.mjs";
import { a as Fo } from "./chunk-ZN6XA7TQ.mjs";
import { a as bo } from "./chunk-LUVJZUJW.mjs";
import { e as xe } from "./chunk-QDRY7D6I.mjs";
import { e as Ce } from "./chunk-XAWZUW37.mjs";
import { b as ie } from "./chunk-TS24LVSZ.mjs";
import { a as I } from "./chunk-PWRZTSCR.mjs";
import { a as te } from "./chunk-QD6AFLKE.mjs";
import { d as $, e as X } from "./chunk-2VCLZHP2.mjs";
import { a as No } from "./chunk-P5JW6YGY.mjs";
import { h as vo } from "./chunk-BN44CDWY.mjs";
import { a as s } from "./chunk-QFU6OGL3.mjs";
import { b as re } from "./chunk-AV3HSSQZ.mjs";
import { f as We } from "./chunk-LKQQ5OBE.mjs";
import { b as oe } from "./chunk-UF2F6AK6.mjs";
import { a as io } from "./chunk-MSHSIAEI.mjs";
import { a as g } from "./chunk-2FCXHKEL.mjs";
import { a as F } from "./chunk-SWYZG2NI.mjs";
import { b as ve } from "./chunk-ZXPZRVKN.mjs";
import { b as G, f as Je, m as me, s as he } from "./chunk-ARJ7WQTJ.mjs";
import { b as f, c as Ze } from "./chunk-4JY5UMT2.mjs";
import { e as c } from "./chunk-WLHSDIGQ.mjs";
var Ue = "sl4q073",
  ke = "i1j96idx",
  Vr = "t10wb1rz";
var Lr = "m1lwtf2u",
  Or = "s17tu8ua";
var ue = c(g());
function Fr({ title: r, icon: e, className: o }) {
  return (0, ue.jsxs)(I, {
    direction: "row",
    alignItems: "center",
    gap: 8,
    className: s(Lr, o),
    children: [
      e && (0, ue.jsx)(ne, { children: e }),
      (0, ue.jsx)("span", { className: s($, Or), children: r }),
    ],
  });
}
var Wr = "s93imxl";
var we = c(g(), 1),
  cn = /^https?:\/\//u;
function zr({ associatedWebPageNode: r, clickable: e, collectionNode: o, slug: t, variable: i }) {
  let { url: m, isFallback: d } = dn({
    associatedWebPageNode: r,
    collectionNode: o,
    variable: i,
    slug: t,
  });
  return (0, we.jsx)(X, {
    tabIndex: -1,
    className: s(Wr, Br),
    variant: "link",
    enabled: e && !d,
    onClick: () => bo(m.startsWith("http") ? m : `https://${m}`),
    style: { width: "100%" },
    children: (0, we.jsx)(Fr, { icon: (0, we.jsx)(Lo, {}), title: m.replace(cn, "") }),
  });
}
function mn(r, e) {
  let o = gr,
    t = r.resolveValue("name");
  return (t && (o += "/" + re(t)), (o += "/" + e), o);
}
function dn({ associatedWebPageNode: r, collectionNode: e, variable: o, slug: t }) {
  let i = oe(),
    m = We(i.stores.hostnameStore, "defaultHostnameString"),
    d = We(i.stores.hostnameStore, "customHostnameString"),
    l = () => ({ url: mn(e, t), isFallback: !0 }),
    a = d || m;
  if (!a || !r) return l();
  let n = yo(i.tree, r, no, { [o.id]: t }, !0);
  return n ? { url: a + n, isFallback: !1 } : l();
}
var Hr = c(F(), 1);
var Ar = "c4yyols",
  Er = "td5ztge";
var ae = c(g(), 1);
function Mr({ children: r, title: e, warning: o }) {
  let t = (0, Hr.useId)();
  return (0, ae.jsxs)(I, {
    direction: "column",
    className: Ar,
    role: "group",
    "aria-labelledby": t,
    children: [
      (0, ae.jsxs)(I, {
        direction: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 8,
        children: [
          (0, ae.jsx)("span", { className: s(wr, Er), id: t, children: e }),
          o && (0, ae.jsx)(er, { children: o }),
        ],
      }),
      r,
    ],
  });
}
var Z = c(g(), 1);
function Li(r, e) {
  let o = r.associatedStringVariable,
    t = o ? e.getControlProp(o) : null;
  return !t || !G(t.value) ? "" : re(t.value);
}
function Oi({
  associatedVariableString: r,
  collectionNode: e,
  controlProp: o,
  onChange: t,
  variable: i,
  warning: m,
}) {
  let d = Co(),
    l = "",
    a = r ? re(r) : "";
  o &&
    (f(o.type === "string", "Unexpected control type"),
    f(G(o.value), "A slug control prop can't be a DynamicValue"),
    (l = re(o.value)));
  let n = Oo(() => fn(d, e.id), [e.id], ["Tree"]);
  return (0, Z.jsx)(Mr, {
    title: "Slug",
    children: (0, Z.jsxs)(I, {
      direction: "column",
      gap: te.css.inputSpacingSmall,
      children: [
        (0, Z.jsx)(Ce, {
          warning: m,
          children: (0, Z.jsx)(xe, {
            constantChange: !0,
            value: l,
            onChange: (p) => {
              t(i.id, { type: "string", value: p });
            },
            placeholder: l ? "" : a,
            className: s(H, Dr),
          }),
        }),
        !!n?.dataIdentifier &&
          (0, Z.jsx)(zr, {
            associatedWebPageNode: n,
            clickable: !1,
            collectionNode: e,
            slug: l || a,
            variable: i,
          }),
      ],
    }),
  });
}
function fn(r, e) {
  let o = r.stores.routeStore.webPageNodeId,
    t = r.stores.treeStore.tree.getNodeWithTrait(o, Oe);
  if (!t) return null;
  let i = r.stores.treeStore.tree.getNodeWithTrait(e, Qe);
  if ((f(i, "Collection node must exist"), t.dataIdentifier === i.instanceIdentifier)) return t;
  let m = ao(r.tree, t.id);
  if (!m) return null;
  for (let d of m.walk())
    if (!(!eo(d) || !d.webPageId) && d.dataIdentifier === i.instanceIdentifier)
      return r.tree.getNodeWithTrait(d.webPageId, Oe);
  return null;
}
var Ei = "toqpzs7",
  Hi = "t57r6u2";
function qr(r, e, o) {
  let t = { type: "array", value: so(r, { type: "array", value: e }, void 0, o) };
  (f(t, "`getControlProp` can't return `null` for valid array control description"),
    f(t.type === "array", "Control prop must be of type `Array`"),
    f(me(t.value), "Control prop value must be an array"));
  let i = { type: "array", value: oo };
  return (
    Ro(i, t, r),
    f(me(i.value), "Reduced array must be array because we only reduce a single value"),
    i.value
  );
}
var se = c(F(), 1);
var jr = c(g(), 1),
  sa = se.default.memo(function ({
    collectionId: e,
    control: o,
    fieldId: t,
    controlProp: i,
    itemId: m,
    onChange: d,
    variant: l,
  }) {
    let a = oe();
    f(!i || ro(i));
    let n = (0, se.useMemo)(() => {
        let u = i?.value ?? [];
        return qr(o, u, !0);
      }, [i, o]),
      p = n.length,
      v = (0, se.useCallback)(
        (u) => {
          d(
            (y) => {
              let b = u({ type: "array", value: y?.value ?? [] });
              f(me(b.value));
              let C = b.value.length;
              return (
                C > p &&
                  (vo("collection_array_add", {
                    itemCount: C,
                    source: To(a.stores.scopeStore.scopeType),
                    collectionId: e,
                    variableId: t,
                    collectionItemId: m,
                  }),
                  gn(C)),
                b
              );
            },
            t,
            m
          );
        },
        [t, m, e, p, d]
      );
    return (0, jr.jsx)(Pr, {
      variant: l,
      control: o,
      value: n,
      onChange: v,
      wrapperClassName: s(l !== "onPageLegacy" && Pe),
    });
  }),
  Ur = 100;
function gn(r) {
  r > Ur &&
    ho({
      type: "add",
      variant: "warning",
      text: `Adding over ${Ur} images may affect performance`,
      key: "array-variable-items-soft-limit",
      duration: 5e3,
    });
}
var ca = "filled";
function De(r) {
  switch (r) {
    case "filled":
      return !0;
    case "onPageLegacy":
      return !1;
    default:
      return Ze(r);
  }
}
var ga = "s1x6lpc1",
  ya = "s1puvjlo",
  Se = "s1sippt9";
var Kr = c(F(), 1);
var M = c(g(), 1);
function yn(r, e) {
  let o = lo(e, r);
  return (
    f(!N(o), "Dynamic values are not supported within the CMS."),
    f(!he(o), "Optional booleans are not supported within the CMS."),
    o
  );
}
var Ta = Kr.default.memo(function ({
  control: e,
  controlProp: o,
  description: t,
  fieldId: i,
  itemId: m,
  onChange: d,
  variant: l,
}) {
  let a = yn(o, e),
    n = l === "filled",
    p = (v) => {
      d(xo(v), i, m);
    };
  return l !== "onPageLegacy"
    ? (0, M.jsxs)(I, {
        gap: 15,
        direction: "row",
        alignItems: "flex-start",
        className: s(Vr, !n && Sr),
        children: [
          (0, M.jsx)(I, {
            direction: "row",
            alignItems: "center",
            gap: 0,
            className: ke,
            children: (0, M.jsx)(Ao, {
              size: "small",
              focusOutline: !n,
              value: a === !0,
              onChange: p,
            }),
          }),
          t && (0, M.jsx)("div", { className: s(Nr, Rr), children: t }),
        ],
      })
    : (0, M.jsxs)(or, {
        large: !0,
        style: { height: te.css.inputHeightLarge },
        className: Se,
        children: [
          (0, M.jsx)(Ee, {
            identifier: !0,
            title: e.enabledTitle || "Yes",
            selected: a === !0,
            onSelect: p,
            className: Ue,
          }),
          (0, M.jsx)(Ee, {
            identifier: !1,
            title: e.disabledTitle || "No",
            selected: a === !1,
            onSelect: p,
            className: Ue,
          }),
        ],
      });
});
var $r = c(F(), 1);
var Gr = "l1louxtg",
  _r = "ly0nx2t";
var Be = c(g(), 1);
function hn(r, e) {
  let o = po(e, r);
  return (f(!N(o), "Dynamic values are not supported within the CMS."), o ?? "");
}
var bn = ["left", "auto-vertical"],
  $a = $r.default.memo(function ({
    control: e,
    controlProp: o,
    fieldId: t,
    itemId: i,
    onChange: m,
    ColorPickerPopoutComponent: d,
    variant: l,
  }) {
    let a = l === "onPageLegacy",
      n = l !== "onPageLegacy",
      p = l === "filled",
      v = oe(),
      u = hn(o, e),
      y = (b) => {
        m(Io(b), t, i);
      };
    return (0, Be.jsx)(nr, {
      large: a,
      previewWithoutWrapper: n,
      displayInPopover: !0,
      popoverAttachmentEdge: bn,
      fallbackToModalAppearance: !0,
      navigationTitle: "Color",
      title: dr(u, v).title,
      className: s(Gr, p && _r),
      popout: (0, Be.jsx)(d, { value: u, onChange: y }),
      preview: (0, Be.jsx)(tr, {
        large: a,
        shape: n ? "round-small" : "round",
        background: u,
        borderColor: No.swatchBorder,
      }),
      popoverOffset: { x: te.values.panelPadding * 3, y: 0 },
    });
  });
var Ge = c(F(), 1);
var Xr = "twu5bil";
var fe = c(g(), 1);
function Cn(r, e) {
  let o = co(e, r);
  return (f(!N(o), "Dynamic values are not supported within the CMS."), o);
}
var ms = Ge.default.memo(function ({
  control: e,
  controlProp: o,
  fieldId: t,
  itemId: i,
  required: m,
  onChange: d,
  variant: l,
}) {
  let a = l === "onPageLegacy",
    n = De(l),
    p = Cn(o, e),
    v = e.displayTime ?? !1,
    u = Ge.default.useCallback(
      (y) => {
        d(Po(y), t, i);
      },
      [d, t, i]
    );
  return (0, fe.jsxs)(I, {
    direction: "row",
    children: [
      (0, fe.jsx)(ur, { className: s(n && H, a && Y), value: p, onChange: u, required: m }),
      v &&
        (0, fe.jsx)(vr, {
          className: s(n && H, a && Y, a && Xr),
          value: p,
          onChange: u,
          required: m,
        }),
    ],
  });
});
var Jr = c(F(), 1);
var Yr = "p1xzt8sa",
  Zr = "pbosi0y";
var le = c(g(), 1);
function In(r, e) {
  let o = mo(e, r);
  return (f(!N(o), "Dynamic values are not supported within the CMS."), G(o) ? o : void 0);
}
var ks = Jr.default.memo(function ({
  control: e,
  controlProp: o,
  fieldId: t,
  itemId: i,
  onChange: m,
  variant: d,
}) {
  let l = In(o, e),
    a = (n) => {
      m(ko(n), t, i);
    };
  return d === "onPageLegacy"
    ? (0, le.jsx)(qe, {
        large: !0,
        variant: "default",
        className: Zr,
        nudgeDropdownIconHorizontally: -4,
        children: e.options.map((n, p) =>
          (0, le.jsx)(
            Me,
            { identifier: n, title: e.optionTitles?.[p] ?? Ae(n), selected: l === n, onSelect: a },
            n
          )
        ),
      })
    : (0, le.jsx)(I, {
        gap: 0,
        direction: "row",
        alignItems: "center",
        className: ke,
        children: (0, le.jsx)(qe, {
          "aria-label": e.title,
          variant: "default",
          className: Yr,
          children: e.options.map((n, p) =>
            (0, le.jsx)(
              Me,
              {
                identifier: n,
                title: e.optionTitles?.[p] ?? Ae(n),
                selected: l === n,
                onSelect: a,
              },
              n
            )
          ),
        }),
      });
});
var _e = c(F(), 1);
var Qr = "tqf3amo",
  et = "t1g2w9lq",
  ot = "dyvokqq",
  rt = "d1cnybc5",
  tt = "dw4eadl",
  nt = "e1ixnr3p",
  it = "s3yypfe",
  at = "sbsgz8e",
  st = "swjzcm1",
  lt = "cj12poa",
  pt = "c1rure90",
  ct = "c17x0zv8",
  mt = "c9vo2t",
  dt = "cw7e33a",
  ut = "c139iqsc",
  ft = "cxxc5gq",
  gt = "c411u32",
  yt = "ulq15k9",
  vt = "u1oi48yl";
var w = c(g(), 1);
function kn(r, e) {
  let o = ze(e, r);
  return (
    f(!N(o), "Dynamic values are not supported within the CMS."),
    G(o) ? (Fe(o)?.originalFilename ?? "") : ""
  );
}
function wn(r, e) {
  let o = ze(e, r);
  if ((f(!N(o), "Dynamic values are not supported within the CMS."), !G(o))) return !0;
  let i = Fe(o)?.fileExtension;
  return !i || go(i, e.allowedFileTypes);
}
function Dn(r) {
  let e = r.map((o) => o.replace(/^\./u, "").toUpperCase());
  return e.some((o) => o.includes("/") || o.includes("*"))
    ? "Invalid type"
    : e.length === 1
      ? `${e[0]} only`
      : e.length === 2
        ? `${e[0]} or ${e[1]}`
        : "Invalid type";
}
function Xs(r, e) {
  if (e.allowedFileTypes.length === 0) return "No file types";
  if (!wn(r, e)) return Dn(e.allowedFileTypes);
}
var Ys = _e.default.memo(function ({
  control: e,
  controlProp: o,
  fieldId: t,
  itemId: i,
  onChange: m,
  reset: d,
  variant: l,
}) {
  let a = l === "onPageLegacy",
    n = !a,
    p = l === "filled",
    [v, u] = _e.default.useState(!1),
    y = ie(),
    b = () => {
      d(t, i);
    },
    C = kn(o, e),
    T = async () => {
      let { allowedFileTypes: D } = e;
      try {
        let L;
        try {
          (u(!0), (L = await de.pickFile({ allowedFileTypes: D })));
        } finally {
          u(!1);
        }
        let S = L?.[0];
        if (!S) return;
        let k = await de.uploadFile(S);
        if (!k) return;
        let ce = to(k.filename, null, k.originalFilename);
        m(wo(ce), t, i);
      } catch (L) {
        ve(L);
      }
    },
    W = e.allowedFileTypes.join(", "),
    U = C || (n ? "Choose file\u2026" : "Add\u2026"),
    A = !y && e.allowedFileTypes.length > 0,
    z = !!C && !y,
    j = A || z,
    x = (D) => {
      !C || y || ((D.key === "Delete" || D.key === "Backspace") && (b(), D.preventDefault()));
    };
  return (0, w.jsxs)(I, {
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
    direction: "row",
    className: s(lt, n && ct, p && mt, n && (p ? ut : dt), p && gt, n && v && ft, a && pt),
    children: [
      (0, w.jsxs)(X, {
        className: s(yt, a && vt),
        variant: n ? "clean" : "default",
        onClick: T,
        enabled: A,
        onKeyDown: x,
        tabIndex: j ? 0 : -1,
        "aria-description": z ? "Press Delete or Backspace to remove the current file." : void 0,
        "aria-keyshortcuts": z ? "Delete Backspace" : void 0,
        children: [
          a &&
            (0, w.jsxs)(w.Fragment, {
              children: [
                (0, w.jsx)(ne, { className: s(it, a && at, a && !C && st), children: Sn(a) }),
                (0, w.jsx)(rr, { size: 10 }),
              ],
            }),
          (0, w.jsx)("div", { className: s($, Qr, n && H, !C && et), children: U }),
        ],
      }),
      z &&
        (0, w.jsx)(X, {
          variant: n ? "clean" : "default",
          onClick: b,
          className: s(ot, n && rt, a && tt),
          title: "Remove",
          tabIndex: -1,
          children: (0, w.jsx)(be, {}),
        }),
      a && !C && W.length > 0 && (0, w.jsx)("div", { className: s($, nt), title: W, children: W }),
    ],
  });
});
function Sn(r) {
  return r
    ? (0, w.jsx)(He, {
        type: "file",
        large: !0,
        background: "transparent",
        foreground: "currentColor",
      })
    : (0, w.jsx)(He, { type: "file" });
}
var R = c(F(), 1);
var ht = "pmf2mrs",
  $e = "iv0n0ks",
  bt = "peuz1mk",
  Ct = "pl80d2p",
  xt = "p1p7pyz3",
  It = "p11bpavk",
  Pt = "p5m5cvs",
  kt = "c19betsd",
  wt = "c1ogitax";
var q = c(g(), 1),
  xl = R.default.memo(function ({
    control: e,
    controlProp: o,
    fieldId: t,
    itemId: i,
    onChange: m,
    reset: d,
    variant: l,
  }) {
    let a = l === "onPageLegacy",
      n = !a,
      p = l === "filled",
      v = ie(),
      u = (0, R.useMemo)(() => {
        let x = fo(e, o);
        return (f(x?.type === "image", "Can't be undefined, after using `getControlProp`"), x);
      }, [e, o]),
      y = (0, R.useMemo)(() => Vo(u, e), [e, u]),
      b = (0, R.useMemo)(() => kr(e, y), [e, y]),
      C = (0, R.useCallback)(
        (x) => {
          m((D) => x(D), t, i);
        },
        [t, i, m]
      );
    function T() {
      d(t, i);
    }
    let [W, U] = (0, R.useState)(!1),
      A = (0, R.useCallback)(() => U(!0), []),
      z = (0, R.useCallback)(() => U(!1), []),
      j = (0, R.useCallback)(
        (x) => {
          if (v || !x.dataTransfer) return;
          let D = x.dataTransfer.files.item(0);
          D &&
            de
              .addImages([D])
              .then(([L]) => {
                if (!L) return;
                let S = Bo(L);
                C((k) => So(k, { value: S }));
              })
              .catch(ve);
        },
        [C, v]
      );
    return (0, q.jsx)(Cr, {
      popoutId: t,
      control: e,
      controlProp: y,
      onChange: C,
      largePopoutButtonVariant: a,
      onClear: !b && !v ? T : void 0,
      popoutButtonClassName: s(ht, n && bt, p && Ct, W && n && Pt, a && xt, W && a && It),
      children: (x) =>
        (0, q.jsxs)(zo, {
          onDragEnter: A,
          onDragLeave: z,
          onDrop: j,
          className: s(kt, n && Pe, a && wt),
          children: [
            x.value
              ? (0, q.jsx)(xr, {
                  value: x.value,
                  positionX: x.positionX,
                  positionY: x.positionY,
                  onClear: x.clearImage,
                  className: $e,
                })
              : (0, q.jsx)("div", {
                  className: s($e, hr, a && br),
                  children: (0, q.jsx)(ne, { children: (0, q.jsx)(Wo, {}) }),
                }),
            a && (0, q.jsx)(Ir, { text: Nn(x), isPlaceholder: !x.assetReference || v }),
          ],
        }),
    });
  });
function Nn(r) {
  return r.altText ? r.altText : r.assetReference ? "Image" : "Add\u2026";
}
var Bl = "if9z2fd",
  Nl = "twtqiu8",
  Rl = "etl9cg1",
  Vl = "te9uhnl",
  Tl = "c1rfbmpo",
  Ll = "t1qqzje0",
  Ol = "txsi3o1",
  Fl = "tygk3wd",
  Wl = "e1fvq343",
  zl = "myxg7a0",
  Al = "i125jqe3";
var Bt = c(F(), 1);
var Ne = "g17bz3ya",
  Xe = "n11m1ez3",
  Dt = "i1xp7xfm",
  St = "il03pw";
var pe = c(g(), 1);
function Vn(r, e) {
  let o = uo(e, r);
  return (
    f(!N(o), "Dynamic values are not supported within the CMS."),
    f(!he(o), "Optional numbers are not supported within the CMS."),
    o
  );
}
var rp = Bt.default.memo(function ({
  control: e,
  controlProp: o,
  fieldId: t,
  itemId: i,
  onChange: m,
  variant: d,
}) {
  let l = De(d),
    a = d === "onPageLegacy",
    n = (u) => {
      (Je(e.step) && e.step >= 1 && (u = Math.round(u)), m(Do(u), t, i));
    },
    p = Vn(o, e),
    v = (0, pe.jsx)(ir, {
      value: p,
      onChange: n,
      min: e.min,
      max: e.max,
      step: e.step,
      unit: e.unit,
      wrapperClassName: s(Ne, a && Y),
      className: s(l && Dt, l && H, a && St),
    });
  return l
    ? v
    : (0, pe.jsxs)(I, {
        direction: "row",
        className: Se,
        children: [
          v,
          e.displayStepper
            ? (0, pe.jsx)(fr, {
                large: !0,
                value: p,
                onChange: n,
                min: e.min,
                max: e.max,
                step: e.step,
                className: s(Ne, Xe, a && Y),
              })
            : (0, pe.jsx)(ar, {
                large: !0,
                value: p,
                onChange: n,
                min: e.min,
                max: e.max,
                step: e.step,
                className: s(Ne, Xe, a && Y),
              }),
        ],
      });
});
var V = c(F());
var P = c(g()),
  Nt = V.default.memo(function (e) {
    let {
        items: o,
        value: t,
        onChange: i,
        children: m,
        placeholder: d,
        enabled: l = !0,
        large: a,
        menuWidth: n,
        menuMinWidth: p,
        menuClassName: v,
        checkedItems: u,
        stickySectionHeaders: y,
        alignSelf: b = "start",
        attachTo: C = _o,
        autoHighlightFirstMatch: T = !0,
        searchItemValue: W = !1,
        showAllWhenOpened: U = !0,
        clearSelectionOnEmptySearch: A,
        getSearchTokens: z,
        noSearchResultsEnabled: j = !1,
        sortSectionsByRelevance: x,
        defaultOpen: D = !1,
        initialInputValue: L,
        onClose: S,
        selectedItemRemovable: k = !0,
        selectedPillTone: ce = "default",
        noItems: Re,
      } = e,
      {
        anchorElement: B,
        setAnchorElement: J,
        isPopoverOpen: ge,
        open: Q,
        close: ye,
      } = $o({ enabled: l, defaultOpen: D }),
      Ve = Xo(o),
      { scrollToIndex: _, scrollToAlignment: K, scrollItemIntoView: h } = Yo(),
      ee = (0, V.useCallback)(() => {
        requestAnimationFrame(() => {
          B?.focus();
        });
      }, [B]),
      E = (0, V.useCallback)(() => {
        (ye(), S?.());
      }, [S, ye]),
      Ye = (0, V.useCallback)(() => {
        (E(), ee());
      }, [E, ee]),
      Te = (0, V.useCallback)(
        (nn, Le, an, sn) => {
          (i(nn, Le, an, sn), Le && Ye(), Le || h(-1, "nearest-edge"));
        },
        [Ye, i, h]
      ),
      {
        inputRef: jt,
        internalValue: Kt,
        flatList: Gt,
        highlightedIndex: _t,
        highlightedItemId: $t,
        isOpen: Xt,
        highlightItemByValue: Yt,
        focusHandler: Zt,
        keydownHandler: Jt,
        highlightHandler: Qt,
        selectHandler: en,
        changeHandler: on,
      } = Eo({
        items: o,
        value: ge ? t : "",
        searchItemValue: W,
        onChange: Te,
        autoCompleteEnabled: !0,
        autoHighlightFirstMatch: T,
        scrollItemIntoView: h,
        enabled: l,
        openOnFocus: !0,
        showAllWhenOpened: U,
        clearSelectionOnEmptySearch: A,
        closeAutoCompleteOnSelect: !0,
        getSearchTokens: z,
        sortSectionsByRelevance: x,
        noSearchResultsEnabled: j,
        noItems: Re,
      }),
      rn = (0, V.useCallback)(() => {
        Te("", !0, () => {});
      }, [Te]),
      tn = (0, V.useId)();
    return (0, P.jsxs)(P.Fragment, {
      children: [
        m({ triggerRef: J, open: Q, close: E, highlightItemByValue: Yt }),
        (0, P.jsx)(Jo, {
          anchorElement: B,
          isOpen: ge,
          menuClassName: v,
          menuWidth: n,
          menuMinWidth: p,
          alignSelf: b,
          attachTo: C,
          onClose: E,
          children: (0, P.jsx)(Tn, {
            inputRef: jt,
            anchorElement: B,
            listBoxId: tn,
            isOpen: Xt,
            internalValue: Kt,
            highlightedItemId: $t,
            placeholder: d,
            enabled: l,
            focusHandler: Zt,
            changeHandler: on,
            keydownHandler: Jt,
            onClose: E,
            initialInputValue: L,
            large: a,
            flatList: Gt,
            checkedItems: u,
            highlightedIndex: _t,
            scrollToIndex: _,
            scrollToAlignment: K,
            selectHandler: en,
            highlightHandler: Qt,
            stickySectionHeaders: y,
            noSearchResultsEnabled: j,
            items: o,
            itemLookupMap: Ve,
            commitClearValue: rn,
            selectedItemRemovable: k,
            selectedPillTone: ce,
          }),
        }),
      ],
    });
  });
function Tn({
  inputRef: r,
  anchorElement: e,
  listBoxId: o,
  isOpen: t,
  internalValue: i,
  highlightedItemId: m,
  placeholder: d,
  enabled: l,
  focusHandler: a,
  changeHandler: n,
  keydownHandler: p,
  onClose: v,
  initialInputValue: u,
  large: y,
  flatList: b,
  checkedItems: C,
  highlightedIndex: T,
  scrollToIndex: W,
  scrollToAlignment: U,
  selectHandler: A,
  highlightHandler: z,
  stickySectionHeaders: j,
  noSearchResultsEnabled: x,
  items: D,
  itemLookupMap: L,
  commitClearValue: S,
  selectedItemRemovable: k,
  selectedPillTone: ce,
}) {
  let { handleInputChange: Re } = Zo({
      inputRef: r,
      focusHandler: a,
      initialInputValue: u,
      changeHandler: n,
    }),
    B = C?.[0] || "",
    J = t ? b : io(),
    ge = J.length > 0 || D.length === 0,
    Q = (0, V.useCallback)(() => {
      (v(),
        requestAnimationFrame(() => {
          e?.focus();
        }));
    }, [e, v]),
    ye = (0, V.useCallback)(
      (h) => {
        if (h.key === "Escape") {
          (h.preventDefault(), h.stopPropagation(), Q());
          return;
        }
        if (k && h.key === "Backspace" && i === "" && B) {
          (h.preventDefault(), h.stopPropagation(), S());
          return;
        }
        let ee = T >= 0 ? J[T] : void 0;
        if (k && h.key === "Enter" && B && ee?.value === B) {
          (h.preventDefault(), h.stopPropagation(), S());
          return;
        }
        if (h.key === "Tab") {
          (h.preventDefault(), h.stopPropagation(), Q());
          return;
        }
        if (h.key === "Enter" && T === -1) {
          (h.preventDefault(), h.stopPropagation(), Q());
          return;
        }
        p(h);
      },
      [p, i, B, T, J, S, Q, k]
    ),
    Ve = (0, V.useCallback)(
      (h, ee, E) => {
        if (k && B && h === B) {
          (E.preventDefault(), E.stopPropagation(), S());
          return;
        }
        A(h, ee, E);
      },
      [S, A, k, B]
    ),
    _ = B ? L.get(B) : void 0,
    K = !!_;
  return (0, P.jsxs)(P.Fragment, {
    children: [
      (0, P.jsx)(Ce, {
        onMouseDown: Ie,
        className: Ho,
        multiline: K,
        children: (0, P.jsxs)("div", {
          className: K ? jo : Ko,
          children: [
            _ &&
              (0, P.jsxs)("div", {
                className: s(sr, k && lr, mr(ce)),
                onMouseDown: Ie,
                children: [
                  (0, P.jsx)("span", { className: s($, pr), children: _.title ?? _.value }),
                  _.selectedItemLabel,
                  l &&
                    k &&
                    (0, P.jsx)(X, {
                      className: s(cr, Go),
                      onMouseDown: Ie,
                      onClick: S,
                      title: "Remove",
                      variant: "clean",
                      children: (0, P.jsx)(be, {}),
                    }),
                ],
              }),
            (0, P.jsx)(xe, {
              role: "combobox",
              autoComplete: "off",
              "aria-expanded": t,
              "aria-controls": o,
              "aria-activedescendant": m,
              value: i,
              placeholder: K ? void 0 : d,
              constantChange: !0,
              selectOnFocus: !u,
              onChange: Re,
              onFocus: a,
              onKeyDownCapture: ye,
              className: s(Mo, K && qo, K && Uo),
              enabled: l,
              ref: r,
              stopUpDownKeyPropagation: K ? !1 : void 0,
            }),
          ],
        }),
      }),
      (0, P.jsx)(Qo, {
        listBoxId: o,
        showList: ge,
        large: y,
        displayItems: J,
        checkedItems: C,
        highlightedIndex: T,
        scrollToIndex: W,
        scrollToAlignment: U,
        onSelect: Ve,
        onHighlight: z,
        stickySectionHeaders: j,
        noSearchResultsEnabled: x,
        isOpen: t,
        flatList: b,
      }),
    ],
  });
}
var Ut = c(F(), 1);
var Rt = "m13obyl8",
  Vt = "m8kwsxh",
  Tt = "w84gi20",
  Lt = "w1otssq",
  Ot = "nt2vsdl",
  Ft = "n16w1xlk",
  Wt = "s13pelbx",
  zt = "n1rituy0",
  At = "tb7utg5",
  Et = "tvj4wxx",
  Ht = "sbryw03",
  Mt = "s1u4oebk",
  qt = "s15t6sws";
var O = c(g(), 1);
function Sp({ dataIdentifier: r, value: e, onChange: o, optional: t = !1 }) {
  let i = ie(),
    { listItemsById: m, itemOptions: d } = yr(r);
  function l(u, y, b) {
    (e === u || u === "" ? o(void 0) : u in m && o(u), y && b());
  }
  function a(u, y, b) {
    if (!i)
      switch (u.key) {
        case "ArrowDown":
        case "ArrowUp":
          (y(), b(p, !0));
          break;
        case "Delete":
        case "Backspace":
          if (u.currentTarget.getAttribute("aria-expanded") === "true") break;
          o(void 0);
          break;
      }
  }
  let n = (0, Ut.useMemo)(() => d.find((u) => u.value === e), [d, e]),
    p = n?.value,
    v = p ? [p] : void 0;
  return (0, O.jsx)("div", {
    className: s(Tt, Lt, !p && Ot, !p && Ft, p && Wt),
    children: (0, O.jsx)(Nt, {
      value: "",
      large: !0,
      items: d,
      noItems: "No items",
      enabled: !i,
      onChange: l,
      checkedItems: v,
      placeholder: "Select\u2026",
      menuClassName: s(Rt, Vt),
      selectedItemRemovable: t,
      children: ({ triggerRef: u, open: y, highlightItemByValue: b }) =>
        (0, O.jsx)("button", {
          type: "button",
          ref: u,
          "aria-label": "Change collection",
          "data-popout-hitbox": !0,
          className: s(At, Et),
          tabIndex: 0,
          onClick: y,
          onKeyDown: (C) => a(C, y, b),
          children: (0, O.jsxs)(O.Fragment, {
            children: [
              (0, O.jsxs)("span", {
                className: Ht,
                children: [
                  (0, O.jsx)("span", {
                    className: s(!n && zt, Mt),
                    children: n?.title ?? n?.value ?? "Add\u2026",
                  }),
                  n?.selectedItemLabel,
                ],
              }),
              (0, O.jsx)("span", {
                className: qt,
                "aria-hidden": !0,
                children: (0, O.jsx)(Fo, {}),
              }),
            ],
          }),
        }),
    }),
  });
}
export {
  ke as a,
  Nt as b,
  qr as c,
  sa as d,
  ca as e,
  ga as f,
  ya as g,
  Ta as h,
  Sp as i,
  Gr as j,
  $a as k,
  ms as l,
  ks as m,
  Xs as n,
  Ys as o,
  xl as p,
  Bl as q,
  Nl as r,
  Rl as s,
  Vl as t,
  Tl as u,
  Ll as v,
  Ol as w,
  Fl as x,
  Wl as y,
  zl as z,
  Al as A,
  rp as B,
  zr as C,
  Mr as D,
  Li as E,
  Oi as F,
  Ei as G,
  Hi as H,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-GWNTBRXW.mjs.map
