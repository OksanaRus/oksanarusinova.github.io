import { d as x } from "./chunk-FUCBKWTP.mjs";
function S(t, n) {
  return t.length <= n ? t : t.slice(0, n);
}
function h(t, n) {
  let r = Array.from(t);
  return r.length <= n ? t : r.slice(0, n - 1).join("") + "\u2026";
}
var P = /[.!?…]+$/u;
function E(t) {
  return t.replace(P, "");
}
var F = 40,
  m = 1e3 * 1024,
  I = 150,
  l = I * m;
function _(t) {
  return t * m;
}
function v(t) {
  return t.type.startsWith("image/")
    ? "Image"
    : t.type.startsWith("video/")
      ? "Video"
      : t.type.startsWith("audio/")
        ? "Audio"
        : t.type.startsWith("font/")
          ? "Font"
          : "File";
}
async function w({
  endpoint: t,
  fieldName: n,
  file: r,
  onToast: i,
  customMaxSize: u,
  onExceedsCustomMaxSize: g,
  getErrorMessage: b,
}) {
  let a = `upload${Math.random()}`,
    T = u ? _(u) : l;
  if (r.size > T) {
    if (T < l && g) g(r.size);
    else {
      let e = new Intl.NumberFormat("en", { style: "unit", unit: "megabyte" }).format(u ?? l / m);
      i({
        type: "add",
        key: a,
        variant: "error",
        primaryText: "File exceeds",
        secondaryText: `limit of ${e}.`,
        duration: 1e4,
        moveToTop: !0,
      });
    }
    return null;
  }
  let A = h(r.name, F),
    c = 0,
    f = !1,
    p = !1,
    y = 95,
    M = 100 / y;
  try {
    let e = await x(t, { [n]: r }, (d) => {
      if (p) return;
      let o = Math.round(d * y);
      if (o === c) return;
      c = o;
      let s = Math.round(c * M * 0.95);
      (!f && s >= 90) ||
        ((f = !0),
        i({
          type: "add",
          key: a,
          variant: "progress",
          primaryText: "Uploading",
          secondaryText: `${A} \xB7 ${s}%`,
          duration: 1 / 0,
          showCloseButton: "never",
        }));
    });
    return (
      (p = !0),
      i({
        type: "add",
        key: a,
        variant: "success",
        primaryText: v(r),
        secondaryText: "has been uploaded.",
        duration: 1e4,
        moveToTop: !0,
      }),
      e
    );
  } catch (e) {
    p = !0;
    let d = e instanceof Error ? (b?.(e) ?? e.message) : String(e),
      o = E(d.trim()),
      s = o ? `${o}.` : "Please try again.";
    return (
      i({
        type: "add",
        key: a,
        variant: "error",
        primaryText: "Upload error.",
        secondaryText: s,
        duration: 3e4,
        moveToTop: !0,
      }),
      null
    );
  }
}
export { E as a, S as b, h as c, F as d, m as e, I as f, w as g };
//# sourceMappingURL=https://app.framerstatic.com/chunk-6H7QOMIO.mjs.map
