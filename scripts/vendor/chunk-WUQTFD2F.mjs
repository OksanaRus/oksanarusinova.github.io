import { r as _ } from "./chunk-UZS3JYJM.mjs";
import { g as R } from "./chunk-PRAQNHGP.mjs";
import { a, d as m } from "./chunk-SAYJ2K6I.mjs";
import { a as h } from "./chunk-2FCXHKEL.mjs";
import { a as D } from "./chunk-SWYZG2NI.mjs";
import { j as g } from "./chunk-ZXPZRVKN.mjs";
import { e as u } from "./chunk-WLHSDIGQ.mjs";
var x = u(D()),
  F = g("TimeBudget"),
  d = class extends Error {},
  o = class {
    constructor(e, { throws: n = !0 } = {}) {
      this.name = e;
      (this.#n.set("default", 1 / 0), (this.#i = n));
    }
    name;
    #e = 1 / 0;
    #t = 1 / 0;
    #n = new Map();
    #i;
    updateCurrent() {
      let e = this.#n.values();
      this.#e = Math.max(...e);
    }
    get current() {
      return this.#e;
    }
    setDefault(e) {
      this.addScope("default", e);
    }
    addScope(e, n) {
      let r = this.#e;
      (this.#n.set(e, n), (r < n || r === 1 / 0) && (this.updateCurrent(), this.resetDeadline()));
    }
    removeScope(e) {
      (this.#n.delete(e), this.updateCurrent());
    }
    extendDeadlineBy(e) {
      this.#t += e;
    }
    resetDeadline() {
      this.#t = Date.now() + this.#e;
    }
    checkDeadline() {
      let e = Date.now();
      if (e > this.#t) {
        let n = `${this.name} exceeded time limit of ${this.#e}ms by ${e - this.#t}ms.`;
        if (this.#i) throw new d(n);
        F.warn(n);
      }
    }
  },
  i = new o("Frame", { throws: !1 }),
  s = new o("Component"),
  M = { frame: i, component: s },
  l = 200,
  p = l,
  c = !0,
  f = !1;
function T() {
  i.extendDeadlineBy(i.current / 2);
}
function w() {
  c &&
    ((c = !1),
    i.resetDeadline(),
    setTimeout(() => {
      c = !0;
    }, 0));
}
function k() {
  (w(), (p = l), s.resetDeadline());
}
function C() {
  --p < 0 && S();
}
function S() {
  (w(), (p = l), f && s.checkDeadline(), i.checkDeadline());
}
function B(t = 5e3, e = 5e3) {
  (i.setDefault(t), s.setDefault(e), b());
}
function b() {
  ((window.__checkBudget__ = C),
    (window.__checkComponentBudget__ = k),
    (window.__checkFileBudget__ = T));
}
function P() {
  (b(),
    (f = !0),
    (0, x.useLayoutEffect)(() => {
      f = !1;
    }));
}
var q;
function y(t) {
  q = t;
}
var z;
function v(t) {
  z = t;
}
var I = {
  addActionControls: R,
  assetResolver: () => {
    a(
      "Using default assetResolver from runtime. Override by providing an assetResolver to initializeRuntime()"
    );
  },
  queueMeasureRequest: () => {
    a(
      "Using default queueMeasureRequest from runtime. Override by providing queueMeasureRequest to initializeRuntime()"
    );
  },
  RenderPlaceholder: _,
};
function G({ executionTimeBudgets: t, experiments: e, projectFeatures: n, ...r } = {}) {
  if (typeof m != "function") {
    console.warn("Trying to initializeRuntime without _injectRuntime function from Framer Library");
    return;
  }
  (B(t?.frame, t?.component), e && y(e), n && v(n), m({ ...I, ...r }));
}
var O = u(h(), 1);
function J({ children: t, customProperties: e }) {
  return (0, O.jsx)("div", { style: e, children: t });
}
export { d as a, M as b, P as c, G as d, J as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-WUQTFD2F.mjs.map
