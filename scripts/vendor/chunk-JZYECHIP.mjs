import { a as E } from "./chunk-LSLC6PWZ.mjs";
import { s as S } from "./chunk-7TIAP3O4.mjs";
import { b as a, f as O, g as p, p as C } from "./chunk-ARJ7WQTJ.mjs";
import { b as l } from "./chunk-4JY5UMT2.mjs";
var x = "CanvasEventTarget";
var h = {
  demoAnalytics: "off",
  disableAIAgentMessageRedaction: "off",
  disableLazyModuleLoading: "off",
  disablePartialDocumentLoading: "off",
  editableLegacyProjects: "off",
  moduleTools: "off",
  openPrimaryForBuiltInModules: "on",
  sandboxExportDebugging: "off",
  sandboxNodeDebugging: "off",
  showAdditionalAutosaves: "off",
  showDOMLayoutDebuggingPanel: "off",
  showImportMap: "off",
  showDebugBar: "off",
  showHiddenAIIntegrations: "off",
  showStatusBar: "on",
  simulateMcpEmbeddedEditor: "off",
  suppressDocumentLoading: "off",
  suppressUIMount: "off",
  userIsViewer: "off",
};
function N() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for("Symbol.dispose"),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
var d = !1,
  u = class {
    activeConfig;
    activeOverrides = [];
    initialConfig;
    listeners = new Map();
    assertOnUse;
    updated;
    #e;
    constructor(e, { assertIfUsedBeforeUpdate: n = !1 } = {}) {
      ((this.initialConfig = L(e)),
        (this.activeConfig = { ...this.initialConfig }),
        (this.assertOnUse = !1),
        (this.updated = new Promise((o) => {
          this.#e = o;
        })));
    }
    addListener(e, n) {
      let o = this.listeners.get(e);
      (o || ((o = new Set()), this.listeners.set(e, o)), o.add(n));
    }
    get(e) {
      this.assertOnUse &&
        l(d, () => `Tried to read state of ${e} before update, await on .updated first`);
      for (let n = this.activeOverrides.length - 1; n >= 0; n--) {
        let o = this.activeOverrides[n][e];
        if (a(o)) return o;
      }
      return this.activeConfig[e];
    }
    getInitial(e) {
      return this.initialConfig[e];
    }
    is(e, n) {
      this.assertOnUse &&
        l(d, () => `Tried to read state of ${e} before update, await on .updated first`);
      let o = this.isActiveByOverrides(e, n);
      return C(o) ? this.activeConfig[e] === n : o;
    }
    isOn(e) {
      return (
        this.assertOnUse &&
          l(d, () => `Tried to read the state of ${e} before update, await on .updated first`),
        this.is(e, "on")
      );
    }
    getVariantName(e) {
      this.assertOnUse &&
        l(d, () => `Tried to read the state of ${e} before update, await on .updated first`);
      let n = this.get(e);
      return n === "on" || n === "off" ? e : `${e}_${n}`;
    }
    async didUpdateAndIsOn(e) {
      return (await this.updated, this.isOn(e));
    }
    overrideForTest(e) {
      let n = this.assertOnUse;
      ((this.assertOnUse = !1), this.activeOverrides.push(e));
      let o = !1,
        i = Object.assign(
          () => {
            if (!o) {
              if (this.activeOverrides.pop() !== e)
                throw Error("Something went wrong with experiment overrides");
              ((o = !0), (this.assertOnUse = n));
            }
          },
          {
            [N()]() {
              i();
            },
          }
        );
      return i;
    }
    removeListener(e, n) {
      this.listeners.get(e)?.delete(n);
    }
    update(e) {
      this.assertOnUse = !1;
      for (let n in e) {
        let o = k(e[n]);
        if (!a(o) || o === this.activeConfig[n]) continue;
        this.activeConfig[n] = o;
        let i = this.listeners.get(n);
        i && i.forEach((s) => s(o, n));
      }
      this.#e && (this.#e(), (this.#e = void 0));
    }
    withOverridesForTest(e, n) {
      let o = this.overrideForTest(e);
      try {
        return (this.signalForTests(e), n());
      } finally {
        (o(), this.signalForTests(e));
      }
    }
    signalForTests(e) {
      for (let n in e) {
        let o = this.listeners.get(n);
        if (!o) continue;
        let i = this.get(n);
        o.forEach((s) => s(i, n));
      }
    }
    isActiveByOverrides(e, n) {
      for (let o = this.activeOverrides.length - 1; o >= 0; o--) {
        let i = this.activeOverrides[o];
        if (e in i) return i[e] === n;
      }
    }
    serialize() {
      let e = {};
      for (let n in this.activeConfig) e[n] = this.get(n);
      return e;
    }
    diffFromInitial() {
      let e = {};
      for (let n in this.initialConfig) {
        let o = this.get(n);
        this.initialConfig[n] !== o && (e[n] = o);
      }
      return e;
    }
  };
function k(t) {
  return typeof t == "boolean" ? (t ? "on" : "off") : t;
}
function L(t) {
  let e = {};
  for (let n in t) e[n] = k(t[n]);
  return e;
}
function Q(t, e) {
  d = !0;
  try {
    return t.get(e);
  } finally {
    d = !1;
  }
}
var P = Object.fromEntries(Object.keys(h).map((t) => [t, "off"])),
  g = new u(P);
g.update(B());
function B() {
  if (globalThis?.framerUser?.isFramerEmployee !== !0) return {};
  let e = { ...h };
  try {
    let n = JSON.parse(localStorage.employeesOnlySettings || "{}");
    Object.assign(e, n);
  } catch {}
  return e;
}
var m = { mobile: 480, tabletSmall: 640, tabletMedium: 750, tabletBig: 1100 };
var ie = m.tabletSmall,
  se = m.mobile,
  D = m.tabletMedium,
  re = 900;
var f = typeof window < "u" && window.self !== window.top && !S();
function M() {
  return f || g.isOn("simulateMcpEmbeddedEditor");
}
function ge() {
  return (
    M() &&
    typeof window < "u" &&
    new URLSearchParams(window.location.search).get("mcpView") === "preview"
  );
}
function H() {
  if (!f) return;
  let t = new URLSearchParams(window.location.search).get("claimWidgetOrigin");
  if (t)
    try {
      let e = new URL(t);
      if (
        e.origin === t &&
        (e.protocol === "https:" || (e.protocol === "http:" && e.hostname === "localhost"))
      )
        return t;
    } catch {
      return;
    }
}
var y = H(),
  F = 25e3,
  w = new Set();
function me() {
  for (let t of w) t();
}
function ye(t, e) {
  (w.add(t), e.addEventListener("abort", () => w.delete(t), { once: !0 }));
}
function be(t, e) {
  y &&
    (window.addEventListener(
      "message",
      ({ data: n, origin: o, source: i }) => {
        i !== window.parent ||
          o !== y ||
          !p(n) ||
          n.apiVersion !== 1 ||
          (n.type === "guestClaimAvailable" && t());
      },
      { signal: e }
    ),
    window.parent.postMessage({ apiVersion: 1, type: "getGuestClaimAvailability" }, y));
}
async function he() {
  let t = y;
  if (!t) return;
  let e = AbortSignal.timeout(F),
    n = crypto.randomUUID();
  return new Promise((o) => {
    let i = new AbortController();
    (window.addEventListener(
      "message",
      (s) => {
        let { data: r, source: I } = s;
        if (
          I !== window.parent ||
          s.origin !== t ||
          !p(r) ||
          r.apiVersion !== 1 ||
          r.type !== "guestClaimTokenResult" ||
          r.requestId !== n
        )
          return;
        i.abort();
        let b = r.guestClaimToken;
        o(a(b) && /^[\w-]{43}$/u.test(b) ? b : void 0);
      },
      { signal: i.signal }
    ),
      e.addEventListener(
        "abort",
        () => {
          (i.abort(), o(void 0));
        },
        { signal: i.signal }
      ),
      window.parent.postMessage({ apiVersion: 1, type: "getGuestClaimToken", requestId: n }, t));
  });
}
typeof window < "u" &&
  window.self === window.top &&
  g.addListener("simulateMcpEmbeddedEditor", () => window.location.reload());
function A(t) {
  return O(t) && t >= 0;
}
function V(t) {
  return t === "inline" || t === "pip";
}
function we(t, e) {
  return M() && (V(t) || e <= D);
}
function W(t) {
  return t === "inline" || t === "pip" || t === "fullscreen";
}
function Me(t, e) {
  if (!M() || (t.target instanceof Element && t.target.closest(`#${x}`))) return !1;
  let { menu: n } = e;
  return !(n && n.startTime >= t.timeStamp);
}
function ve() {
  c({ type: "goToDashboard" });
}
function Se() {
  return c({ type: "signedOut" });
}
function c(t) {
  return f ? (window.parent.postMessage({ apiVersion: 1, ...t }, "*"), !0) : !1;
}
var q = {
  getDisplayMode: { type: "displayMode", read: ({ displayMode: t }) => (W(t) ? t : void 0) },
  getSafeAreaInsets: {
    type: "safeAreaInsets",
    read: ({ safeAreaInsets: t }) => {
      if (!p(t)) return;
      let { top: e, bottom: n } = t;
      if (A(e) && A(n)) return { top: e, bottom: n };
    },
  },
  getDashboard: { type: "dashboard", read: () => !0 },
};
function v(t, e, n) {
  if (!f) return;
  let o = q[t];
  (window.addEventListener(
    "message",
    ({ source: i, data: s }) => {
      if (i !== window.parent || !p(s) || s.apiVersion !== 1 || s.type !== o.type) return;
      let r = o.read(s);
      r !== void 0 && e(r);
    },
    { signal: n }
  ),
    c({ type: t }));
}
function Oe(t, e) {
  v("getDisplayMode", t, e);
}
function Ce(t, e) {
  v("getSafeAreaInsets", t, e);
}
function Ee(t, e) {
  v("getDashboard", t, e);
}
function T(t) {
  return j(t) && c({ type: "openLink", url: t });
}
function j(t) {
  try {
    let { protocol: e } = new URL(t);
    return e === "https:" || e === "http:";
  } catch {
    return !1;
  }
}
var U = !1;
function xe() {
  if (!f || U) return;
  U = !0;
  let t = window.open;
  ((window.open = (e, n, o) =>
    !(n === "_self" || n === "_parent" || n === "_top") && T(String(e))
      ? null
      : t.call(window, e, n, o)),
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || !(e.target instanceof Element)) return;
      let n = e.target.closest('a[target="_blank"]');
      n && T(n.href) && e.preventDefault();
    }));
}
function Ne(t, e, n) {
  f &&
    (window.addEventListener(
      "message",
      ({ source: o, data: i }) => {
        o !== window.parent ||
          !p(i) ||
          i.apiVersion !== 1 ||
          i.type !== "switchBranch" ||
          !a(i.branchId) ||
          t(i.branchId || E);
      },
      { signal: e }
    ),
    c({ type: "getAgentState", ...(n && { sendGuestOpener: n }) }));
}
export {
  N as a,
  u as b,
  Q as c,
  x as d,
  m as e,
  ie as f,
  se as g,
  re as h,
  h as i,
  g as j,
  M as k,
  ge as l,
  F as m,
  me as n,
  ye as o,
  be as p,
  he as q,
  V as r,
  we as s,
  Me as t,
  ve as u,
  Se as v,
  Oe as w,
  Ce as x,
  Ee as y,
  T as z,
  xe as A,
  Ne as B,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-JZYECHIP.mjs.map
