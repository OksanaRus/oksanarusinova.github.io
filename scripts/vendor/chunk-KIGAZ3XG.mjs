import { b as K, c as Ee } from "./chunk-U5PC2SJ4.mjs";
import { a as Ie } from "./chunk-HOG2UN6V.mjs";
import { Yj as Ke } from "./chunk-4PJ76OJM.mjs";
import { Wd as he, Wk as D, ae as we, km as ke } from "./chunk-BCFF2FHF.mjs";
import { j as be } from "./chunk-JXSHCXNA.mjs";
import { i as x } from "./chunk-SAYJ2K6I.mjs";
import { b as Se } from "./chunk-UF2F6AK6.mjs";
import { b as Te } from "./chunk-WRBBN7SY.mjs";
import { a as S } from "./chunk-2FCXHKEL.mjs";
import { a as Ne } from "./chunk-SWYZG2NI.mjs";
import { b as p, c as Pe } from "./chunk-4JY5UMT2.mjs";
import { e as w } from "./chunk-WLHSDIGQ.mjs";
var I = w(Ne(), 1);
function Ve(g) {
  let C = Se();
  return Ie(() => he(C.tree, g ?? void 0), [C, g], "Tree");
}
var De = w(S(), 1);
function xe({ control: g, controlProp: C, ...r }) {
  let { EnumControlPropRow: o } = K(),
    R = Ve(g);
  if (!o || !R) return null;
  let { value: P } = C,
    m = Te(P) || we(P) ? P : Ke(R, C);
  return (0, De.jsx)(o, {
    ...r,
    control: R,
    controlProp: { ...C, value: m },
    sharedEnumIdentifier: be(g.moduleIdentifier) ? g.moduleIdentifier : void 0,
  });
}
var t = w(S(), 1),
  to = I.default.memo(function g({
    nodeIds: C,
    controlKey: r,
    control: o,
    controlPath: R = r,
    getControlPropPaths: P,
    onChange: m,
    onImageUpload: He,
    onContextMenu: d,
    controlProp: e,
    controlSourceIdentifier: k,
    controlSourceControlKey: H,
    sortable: f,
    supportsVariables: y,
    supportsComputedValues: c,
    supportsFetchDataValues: T = c,
    displayInPopover: E,
    icons: B,
    controlKeyIsTraitTypeKey: N,
    traitTypeKeys: V,
    popoutId: b,
    hiddenControlsByNodeId: F,
    scopeType: h,
    deleteEnabled: a,
    deleteTitle: i,
    onDelete: s,
  }) {
    let n, L;
    o.description && (L = (0, t.jsx)(Ee, { description: o.description }));
    let l = I.default.useMemo(() => {
        if (V) return V;
        if (N) return [ke(r)];
      }, [r, N, V]),
      u = I.default.useCallback(
        (Re, Be) => {
          m(Be, () => Re, C);
        },
        [C, m]
      ),
      {
        ArrayControlPropRow: v,
        BooleanControlPropRow: A,
        BorderControlPropRow: M,
        BorderRadiusControlPropRow: O,
        BoxShadowControlPropRow: j,
        CanvasPageInstanceRow: G,
        CollectionReferenceControlPropRow: J,
        ColorArrayControlPropRow: U,
        ColorControlPropRow: X,
        LocationControlPropRow: q,
        CursorControlPropRow: z,
        CustomCursorControlPropRow: Q,
        DateControlPropRow: W,
        DimensionControlPropRow: Y,
        EnumControlPropRow: Z,
        FileControlPropRow: _,
        FontControlPropRow: $,
        FusedNumberControlPropRow: ee,
        GapControlPropRow: oe,
        ImageControlPropRow: re,
        LinkControlPropRow: te,
        LinkRelValuesControlPropRow: ne,
        MultiCollectionReferenceControlPropRow: ae,
        MotionValueControlPropRow: ie,
        NumberControlPropRow: se,
        ObjectControlPropRow: pe,
        PaddingControlPropRow: le,
        PageScopeControlPropRow: Ce,
        RichTextControlPropRow: ye,
        ScrollSectionRefControlPropRow: de,
        SlotControlPropRow: ue,
        StringControlPropRow: me,
        TrackingIdControlPropRow: fe,
        TransitionControlPropRow: ce,
        VectorSetItemControlPropRow: ge,
      } = K();
    switch (o.type) {
      case "boolean":
        if ((p(e.type === "boolean"), !A)) return;
        n = (0, t.jsx)(A, {
          nodeIds: C,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          supportsFetchDataValues: T,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "motionvalue":
        if ((p(e.type === "motionvalue"), !ie)) return;
        n = (0, t.jsx)(ie, {
          supportsVariables: y,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "number":
        if ((p(e.type === "number"), !se)) return;
        n = (0, t.jsx)(se, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          nodeIds: C,
          supportsFetchDataValues: T,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "dimension":
        if ((p(e.type === "dimension"), !Y)) return;
        n = (0, t.jsx)(Y, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
          supportsVariables: y,
        });
        break;
      case "string":
        if ((p(e.type === "string"), !me)) return;
        n = (0, t.jsx)(me, {
          nodeIds: C,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsFetchDataValues: T,
          supportsComputedValues: c,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "trackingid":
        if ((p(e.type === "trackingid"), !fe)) return;
        n = (0, t.jsx)(fe, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "richtext":
        if ((p(e.type === "richtext"), !ye)) return;
        n = (0, t.jsx)(ye, {
          nodeIds: C,
          control: o,
          controlKey: r,
          controlProp: e,
          getControlPropPaths: P,
          onChange: m,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          scopeType: h,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "fusednumber":
        if ((p(e.type === "fusednumber"), !ee)) return;
        n = (0, t.jsx)(ee, {
          nodeIds: C,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          sortable: f,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "enum":
        if ((p(e.type === "enum"), !Z)) return;
        n = (0, t.jsx)(Z, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          icons: B,
          controlSourceIdentifier: k,
          controlSourceControlKey: H,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "sharedtype":
        (p(e.type === "enum"),
          (n = (0, t.jsx)(xe, {
            control: o,
            controlKey: r,
            controlProp: e,
            onChange: u,
            onContextMenu: d,
            sortable: f,
            icons: B,
            controlSourceIdentifier: k,
            controlSourceControlKey: H,
            traitTypeKeys: l,
            supportsVariables: y,
            supportsComputedValues: c,
            deleteEnabled: a,
            deleteTitle: i,
            onDelete: s,
          })));
        break;
      case "color":
        if ((p(e.type === "color"), !X)) return;
        n = (0, t.jsx)(X, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          displayInPopover: E,
          supportsVariables: y,
          supportsComputedValues: c,
          supportsFetchDataValues: T,
          nodeIds: C,
          popoutId: b,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "responsiveimage":
      case "image":
        if ((p(e.type === "image" || e.type === "responsiveimage"), !re)) return;
        n = (0, t.jsx)(re, {
          nodeIds: C,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          onUpload: He,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          displayInPopover: E,
          supportsFetchDataValues: T,
          supportsVariables: y,
          popoutId: b,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "file":
        if ((p(e.type === "file"), !_)) return;
        n = (0, t.jsx)(_, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          controlSourceIdentifier: k,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "slot": {
        if ((p(e.type === "slot"), C.length !== 1)) return null;
        if (k === "framer/Prototype") {
          if (!G) return;
          n = (0, t.jsx)(G, {
            nodeIds: C,
            control: o,
            controlKey: r,
            controlProp: e,
            onChange: u,
            deleteEnabled: a,
            deleteTitle: i,
            onDelete: s,
          });
        } else {
          if (!ue) return;
          n = (0, t.jsx)(ue, {
            nodeIds: C,
            control: o,
            controlKey: r,
            controlPath: R,
            controlProp: e,
            traitTypeKeys: l,
            onChange: m,
            deleteEnabled: a,
            deleteTitle: i,
            onDelete: s,
          });
        }
        break;
      }
      case "transition":
        if ((p(e.type === "transition"), !ce)) return;
        n = (0, t.jsx)(ce, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          supportsVariables: y,
          traitTypeKeys: l,
          popoutId: b,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "boxshadow":
        if ((p(e.type === "boxshadow"), !j)) return;
        n = (0, t.jsx)(j, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          onContextMenu: d,
          supportsVariables: y,
          traitTypeKeys: l,
          popoutId: b,
          nodeIds: C,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "font":
        if ((p(e.type === "font"), !$)) return;
        n = (0, t.jsx)($, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          nodeIds: C,
          traitTypeKeys: l,
          popoutId: b,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "object":
        if ((p(e.type === "object"), !pe)) return;
        n = (0, t.jsx)(pe, {
          control: o,
          controlKey: r,
          controlPath: R,
          getControlPropPaths: P,
          controlProp: e,
          onChange: m,
          nodeIds: C,
          ControlPropRow: g,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          popoutId: b,
          scopeType: h,
          hiddenControlsByNodeId: F,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "link":
        if ((p(e.type === "link"), !te)) return;
        n = (0, t.jsx)(te, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          supportsFetchDataValues: T,
          nodeIds: C,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "linkrelvalues":
        if ((p(e.type === "linkrelvalues"), !ne)) return;
        n = (0, t.jsx)(ne, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          supportsVariables: y,
          traitTypeKeys: l,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "ref":
        return;
      case "pagescope":
        if ((p(e.type === "pagescope"), !Ce)) return;
        n = (0, t.jsx)(Ce, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          traitTypeKeys: l,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "date":
        if ((p(e.type === "date"), !W)) return;
        n = (0, t.jsx)(W, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          sortable: f,
          traitTypeKeys: l,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "scrollsectionref":
        if ((p(e.type === "scrollsectionref"), !de)) return;
        n = (0, t.jsx)(de, {
          nodeIds: C,
          traitTypeKeys: l,
          controlKey: r,
          control: o,
          controlProp: e,
          onContextMenu: d,
          onChange: m,
          scopeType: h,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "customcursor":
        if ((p(e.type === "customcursor"), !Q)) return;
        n = (0, t.jsx)(Q, {
          nodeIds: C,
          traitTypeKeys: l,
          controlKey: r,
          control: o,
          controlProp: e,
          onContextMenu: d,
          onChange: m,
          scopeType: h,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "cursor":
        if ((p(e.type === "cursor"), !z)) return;
        n = (0, t.jsx)(z, {
          popoutId: r,
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "array": {
        if ((p(e.type === "array"), o.control.type === "color" && U)) {
          n = (0, t.jsx)(U, {
            nodeIds: C,
            control: o,
            scopeType: h,
            controlKey: r,
            controlPath: R,
            controlProp: e,
            traitTypeKeys: l,
            onChange: m,
            supportsVariables: y,
            deleteEnabled: a,
            deleteTitle: i,
            onDelete: s,
          });
          break;
        }
        if (!v) return;
        n = (0, t.jsx)(v, {
          nodeIds: C,
          control: o,
          scopeType: h,
          controlKey: r,
          controlPath: R,
          getControlPropPaths: P,
          controlProp: e,
          traitTypeKeys: l,
          hiddenControlsByNodeId: F,
          ControlPropRow: g,
          displayInPopover: E,
          onChange: m,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      }
      case "border": {
        if ((p(e.type === "border"), !M)) return;
        n = (0, t.jsx)(M, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: m,
          onContextMenu: d,
          nodeIds: C,
          traitTypeKeys: l,
          popoutId: r,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      }
      case "padding": {
        if ((p(e.type === "padding"), !le)) return;
        n = (0, t.jsx)(le, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      }
      case "gap":
        if ((p(e.type === "gap"), !oe)) return;
        n = (0, t.jsx)(oe, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: m,
          nodeIds: C,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "borderradius":
        if ((p(e.type === "borderradius"), !O)) return;
        n = (0, t.jsx)(O, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          supportsComputedValues: c,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "collectionreference":
        if ((p(e.type === "collectionreference"), !J)) return;
        n = (0, t.jsx)(J, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "multicollectionreference":
        if ((p(e.type === "multicollectionreference"), !ae)) return;
        n = (0, t.jsx)(ae, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          supportsComputedValues: c,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "vectorsetitem":
        if ((p(e.type === "vectorsetitem"), !ge)) return;
        n = (0, t.jsx)(ge, {
          control: o,
          controlKey: r,
          controlProp: e,
          onChange: u,
          supportsVariables: y,
          traitTypeKeys: l,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "location":
        if ((p(e.type === "location"), !q)) return;
        n = (0, t.jsx)(q, {
          controlKey: r,
          control: o,
          controlProp: e,
          onChange: u,
          onContextMenu: d,
          traitTypeKeys: l,
          supportsVariables: y,
          deleteEnabled: a,
          deleteTitle: i,
          onDelete: s,
        });
        break;
      case "eventhandler":
      case "changehandler":
        break;
      default:
        Pe(o);
    }
    return (0, t.jsxs)(t.Fragment, { children: [n, L] });
  });
function so(g, C) {
  if (!x(g) || !x(C)) return !1;
  let r = D(g),
    o = D(C);
  return r !== void 0 && o !== void 0 && r.identifier === o.identifier;
}
export { so as a, Ve as b, to as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-KIGAZ3XG.mjs.map
