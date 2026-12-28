import { d as H, n as z } from "./chunk-C5LVI4MI.mjs";
import { qa as j } from "./chunk-JCBBBOI6.mjs";
import { a as G } from "./chunk-LI57YLCR.mjs";
import { o as $ } from "./chunk-4SL6N6RU.mjs";
import { Oh as B, Rc as v, Tc as W, Uc as E } from "./chunk-RCNYBJAV.mjs";
import { Tc as O } from "./chunk-FJMPHGH3.mjs";
import { T as A, Tk as F, xk as L } from "./chunk-PRAQNHGP.mjs";
import { Nf as M, bl as U, si as b, sm as R } from "./chunk-4PJ76OJM.mjs";
import { fb as N, l as x, lc as k } from "./chunk-BCFF2FHF.mjs";
import { g as h, i as V } from "./chunk-JXSHCXNA.mjs";
import { d as u } from "./chunk-ZURJI63S.mjs";
import { g as w } from "./chunk-353CJT4I.mjs";
import { b as T, j as S } from "./chunk-ZXPZRVKN.mjs";
import { b as C } from "./chunk-4JY5UMT2.mjs";
function I({
  engine: e,
  module: a,
  identifier: c,
  position: i,
  centerInParent: n,
  insertAsGroundNode: t,
  update: m,
  parentId: s,
}) {
  let o = {
      width: M(a.metadata.intrinsicWidth, !0) ?? 200,
      height: M(a.metadata.intrinsicHeight, !0) ?? 200,
    },
    r = new F({
      codeComponentIdentifier: c,
      slotsAreChildNodes: w.isOn("componentSlotsAreChildNodes"),
      ...o,
    });
  if (s !== void 0) {
    let f = e.tree.getNode(s);
    (C(f, () => `Parent node not found: ${s}`),
      C(
        O(e.tree, f, r, e.stores.scopeStore.active.id, e.componentLoader),
        () => `Parent does not accept children: ${s}`
      ));
  }
  m && m(r);
  let g = i;
  if (n && !t && !s) {
    let f = H(r, e),
      y = f ? x.center(A(e.tree, f)) : null,
      d = e.stores.canvasStore.getCanvasVisibleRectTakingOverlaysIntoAccount();
    y && x.containsPoint(d, y) && (g = y);
  }
  return (
    z({
      engine: e,
      component: r,
      canvasPoint: g,
      source: "context_menu",
      insertAsGroundNode: s ? !1 : t,
      parentId: s,
    }),
    r
  );
}
var _ = S("clipboard:modules");
async function Se(e, a, c) {
  if (!a || !b(a)) return !1;
  let i = "insert-external-component";
  try {
    (await J({ engine: e, moduleURL: a, position: c, centerInParent: !0, toastKey: i }),
      u({ type: "remove", key: i }));
  } catch (n) {
    if (n instanceof E) return (u({ type: "remove", key: i }), j(n.missingAccess), !0);
    (console.error("Failed to insert external component", n),
      u({
        type: "add",
        variant: "error",
        key: i,
        primaryText: "Failed to insert",
        secondaryText: "external component.",
      }));
  }
  return !0;
}
function P(e) {
  switch (e) {
    case "screen":
      return "web page.";
    case "vector":
      return "vector set.";
    default:
      return "external component.";
  }
}
function q(e, a, c, i, n) {
  let { stores: t } = e;
  if (a === "screen") return v(t, { scope: "page" }) ? void 0 : "addPages";
  if (!v(t, { node: t.scopeStore.activeId })) return "scope";
  if (n !== void 0) {
    let m = e.tree.getScopeNodeFor(e.tree.getNode(n))?.id ?? n;
    if (!v(t, { node: m })) return "scope";
  }
  if (i) {
    let m = a === "codeFile" ? "code" : "components";
    return v(t, { scope: "assets", assetType: m }) ? void 0 : "assets";
  }
  if (h(c) && t.modulesStore.isComponentUpdateRefusedByGrants(c.moduleId, c.saveId))
    return "componentUpdate";
}
async function J({
  engine: e,
  moduleURL: a,
  position: c,
  centerInParent: i,
  insertAsGroundNode: n,
  toastKey: t,
  update: m,
  parentId: s,
}) {
  let {
      module: o,
      moduleIdentifier: r,
      externalIdentifier: g,
      insertUnlinked: f,
    } = await e.stores.modulesStore.lookUpModuleURL(a),
    y = q(e, o.type, r, f, s);
  if (y) throw new E(y);
  if (o.type === "screen")
    if (V(r)) {
      let d = L(r.value);
      if (!d) return;
      let l = e.tree.getNode(d);
      if (!N(l)) return;
      await e.loadScopesThenProcess([l], ([p]) => {
        p && G(e, p, p.getPrimaryVariant());
      });
    } else
      (t &&
        u({
          type: "add",
          variant: "progress",
          key: t,
          primaryText: "Inserting",
          secondaryText: P(o.type),
          duration: 1 / 0,
          showCloseButton: "never",
        }),
        await B(e, g));
  else if (f) {
    t &&
      u({
        type: "add",
        variant: "progress",
        key: t,
        primaryText: "Inserting",
        secondaryText: P(o.type),
        duration: 1 / 0,
        showCloseButton: "never",
      });
    let d = await $(e, { identifier: g, moduleType: o.type, enterIsolation: !1 });
    e.scheduler.processOrThrow(() => {
      d &&
        I({
          engine: e,
          module: o,
          identifier: d.codeComponentIdentifier,
          position: c,
          centerInParent: i,
          insertAsGroundNode: n,
          update: m,
          parentId: s,
        });
    });
  } else {
    if (
      (t &&
        u({
          type: "add",
          variant: "progress",
          key: t,
          primaryText: "Inserting",
          secondaryText: P(o.type),
          duration: 1 / 0,
          showCloseButton: "never",
        }),
      !h(r))
    ) {
      e.scheduler.processOrThrow(() => {
        I({
          engine: e,
          module: o,
          identifier: r.value,
          position: c,
          centerInParent: i,
          insertAsGroundNode: n,
          update: m,
          parentId: s,
        });
      });
      return;
    }
    let { modulesStore: d } = e.stores,
      l = r;
    if (o.type === "vector" && !W(e.stores, "vectorSet")) {
      let p = await R(e, r);
      if (!p) throw Error(`Vector set of icon not found: ${r.value}`);
      l = await d.getIconOnListedVersion(r, p);
    }
    (await d
      .addExternalModulesToProject([l], {
        onTreeUpdate: () => {
          if (
            (I({
              engine: e,
              module: o,
              identifier: l.value,
              position: c,
              centerInParent: i,
              insertAsGroundNode: n,
              update: m,
              parentId: s,
            }),
            o.type !== "vector")
          )
            return;
          let p = e.tree.getNodeWithTrait(o.id, k)?.annotation("framerVector");
          U(p) &&
            d.addOrUpdateVectorSetAndVectors({ moduleId: p.set.moduleId, saveId: "" }).catch(T);
        },
      })
      .catch(_.reportError),
      d.trackExternalComponentInsert([l.value], "paste-url"));
  }
  return o;
}
export { Se as a, J as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-FVFCSJV5.mjs.map
