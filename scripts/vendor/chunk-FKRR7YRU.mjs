import { e as v, f as k } from "./chunk-6EFMXH5I.mjs";
import { d as p } from "./chunk-ZURJI63S.mjs";
import { a as b } from "./chunk-2FCXHKEL.mjs";
import { a as I } from "./chunk-SWYZG2NI.mjs";
import { e as y } from "./chunk-WLHSDIGQ.mjs";
var e = y(I(), 1);
var g = y(b(), 1),
  c = class t {
    constructor(l) {
      this.result = l;
      Object.assign(this, l);
    }
    result;
    isCanceled() {
      return !this.result.ok && this.result.error === "cancelled";
    }
    isEmpty() {
      return !this.result.ok && this.result.error === "empty";
    }
    isFiles() {
      return this.result.ok && Array.isArray(this.result.value) && this.result.value.length > 0;
    }
    static canceled() {
      return new t(k("cancelled"));
    }
    static empty() {
      return new t(k("empty"));
    }
    static files(l) {
      return new t(v(l));
    }
  };
function C(t) {
  return t.startsWith("text") || t === "application/json";
}
function M(t, l, u) {
  let m = t / 1e6;
  return C(u) ? m <= l : !0;
}
function z(
  {
    disabled: t,
    name: l,
    maxSizeInMB: u,
    shouldCheckFileSize: m,
    onMaxSizeExceeded: d,
    performantLimitInMB: F = 5,
  },
  R
) {
  let w = (0, e.useRef)(null),
    s = (0, e.useRef)(null),
    r = (0, e.useRef)(null);
  (0, e.useImperativeHandle)(R, () => ({
    show(n, o) {
      return new Promise((a, f) => {
        if (r.current) {
          let [, i] = r.current;
          i(Error("Multiple calls to show()"));
        }
        if (
          ((r.current = [a, f]),
          (!window.event || !window.event.isTrusted) &&
            console.warn("FilePicker\u2018s show() must be called from trusted event"),
          !s.current)
        ) {
          ((r.current = null), a(c.canceled()));
          return;
        }
        (n ? (s.current.accept = n.join(",")) : s.current.removeAttribute("accept"),
          o ? (s.current.multiple = !0) : s.current.removeAttribute("multiple"),
          s.current.click());
      });
    },
  }));
  let E = (0, e.useCallback)(
      (n) => {
        if (!r.current) return;
        let [o] = r.current;
        r.current = null;
        let { files: a } = n.currentTarget;
        if (!a || a.length === 0) {
          o(c.empty());
          return;
        }
        let f = [];
        for (let i of a)
          u === void 0 || M(i.size, u, i.type)
            ? (i.size / 1e6 > F &&
                i.type === "application/json" &&
                p({
                  type: "add",
                  variant: "warning",
                  key: "file-picker-large-file-detected",
                  primaryText: "Adding large files",
                  secondaryText: "can impact performance.",
                  duration: 6e3,
                  action: {
                    title: "OK",
                    onClick: () => p({ type: "remove", key: "file-picker-large-file-detected" }),
                  },
                }),
              f.push(i))
            : d
              ? d(i.size / 1e3)
              : p({
                  type: "add",
                  variant: "error",
                  primaryText: "Exceeded max file size",
                  secondaryText: `of ${u} MB.`,
                });
        (f.length > 0 ? o(c.files(f)) : o(c.empty()), w.current?.reset());
      },
      [u, d, m]
    ),
    [h, P] = (0, e.useState)(null),
    T = (0, e.useCallback)((n) => {
      ((s.current = n), P(n));
    }, []);
  return (
    (0, e.useEffect)(() => {
      if (!h) return;
      let n = new AbortController();
      return (
        h.addEventListener(
          "cancel",
          () => {
            if (!r.current) return;
            let [o] = r.current;
            ((r.current = null), o(c.canceled()));
          },
          { signal: n.signal }
        ),
        () => {
          n.abort();
        }
      );
    }, [h]),
    (0, g.jsx)("form", {
      ref: w,
      style: { display: "none" },
      children: (0, g.jsx)("input", {
        disabled: t,
        name: l,
        onChange: E,
        ref: T,
        style: { display: "none" },
        type: "file",
      }),
    })
  );
}
var O = (0, e.forwardRef)(z);
export { O as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-FKRR7YRU.mjs.map
