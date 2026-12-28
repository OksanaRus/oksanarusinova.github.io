import { c as f } from "./chunk-4RPZNTN7.mjs";
import { a as u } from "./chunk-KXUCINJJ.mjs";
import { g as m } from "./chunk-VTYYWYOY.mjs";
var i = class extends Error {
  code;
  data;
  constructor(e) {
    let r = "Failed to upload";
    (e?.error?.message && (r = e.error.message),
      super(r),
      typeof e?.code == "number" && (this.code = e.code),
      typeof e?.data == "object" && e.data && (this.data = e.data));
  }
};
async function F(o, e = 200, r = "image/png", t) {
  let n = Math.min(e / o.naturalWidth, e / o.naturalHeight);
  if (n >= 1) return null;
  let s = document.createElement("canvas");
  ((s.width = Math.floor(o.naturalWidth * n)), (s.height = Math.floor(o.naturalHeight * n)));
  let a = s.getContext("2d");
  if (!a) throw Error("Failed to create context");
  return (
    a.drawImage(o, 0, 0, s.width, s.height),
    new Promise((c, l) => {
      s.toBlob(
        (d) => {
          if (!d) {
            l(Error("Failed to create Blob"));
            return;
          }
          c(d);
        },
        r,
        t
      );
    })
  );
}
function b(o) {
  let e = URL.createObjectURL(o),
    r = new Image();
  return new Promise((t, n) => {
    ((r.onerror = (s) => {
      (URL.revokeObjectURL(e), n(s));
    }),
      (r.onload = () => {
        (URL.revokeObjectURL(e), t(r));
      }),
      (r.src = e));
  });
}
function h(o) {
  let e = new FormData();
  for (let [r, t] of Object.entries(o))
    Array.isArray(t) ? e.set(r, ...t) : t instanceof File ? e.set(r, t, t.name) : e.set(r, t);
  return e;
}
function y(o, e, r) {
  if (f()) return g(o, e);
  let t = new XMLHttpRequest();
  return (
    (t.withCredentials = !0),
    r && (t.upload.onprogress = (n) => r(n.loaded / n.total)),
    new Promise((n, s) => {
      ((t.onload = () => {
        let a;
        try {
          a = JSON.parse(t.responseText);
        } catch {}
        if (t.status < 200 || t.status > 299 || a?.error) {
          s(new i(a));
          return;
        }
        n(a);
      }),
        (t.onerror = () => {
          s(new i());
        }),
        t.open("POST", o),
        m.withAuthorizationHeader({ headers: u }).then(({ headers: a }) => {
          if (a) {
            let c = typeof a.entries == "function" ? a.entries() : Object.entries(a);
            for (let [l, d] of c) t.setRequestHeader(l, d);
          }
          t.send(h(e));
        }));
    })
  );
}
async function g(o, e) {
  let { headers: r } = await m.withAuthorizationHeader({ headers: u }),
    t = await fetch(o, { method: "POST", body: h(e), headers: r, credentials: "include" }),
    n = await t.json().catch(() => {});
  if (!t.ok || n?.error) throw new i(n);
  return n;
}
export { i as a, F as b, b as c, y as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-FUCBKWTP.mjs.map
