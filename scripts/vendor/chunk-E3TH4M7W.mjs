import { a, c as l, e as c, f as p, i as h, j as g } from "./chunk-Q4SVV3BN.mjs";
import { a as x, c as R, h as A } from "./chunk-CM5ALJSH.mjs";
import { a as E, b as u, d as b, j as P } from "./chunk-ZXPZRVKN.mjs";
import { A as T, t as v, u as f } from "./chunk-7TIAP3O4.mjs";
var S = class {
    get log() {
      return a.log.extend("LocalChannel");
    }
    postMessage(e) {
      (this.log.trace("\u2197\uFE0E", e), this.listeners.forEach((t) => t(e)));
    }
    addMessageListener(e) {
      this.listeners.add(e);
    }
    removeMessageListener(e) {
      this.listeners.delete(e);
    }
    listeners = new Set();
  },
  H = new S();
var I = class {
    hook = void 0;
    setHook(e) {
      this.hook = e;
    }
    onNewStream;
    newStream = (e) => {
      let t = c.generateUniqueId();
      return new y(
        (r, i) => {
          this.iterators.push({ id: t, update: r, done: i });
          let o = this.onNewStream?.(e);
          if (e?.replay === "latest") {
            let s = o?.latest ?? this.latestValue;
            if (s) r(s);
            else
              throw new l.Implementation(
                'ServiceEventEmitter needs a "latest" value, but nothing has been emitted or returned by the onNewStream callback'
              );
          } else if (o)
            throw new l.Implementation(
              `ServiceEventEmitter received a "latest" value from the onNewStream callback for a stream that didn't need it`
            );
        },
        () => {
          let r = this.iterators.findIndex((i) => i.id === t);
          if (r >= 0) this.iterators.splice(r, 1);
          else
            throw new l.BadRequest(
              `ServiceEventEmitter couldn't find cancelled iterator with id: ${t}`
            );
        }
      );
    };
    iterators = [];
    latestValue;
    emit = (e) => {
      (this.hook?.(e), (this.latestValue = e));
      for (let t of this.iterators) t.update(e);
    };
    latest = () => this.latestValue;
    hasStreams = () => this.iterators.length > 0;
  },
  y = class {
    constructor(e, t) {
      this.onIteratorEnd = t;
      ((this.promises = [c.newResolvablePromise()]), e(this.update, this.update));
    }
    onIteratorEnd;
    log = a.log.extend("ServiceStreamIterator");
    hasAsyncIterator = !1;
    updatesBeforeAsyncIterator = [];
    onUpdate;
    [Symbol.asyncIterator](e) {
      if (this.hasAsyncIterator)
        throw new Error("ServiceStreamIterator.asyncIterator() may only be called once");
      return (
        (this.onUpdate = e),
        (this.hasAsyncIterator = !0),
        this.updatesBeforeAsyncIterator.forEach(this.update),
        (this.updatesBeforeAsyncIterator = []),
        this
      );
    }
    doneResult = { done: !0, value: void 0 };
    promises = [];
    returnedNextPromise;
    update = (e) => {
      let {
        hasAsyncIterator: t,
        updatesBeforeAsyncIterator: r,
        promises: i,
        returnedNextPromise: o,
      } = this;
      if (!t) {
        if (!e || e instanceof l)
          throw new l.BadRequest("ServiceStream received return or throw before being read");
        r.push(e);
        return;
      }
      let s = i[this.promises.length - 1];
      if (e && s === void 0) {
        if (!o) {
          this.log.warn("lastPromise and returnedNextPromise should never both be undefined");
          return;
        }
        s = o;
      }
      if (e === void 0) (s?.resolve(this.doneResult), o?.resolve(this.doneResult));
      else if (e instanceof l) o?.reject(e);
      else {
        if (this.onUpdate?.(e).ignore) return;
        (i.push(c.newResolvablePromise()), s?.resolve({ done: !1, value: e }));
      }
    };
    next = async () => {
      let e = this.promises.shift();
      return ((this.returnedNextPromise = e), e || this.doneResult);
    };
    return = async () => (this.update(void 0), this.onIteratorEnd?.(), this.doneResult);
    throw = async (e) => (this.update(e), this.onIteratorEnd?.(), this.doneResult);
    read = async (e) => {
      let t = this[Symbol.asyncIterator](),
        r = await t.next();
      for (; !r.done;) (e(r.value), (r = await t.next()));
    };
    cancel = async () => {
      await this.return();
    };
  };
var B = "__debugPerformance",
  M = "disableCustomCode",
  L = "disableWebGL",
  V = typeof window < "u" ? window.location : void 0,
  w = new URLSearchParams(V?.search),
  C = w.has(B),
  k = !1,
  z = typeof window < "u" ? window.navigator : void 0,
  D = z?.userAgent || "",
  m = window;
function N() {
  if (m.__isApiPlugin === !0) return !0;
  try {
    return sessionStorage.getItem("__isApiPlugin") === "true";
  } catch {
    return !1;
  }
}
var pe = {
    isDebugBuild: !f() && !v(),
    isNotProductionBuild: !f(),
    isTest: v(),
    isAutomation: m.__isAutomationEditorSession === !0,
    isE2E: m.__isE2E === !0,
    isIntegrationTest: m.__isIntegrationTest === !0,
    isApiPlugin: N(),
    isBrowserAgentEvalsBuild: !1,
    userAgent: D,
    isPhone: T(),
    benchmarkSkipRendering: !1,
    benchmarkSkipTreeVerify: C,
    debugPerformance: C,
    disableCustomCode: w.has(M),
    disableWebGL: w.has(L),
  },
  _;
W(() => {});
function W(n) {
  _ = (e, t) => {
    try {
      let r = n(),
        i = { ...e.tags, ...r?.tags },
        o = { ...e.extra, ...r?.extras };
      ((e.tags = G(i)), (e.extra = U(o)));
    } catch (r) {
      console.error("Error while computing Sentry meta", r);
      try {
        let i = b(r);
        ((e.tags ??= {}),
          (e.tags.errorComputingSentryMeta = !0),
          (e.extra ??= {}),
          (e.extra.unknownError = i.message));
      } catch (i) {
        console.error("Error while computing Sentry meta", i);
      }
    }
  };
}
function G(n) {
  let e = {};
  for (let t in n) {
    if (n[t] === void 0) continue;
    let r = t.replace(/[^\w:.-]/gu, "").slice(0, 32);
    if (typeof n[t] != "string") {
      e[r] = n[t];
      continue;
    }
    let i = n[t].replace(/\n/gu, "").slice(0, 200);
    e[r] = i;
  }
  return e;
}
function F(n) {
  return typeof n.logs == "string";
}
function U(n) {
  let e = {};
  for (let i in n) {
    if (n[i] === void 0) continue;
    let o = i.replace(/[^\w:.-]/gu, "").slice(0, 32);
    e[o] = n[i];
  }
  let t = 16e3,
    r = 262e3;
  return (
    F(e) &&
      (e.logs.length > t &&
        (e.logs =
          e.logs.slice(0, t - 1e3) +
          `

[...trimmed]`),
      JSON.stringify(n).length > r && (e.logs = "[...trimmed]")),
    e
  );
}
var he = (n, e) => {
  _?.(n, e);
};
function ge({ name: n, security: e }) {
  k ||
    ((k = !0),
    E(({ error: t, tags: r, extras: i, fingerprint: o, critical: s }) => {
      x((d) => {
        (d.setTags(r),
          i && d.setExtras(i),
          o && d.setFingerprint(o),
          s && d.setLevel("fatal"),
          R(t));
      });
    }),
    (a.log = P(n).extend("services")),
    e.allowChannelToParentWithOrigin && h.initializeTrustedOrigin(e.allowChannelToParentWithOrigin),
    e.allowChannelToOpenerWithOrigin && g.initializeTrustedOrigin(e.allowChannelToOpenerWithOrigin),
    window.addEventListener("pagehide", () => {
      (A(),
        a.log.debug("Unregistering services to parent/opener frame when unloading"),
        p.shared().unregister(h).catch(u),
        p.shared().unregister(g).catch(u));
    }));
}
export { H as a, I as b, B as c, M as d, L as e, pe as f, W as g, he as h, ge as i };
//# sourceMappingURL=https://app.framerstatic.com/chunk-E3TH4M7W.mjs.map
