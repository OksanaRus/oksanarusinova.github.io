import { i as T } from "./chunk-ZYROCULC.mjs";
import { b as S } from "./chunk-YNHWLD4L.mjs";
import { a as O } from "./chunk-HZLWYBUG.mjs";
import { k as A, v as P } from "./chunk-JZYECHIP.mjs";
import { a as Q } from "./chunk-SWYZG2NI.mjs";
import { a as E } from "./chunk-EQBCTBZ3.mjs";
import { b as M, j as b } from "./chunk-ZXPZRVKN.mjs";
import { a as u } from "./chunk-GLASEPUO.mjs";
import { c as y, e as C } from "./chunk-WLHSDIGQ.mjs";
var N = y((l) => {
  "use strict";
  Object.defineProperty(l, "__esModule", { value: !0 });
  l.regionAPIs = void 0;
  l.regionAPIs = new Map([
    ["us", "https://api-iam.intercom.io"],
    ["eu", "https://api-iam.eu.intercom.io"],
    ["ap", "https://api-iam.au.intercom.io"],
  ]);
});
var q = y((c) => {
  "use strict";
  var G =
    (c && c.__awaiter) ||
    function (e, o, i, r) {
      function a(f) {
        return f instanceof i
          ? f
          : new i(function (m) {
              m(f);
            });
      }
      return new (i || (i = Promise))(function (f, m) {
        function D(d) {
          try {
            w(r.next(d));
          } catch (v) {
            m(v);
          }
        }
        function z(d) {
          try {
            w(r.throw(d));
          } catch (v) {
            m(v);
          }
        }
        function w(d) {
          d.done ? f(d.value) : a(d.value).then(D, z);
        }
        w((r = r.apply(e, o || [])).next());
      });
    };
  Object.defineProperty(c, "__esModule", { value: !0 });
  c.ref = c.init = void 0;
  var U = "_intercom_npm_loader",
    p = function () {
      p.loaderQueue(arguments);
    };
  p.q = [];
  p.loaderQueue = function (e) {
    p.q.push(e);
  };
  var h = function () {
      var e,
        o,
        i = document;
      if (!i.getElementById(U)) {
        var r = i.createElement("script");
        ((r.type = "text/javascript"),
          (r.async = !0),
          (r.id = U),
          (r.src =
            "https://widget.intercom.io/widget/" +
            ((e = window.intercomSettings) === null || e === void 0 ? void 0 : e.app_id)));
        var a = i.getElementsByTagName("script")[0];
        (o = a.parentNode) === null || o === void 0 || o.insertBefore(r, a);
      }
    },
    H = () => document.readyState === "complete" || document.readyState === "interactive",
    J = () =>
      G(void 0, void 0, void 0, function* () {
        var e = window,
          o = e.Intercom;
        (e.intercomSettings && (e.intercomSettings.installation_type = "npm-package"),
          typeof o == "function"
            ? (o("reattach_activator"), o("update", e.intercomSettings))
            : ((e.Intercom = p),
              H()
                ? h()
                : (document.addEventListener("readystatechange", function () {
                    H() && h();
                  }),
                  e.attachEvent ? e.attachEvent("onload", h) : e.addEventListener("load", h, !1))));
      });
  c.init = J;
  c.ref = void 0;
});
var V = y((t) => {
  "use strict";
  var K =
    (t && t.__rest) ||
    function (e, o) {
      var i = {};
      for (var r in e)
        Object.prototype.hasOwnProperty.call(e, r) && o.indexOf(r) < 0 && (i[r] = e[r]);
      if (e != null && typeof Object.getOwnPropertySymbols == "function")
        for (var a = 0, r = Object.getOwnPropertySymbols(e); a < r.length; a++)
          o.indexOf(r[a]) < 0 &&
            Object.prototype.propertyIsEnumerable.call(e, r[a]) &&
            (i[r[a]] = e[r[a]]);
      return i;
    };
  Object.defineProperty(t, "__esModule", { value: !0 });
  t.onUserEmailSupplied =
    t.showConversation =
    t.showTicket =
    t.startChecklist =
    t.startSurvey =
    t.showNews =
    t.showArticle =
    t.startTour =
    t.getVisitorId =
    t.trackEvent =
    t.onUnreadCountChange =
    t.onShow =
    t.onHide =
    t.showNewMessage =
    t.showMessages =
    t.showSpace =
    t.show =
    t.hide =
    t.update =
    t.shutdown =
    t.boot =
    t.Intercom =
      void 0;
  var X = N(),
    L = q(),
    n = (e, ...o) => {
      typeof window !== void 0 && window.Intercom
        ? window.Intercom(e, ...o)
        : console.warn("Please ensure Intercom is setup and running on client-side!");
    },
    Y = (e) => {
      if (typeof e != "object") {
        console.warn("Intercom initialiser called with invalid parameters.");
        return;
      }
      let { region: o = "us" } = e,
        i = K(e, ["region"]);
      typeof window < "u" &&
        !L.ref &&
        ((window.intercomSettings = Object.assign(Object.assign({}, i), {
          api_base: X.regionAPIs.get(o),
        })),
        (0, L.init)());
    };
  t.Intercom = Y;
  t.default = t.Intercom;
  var Z = (e) => n("boot", e);
  t.boot = Z;
  var ee = () => n("shutdown");
  t.shutdown = ee;
  var te = (e) => n("update", e);
  t.update = te;
  var oe = () => n("hide");
  t.hide = oe;
  var re = () => n("show");
  t.show = re;
  var ne = (e) => n("showSpace", e);
  t.showSpace = ne;
  var ie = () => n("showMessages");
  t.showMessages = ie;
  var se = (e) => n("showNewMessage", e);
  t.showNewMessage = se;
  var ae = (e) => n("onHide", e);
  t.onHide = ae;
  var ce = (e) => n("onShow", e);
  t.onShow = ce;
  var de = (e) => n("onUnreadCountChange", e);
  t.onUnreadCountChange = de;
  var ue = (...e) => n("trackEvent", ...e);
  t.trackEvent = ue;
  var fe = () => n("getVisitorId");
  t.getVisitorId = fe;
  var pe = (e) => n("startTour", e);
  t.startTour = pe;
  var me = (e) => n("showArticle", e);
  t.showArticle = me;
  var le = (e) => n("showNews", e);
  t.showNews = le;
  var he = (e) => n("startSurvey", e);
  t.startSurvey = he;
  var ge = (e) => n("startChecklist", e);
  t.startChecklist = ge;
  var we = (e) => n("showTicket", e);
  t.showTicket = we;
  var ve = (e) => n("showConversation", e);
  t.showConversation = ve;
  var ye = (e) => n("onUserEmailSupplied", e);
  t.onUserEmailSupplied = ye;
});
var W = C(Q(), 1);
function $() {
  let e = E(window)?.channel;
  return e ? `/serviceWorker.${e}.js` : "/serviceWorker.js";
}
async function F() {
  "serviceWorker" in navigator &&
    (await navigator.serviceWorker.register($()),
    await x({ type: "refreshApiServer", payload: { api: u().api } }));
}
async function j() {
  (x({ type: "signOut" }),
    navigator.serviceWorker.getRegistrations().then((e) => {
      for (let o of e) o.unregister();
    }));
}
async function x(e) {
  "serviceWorker" in navigator && (await navigator.serviceWorker.ready).active?.postMessage(e);
}
function Me() {
  W.default.useEffect(() => {
    F().catch((e) => {
      b("app:info").warn("Unable to register the service worker", e);
    });
  }, []);
}
var I = S();
function Oe() {
  return ((I ??= S()), I);
}
function R() {
  I = null;
}
var s = C(V(), 1),
  Se = O.isProduction ? "gmqktfjv" : "iic8t2tp",
  B = !1,
  g = !1,
  xe = (e, o) => {
    let i = Ie(e);
    (B
      ? !g || o !== void 0
        ? (k(), (0, s.boot)(i))
        : (0, s.update)(i)
      : ((0, s.Intercom)(i), (B = !0)),
      (g = !0),
      o !== void 0 ? (0, s.showNewMessage)(o) : (0, s.show)());
  };
function Ie(e) {
  return {
    app_id: Se,
    hide_default_launcher: !0,
    user_id: e.userId,
    user_hash: e.userIntercomHash,
    email: e.userEmail,
  };
}
function k() {
  g && ((0, s.shutdown)(), (g = !1));
}
function _(e) {
  Promise.all([e.stopAuthentication(), j()])
    .catch(M)
    .finally(() => {
      (R(), k(), !P() && (window.location.href = `${u().api}/auth/v4/signout`));
    });
}
var Fe = new T(u().api, {
  ignoreStoredToken: A(),
  onInsufficientScopes: (e) => _(e),
  onUnauthorized: (e) => _(e),
});
export { Oe as a, $ as b, Me as c, xe as d, k as e, _ as f, Fe as g };
//# sourceMappingURL=https://app.framerstatic.com/chunk-VTYYWYOY.mjs.map
