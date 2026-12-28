import { a as h } from "./chunk-KXUCINJJ.mjs";
import { g as v } from "./chunk-VTYYWYOY.mjs";
import { a as R } from "./chunk-SMHNX4RU.mjs";
import { a as j, b as F } from "./chunk-SOHNNFFX.mjs";
import { h as V } from "./chunk-BN44CDWY.mjs";
import { f as P, g as $ } from "./chunk-EIH2JWGG.mjs";
import { j as x } from "./chunk-ZXPZRVKN.mjs";
import { j as C } from "./chunk-ARJ7WQTJ.mjs";
async function U(s, e) {
  let t = s.getReader(),
    r;
  for (; !(r = await t.read()).done;) e(r.value);
}
function D(s) {
  let e,
    t,
    r,
    n = !1;
  return function (o) {
    e === void 0 ? ((e = o), (t = 0), (r = -1)) : (e = M(e, o));
    let i = e.length,
      c = 0;
    for (; t < i;) {
      n && (e[t] === 10 && (c = ++t), (n = !1));
      let d = -1;
      for (; t < i && d === -1; ++t)
        switch (e[t]) {
          case 58:
            r === -1 && (r = t - c);
            break;
          case 13:
            n = !0;
          case 10:
            d = t;
            break;
        }
      if (d === -1) break;
      (s(e.subarray(c, d), r), (c = t), (r = -1));
    }
    c === i ? (e = void 0) : c !== 0 && ((e = e.subarray(c)), (t -= c));
  };
}
function H(s, e, t) {
  let r = B(),
    n = new TextDecoder();
  return function (o, i) {
    if (o.length === 0) (t?.(r), (r = B()));
    else if (i > 0) {
      let c = n.decode(o.subarray(0, i)),
        d = i + (o[i + 1] === 32 ? 2 : 1),
        u = n.decode(o.subarray(d));
      switch (c) {
        case "data":
          r.data = r.data
            ? r.data +
              `
` +
              u
            : u;
          break;
        case "event":
          r.event = u;
          break;
        case "id":
          s((r.id = u));
          break;
        case "retry":
          let l = parseInt(u, 10);
          isNaN(l) || e((r.retry = l));
          break;
      }
    }
  };
}
function M(s, e) {
  let t = new Uint8Array(s.length + e.length);
  return (t.set(s), t.set(e, s.length), t);
}
function B() {
  return { data: "", event: "", id: "", retry: void 0 };
}
var _ = function (s, e) {
    var t = {};
    for (var r in s)
      Object.prototype.hasOwnProperty.call(s, r) && e.indexOf(r) < 0 && (t[r] = s[r]);
    if (s != null && typeof Object.getOwnPropertySymbols == "function")
      for (var n = 0, r = Object.getOwnPropertySymbols(s); n < r.length; n++)
        e.indexOf(r[n]) < 0 &&
          Object.prototype.propertyIsEnumerable.call(s, r[n]) &&
          (t[r[n]] = s[r[n]]);
    return t;
  },
  b = "text/event-stream",
  G = 1e3,
  N = "last-event-id";
function A(s, e) {
  var {
      signal: t,
      headers: r,
      onopen: n,
      onmessage: a,
      onclose: o,
      onerror: i,
      openWhenHidden: c,
      fetch: d,
    } = e,
    u = _(e, [
      "signal",
      "headers",
      "onopen",
      "onmessage",
      "onclose",
      "onerror",
      "openWhenHidden",
      "fetch",
    ]);
  return new Promise((l, g) => {
    let f = Object.assign({}, r);
    f.accept || (f.accept = b);
    let y;
    function L() {
      (y.abort(), document.hidden || T());
    }
    c || document.addEventListener("visibilitychange", L);
    let O = G,
      E = 0;
    function S() {
      (document.removeEventListener("visibilitychange", L), window.clearTimeout(E), y.abort());
    }
    t?.addEventListener("abort", () => {
      (S(), l());
    });
    let Q = d ?? window.fetch,
      z = n ?? K;
    async function T() {
      var k;
      y = new AbortController();
      try {
        let w = await Q(s, Object.assign(Object.assign({}, u), { headers: f, signal: y.signal }));
        (await z(w),
          await U(
            w.body,
            D(
              H(
                (p) => {
                  p ? (f[N] = p) : delete f[N];
                },
                (p) => {
                  O = p;
                },
                a
              )
            )
          ),
          o?.(),
          S(),
          l());
      } catch (w) {
        if (!y.signal.aborted)
          try {
            let p = (k = i?.(w)) !== null && k !== void 0 ? k : O;
            (window.clearTimeout(E), (E = window.setTimeout(T, p)));
          } catch (p) {
            (S(), g(p));
          }
      }
    }
    T();
  });
}
function K(s) {
  let e = s.headers.get("content-type");
  if (!e?.startsWith(b)) throw new Error(`Expected content-type to be ${b}, Actual: ${e}`);
}
function W(s) {
  return new R({
    isTemporary: !0,
    message: "Connection error",
    code: -1e3,
    status: 0,
    skipSentry: !0,
    cause: s,
  });
}
var X = x("fetcher"),
  Y = (s, e) => {
    if (!e) return s;
    let t = new URL(s);
    for (let r in e) {
      let n = e[r];
      if (n !== void 0) {
        if (C(n)) {
          for (let a of n) a && t.searchParams.append(`${r}[]`, a.toString());
          continue;
        }
        t.searchParams.append(r, n.toString());
      }
    }
    return t.href;
  },
  I = (s) => {
    throw W(s);
  };
function Z(s) {
  return s instanceof DOMException && s.name === "AbortError";
}
async function q(s, e, t) {
  if (s.ok) return { status: "success", response: s };
  let r = s.statusText,
    n,
    a,
    o;
  try {
    let { error: u, ref: l, data: g } = await s.json();
    (typeof u?.message == "string" && (r = u.message),
      typeof u?.code == "number" && (n = u.code),
      typeof l == "string" && (a = l),
      typeof g == "object" && g && (o = g));
  } catch {}
  if (
    s.status === 401 &&
    (await v.discardAccessToken(!0), r.toLowerCase().includes("jwt expired") && t < 1)
  )
    return (
      X.reportError(
        new Error(
          "Sent an expired JWT to the backend. This shouldn't happen if AccessTokenRefresher works correctly."
        )
      ),
      await v.getAccessToken(),
      { status: "retry" }
    );
  let i = new R({ data: o, message: r, status: s.status, ref: a, code: n }),
    c = F(new URL(e.url, globalThis.location.href).pathname),
    d = String(s.status);
  return {
    status: "error",
    error: Object.assign(i, {
      tags: { apiMethod: e.method, apiEndpoint: c, apiStatus: d, apiMessage: j(r) },
      fingerprint: ["api-error", e.method, c, d],
    }),
  };
}
var J = class {
  constructor(e) {
    this.baseURL = e;
  }
  baseURL;
  activeRequestCount = 0;
  waitListeners = new Set();
  readonly = !1;
  debugSetReadOnly(e = !0) {
    this.readonly = e;
  }
  doWithListeners(e) {
    this.activeRequestCount++;
    try {
      return e().finally(() => {
        if ((this.activeRequestCount--, this.activeRequestCount === 0)) {
          let t = Array.from(this.waitListeners);
          this.waitListeners.clear();
          for (let r of t)
            try {
              r();
            } catch {}
        }
      });
    } catch (t) {
      this.activeRequestCount--;
      let r = t instanceof Error ? t.message : String(t);
      throw (V("application_error", { message: r, area: "fetch" }), t);
    }
  }
  fetch(e, t, r = 0) {
    return this.doWithListeners(async () => {
      let n = await this.accessTokenRefresher.withAuthorizationHeader(t || {}),
        a = await fetch(e, n).catch((i) => {
          throw Z(i) ? i : I(i);
        }),
        o = await q(a, { method: t?.method ?? "GET", url: e }, r);
      if (o.status === "error") throw o.error;
      return o.status === "retry" ? this.fetch(e, t, r + 1) : o.response;
    });
  }
  fetchStream(e, t = {}, r = 0) {
    return this.doWithListeners(async () => {
      let { headers: n, onopen: a, onerror: o, ...i } = t,
        c = await this.accessTokenRefresher.getAuthorizationHeaderValue(),
        d = c ? { ...n, authorization: c } : n,
        u = $(e),
        l = {
          ...i,
          headers: u ? { ...d, [P]: u } : d,
          onopen: async (g) => {
            let f = await q(g, { method: t.method ?? "GET", url: e }, r);
            if (f.status === "error") {
              o?.(f.error);
              return;
            }
            if (f.status === "retry") return this.fetchStream(e, t, r + 1);
            await a?.(f.response);
          },
        };
      return A(e, l).catch(I);
    });
  }
  wait(e) {
    if (this.activeRequestCount === 0) {
      e();
      return;
    }
    this.waitListeners.add(e);
  }
  async getRaw(e, t, r) {
    return await this.fetch(Y(`${this.baseURL}${e}`, t), {
      credentials: "include",
      redirect: "error",
      signal: r,
    });
  }
  async get(e, t, r) {
    let n = await this.getRaw(e, t, r);
    return m(n) ? n.json() : n.text();
  }
  async postRaw(e, t, r, n) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let o = typeof t < "u" && r ? { "Content-Type": r, ...h } : h;
    return await this.fetch(`${this.baseURL}${e}`, {
      method: "POST",
      credentials: "include",
      redirect: "error",
      headers: o,
      body: t,
      signal: n,
    });
  }
  async post(e, t, r) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let n = await this.postRaw(e, JSON.stringify(t), "application/json", r);
    return m(n) ? n.json() : n.text();
  }
  postStream(e, t, r) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let n = typeof r < "u",
      a = n ? { "Content-Type": "application/json", ...h } : h;
    return this.fetchStream(`${this.baseURL}${e}`, {
      ...t,
      method: "POST",
      credentials: "include",
      headers: a,
      body: n ? JSON.stringify(r) : null,
    });
  }
  async putRaw(e, t, r, n) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let o = typeof t < "u" && r ? { "Content-Type": r, ...h } : h;
    return await this.fetch(`${this.baseURL}${e}`, {
      method: "PUT",
      credentials: "include",
      headers: o,
      body: t,
      signal: n,
    });
  }
  async put(e, t, r) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let n = await this.putRaw(e, JSON.stringify(t), "application/json", r);
    return m(n) ? n.json() : n.text();
  }
  async patchRaw(e, t, r, n) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let o = typeof t < "u" && r ? { "Content-Type": r, ...h } : h;
    return await this.fetch(`${this.baseURL}${e}`, {
      method: "PATCH",
      credentials: "include",
      headers: o,
      body: t,
      signal: n,
    });
  }
  async patch(e, t, r) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let n = await this.patchRaw(e, JSON.stringify(t), "application/json", r);
    return m(n) ? n.json() : n.text();
  }
  async deleteRaw(e, t, r, n) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let o = typeof t < "u" && r ? { "Content-Type": r, ...h } : h;
    return await this.fetch(`${this.baseURL}${e}`, {
      method: "DELETE",
      credentials: "include",
      redirect: "error",
      body: t,
      headers: o,
      signal: n,
    });
  }
  async delete(e, t, r) {
    if (this.readonly) throw Error("apiFetcher is set to readonly");
    let n = await this.deleteRaw(e, JSON.stringify(t), "application/json", r);
    return m(n) ? n.json() : n.text();
  }
  get accessTokenRefresher() {
    return v;
  }
};
function m(s) {
  return s.headers.get("Content-Type")?.toLowerCase().startsWith("application/json") ?? !1;
}
export { W as a, Z as b, J as c, m as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-57VGEEAA.mjs.map
