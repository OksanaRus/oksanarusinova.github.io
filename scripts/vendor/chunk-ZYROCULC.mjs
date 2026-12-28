import { a as A } from "./chunk-SMHNX4RU.mjs";
import { b } from "./chunk-YS3B4HMG.mjs";
import { f as y, g as v } from "./chunk-EIH2JWGG.mjs";
import { j as T } from "./chunk-ZXPZRVKN.mjs";
import { b as w } from "./chunk-4JY5UMT2.mjs";
function V() {
  var r =
    !navigator.userAgentData &&
    /Safari\//.test(navigator.userAgent) &&
    !/Chrom(e|ium)\//.test(navigator.userAgent);
  if (!r || !indexedDB.databases) return Promise.resolve();
  var e;
  return new Promise(function (t) {
    var s = function () {
      return indexedDB.databases().finally(t);
    };
    ((e = setInterval(s, 100)), s());
  }).finally(function () {
    return clearInterval(e);
  });
}
var E = V;
function o(r) {
  return new Promise((e, t) => {
    ((r.oncomplete = r.onsuccess = () => e(r.result)), (r.onabort = r.onerror = () => t(r.error)));
  });
}
function S(r, e, t) {
  let s = indexedDB.open(r, t);
  return ((s.onupgradeneeded = () => s.result.createObjectStore(e)), o(s));
}
function _(r, e) {
  let t = E()
    .then(() => S(r, e))
    .then((s) => (s.objectStoreNames.contains(e) ? s : (s.close(), S(r, e, s.version + 1))));
  return (s, n) => t.then((a) => n(a.transaction(e, s).objectStore(e)));
}
var l;
function c() {
  return (l || (l = _("keyval-store", "keyval")), l);
}
function x(r, e = c()) {
  return e("readonly", (t) => o(t.get(r)));
}
function R(r, e, t = c()) {
  return t("readwrite", (s) => (s.put(e, r), o(s.transaction)));
}
function j(r, e = c()) {
  return e("readwrite", (t) => (r.forEach((s) => t.put(s[1], s[0])), o(t.transaction)));
}
function H(r, e = c()) {
  return e("readonly", (t) => Promise.all(r.map((s) => o(t.get(s)))));
}
function d(r, e = c()) {
  return e("readwrite", (t) => (t.delete(r), o(t.transaction)));
}
function K(r, e = c()) {
  return e("readwrite", (t) => (r.forEach((s) => t.delete(s)), o(t.transaction)));
}
function B(r, e) {
  return r(
    "readonly",
    (t) => (
      (t.openCursor().onsuccess = function () {
        this.result && (e(this.result), this.result.continue());
      }),
      o(t.transaction)
    )
  );
}
function N(r = c()) {
  let e = [];
  return B(r, (t) => e.push(t.key)).then(() => e);
}
var u = class r {
  scopes;
  constructor(e) {
    if (((this.scopes = BigInt(0)), typeof e == "string")) {
      this.scopes = BigInt(e).valueOf();
      return;
    }
    if (typeof e == "bigint") {
      this.scopes = e;
      return;
    }
    if (typeof e == "number") {
      this.addScope(e);
      return;
    }
    if (Array.isArray(e)) {
      this.addScope(...e);
      return;
    }
  }
  addScope(...e) {
    for (let t of e) {
      if (t < 0) throw new Error("Scope must be 0 or bigger.");
      this.scopes = this.scopes | BigInt(1 << t).valueOf();
    }
  }
  hasScope(e) {
    if (e < 0) throw new Error("Scope must be 0 or bigger.");
    return !!((this.scopes >> BigInt(e)) & BigInt(1));
  }
  intersection(e) {
    return new r(this.scopes & e.valueOf());
  }
  matches(e) {
    return this.intersection(e).valueOf() === this.scopes;
  }
  valueOf() {
    return this.scopes;
  }
  toString() {
    return this.scopes.toString();
  }
};
var p = new u([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
  P = new u([4, 5, 6, 7, 10, 11]);
var i = T("accessTokenRefresher"),
  C = 401,
  g = "access_token",
  m = "access_token.edit",
  O = 90 * 1e3,
  z = 30 * 1e3,
  D = 2 * 1e3,
  I = class {
    constructor(e, t) {
      this.apiBaseURL = e;
      this.options = t;
      this.url = `${e}/auth/web/access-token`;
      try {
        typeof window < "u" && window.top?.location.href;
      } catch {
        this.isEmbeddedCrossOrigin = !0;
      }
    }
    apiBaseURL;
    options;
    _accessToken;
    _accessTokenExpiry;
    _accessTokenStorageKey;
    timer = null;
    url;
    accessTokenWaitList = [];
    retryAttempt = 0;
    MaxRetryDelay = 60 * 1e3;
    BaseRetryDelay = 1e3;
    isUnauthorized = !1;
    hasStarted = !1;
    isEmbeddedCrossOrigin = !1;
    async start() {
      (w(!this.hasStarted, "Attempt to start AccessTokenRefresher more than once."),
        (this.hasStarted = !0));
      let e = this.options?.ignoreStoredToken ? void 0 : await this.loadAccessTokenFromStorage();
      if (e) {
        let { accessToken: t, expiry: s, storageKey: n } = e;
        (this.setToken(t, s, n), this.scheduleRefreshAt(k(s)));
      } else await this.refreshAccessTokenAndScheduleNextRefresh();
    }
    registerForNewToken(e) {
      (i.debug("Adding waiter for new token"), this.accessTokenWaitList.push(e));
    }
    flushWaitList() {
      let e = this.accessTokenWaitList;
      ((this.accessTokenWaitList = []),
        i.debug("Flushing waitlist, contains", e.length, "waiters"));
      for (let t of e) t(this._accessToken);
    }
    isUnauthorizedResponse(e) {
      return e.status === C;
    }
    handleServerError = (e) => {
      if (!this.isUnauthorizedResponse(e))
        throw (
          i.debug("Error response status:", e.status, "with text:", e.statusText),
          this.retryWithBackoff(),
          new A({ status: e.status, message: e.statusText })
        );
    };
    async refreshAccessTokenAndScheduleNextRefresh() {
      (i.debug("Renewing access token"), this.hasStarted || (this.hasStarted = !0));
      let e;
      try {
        e = await fetch(this.url, { credentials: "include" });
      } catch {
        (i.error("Connection error, retrying\u2026"), this.retryWithBackoff());
        return;
      }
      if (!e.ok) {
        (this.handleServerError(e),
          this.isUnauthorizedResponse(e) &&
            (i.debug("Turning on unauthorized mode"),
            (this.isUnauthorized = !0),
            this.flushWaitList(),
            this.options?.onUnauthorized?.(this)));
        return;
      }
      (i.debug("Received access token"), (this.retryAttempt = 0));
      let t = await e.json(),
        { accessToken: s } = t,
        n = b(s),
        a = new u(n.scopes);
      if (!this.isEmbeddedCrossOrigin && !this.isValidAccessToken(n.scope, a)) {
        (await this.discardAccessToken(),
          i.reportError(
            `Received access token has insufficient scopes. Wanted: ${p.valueOf()}, got: ${a.valueOf()}`,
            void 0,
            void 0,
            !0
          ),
          this.options?.onInsufficientScopes?.(this),
          this.retryWithBackoff());
        return;
      }
      let h;
      if (
        (t.expiresInSeconds
          ? ((h = Date.now() + t.expiresInSeconds * 1e3),
            i.debug("Received expiry seconds:", t.expiresInSeconds))
          : (h = t.expiresAt),
        !s)
      ) {
        (i.error("Unable to authenticate client"), this.retryWithBackoff());
        return;
      }
      let f = new Date(h);
      if (Number.isNaN(f.getTime())) {
        (i.error("Access Token expiry date is invalid"), this.retryWithBackoff());
        return;
      }
      (this.setToken(s, f, this.isEmbeddedCrossOrigin ? m : g), this.scheduleRefreshAt(k(f)));
    }
    setToken(e, t, s) {
      (i.debug("Setting acccess token"),
        (this._accessToken = e),
        (this._accessTokenExpiry = t),
        (this._accessTokenStorageKey = s),
        this.flushWaitList(),
        this.saveAccessTokenInStorage(s, { accessToken: e, expiresAt: t.toISOString() }));
    }
    clearRefreshTimer() {
      this.timer &&
        (i.debug("Clearing refresh timer"), clearTimeout(this.timer), (this.timer = null));
    }
    retryWithBackoff() {
      (this.clearRefreshTimer(), (this.retryAttempt += 1));
      let e = Math.floor(
        Math.random() * Math.min(this.MaxRetryDelay, this.BaseRetryDelay * 2 ** this.retryAttempt)
      );
      (i.debug("Retrying after", e), this.scheduleRefreshAfter(e));
    }
    scheduleRefreshAfter(e) {
      (this.clearRefreshTimer(),
        (this.timer = setTimeout(() => this.refreshAccessTokenAndScheduleNextRefresh(), e)));
    }
    scheduleRefreshAt(e) {
      let t = e.getTime() - new Date().getTime();
      if (t <= 0) throw new Error("Refresh time is not valid");
      this.scheduleRefreshAfter(t);
    }
    async saveAccessTokenInStorage(e, t) {
      try {
        await R(e, t);
      } catch (s) {
        i.debug("Error in storing access token", s);
      }
    }
    async loadAccessTokenFromStorage() {
      let e = this.isEmbeddedCrossOrigin ? m : g;
      try {
        let t = await M(e);
        if (!t) return null;
        let { accessToken: s, expiresAt: n } = t,
          a = new Date(n);
        return new Date() >= k(a) ? null : { accessToken: s, expiry: a, storageKey: e };
      } catch (t) {
        return (i.reportError(t, { storageKey: e }), null);
      }
    }
    hasAccessTokenExpired() {
      return this._accessTokenExpiry
        ? new Date().getTime() >= this._accessTokenExpiry.getTime() - z
        : !1;
    }
    isAccessTokenValid() {
      return this._accessToken && !this.isUnauthorized && !this.hasAccessTokenExpired();
    }
    async getAccessToken() {
      if (this.isUnauthorized) return Promise.resolve(void 0);
      if (this.isAccessTokenValid()) return Promise.resolve(this._accessToken);
      let e = new Promise((t) => this.registerForNewToken(t));
      return (
        this.hasAccessTokenExpired() && (await this.discardAccessToken(!0)),
        this.hasStarted || (await this.start()),
        e
      );
    }
    async getAuthorizationHeaderValue() {
      let e = await this.getAccessToken();
      if (e) return `Bearer ${e}`;
    }
    async stopAuthentication() {
      try {
        (await this.discardAccessToken(!1), (this.hasStarted = !1), await d(g), await d(m));
      } catch {}
    }
    async discardAccessToken(e = !1) {
      try {
        (i.debug("Discarding access token with renewal", e),
          this.clearRefreshTimer(),
          (this._accessToken = void 0),
          (this._accessTokenExpiry = void 0),
          this._accessTokenStorageKey && (await d(this._accessTokenStorageKey)),
          (this._accessTokenStorageKey = void 0),
          e && !this.isUnauthorized && this.scheduleRefreshAfter(0));
      } catch {}
    }
    async withAuthorizationHeader(e) {
      let t = await this.getAuthorizationHeaderValue();
      t && ((e.headers = new Headers(e.headers)), e.headers.set("authorization", t));
      let s = v(this.apiBaseURL);
      return (s && ((e.headers = new Headers(e.headers)), e.headers.set(y, s)), e);
    }
    isValidAccessToken(e, t) {
      return e === "public-api" ? P.matches(t) : p.matches(t);
    }
  };
function k(r) {
  return new Date(r.getTime() - O);
}
function M(r) {
  return new Promise((e, t) => {
    let s = setTimeout(() => {
      t(new Error(`Timed out reading access token from IndexedDB after ${D}ms`));
    }, D);
    x(r)
      .then(e, t)
      .finally(() => clearTimeout(s));
  });
}
export { o as a, _ as b, x as c, R as d, j as e, H as f, K as g, N as h, I as i };
//# sourceMappingURL=https://app.framerstatic.com/chunk-ZYROCULC.mjs.map
