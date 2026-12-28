import { g as f } from "./chunk-353CJT4I.mjs";
import { b as e } from "./chunk-ARJ7WQTJ.mjs";
function m() {
  return f.isOn("harness2");
}
var o;
function u() {
  return o ?? m();
}
function g(t, r) {
  let n = o;
  o = t;
  try {
    return r();
  } finally {
    o = n;
  }
}
var p = 500,
  a = 350;
function i(t) {
  if (t.length <= p) return t;
  let r = p - a,
    n = t.length - a - r;
  return `${t.slice(0, a)}\u2026[${n} characters omitted]\u2026${t.slice(-r)}`;
}
function d(t) {
  return `\`${t}\``;
}
function w(t, r) {
  return u() ? r : t;
}
function y(t, r) {
  if (!u()) return d(`${t}="${x(r)}"`);
  let n = /^[A-Za-z_$][\w$]*$/u.test(t) ? t : JSON.stringify(t);
  return d(`{ ${n}: ${h(r)} }`);
}
function h(t) {
  if (t === void 0) return "undefined";
  try {
    return i(JSON.stringify(t) ?? JSON.stringify(String(t)));
  } catch {
    return i(JSON.stringify(String(t)));
  }
}
function x(t) {
  return i(typeof t == "object" && t !== null ? (JSON.stringify(t) ?? String(t)) : String(t));
}
function $(t, r) {
  let n = r.map(d).join(" or ");
  return `a value compatible with ${y("overflow", t ?? "visible")}: ${n}`;
}
var s = class extends Error {
  nodeIds = new Set();
  rawCommands = new Set();
  programMessage;
  projectUpdateMessage;
  constructor(r, n) {
    (super(e(r) ? r : r(), n),
      e(r) || ((this.programMessage = g(!0, r)), (this.projectUpdateMessage = g(!1, r))));
  }
  messageFor(r) {
    return r ? (this.programMessage ?? this.message) : (this.projectUpdateMessage ?? this.message);
  }
  track(r) {
    if (e(r)) this.nodeIds.add(r);
    else for (let n of r) this.nodeIds.add(n);
    return this;
  }
  trackCommand(r) {
    return (this.rawCommands.add(r), this);
  }
  absorb(r) {
    for (let n of r.nodeIds) this.nodeIds.add(n);
    for (let n of r.rawCommands) this.rawCommands.add(n);
    return this;
  }
};
var l = class extends s {
  constructor(n, c) {
    super(c.message, { cause: c });
    this.raw = n;
    this.trackCommand(n);
  }
  raw;
  name = "CommandSyntaxError";
  severity = "syntax";
};
export { m as a, p as b, i as c, d, w as e, y as f, x as g, $ as h, s as i, l as j };
//# sourceMappingURL=https://app.framerstatic.com/chunk-DZV4DZ2S.mjs.map
