import { h as m } from "./chunk-6EFMXH5I.mjs";
import { t as E } from "./chunk-I3OWXQKF.mjs";
import { a as y, b, c as p, f as l } from "./chunk-HWM4VY5Q.mjs";
import { a as h } from "./chunk-NKK6CAK4.mjs";
import { a as f } from "./chunk-RNHTTH2C.mjs";
import { a as c } from "./chunk-K6OVAZNO.mjs";
import { b as s } from "./chunk-4JY5UMT2.mjs";
function R(e, r) {
  if (
    !e.getHierarchy().inTree(r) ||
    !e.isMaterializableNode(r) ||
    e.getObjectKey(r, "__class") !== "LocalModuleNode"
  )
    return;
  let t = e.getObjectKey(r, "save");
  if (
    !(!t || typeof t.moduleId != "string" || typeof t.saveId != "string") &&
    !(!t.moduleId || !t.saveId)
  )
    return { localId: r, moduleId: t.moduleId, saveId: t.saveId };
}
var n = class extends Error {
    constructor() {
      (super("cancelled"), (this.name = "CancelledError"));
    }
  },
  g = 100,
  C = { batch: !0, continueAfter: "paint", priority: "user-blocking" },
  D = { batch: !0, batchDuration: h, continueAfter: "paint", priority: "user-visible" };
function u(e, r) {
  E(e, r, void 0, "vekter");
}
var v = class {
  constructor(r) {
    this.isUserIdleCallback = r;
  }
  isUserIdleCallback;
  resumePromiseResolve;
  resumePromise;
  requestedPriority = "user-visible";
  done = !1;
  firstError = void 0;
  abortController;
  get signal() {
    return (
      this.abortController ||
        ((this.abortController = new AbortController()),
        this.firstError && this.abortController.abort(this.firstError)),
      this.abortController.signal
    );
  }
  debugStepListener;
  debugResumeOneStep() {
    (this.resume(), this.pause());
  }
  isDone() {
    return !!this.firstError || this.done;
  }
  isSuccess() {
    return !this.firstError && this.done;
  }
  isCancelled() {
    return !!this.firstError && this.firstError instanceof n;
  }
  isError() {
    return !!this.firstError && !(this.firstError instanceof n);
  }
  getError() {
    return this.firstError;
  }
  cancel() {
    this.isDone() ||
      ((this.firstError = new n()), this.abortController?.abort(this.firstError), this.resume());
  }
  error(r) {
    return (this.isDone() || ((this.firstError = r), this.abortController?.abort(r)), r);
  }
  pause() {
    this.firstError ||
      this.resumePromise ||
      (this.resumePromise = new Promise((r) => {
        this.resumePromiseResolve = r;
      }));
  }
  resume() {
    let r = this.resumePromiseResolve;
    r && ((this.resumePromise = void 0), (this.resumePromiseResolve = void 0), r());
  }
  isPaused() {
    return !!this.resumePromise;
  }
  fast() {
    return ((this.requestedPriority = "user-visible"), this);
  }
  slow() {
    return ((this.requestedPriority = "background"), this);
  }
  currentPriority() {
    return y()
      ? "user-blocking"
      : this.requestedPriority === "background" && !b()
        ? "user-visible"
        : this.requestedPriority;
  }
  async run(r) {
    s(!this.isDone(), "task is already done");
    try {
      await r();
    } catch (i) {
      throw i instanceof Error
        ? this.error(i)
        : this.error(new Error(String(i ?? "Unknown Error"), { cause: i }));
    } finally {
      this.done = !0;
    }
  }
  async sleep(r) {
    if (
      (this.debugStepListener?.(),
      await c(r),
      this.resumePromise && (await this.resumePromise),
      this.debugStepListener?.(),
      this.resumePromise && (await this.resumePromise),
      this.firstError)
    )
      throw this.firstError;
  }
  async yield() {
    this.debugStepListener?.();
    let r = this.currentPriority();
    if (this.resumePromise) await this.resumePromise;
    else if (r === "user-blocking") {
      let i = performance.now(),
        t = l(C);
      (t && (await t), u("scheduler.yield(blocking)", i));
    } else {
      let i = performance.now();
      if (r === "background") {
        let t = this.isUserIdleCallback;
        t
          ? (await new Promise((o) => t(o)), u("engine.isUserIdleCallback", i))
          : (await new Promise((o) => {
              p(o, { timeout: g });
            }),
            u("engine.requestIdleCallback", i));
      } else {
        let t = l(D);
        (t && (await t), u("scheduler.yield", i));
      }
    }
    return this.resumeOrThrow();
  }
  async resumeOrThrow() {
    if (
      (this.resumePromise && (await this.resumePromise),
      this.debugStepListener?.(),
      this.resumePromise && (await this.resumePromise),
      this.firstError)
    )
      throw this.firstError;
  }
  async throwIfErrored() {
    if (this.firstError) throw this.firstError;
  }
};
var A = 65536,
  w = 1e9;
async function P(e, r) {
  let i = e.getReader();
  try {
    if (r > m)
      throw new Error(`CRDT binary is ${r} bytes, more than the CRDT format can read (${m})`);
    let t = new WebAssembly.Memory({ initial: Math.ceil(r / A) }),
      o = new Uint8Array(t.buffer, 0, r),
      a = 0;
    for (;;) {
      let { done: S, value: d } = await i.read();
      if (S) break;
      (s(d.byteLength <= r - a, `CRDT binary is longer than ${r} bytes`),
        o.set(d, a),
        (a += d.byteLength));
    }
    return (s(a === r, `CRDT binary is shorter than ${r} bytes`), o);
  } catch (t) {
    throw (i.cancel().catch(f), t);
  }
}
async function z(e) {
  s(e.body, `Document response (status ${e.status}) has no body`);
  let r = Number.parseInt(e.headers.get("Uncompressed-Content-Length") ?? "", 10);
  return (
    s(Number.isSafeInteger(r), "Document response has no Uncompressed-Content-Length"),
    r < w ? new Uint8Array(await e.arrayBuffer()) : P(e.body, r)
  );
}
async function F(e) {
  return e.size < w ? new Uint8Array(await e.arrayBuffer()) : P(e.stream(), e.size);
}
export { R as a, v as b, z as c, F as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-4JVMFWUX.mjs.map
