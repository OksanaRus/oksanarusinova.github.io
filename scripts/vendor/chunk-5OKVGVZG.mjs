import { m as xt } from "./chunk-IDWBF32A.mjs";
import {
  B as dt,
  C as fe,
  G as gt,
  H as vt,
  J as ht,
  K as yt,
  P as kt,
  Q as bt,
} from "./chunk-JIUFJQQQ.mjs";
import { S as ut } from "./chunk-GHASBMXL.mjs";
import { b as L, d as K, e as J, f as M } from "./chunk-4MEBCNMU.mjs";
import { a as V } from "./chunk-BU5JPNVS.mjs";
import { hb as nt, la as et, oa as tt } from "./chunk-VTT6F5VS.mjs";
import { f as ot } from "./chunk-TBABFQHQ.mjs";
import { ca as st } from "./chunk-3B7DQ36U.mjs";
import { a as I } from "./chunk-HOG2UN6V.mjs";
import { H as Ze, va as de, ya as rt } from "./chunk-JCBBBOI6.mjs";
import { d as $e } from "./chunk-PGZQJL7J.mjs";
import { Ec as Je, gb as Ke } from "./chunk-RCNYBJAV.mjs";
import { b as _, c as X } from "./chunk-S5H4IMQB.mjs";
import { a as ft } from "./chunk-SAZULEG5.mjs";
import { b as pt } from "./chunk-EFR5AWNV.mjs";
import { b as mt } from "./chunk-NBNPDF52.mjs";
import { H as Ae } from "./chunk-F6WRW4OO.mjs";
import { Eb as Ue, Ib as _e, Yc as Xe } from "./chunk-D6S6TQ6U.mjs";
import { e as Y } from "./chunk-WUQTFD2F.mjs";
import { S as wt, U as Ye, b as We } from "./chunk-BYLR57UX.mjs";
import { Ch as He, pa as qe } from "./chunk-PRAQNHGP.mjs";
import { Yj as De, ik as Be, jk as Oe, wf as Me } from "./chunk-4PJ76OJM.mjs";
import { Tb as Re, lo as Fe, mi as te, ol as ze, qi as Ve, vl as Le } from "./chunk-BCFF2FHF.mjs";
import { Sb as be, Ua as ce, fa as we } from "./chunk-3GZKYRCF.mjs";
import { k as ct } from "./chunk-ICIRFXS3.mjs";
import { j as lt } from "./chunk-QNW6ED2Z.mjs";
import { a as it } from "./chunk-GVYYDRD3.mjs";
import { a as at } from "./chunk-PNVNNUDT.mjs";
import { a as Qe } from "./chunk-QD6AFLKE.mjs";
import { a as je, b as Ge } from "./chunk-IQHFL3FP.mjs";
import { h as me } from "./chunk-BN44CDWY.mjs";
import { a as U } from "./chunk-QFU6OGL3.mjs";
import { a as oe } from "./chunk-LVTM6NBN.mjs";
import { g as Ne } from "./chunk-353CJT4I.mjs";
import { b as h } from "./chunk-UF2F6AK6.mjs";
import { a as se } from "./chunk-NCNMTHT5.mjs";
import { a as T } from "./chunk-2FCXHKEL.mjs";
import { a as G } from "./chunk-SWYZG2NI.mjs";
import { b as ie } from "./chunk-ZXPZRVKN.mjs";
import { s as le } from "./chunk-7TIAP3O4.mjs";
import { a as Ie, b as S } from "./chunk-ARJ7WQTJ.mjs";
import { b as g } from "./chunk-4JY5UMT2.mjs";
import { e as d } from "./chunk-WLHSDIGQ.mjs";
var Ce = (e) =>
    Ve(e)
      ? { linkType: "page", linkTarget: e?.webPageId ?? void 0, linkElement: e?.hash ?? void 0 }
      : { linkType: "url", linkTarget: e.url },
  ao = (e, t) => {
    if (!te(e) && !te(t)) return;
    if (!t) return me("site_link_delete", {});
    if (!te(t)) return;
    if (!e) return me("site_link_create", Ce(t));
    if (!te(e)) return;
    let o = Ce(e),
      a = Ce(t);
    me("site_link_update", {
      fromType: o.linkType,
      toType: a.linkType,
      fromTarget: o.linkTarget,
      toTarget: a.linkTarget,
      fromElement: o.linkElement,
      toElement: a.linkElement,
    });
  };
function Vt(e, t) {
  let o = e.componentForIdentifier(t.codeComponentIdentifier);
  if (!o) return null;
  let a = o.properties;
  for (let r in a) if (a[r]?.type === "link") return r;
  return null;
}
function fo(e, t) {
  let o = Vt(e, t);
  if (!o) return null;
  let a = zt(o);
  (ot({ id: "code-component-panel", flash: !1 }), st.navigation.presentPopout(a));
}
function zt(e) {
  return `link-${e}`;
}
var pe = d(G(), 1);
var Ct = U(it, "p1qh2fnu");
var q = d(T(), 1),
  Mt = ["bottom", "top"],
  qt = { x: 0, y: Qe.values.inputSpacing };
function ue({ children: e, node: t, renderId: o, hidden: a, onClose: r, scopeNode: i }) {
  let l = L(t, o),
    [c, m] = (0, pe.useState)(null),
    n = M({
      scopeNode: i,
      node: t,
      rect: l,
      zoom: 1,
      variant: "selectionBox",
      hasValidationWarning: !1,
    }),
    f = (0, pe.useMemo)(
      () => ({
        width: l.width,
        height: l.height,
        cursor: "pointer",
        top: 0,
        left: 0,
        opacity: 0,
        pointerEvents: "auto",
      }),
      [l]
    );
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)("div", { ref: m, style: n, children: (0, q.jsx)("div", { style: f }) }),
      (0, q.jsx)(lt, {
        style: { opacity: a ? 0 : 1 },
        anchor: c,
        alignSelf: "center",
        backdropEnabled: !0,
        attachTo: Mt,
        offset: qt,
        showArrow: !1,
        onClose: r,
        className: Ct,
        themeBehavior: "none",
        children: e,
      }),
    ],
  });
}
var Tt = "i1fmzghq";
var Pe = d(T(), 1);
function Mo({ tool: e, node: t, renderId: o, hidden: a, scopeNode: r }) {
  let i = e.getVariableInfo(),
    l = h(),
    c = e.getControlProp();
  g(c, "Control prop must exist");
  let m = V(
      (f) => {
        (g(!ce(f), "Value must not be a dynamic value"), e.changeValue(f), l.exitTool());
      },
      [e]
    ),
    n = V(() => {
      l.exitTool();
    }, []);
  return i
    ? (g(
        i.controlDescription.type === "collectionreference",
        "Control description must be a collection reference"
      ),
      g(!we(c.value), "value must not be a variable reference"),
      (0, Pe.jsx)(ue, {
        node: t,
        renderId: o,
        hidden: a,
        onClose: n,
        scopeNode: r,
        children: (0, Pe.jsx)(dt, {
          wrapperClassName: Tt,
          menuClassName: fe,
          dataIdentifier: i.controlDescription.dataIdentifier,
          value: c.value,
          onChange: m,
        }),
      }))
    : null;
}
var Pt = "iuj0i9m";
var Ee = d(T(), 1);
function Ko({ tool: e, node: t, renderId: o, hidden: a, scopeNode: r }) {
  let i = e.getVariableInfo();
  g(i, "Variable info must exist");
  let l = h(),
    c = e.getControlProp(),
    m = i?.controlDescription;
  g(m?.type === "enum", "Control type must exist and be enum");
  let n = V(
      (x) => {
        (e.changeValue(x), l.exitTool());
      },
      [e]
    ),
    f = V(() => {
      l.exitTool();
    }, []),
    s = Ft(c, m),
    y = m.options.map((x, N) => ({
      type: "option",
      value: x,
      title: m.optionTitles?.[N] ?? Oe(x),
    })),
    p = y.find((x) => x.value === s)?.title ?? "";
  return (0, Ee.jsx)(ue, {
    node: t,
    renderId: o,
    hidden: a,
    onClose: f,
    scopeNode: r,
    children: (0, Ee.jsx)(ct, {
      autoFocus: !0,
      backdropEnabled: !0,
      rightChevron: !0,
      wrapperClassName: Pt,
      menuClassName: fe,
      value: p,
      checkedItems: s ? [s] : void 0,
      onChange: n,
      items: y,
    }),
  });
}
function Ft(e, t) {
  let o = De(t, e);
  return (g(!ce(o), "Dynamic values are not supported within the CMS."), S(o) ? o : void 0);
}
function $() {
  let e = h(),
    t = At();
  return I(() => He(Ae.getAllTokenNodes(e.tree), t), [t], ["Tree", "DocumentSettings"]);
}
function Ht() {
  let { isDarkMode: e } = at();
  return e;
}
var At = le() ? ft : Ht;
var z = d(G(), 1);
var St = "e1pmgt77";
var ge = d(T(), 1),
  jt = void 0;
function Gt(e) {
  return e.type === "collectionField"
    ? { itemId: e.collectionItemId, fieldId: e.variableId }
    : {
        itemId: e.arrayItemId,
        fieldId: e.variableId,
        collectionItemId: e.collectionItemId,
        arrayVariableId: e.arrayVariableId,
      };
}
function Hr({
  tool: e,
  scopeNode: t,
  node: o,
  renderId: a,
  proseMirror: r,
  zoom: i,
  fontPreviewByNodeId: l,
  onMouseDown: c,
  onClickOutside: m,
  hasValidationWarning: n,
  style: f,
}) {
  let s = h(),
    y = $(),
    p = s.tree.getGroundNodeFor(o),
    x = _(s.tree),
    N = X(x, p),
    B = L(o, a),
    O = J(i),
    F = M({ scopeNode: t, node: o, rect: B, zoom: i, hasValidationWarning: n });
  (0, z.useEffect)(() => {
    s.scheduler.process(() => {
      s.stores.toolStore.nodeInTextEditorId = a;
    });
  }, [a]);
  let R = I(
      () => {
        let u = o.getComponentPresets(),
          w = new Map();
        for (let [A, Z] of u) {
          let j = s.tree.getNodeWithTrait(Z, Re);
          j && w.set(A, j);
        }
        return w;
      },
      [o],
      ["Tree"]
    ),
    E = I(
      () => {
        let u = {};
        for (let [w, A] of R) {
          let Z = s.componentLoader.reactComponentForIdentifier(w);
          if (!Z) continue;
          let j = A.getRawControlProps(),
            xe = We(Z, "onlyPresets");
          u[w] = Ut(Be(xe, j), l?.get(A.id));
        }
        return u;
      },
      [R, l],
      ["ActiveBundle"],
      { deepEqual: !0 }
    ),
    b = (0, z.useMemo)(() => {
      if (p) return mt(t, p, s.componentLoader);
    }, [p, t]),
    k = _t(o),
    v = oe(() => Ue(_e)),
    W = oe(() => {
      let u = e.getValue();
      return (g(u !== void 0, "Initial value must exist"), u);
    }),
    H = oe(() =>
      et({ schema: v, initialValue: W, variant: "collectionControlProp", rolloutPhase: "cms" })
    ),
    C = oe(() => {
      let u = Ne.isOn("cmsMultiplayerCursors") ? e.getVariableInfo()?.target : void 0,
        w = ht({
          engine: s,
          schema: v,
          initialValue: W,
          withMediaPopout: !1,
          supportsSlashCommands: !0,
          supportsInlineFormatting: !0,
          supportedTags: jt,
          stylePresetClassNameByTag: k,
          proseMirror: r,
          additionalPlugins:
            u && Ge(s)
              ? [kt({ engine: s, target: Gt(u), getDocument: () => H.document, proseMirror: r })]
              : void 0,
          keyBindings: { Escape: s.scheduler.wrapHandler(() => (s.exitTool(), !0)) },
        }),
        A = yt({
          engine: s,
          schema: v,
          enabled: !0,
          editorState: w,
          onChange: (Z, j) => {
            s.scheduler.process(() => {
              let xe = H.document,
                ee = H.applyTransactions(j);
              if (ee === void 0) return;
              let ke = e.getValue();
              (ke !== void 0 && H.isEqual(ke, ee)) ||
                (vt(s, Me(A.state.doc, v)), e.changeValue(be(ee) ? tt(xe, ee, ke) : ee));
            });
          },
          proseMirror: r,
        });
      return A;
    }),
    ye = I(() => e.getValue(), [e], ["Tree"]);
  ((0, z.useLayoutEffect)(() => {
    if (!be(ye)) return;
    let { state: u, replaced: w } = H.createStateForIncomingValue(C.state, ye);
    (w && e.resetPendingUndo?.(), u !== C.state && C.updateState(u));
  }, [ye, H, C, e]),
    (0, z.useEffect)(
      () => (
        (e.controls = {
          undo() {
            r.undo(C.state, C.dispatch);
          },
          redo() {
            r.redo(C.state, C.dispatch);
          },
        }),
        () => {
          e.controls = void 0;
        }
      ),
      [e, r, C]
    ),
    (0, z.useEffect)(() => {
      K(s, C.dom, e.eventSource);
    }, [e]));
  let Rt = () => {
    s.scheduler.process(() => {
      if (e.getValue() !== W) return;
      let u = H.convertLegacyValue(C.state.doc);
      u && e.storeConvertedValue(u);
    });
  };
  return (0, ge.jsx)(Y, {
    customProperties: y,
    children: (0, ge.jsx)("div", {
      className: N,
      style: O,
      onMouseDown: m,
      children: (0, ge.jsx)(gt, {
        className: St,
        style: { ...F, ...f },
        schema: v,
        editorView: C,
        onMouseDown: c,
        onEditorFocus: Rt,
        componentPresets: E,
        getModuleNodeViewConstructor: xt,
        generatedComponentContext: b,
      }),
    }),
  });
}
function Ut(e, t) {
  if (!t || !qe(t)) return e;
  let o = e[t.controlKey];
  return o?.type !== "font" || !o.value
    ? e
    : { ...e, [t.controlKey]: { ...o, value: { ...o.value, fontSelector: t.fontSelector } } };
}
function _t(e) {
  let t = (0, z.useMemo)(() => Xe(e), [e]);
  return pt(t);
}
var re = d(G(), 1);
var ve = "rc3ak3a",
  It = "ej8focl";
var he = d(T(), 1);
function an({
  tool: e,
  scopeNode: t,
  node: o,
  renderId: a,
  editorView: r,
  zoom: i,
  handleMouseDown: l,
  handleOutsideClick: c,
  style: m,
}) {
  let n = h(),
    f = $(),
    s = n.tree.getGroundNodeFor(o),
    y = _(n.tree),
    p = X(y, s),
    x = Yt(n),
    N = L(o, a),
    B = (0, re.useCallback)(
      (R) => {
        let E = r.dom;
        (E.parentNode?.removeChild(E), R?.appendChild(E));
      },
      [r]
    );
  ((0, re.useEffect)(() => {
    n.scheduler.process(() => {
      n.stores.toolStore.nodeInTextEditorId = a;
    });
  }, [a]),
    (0, re.useEffect)(() => {
      K(n, r.dom, e.eventSource);
    }, [e, r]));
  let O = J(i),
    F = M({ scopeNode: t, node: o, rect: N, zoom: i, hasValidationWarning: !1 });
  return (0, he.jsx)(Y, {
    customProperties: f,
    children: (0, he.jsx)("div", {
      className: p,
      style: O,
      onMouseDown: c,
      children: (0, he.jsx)("div", {
        ref: B,
        onMouseDown: l,
        onFocus: e.handleOnFocus,
        onBlur: e.handleOnBlur,
        style: { ...F, ...m },
        dir: x,
        className: U(ve, It),
      }),
    }),
  });
}
function Yt(e) {
  let t = Kt();
  return I(
    () =>
      Fe(e.tree.root.getLocale(t), e.tree.root.adaptLayoutToTextDirection) === "rtl"
        ? "rtl"
        : void 0,
    [t],
    ["Tree"]
  );
}
var Kt = le() ? $t : Jt;
function Jt() {
  let e = je();
  return I(
    () =>
      e.stores.chromeStore.mainView === 5
        ? e.stores.localizationStore.selectedLocaleId
        : e.stores.chromeStore.canvasLocaleId,
    [],
    [e.stores.chromeStore, e.stores.localizationStore]
  );
}
function $t() {
  let e = Je();
  return I(() => e.stores.routeStore.localeId, [], e.stores.routeStore);
}
var P = d(G(), 1),
  D = d(wt(), 1);
var Nt = "enbuct8";
var Q = d(T(), 1);
function Pn({
  tool: e,
  scopeNode: t,
  node: o,
  renderId: a,
  zoom: r,
  onMouseDown: i,
  onClickOutside: l,
  hasValidationWarning: c,
  style: m,
}) {
  let n = h(),
    f = $(),
    s = n.tree.getGroundNodeFor(o),
    y = _(n.tree),
    p = X(y, s),
    x = L(o, a),
    N = J(r),
    B = M({ scopeNode: t, node: o, rect: x, zoom: r, hasValidationWarning: c });
  (0, P.useEffect)(() => {
    n.scheduler.process(() => {
      n.stores.toolStore.nodeInTextEditorId = a;
    });
  }, [a]);
  let O = (0, P.useMemo)(() => {
    let F = Ke("canvasRichTextNode", o.html),
      R = ze(F);
    function E(b) {
      let k = b.tagName.toLowerCase(),
        v = eo(b.attributes);
      if (b.firstChild instanceof HTMLElement) {
        let W = E(b.firstChild);
        return (0, P.createElement)(k, v, W);
      }
      return (0, Q.jsx)(Zt, { tool: e, tag: k, props: v });
    }
    return (g(R.firstChild instanceof HTMLElement), E(R.firstChild));
  }, [e, o]);
  return (0, Q.jsx)(Y, {
    customProperties: f,
    children: (0, Q.jsx)("div", {
      style: N,
      className: p,
      onMouseDown: l,
      children: (0, Q.jsx)("div", {
        style: { ...B, ...m },
        className: ve,
        onMouseDown: i,
        children: O,
      }),
    }),
  });
}
function Zt({ tool: e, tag: t, props: o }) {
  let a = (0, P.useRef)(null),
    r = h(),
    i = (0, P.useCallback)(
      (n) => {
        n.isComposing ||
          e.supportsMultiline ||
          (n.inputType !== "insertLineBreak" && n.inputType !== "insertParagraph") ||
          n.preventDefault();
      },
      [e]
    ),
    l = V(
      (n) => {
        e.changeValue(n.currentTarget.innerText);
      },
      [e]
    ),
    c = V((n) => {
      n.key === "Escape" && r.exitTool();
    }, []);
  return (
    (0, P.useEffect)(() => {
      let n = a.current;
      g(n, "Editor must exist");
      let f = e.getValue();
      (g(S(f), "Value must be a string"), (n.innerText = f), K(r, n, e.eventSource));
    }, [e]),
    (0, P.useEffect)(() => {
      let n = a.current;
      return (
        g(n, "Editor must exist"),
        n.addEventListener("beforeinput", i),
        () => {
          n.removeEventListener("beforeinput", i);
        }
      );
    }, [i]),
    (0, Q.jsx)(t, {
      ...o,
      ref: a,
      className: U(S(o.className) && o.className, Nt),
      contentEditable: "plaintext-only",
      onInput: l,
      onKeyDown: c,
    })
  );
}
function eo(e) {
  let t = {};
  for (let { name: o, value: a } of e) {
    let r = D.possibleStandardNames[o] ?? o,
      i = D.getPropertyInfo(r);
    if (i) {
      if (i.type === D.BOOLEAN) {
        t[r] = !0;
        continue;
      }
      if (i.type === D.OVERLOADED_BOOLEAN && a === "") {
        t[r] = !0;
        continue;
      }
    }
    r === "style" ? (t[r] = Ye(a)) : (t[r] = a);
  }
  return t;
}
var ne = d(G(), 1);
function to(e, t) {
  let o = t.imageLocalizedValues[e.id];
  return Le(o) ? o : void 0;
}
function oo(e, t, o, a) {
  if (!a) return nt(e, t, o, "imageSrc");
}
function Mn(e, t, o, a, r) {
  let i = Ze(t),
    l = i ? to(o, t) : void 0,
    c = i ? oo(t, o, a, l) : void 0,
    m = l ?? c,
    n = i ? t.image : void 0,
    f = i ? t.positionX : void 0,
    s = i ? t.positionY : void 0,
    y = S(l?.value) ? l.value : void 0,
    p = S(c?.value) ? c.value : n,
    x = m ? m.imageFocalPoint?.positionX : f,
    N = m ? m.imageFocalPoint?.positionY : s,
    B = i ? t.supportsFocalPoint : !1,
    O = (0, ne.useCallback)(
      (b) => {
        b.then(([k]) => {
          if (!k?.filename) return null;
          let v = $e(k, k.preferredSize);
          de(e, v, t, o, { target: "imageSrc", trackingSource: r, imageFocalPoint: void 0 });
        }).catch(ie);
      },
      [o, e, t, r]
    ),
    F = (0, ne.useCallback)(
      (b, k) => {
        let v = y ?? p;
        if (!S(v)) return;
        de(e, v, t, o, {
          target: "imageSrc",
          trackingSource: r,
          imageFocalPoint: b && k ? { positionX: b, positionY: k } : void 0,
        });
      },
      [o, e, p, y, t, r]
    ),
    R = (0, ne.useCallback)(
      (b) => {
        let k = y ?? p;
        if (!S(k)) return;
        let v = ut(k, b);
        de(e, v, t, o, { target: "imageSrc", trackingSource: r });
      },
      [o, e, p, y, t, r]
    ),
    E = (0, ne.useCallback)(() => {
      rt(e, t, o, { target: "imageSrc", trackingSource: r });
    }, [o, e, t, r]);
  return {
    originalImageValue: n,
    imageValue: y,
    imageFallback: p,
    handleImageUpload: O,
    updateAssetSize: R,
    clearImage: E,
    imageSupportsFocalPoint: B,
    originalImagePositionX: f,
    originalImagePositionY: s,
    imagePositionX: x,
    imagePositionY: N,
    handleFocalPointChange: F,
  };
}
var Se = d(G(), 1),
  ae = Object.freeze({});
function Fn(e) {
  let t = h(),
    [o, a] = Se.default.useState(ae);
  return (
    Se.default.useEffect(() => {
      let r = !1;
      return (
        (async () => {
          try {
            let l = t.getControlsVisibility();
            if (!l) {
              a((n) => (se(n, ae) ? n : ae));
              return;
            }
            let c = {};
            for (let n of e) c[n] = {};
            let m = await l.getHiddenStateForControlsByNode(c);
            if (r) return;
            a((n) => (se(n, m) ? n : m));
          } catch (l) {
            if (r) return;
            (ie(l), a((c) => (se(c, ae) ? c : ae)));
          }
        })(),
        () => {
          r = !0;
        }
      );
    }),
    o
  );
}
function jn(e, t, o, a, r) {
  return Ie(e.hidden) ? e.hidden && !a : bt(t, o, r);
}
export {
  Ce as a,
  ao as b,
  fo as c,
  zt as d,
  Mo as e,
  Ko as f,
  Hr as g,
  an as h,
  Pn as i,
  Mn as j,
  Fn as k,
  jn as l,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-5OKVGVZG.mjs.map
