import { d as ae } from "./chunk-WLHSDIGQ.mjs";
var Kr = Object.freeze({ status: "aborted" });
function p(e, t, r) {
  function n(u, c) {
    if (
      (u._zod ||
        Object.defineProperty(u, "_zod", {
          value: { def: c, constr: s, traits: new Set() },
          enumerable: !1,
        }),
      u._zod.traits.has(e))
    )
      return;
    (u._zod.traits.add(e), t(u, c));
    let a = s.prototype,
      l = Object.keys(a);
    for (let m = 0; m < l.length; m++) {
      let d = l[m];
      d in u || (u[d] = a[d].bind(u));
    }
  }
  let o = r?.Parent ?? Object;
  class i extends o {}
  Object.defineProperty(i, "name", { value: e });
  function s(u) {
    var c;
    let a = r?.Parent ? new i() : this;
    (n(a, u), (c = a._zod).deferred ?? (c.deferred = []));
    for (let l of a._zod.deferred) l();
    return a;
  }
  return (
    Object.defineProperty(s, "init", { value: n }),
    Object.defineProperty(s, Symbol.hasInstance, {
      value: (u) => (r?.Parent && u instanceof r.Parent ? !0 : u?._zod?.traits?.has(e)),
    }),
    Object.defineProperty(s, "name", { value: e }),
    s
  );
}
var Wr = Symbol("zod_brand"),
  I = class extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  },
  K = class extends Error {
    constructor(t) {
      (super(`Encountered unidirectional transform during encode: ${t}`),
        (this.name = "ZodEncodeError"));
    }
  },
  Y = {};
function k(e) {
  return (e && Object.assign(Y, e), Y);
}
var j = {};
ae(j, {
  BIGINT_FORMAT_RANGES: () => Ve,
  Class: () => je,
  NUMBER_FORMAT_RANGES: () => Ue,
  aborted: () => F,
  allowsEval: () => Le,
  assert: () => Hr,
  assertEqual: () => Gr,
  assertIs: () => Xr,
  assertNever: () => Yr,
  assertNotEqual: () => qr,
  assignProp: () => R,
  base64ToUint8Array: () => qt,
  base64urlToUint8Array: () => _n,
  cached: () => W,
  captureStackTrace: () => fe,
  cleanEnum: () => hn,
  cleanRegex: () => ee,
  clone: () => T,
  cloneDef: () => en,
  createTransparentProxy: () => un,
  defineLazy: () => g,
  esc: () => pe,
  escapeRegex: () => E,
  extend: () => ln,
  finalizeIssue: () => P,
  floatSafeRemainder: () => Ce,
  getElementAtPath: () => tn,
  getEnumValues: () => Q,
  getLengthableOrigin: () => ne,
  getParsedType: () => sn,
  getSizableOrigin: () => re,
  hexToUint8Array: () => vn,
  isObject: () => J,
  isPlainObject: () => L,
  issue: () => G,
  joinValues: () => le,
  jsonStringifyReplacer: () => Ne,
  merge: () => fn,
  mergeDefs: () => N,
  normalizeParams: () => f,
  nullish: () => C,
  numKeys: () => on,
  objectClone: () => Qr,
  omit: () => an,
  optionalKeys: () => Me,
  parsedType: () => Je,
  partial: () => mn,
  pick: () => cn,
  prefixIssues: () => S,
  primitiveTypes: () => De,
  promiseAllObject: () => rn,
  propertyKeyTypes: () => te,
  randomString: () => nn,
  required: () => dn,
  safeExtend: () => pn,
  shallowClone: () => Fe,
  slugify: () => Re,
  stringifyPrimitive: () => me,
  uint8ArrayToBase64: () => Xt,
  uint8ArrayToBase64url: () => gn,
  uint8ArrayToHex: () => zn,
  unwrapMessage: () => H,
});
function Gr(e) {
  return e;
}
function qr(e) {
  return e;
}
function Xr(e) {}
function Yr(e) {
  throw new Error("Unexpected value in exhaustive check");
}
function Hr(e) {}
function Q(e) {
  let t = Object.values(e).filter((n) => typeof n == "number");
  return Object.entries(e)
    .filter(([n, o]) => t.indexOf(+n) === -1)
    .map(([n, o]) => o);
}
function le(e, t = "|") {
  return e.map((r) => me(r)).join(t);
}
function Ne(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function W(e) {
  return {
    get value() {
      {
        let r = e();
        return (Object.defineProperty(this, "value", { value: r }), r);
      }
      throw new Error("cached value already set");
    },
  };
}
function C(e) {
  return e == null;
}
function ee(e) {
  let t = e.startsWith("^") ? 1 : 0,
    r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Ce(e, t) {
  let r = (e.toString().split(".")[1] || "").length,
    n = t.toString(),
    o = (n.split(".")[1] || "").length;
  if (o === 0 && /\d?e-\d?/.test(n)) {
    let c = n.match(/\d?e-(\d?)/);
    c?.[1] && (o = Number.parseInt(c[1]));
  }
  let i = r > o ? r : o,
    s = Number.parseInt(e.toFixed(i).replace(".", "")),
    u = Number.parseInt(t.toFixed(i).replace(".", ""));
  return (s % u) / 10 ** i;
}
var Gt = Symbol("evaluating");
function g(e, t, r) {
  let n;
  Object.defineProperty(e, t, {
    get() {
      if (n !== Gt) return (n === void 0 && ((n = Gt), (n = r())), n);
    },
    set(o) {
      Object.defineProperty(e, t, { value: o });
    },
    configurable: !0,
  });
}
function Qr(e) {
  return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e));
}
function R(e, t, r) {
  Object.defineProperty(e, t, { value: r, writable: !0, enumerable: !0, configurable: !0 });
}
function N(...e) {
  let t = {};
  for (let r of e) {
    let n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function en(e) {
  return N(e._zod.def);
}
function tn(e, t) {
  return t ? t.reduce((r, n) => r?.[n], e) : e;
}
function rn(e) {
  let t = Object.keys(e),
    r = t.map((n) => e[n]);
  return Promise.all(r).then((n) => {
    let o = {};
    for (let i = 0; i < t.length; i++) o[t[i]] = n[i];
    return o;
  });
}
function nn(e = 10) {
  let t = "abcdefghijklmnopqrstuvwxyz",
    r = "";
  for (let n = 0; n < e; n++) r += t[Math.floor(Math.random() * t.length)];
  return r;
}
function pe(e) {
  return JSON.stringify(e);
}
function Re(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
var fe = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function J(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Le = W(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    let e = Function;
    return (new e(""), !0);
  } catch {
    return !1;
  }
});
function L(e) {
  if (J(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  let r = t.prototype;
  return !(J(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Fe(e) {
  return L(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
function on(e) {
  let t = 0;
  for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && t++;
  return t;
}
var sn = (e) => {
    let t = typeof e;
    switch (t) {
      case "undefined":
        return "undefined";
      case "string":
        return "string";
      case "number":
        return Number.isNaN(e) ? "nan" : "number";
      case "boolean":
        return "boolean";
      case "function":
        return "function";
      case "bigint":
        return "bigint";
      case "symbol":
        return "symbol";
      case "object":
        return Array.isArray(e)
          ? "array"
          : e === null
            ? "null"
            : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function"
              ? "promise"
              : typeof Map < "u" && e instanceof Map
                ? "map"
                : typeof Set < "u" && e instanceof Set
                  ? "set"
                  : typeof Date < "u" && e instanceof Date
                    ? "date"
                    : typeof File < "u" && e instanceof File
                      ? "file"
                      : "object";
      default:
        throw new Error(`Unknown data type: ${t}`);
    }
  },
  te = new Set(["string", "number", "symbol"]),
  De = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
function E(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function T(e, t, r) {
  let n = new e._zod.constr(t ?? e._zod.def);
  return ((!t || r?.parent) && (n._zod.parent = e), n);
}
function f(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == "string") return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t);
}
function un(e) {
  let t;
  return new Proxy(
    {},
    {
      get(r, n, o) {
        return (t ?? (t = e()), Reflect.get(t, n, o));
      },
      set(r, n, o, i) {
        return (t ?? (t = e()), Reflect.set(t, n, o, i));
      },
      has(r, n) {
        return (t ?? (t = e()), Reflect.has(t, n));
      },
      deleteProperty(r, n) {
        return (t ?? (t = e()), Reflect.deleteProperty(t, n));
      },
      ownKeys(r) {
        return (t ?? (t = e()), Reflect.ownKeys(t));
      },
      getOwnPropertyDescriptor(r, n) {
        return (t ?? (t = e()), Reflect.getOwnPropertyDescriptor(t, n));
      },
      defineProperty(r, n, o) {
        return (t ?? (t = e()), Reflect.defineProperty(t, n, o));
      },
    }
  );
}
function me(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Me(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional"
  );
}
var Ue = {
    safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  Ve = {
    int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
    uint64: [BigInt(0), BigInt("18446744073709551615")],
  };
function cn(e, t) {
  let r = e._zod.def,
    n = r.checks;
  if (n && n.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  let i = N(e._zod.def, {
    get shape() {
      let s = {};
      for (let u in t) {
        if (!(u in r.shape)) throw new Error(`Unrecognized key: "${u}"`);
        t[u] && (s[u] = r.shape[u]);
      }
      return (R(this, "shape", s), s);
    },
    checks: [],
  });
  return T(e, i);
}
function an(e, t) {
  let r = e._zod.def,
    n = r.checks;
  if (n && n.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  let i = N(e._zod.def, {
    get shape() {
      let s = { ...e._zod.def.shape };
      for (let u in t) {
        if (!(u in r.shape)) throw new Error(`Unrecognized key: "${u}"`);
        t[u] && delete s[u];
      }
      return (R(this, "shape", s), s);
    },
    checks: [],
  });
  return T(e, i);
}
function ln(e, t) {
  if (!L(t)) throw new Error("Invalid input to extend: expected a plain object");
  let r = e._zod.def.checks;
  if (r && r.length > 0) {
    let i = e._zod.def.shape;
    for (let s in t)
      if (Object.getOwnPropertyDescriptor(i, s) !== void 0)
        throw new Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead."
        );
  }
  let o = N(e._zod.def, {
    get shape() {
      let i = { ...e._zod.def.shape, ...t };
      return (R(this, "shape", i), i);
    },
  });
  return T(e, o);
}
function pn(e, t) {
  if (!L(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  let r = N(e._zod.def, {
    get shape() {
      let n = { ...e._zod.def.shape, ...t };
      return (R(this, "shape", n), n);
    },
  });
  return T(e, r);
}
function fn(e, t) {
  let r = N(e._zod.def, {
    get shape() {
      let n = { ...e._zod.def.shape, ...t._zod.def.shape };
      return (R(this, "shape", n), n);
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: [],
  });
  return T(e, r);
}
function mn(e, t, r) {
  let o = t._zod.def.checks;
  if (o && o.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  let s = N(t._zod.def, {
    get shape() {
      let u = t._zod.def.shape,
        c = { ...u };
      if (r)
        for (let a in r) {
          if (!(a in u)) throw new Error(`Unrecognized key: "${a}"`);
          r[a] && (c[a] = e ? new e({ type: "optional", innerType: u[a] }) : u[a]);
        }
      else for (let a in u) c[a] = e ? new e({ type: "optional", innerType: u[a] }) : u[a];
      return (R(this, "shape", c), c);
    },
    checks: [],
  });
  return T(t, s);
}
function dn(e, t, r) {
  let n = N(t._zod.def, {
    get shape() {
      let o = t._zod.def.shape,
        i = { ...o };
      if (r)
        for (let s in r) {
          if (!(s in i)) throw new Error(`Unrecognized key: "${s}"`);
          r[s] && (i[s] = new e({ type: "nonoptional", innerType: o[s] }));
        }
      else for (let s in o) i[s] = new e({ type: "nonoptional", innerType: o[s] });
      return (R(this, "shape", i), i);
    },
  });
  return T(t, n);
}
function F(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function S(e, t) {
  return t.map((r) => {
    var n;
    return ((n = r).path ?? (n.path = []), r.path.unshift(e), r);
  });
}
function H(e) {
  return typeof e == "string" ? e : e?.message;
}
function P(e, t, r) {
  let n = { ...e, path: e.path ?? [] };
  if (!e.message) {
    let o =
      H(e.inst?._zod.def?.error?.(e)) ??
      H(t?.error?.(e)) ??
      H(r.customError?.(e)) ??
      H(r.localeError?.(e)) ??
      "Invalid input";
    n.message = o;
  }
  return (delete n.inst, delete n.continue, t?.reportInput || delete n.input, n);
}
function re(e) {
  return e instanceof Set
    ? "set"
    : e instanceof Map
      ? "map"
      : e instanceof File
        ? "file"
        : "unknown";
}
function ne(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Je(e) {
  let t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null) return "null";
      if (Array.isArray(e)) return "array";
      let r = e;
      if (r && Object.getPrototypeOf(r) !== Object.prototype && "constructor" in r && r.constructor)
        return r.constructor.name;
    }
  }
  return t;
}
function G(...e) {
  let [t, r, n] = e;
  return typeof t == "string" ? { message: t, code: "custom", input: r, inst: n } : { ...t };
}
function hn(e) {
  return Object.entries(e)
    .filter(([t, r]) => Number.isNaN(Number.parseInt(t, 10)))
    .map((t) => t[1]);
}
function qt(e) {
  let t = atob(e),
    r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
function Xt(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
  return btoa(t);
}
function _n(e) {
  let t = e.replace(/-/g, "+").replace(/_/g, "/"),
    r = "=".repeat((4 - (t.length % 4)) % 4);
  return qt(t + r);
}
function gn(e) {
  return Xt(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function vn(e) {
  let t = e.replace(/^0x/, "");
  if (t.length % 2 !== 0) throw new Error("Invalid hex string length");
  let r = new Uint8Array(t.length / 2);
  for (let n = 0; n < t.length; n += 2) r[n / 2] = Number.parseInt(t.slice(n, n + 2), 16);
  return r;
}
function zn(e) {
  return Array.from(e)
    .map((t) => t.toString(16).padStart(2, "0"))
    .join("");
}
var je = class {
  constructor(...t) {}
};
var Yt = (e, t) => {
    ((e.name = "$ZodError"),
      Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
      Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
      (e.message = JSON.stringify(t, Ne, 2)),
      Object.defineProperty(e, "toString", { value: () => e.message, enumerable: !1 }));
  },
  Be = p("$ZodError", Yt),
  Z = p("$ZodError", Yt, { Parent: Error });
function xn(e, t = (r) => r.message) {
  let r = {},
    n = [];
  for (let o of e.issues)
    o.path.length > 0
      ? ((r[o.path[0]] = r[o.path[0]] || []), r[o.path[0]].push(t(o)))
      : n.push(t(o));
  return { formErrors: n, fieldErrors: r };
}
function bn(e, t = (r) => r.message) {
  let r = { _errors: [] },
    n = (o) => {
      for (let i of o.issues)
        if (i.code === "invalid_union" && i.errors.length) i.errors.map((s) => n({ issues: s }));
        else if (i.code === "invalid_key") n({ issues: i.issues });
        else if (i.code === "invalid_element") n({ issues: i.issues });
        else if (i.path.length === 0) r._errors.push(t(i));
        else {
          let s = r,
            u = 0;
          for (; u < i.path.length;) {
            let c = i.path[u];
            (u === i.path.length - 1
              ? ((s[c] = s[c] || { _errors: [] }), s[c]._errors.push(t(i)))
              : (s[c] = s[c] || { _errors: [] }),
              (s = s[c]),
              u++);
          }
        }
    };
  return (n(e), r);
}
function $n(e, t = (r) => r.message) {
  let r = { errors: [] },
    n = (o, i = []) => {
      var s, u;
      for (let c of o.issues)
        if (c.code === "invalid_union" && c.errors.length)
          c.errors.map((a) => n({ issues: a }, c.path));
        else if (c.code === "invalid_key") n({ issues: c.issues }, c.path);
        else if (c.code === "invalid_element") n({ issues: c.issues }, c.path);
        else {
          let a = [...i, ...c.path];
          if (a.length === 0) {
            r.errors.push(t(c));
            continue;
          }
          let l = r,
            m = 0;
          for (; m < a.length;) {
            let d = a[m],
              h = m === a.length - 1;
            (typeof d == "string"
              ? (l.properties ?? (l.properties = {}),
                (s = l.properties)[d] ?? (s[d] = { errors: [] }),
                (l = l.properties[d]))
              : (l.items ?? (l.items = []),
                (u = l.items)[d] ?? (u[d] = { errors: [] }),
                (l = l.items[d])),
              h && l.errors.push(t(c)),
              m++);
          }
        }
    };
  return (n(e), r);
}
function Ht(e) {
  let t = [],
    r = e.map((n) => (typeof n == "object" ? n.key : n));
  for (let n of r)
    typeof n == "number"
      ? t.push(`[${n}]`)
      : typeof n == "symbol"
        ? t.push(`[${JSON.stringify(String(n))}]`)
        : /[^\w$]/.test(n)
          ? t.push(`[${JSON.stringify(n)}]`)
          : (t.length && t.push("."), t.push(n));
  return t.join("");
}
function yn(e) {
  let t = [],
    r = [...e.issues].sort((n, o) => (n.path ?? []).length - (o.path ?? []).length);
  for (let n of r)
    (t.push(`\u2716 ${n.message}`), n.path?.length && t.push(`  \u2192 at ${Ht(n.path)}`));
  return t.join(`
`);
}
var se = {};
ae(se, {
  base64: () => ut,
  base64url: () => de,
  bigint: () => mt,
  boolean: () => ht,
  browserEmail: () => An,
  cidrv4: () => it,
  cidrv6: () => st,
  cuid: () => Ke,
  cuid2: () => We,
  date: () => at,
  datetime: () => pt,
  domain: () => Nn,
  duration: () => He,
  e164: () => ct,
  email: () => et,
  emoji: () => tt,
  extendedDuration: () => kn,
  guid: () => Qe,
  hex: () => Cn,
  hostname: () => jn,
  html5Email: () => En,
  idnEmail: () => In,
  integer: () => dt,
  ipv4: () => rt,
  ipv6: () => nt,
  ksuid: () => Xe,
  lowercase: () => vt,
  mac: () => ot,
  md5_base64: () => Ln,
  md5_base64url: () => Fn,
  md5_hex: () => Rn,
  nanoid: () => Ye,
  null: () => _t,
  number: () => he,
  rfc5322Email: () => On,
  sha1_base64: () => Mn,
  sha1_base64url: () => Un,
  sha1_hex: () => Dn,
  sha256_base64: () => Jn,
  sha256_base64url: () => Bn,
  sha256_hex: () => Vn,
  sha384_base64: () => Wn,
  sha384_base64url: () => Gn,
  sha384_hex: () => Kn,
  sha512_base64: () => Xn,
  sha512_base64url: () => Yn,
  sha512_hex: () => qn,
  string: () => ft,
  time: () => lt,
  ulid: () => Ge,
  undefined: () => gt,
  unicodeEmail: () => Qt,
  uppercase: () => zt,
  uuid: () => B,
  uuid4: () => Pn,
  uuid6: () => Zn,
  uuid7: () => Sn,
  xid: () => qe,
});
var Ke = /^[cC][^\s-]{8,}$/,
  We = /^[0-9a-z]+$/,
  Ge = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  qe = /^[0-9a-vA-V]{20}$/,
  Xe = /^[A-Za-z0-9]{27}$/,
  Ye = /^[a-zA-Z0-9_-]{21}$/,
  He =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  kn =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  Qe = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  B = (e) =>
    e
      ? new RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Pn = B(4),
  Zn = B(6),
  Sn = B(7),
  et =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  En =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  On =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  Qt = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u,
  In = Qt,
  An =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  Tn = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function tt() {
  return new RegExp(Tn, "u");
}
var rt =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  nt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  ot = (e) => {
    let t = E(e ?? ":");
    return new RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`);
  },
  it =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  st =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  ut = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  de = /^[A-Za-z0-9_-]*$/,
  jn =
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  Nn = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
  ct = /^\+[1-9]\d{6,14}$/,
  er =
    "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
  at = new RegExp(`^${er}$`);
function tr(e) {
  let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number"
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function lt(e) {
  return new RegExp(`^${tr(e)}$`);
}
function pt(e) {
  let t = tr({ precision: e.precision }),
    r = ["Z"];
  (e.local && r.push(""), e.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"));
  let n = `${t}(?:${r.join("|")})`;
  return new RegExp(`^${er}T(?:${n})$`);
}
var ft = (e) => {
    let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
    return new RegExp(`^${t}$`);
  },
  mt = /^-?\d+n?$/,
  dt = /^-?\d+$/,
  he = /^-?\d+(?:\.\d+)?$/,
  ht = /^(?:true|false)$/i,
  _t = /^null$/i;
var gt = /^undefined$/i;
var vt = /^[^A-Z]*$/,
  zt = /^[^a-z]*$/,
  Cn = /^[0-9a-fA-F]*$/;
function oe(e, t) {
  return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`);
}
function ie(e) {
  return new RegExp(`^[A-Za-z0-9_-]{${e}}$`);
}
var Rn = /^[0-9a-fA-F]{32}$/,
  Ln = oe(22, "=="),
  Fn = ie(22),
  Dn = /^[0-9a-fA-F]{40}$/,
  Mn = oe(27, "="),
  Un = ie(27),
  Vn = /^[0-9a-fA-F]{64}$/,
  Jn = oe(43, "="),
  Bn = ie(43),
  Kn = /^[0-9a-fA-F]{96}$/,
  Wn = oe(64, ""),
  Gn = ie(64),
  qn = /^[0-9a-fA-F]{128}$/,
  Xn = oe(86, "=="),
  Yn = ie(86);
var x = p("$ZodCheck", (e, t) => {
    var r;
    (e._zod ?? (e._zod = {}), (e._zod.def = t), (r = e._zod).onattach ?? (r.onattach = []));
  }),
  nr = { number: "number", bigint: "bigint", object: "date" },
  _e = p("$ZodCheckLessThan", (e, t) => {
    x.init(e, t);
    let r = nr[typeof t.value];
    (e._zod.onattach.push((n) => {
      let o = n._zod.bag,
        i = (t.inclusive ? o.maximum : o.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
      t.value < i && (t.inclusive ? (o.maximum = t.value) : (o.exclusiveMaximum = t.value));
    }),
      (e._zod.check = (n) => {
        (t.inclusive ? n.value <= t.value : n.value < t.value) ||
          n.issues.push({
            origin: r,
            code: "too_big",
            maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  ge = p("$ZodCheckGreaterThan", (e, t) => {
    x.init(e, t);
    let r = nr[typeof t.value];
    (e._zod.onattach.push((n) => {
      let o = n._zod.bag,
        i = (t.inclusive ? o.minimum : o.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
      t.value > i && (t.inclusive ? (o.minimum = t.value) : (o.exclusiveMinimum = t.value));
    }),
      (e._zod.check = (n) => {
        (t.inclusive ? n.value >= t.value : n.value > t.value) ||
          n.issues.push({
            origin: r,
            code: "too_small",
            minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  xt = p("$ZodCheckMultipleOf", (e, t) => {
    (x.init(e, t),
      e._zod.onattach.push((r) => {
        var n;
        (n = r._zod.bag).multipleOf ?? (n.multipleOf = t.value);
      }),
      (e._zod.check = (r) => {
        if (typeof r.value != typeof t.value)
          throw new Error("Cannot mix number and bigint in multiple_of check.");
        (typeof r.value == "bigint"
          ? r.value % t.value === BigInt(0)
          : Ce(r.value, t.value) === 0) ||
          r.issues.push({
            origin: typeof r.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  bt = p("$ZodCheckNumberFormat", (e, t) => {
    (x.init(e, t), (t.format = t.format || "float64"));
    let r = t.format?.includes("int"),
      n = r ? "int" : "number",
      [o, i] = Ue[t.format];
    (e._zod.onattach.push((s) => {
      let u = s._zod.bag;
      ((u.format = t.format), (u.minimum = o), (u.maximum = i), r && (u.pattern = dt));
    }),
      (e._zod.check = (s) => {
        let u = s.value;
        if (r) {
          if (!Number.isInteger(u)) {
            s.issues.push({
              expected: n,
              format: t.format,
              code: "invalid_type",
              continue: !1,
              input: u,
              inst: e,
            });
            return;
          }
          if (!Number.isSafeInteger(u)) {
            u > 0
              ? s.issues.push({
                  input: u,
                  code: "too_big",
                  maximum: Number.MAX_SAFE_INTEGER,
                  note: "Integers must be within the safe integer range.",
                  inst: e,
                  origin: n,
                  inclusive: !0,
                  continue: !t.abort,
                })
              : s.issues.push({
                  input: u,
                  code: "too_small",
                  minimum: Number.MIN_SAFE_INTEGER,
                  note: "Integers must be within the safe integer range.",
                  inst: e,
                  origin: n,
                  inclusive: !0,
                  continue: !t.abort,
                });
            return;
          }
        }
        (u < o &&
          s.issues.push({
            origin: "number",
            input: u,
            code: "too_small",
            minimum: o,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }),
          u > i &&
            s.issues.push({
              origin: "number",
              input: u,
              code: "too_big",
              maximum: i,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  $t = p("$ZodCheckBigIntFormat", (e, t) => {
    x.init(e, t);
    let [r, n] = Ve[t.format];
    (e._zod.onattach.push((o) => {
      let i = o._zod.bag;
      ((i.format = t.format), (i.minimum = r), (i.maximum = n));
    }),
      (e._zod.check = (o) => {
        let i = o.value;
        (i < r &&
          o.issues.push({
            origin: "bigint",
            input: i,
            code: "too_small",
            minimum: r,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }),
          i > n &&
            o.issues.push({
              origin: "bigint",
              input: i,
              code: "too_big",
              maximum: n,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  yt = p("$ZodCheckMaxSize", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.size !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
        t.maximum < o && (n._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let o = n.value;
        o.size <= t.maximum ||
          n.issues.push({
            origin: re(o),
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: o,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  wt = p("$ZodCheckMinSize", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.size !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
        t.minimum > o && (n._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let o = n.value;
        o.size >= t.minimum ||
          n.issues.push({
            origin: re(o),
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: o,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  kt = p("$ZodCheckSizeEquals", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.size !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag;
        ((o.minimum = t.size), (o.maximum = t.size), (o.size = t.size));
      }),
      (e._zod.check = (n) => {
        let o = n.value,
          i = o.size;
        if (i === t.size) return;
        let s = i > t.size;
        n.issues.push({
          origin: re(o),
          ...(s ? { code: "too_big", maximum: t.size } : { code: "too_small", minimum: t.size }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Pt = p("$ZodCheckMaxLength", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
        t.maximum < o && (n._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let o = n.value;
        if (o.length <= t.maximum) return;
        let s = ne(o);
        n.issues.push({
          origin: s,
          code: "too_big",
          maximum: t.maximum,
          inclusive: !0,
          input: o,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Zt = p("$ZodCheckMinLength", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
        t.minimum > o && (n._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let o = n.value;
        if (o.length >= t.minimum) return;
        let s = ne(o);
        n.issues.push({
          origin: s,
          code: "too_small",
          minimum: t.minimum,
          inclusive: !0,
          input: o,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  St = p("$ZodCheckLengthEquals", (e, t) => {
    var r;
    (x.init(e, t),
      (r = e._zod.def).when ??
        (r.when = (n) => {
          let o = n.value;
          return !C(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag;
        ((o.minimum = t.length), (o.maximum = t.length), (o.length = t.length));
      }),
      (e._zod.check = (n) => {
        let o = n.value,
          i = o.length;
        if (i === t.length) return;
        let s = ne(o),
          u = i > t.length;
        n.issues.push({
          origin: s,
          ...(u
            ? { code: "too_big", maximum: t.length }
            : { code: "too_small", minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  q = p("$ZodCheckStringFormat", (e, t) => {
    var r, n;
    (x.init(e, t),
      e._zod.onattach.push((o) => {
        let i = o._zod.bag;
        ((i.format = t.format),
          t.pattern && (i.patterns ?? (i.patterns = new Set()), i.patterns.add(t.pattern)));
      }),
      t.pattern
        ? ((r = e._zod).check ??
          (r.check = (o) => {
            ((t.pattern.lastIndex = 0),
              !t.pattern.test(o.value) &&
                o.issues.push({
                  origin: "string",
                  code: "invalid_format",
                  format: t.format,
                  input: o.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((n = e._zod).check ?? (n.check = () => {})));
  }),
  Et = p("$ZodCheckRegex", (e, t) => {
    (q.init(e, t),
      (e._zod.check = (r) => {
        ((t.pattern.lastIndex = 0),
          !t.pattern.test(r.value) &&
            r.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "regex",
              input: r.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  Ot = p("$ZodCheckLowerCase", (e, t) => {
    (t.pattern ?? (t.pattern = vt), q.init(e, t));
  }),
  It = p("$ZodCheckUpperCase", (e, t) => {
    (t.pattern ?? (t.pattern = zt), q.init(e, t));
  }),
  At = p("$ZodCheckIncludes", (e, t) => {
    x.init(e, t);
    let r = E(t.includes),
      n = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${r}` : r);
    ((t.pattern = n),
      e._zod.onattach.push((o) => {
        let i = o._zod.bag;
        (i.patterns ?? (i.patterns = new Set()), i.patterns.add(n));
      }),
      (e._zod.check = (o) => {
        o.value.includes(t.includes, t.position) ||
          o.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: o.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Tt = p("$ZodCheckStartsWith", (e, t) => {
    x.init(e, t);
    let r = new RegExp(`^${E(t.prefix)}.*`);
    (t.pattern ?? (t.pattern = r),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag;
        (o.patterns ?? (o.patterns = new Set()), o.patterns.add(r));
      }),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  jt = p("$ZodCheckEndsWith", (e, t) => {
    x.init(e, t);
    let r = new RegExp(`.*${E(t.suffix)}$`);
    (t.pattern ?? (t.pattern = r),
      e._zod.onattach.push((n) => {
        let o = n._zod.bag;
        (o.patterns ?? (o.patterns = new Set()), o.patterns.add(r));
      }),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  });
function rr(e, t, r) {
  e.issues.length && t.issues.push(...S(r, e.issues));
}
var Nt = p("$ZodCheckProperty", (e, t) => {
    (x.init(e, t),
      (e._zod.check = (r) => {
        let n = t.schema._zod.run({ value: r.value[t.property], issues: [] }, {});
        if (n instanceof Promise) return n.then((o) => rr(o, r, t.property));
        rr(n, r, t.property);
      }));
  }),
  Ct = p("$ZodCheckMimeType", (e, t) => {
    x.init(e, t);
    let r = new Set(t.mime);
    (e._zod.onattach.push((n) => {
      n._zod.bag.mime = t.mime;
    }),
      (e._zod.check = (n) => {
        r.has(n.value.type) ||
          n.issues.push({
            code: "invalid_value",
            values: t.mime,
            input: n.value.type,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Rt = p("$ZodCheckOverwrite", (e, t) => {
    (x.init(e, t),
      (e._zod.check = (r) => {
        r.value = t.tx(r.value);
      }));
  });
var ue = class {
  constructor(t = []) {
    ((this.content = []), (this.indent = 0), this && (this.args = t));
  }
  indented(t) {
    ((this.indent += 1), t(this), (this.indent -= 1));
  }
  write(t) {
    if (typeof t == "function") {
      (t(this, { execution: "sync" }), t(this, { execution: "async" }));
      return;
    }
    let n = t
        .split(
          `
`
        )
        .filter((s) => s),
      o = Math.min(...n.map((s) => s.length - s.trimStart().length)),
      i = n.map((s) => s.slice(o)).map((s) => " ".repeat(this.indent * 2) + s);
    for (let s of i) this.content.push(s);
  }
  compile() {
    let t = Function,
      r = this?.args,
      o = [...(this?.content ?? [""]).map((i) => `  ${i}`)];
    return new t(
      ...r,
      o.join(`
`)
    );
  }
};
var ve = (e) => (t, r, n, o) => {
    let i = n ? Object.assign(n, { async: !1 }) : { async: !1 },
      s = t._zod.run({ value: r, issues: [] }, i);
    if (s instanceof Promise) throw new I();
    if (s.issues.length) {
      let u = new (o?.Err ?? e)(s.issues.map((c) => P(c, i, k())));
      throw (fe(u, o?.callee), u);
    }
    return s.value;
  },
  ze = ve(Z),
  xe = (e) => async (t, r, n, o) => {
    let i = n ? Object.assign(n, { async: !0 }) : { async: !0 },
      s = t._zod.run({ value: r, issues: [] }, i);
    if ((s instanceof Promise && (s = await s), s.issues.length)) {
      let u = new (o?.Err ?? e)(s.issues.map((c) => P(c, i, k())));
      throw (fe(u, o?.callee), u);
    }
    return s.value;
  },
  be = xe(Z),
  $e = (e) => (t, r, n) => {
    let o = n ? { ...n, async: !1 } : { async: !1 },
      i = t._zod.run({ value: r, issues: [] }, o);
    if (i instanceof Promise) throw new I();
    return i.issues.length
      ? { success: !1, error: new (e ?? Be)(i.issues.map((s) => P(s, o, k()))) }
      : { success: !0, data: i.value };
  },
  Lt = $e(Z),
  ye = (e) => async (t, r, n) => {
    let o = n ? Object.assign(n, { async: !0 }) : { async: !0 },
      i = t._zod.run({ value: r, issues: [] }, o);
    return (
      i instanceof Promise && (i = await i),
      i.issues.length
        ? { success: !1, error: new e(i.issues.map((s) => P(s, o, k()))) }
        : { success: !0, data: i.value }
    );
  },
  Ft = ye(Z),
  ir = (e) => (t, r, n) => {
    let o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
    return ve(e)(t, r, o);
  },
  Hn = ir(Z),
  sr = (e) => (t, r, n) => ve(e)(t, r, n),
  Qn = sr(Z),
  ur = (e) => async (t, r, n) => {
    let o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
    return xe(e)(t, r, o);
  },
  eo = ur(Z),
  cr = (e) => async (t, r, n) => xe(e)(t, r, n),
  to = cr(Z),
  ar = (e) => (t, r, n) => {
    let o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
    return $e(e)(t, r, o);
  },
  ro = ar(Z),
  lr = (e) => (t, r, n) => $e(e)(t, r, n),
  no = lr(Z),
  pr = (e) => async (t, r, n) => {
    let o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
    return ye(e)(t, r, o);
  },
  oo = pr(Z),
  fr = (e) => async (t, r, n) => ye(e)(t, r, n),
  io = fr(Z);
var Dt = { major: 4, minor: 3, patch: 6 };
var _ = p("$ZodType", (e, t) => {
    var r;
    (e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = Dt));
    let n = [...(e._zod.def.checks ?? [])];
    e._zod.traits.has("$ZodCheck") && n.unshift(e);
    for (let o of n) for (let i of o._zod.onattach) i(e);
    if (n.length === 0)
      ((r = e._zod).deferred ?? (r.deferred = []),
        e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        }));
    else {
      let o = (s, u, c) => {
          let a = F(s),
            l;
          for (let m of u) {
            if (m._zod.def.when) {
              if (!m._zod.def.when(s)) continue;
            } else if (a) continue;
            let d = s.issues.length,
              h = m._zod.check(s);
            if (h instanceof Promise && c?.async === !1) throw new I();
            if (l || h instanceof Promise)
              l = (l ?? Promise.resolve()).then(async () => {
                (await h, s.issues.length !== d && (a || (a = F(s, d))));
              });
            else {
              if (s.issues.length === d) continue;
              a || (a = F(s, d));
            }
          }
          return l ? l.then(() => s) : s;
        },
        i = (s, u, c) => {
          if (F(s)) return ((s.aborted = !0), s);
          let a = o(u, n, c);
          if (a instanceof Promise) {
            if (c.async === !1) throw new I();
            return a.then((l) => e._zod.parse(l, c));
          }
          return e._zod.parse(a, c);
        };
      e._zod.run = (s, u) => {
        if (u.skipChecks) return e._zod.parse(s, u);
        if (u.direction === "backward") {
          let a = e._zod.parse({ value: s.value, issues: [] }, { ...u, skipChecks: !0 });
          return a instanceof Promise ? a.then((l) => i(l, s, u)) : i(a, s, u);
        }
        let c = e._zod.parse(s, u);
        if (c instanceof Promise) {
          if (u.async === !1) throw new I();
          return c.then((a) => o(a, n, u));
        }
        return o(c, n, u);
      };
    }
    g(e, "~standard", () => ({
      validate: (o) => {
        try {
          let i = Lt(e, o);
          return i.success ? { value: i.data } : { issues: i.error?.issues };
        } catch {
          return Ft(e, o).then((s) =>
            s.success ? { value: s.data } : { issues: s.error?.issues }
          );
        }
      },
      vendor: "zod",
      version: 1,
    }));
  }),
  Ee = p("$ZodString", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? ft(e._zod.bag)),
      (e._zod.parse = (r, n) => {
        if (t.coerce)
          try {
            r.value = String(r.value);
          } catch {}
        return (
          typeof r.value == "string" ||
            r.issues.push({ expected: "string", code: "invalid_type", input: r.value, inst: e }),
          r
        );
      }));
  }),
  z = p("$ZodStringFormat", (e, t) => {
    (q.init(e, t), Ee.init(e, t));
  }),
  so = p("$ZodGUID", (e, t) => {
    (t.pattern ?? (t.pattern = Qe), z.init(e, t));
  }),
  uo = p("$ZodUUID", (e, t) => {
    if (t.version) {
      let n = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t.version];
      if (n === void 0) throw new Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ?? (t.pattern = B(n));
    } else t.pattern ?? (t.pattern = B());
    z.init(e, t);
  }),
  co = p("$ZodEmail", (e, t) => {
    (t.pattern ?? (t.pattern = et), z.init(e, t));
  }),
  ao = p("$ZodURL", (e, t) => {
    (z.init(e, t),
      (e._zod.check = (r) => {
        try {
          let n = r.value.trim(),
            o = new URL(n);
          (t.hostname &&
            ((t.hostname.lastIndex = 0),
            t.hostname.test(o.hostname) ||
              r.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid hostname",
                pattern: t.hostname.source,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })),
            t.protocol &&
              ((t.protocol.lastIndex = 0),
              t.protocol.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol) ||
                r.issues.push({
                  code: "invalid_format",
                  format: "url",
                  note: "Invalid protocol",
                  pattern: t.protocol.source,
                  input: r.value,
                  inst: e,
                  continue: !t.abort,
                })),
            t.normalize ? (r.value = o.href) : (r.value = n));
          return;
        } catch {
          r.issues.push({
            code: "invalid_format",
            format: "url",
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  lo = p("$ZodEmoji", (e, t) => {
    (t.pattern ?? (t.pattern = tt()), z.init(e, t));
  }),
  po = p("$ZodNanoID", (e, t) => {
    (t.pattern ?? (t.pattern = Ye), z.init(e, t));
  }),
  fo = p("$ZodCUID", (e, t) => {
    (t.pattern ?? (t.pattern = Ke), z.init(e, t));
  }),
  mo = p("$ZodCUID2", (e, t) => {
    (t.pattern ?? (t.pattern = We), z.init(e, t));
  }),
  ho = p("$ZodULID", (e, t) => {
    (t.pattern ?? (t.pattern = Ge), z.init(e, t));
  }),
  _o = p("$ZodXID", (e, t) => {
    (t.pattern ?? (t.pattern = qe), z.init(e, t));
  }),
  go = p("$ZodKSUID", (e, t) => {
    (t.pattern ?? (t.pattern = Xe), z.init(e, t));
  }),
  vo = p("$ZodISODateTime", (e, t) => {
    (t.pattern ?? (t.pattern = pt(t)), z.init(e, t));
  }),
  zo = p("$ZodISODate", (e, t) => {
    (t.pattern ?? (t.pattern = at), z.init(e, t));
  }),
  xo = p("$ZodISOTime", (e, t) => {
    (t.pattern ?? (t.pattern = lt(t)), z.init(e, t));
  }),
  bo = p("$ZodISODuration", (e, t) => {
    (t.pattern ?? (t.pattern = He), z.init(e, t));
  }),
  $o = p("$ZodIPv4", (e, t) => {
    (t.pattern ?? (t.pattern = rt), z.init(e, t), (e._zod.bag.format = "ipv4"));
  }),
  yo = p("$ZodIPv6", (e, t) => {
    (t.pattern ?? (t.pattern = nt),
      z.init(e, t),
      (e._zod.bag.format = "ipv6"),
      (e._zod.check = (r) => {
        try {
          new URL(`http://[${r.value}]`);
        } catch {
          r.issues.push({
            code: "invalid_format",
            format: "ipv6",
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  wo = p("$ZodMAC", (e, t) => {
    (t.pattern ?? (t.pattern = ot(t.delimiter)), z.init(e, t), (e._zod.bag.format = "mac"));
  }),
  ko = p("$ZodCIDRv4", (e, t) => {
    (t.pattern ?? (t.pattern = it), z.init(e, t));
  }),
  Po = p("$ZodCIDRv6", (e, t) => {
    (t.pattern ?? (t.pattern = st),
      z.init(e, t),
      (e._zod.check = (r) => {
        let n = r.value.split("/");
        try {
          if (n.length !== 2) throw new Error();
          let [o, i] = n;
          if (!i) throw new Error();
          let s = Number(i);
          if (`${s}` !== i) throw new Error();
          if (s < 0 || s > 128) throw new Error();
          new URL(`http://[${o}]`);
        } catch {
          r.issues.push({
            code: "invalid_format",
            format: "cidrv6",
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  });
function Ut(e) {
  if (e === "") return !0;
  if (e.length % 4 !== 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var Zo = p("$ZodBase64", (e, t) => {
  (t.pattern ?? (t.pattern = ut),
    z.init(e, t),
    (e._zod.bag.contentEncoding = "base64"),
    (e._zod.check = (r) => {
      Ut(r.value) ||
        r.issues.push({
          code: "invalid_format",
          format: "base64",
          input: r.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function wr(e) {
  if (!de.test(e)) return !1;
  let t = e.replace(/[-_]/g, (n) => (n === "-" ? "+" : "/")),
    r = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Ut(r);
}
var So = p("$ZodBase64URL", (e, t) => {
    (t.pattern ?? (t.pattern = de),
      z.init(e, t),
      (e._zod.bag.contentEncoding = "base64url"),
      (e._zod.check = (r) => {
        wr(r.value) ||
          r.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Eo = p("$ZodE164", (e, t) => {
    (t.pattern ?? (t.pattern = ct), z.init(e, t));
  });
function kr(e, t = null) {
  try {
    let r = e.split(".");
    if (r.length !== 3) return !1;
    let [n] = r;
    if (!n) return !1;
    let o = JSON.parse(atob(n));
    return !(("typ" in o && o?.typ !== "JWT") || !o.alg || (t && (!("alg" in o) || o.alg !== t)));
  } catch {
    return !1;
  }
}
var Oo = p("$ZodJWT", (e, t) => {
    (z.init(e, t),
      (e._zod.check = (r) => {
        kr(r.value, t.alg) ||
          r.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Io = p("$ZodCustomStringFormat", (e, t) => {
    (z.init(e, t),
      (e._zod.check = (r) => {
        t.fn(r.value) ||
          r.issues.push({
            code: "invalid_format",
            format: t.format,
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Pr = p("$ZodNumber", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = e._zod.bag.pattern ?? he),
      (e._zod.parse = (r, n) => {
        if (t.coerce)
          try {
            r.value = Number(r.value);
          } catch {}
        let o = r.value;
        if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o)) return r;
        let i =
          typeof o == "number"
            ? Number.isNaN(o)
              ? "NaN"
              : Number.isFinite(o)
                ? void 0
                : "Infinity"
            : void 0;
        return (
          r.issues.push({
            expected: "number",
            code: "invalid_type",
            input: o,
            inst: e,
            ...(i ? { received: i } : {}),
          }),
          r
        );
      }));
  }),
  Ao = p("$ZodNumberFormat", (e, t) => {
    (bt.init(e, t), Pr.init(e, t));
  }),
  Vt = p("$ZodBoolean", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = ht),
      (e._zod.parse = (r, n) => {
        if (t.coerce)
          try {
            r.value = !!r.value;
          } catch {}
        let o = r.value;
        return (
          typeof o == "boolean" ||
            r.issues.push({ expected: "boolean", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  Zr = p("$ZodBigInt", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = mt),
      (e._zod.parse = (r, n) => {
        if (t.coerce)
          try {
            r.value = BigInt(r.value);
          } catch {}
        return (
          typeof r.value == "bigint" ||
            r.issues.push({ expected: "bigint", code: "invalid_type", input: r.value, inst: e }),
          r
        );
      }));
  }),
  To = p("$ZodBigIntFormat", (e, t) => {
    ($t.init(e, t), Zr.init(e, t));
  }),
  jo = p("$ZodSymbol", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        return (
          typeof o == "symbol" ||
            r.issues.push({ expected: "symbol", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  No = p("$ZodUndefined", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = gt),
      (e._zod.values = new Set([void 0])),
      (e._zod.optin = "optional"),
      (e._zod.optout = "optional"),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        return (
          typeof o > "u" ||
            r.issues.push({ expected: "undefined", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  Co = p("$ZodNull", (e, t) => {
    (_.init(e, t),
      (e._zod.pattern = _t),
      (e._zod.values = new Set([null])),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        return (
          o === null ||
            r.issues.push({ expected: "null", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  Ro = p("$ZodAny", (e, t) => {
    (_.init(e, t), (e._zod.parse = (r) => r));
  }),
  Lo = p("$ZodUnknown", (e, t) => {
    (_.init(e, t), (e._zod.parse = (r) => r));
  }),
  Fo = p("$ZodNever", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => (
        r.issues.push({ expected: "never", code: "invalid_type", input: r.value, inst: e }),
        r
      )));
  }),
  Do = p("$ZodVoid", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        return (
          typeof o > "u" ||
            r.issues.push({ expected: "void", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  Mo = p("$ZodDate", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        if (t.coerce)
          try {
            r.value = new Date(r.value);
          } catch {}
        let o = r.value,
          i = o instanceof Date;
        return (
          (i && !Number.isNaN(o.getTime())) ||
            r.issues.push({
              expected: "date",
              code: "invalid_type",
              input: o,
              ...(i ? { received: "Invalid Date" } : {}),
              inst: e,
            }),
          r
        );
      }));
  });
function mr(e, t, r) {
  (e.issues.length && t.issues.push(...S(r, e.issues)), (t.value[r] = e.value));
}
var Uo = p("$ZodArray", (e, t) => {
  (_.init(e, t),
    (e._zod.parse = (r, n) => {
      let o = r.value;
      if (!Array.isArray(o))
        return (r.issues.push({ expected: "array", code: "invalid_type", input: o, inst: e }), r);
      r.value = Array(o.length);
      let i = [];
      for (let s = 0; s < o.length; s++) {
        let u = o[s],
          c = t.element._zod.run({ value: u, issues: [] }, n);
        c instanceof Promise ? i.push(c.then((a) => mr(a, r, s))) : mr(c, r, s);
      }
      return i.length ? Promise.all(i).then(() => r) : r;
    }));
});
function Se(e, t, r, n, o) {
  if (e.issues.length) {
    if (o && !(r in n)) return;
    t.issues.push(...S(r, e.issues));
  }
  e.value === void 0 ? r in n && (t.value[r] = void 0) : (t.value[r] = e.value);
}
function Sr(e) {
  let t = Object.keys(e.shape);
  for (let n of t)
    if (!e.shape?.[n]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${n}": expected a Zod schema`);
  let r = Me(e.shape);
  return { ...e, keys: t, keySet: new Set(t), numKeys: t.length, optionalKeys: new Set(r) };
}
function Er(e, t, r, n, o, i) {
  let s = [],
    u = o.keySet,
    c = o.catchall._zod,
    a = c.def.type,
    l = c.optout === "optional";
  for (let m in t) {
    if (u.has(m)) continue;
    if (a === "never") {
      s.push(m);
      continue;
    }
    let d = c.run({ value: t[m], issues: [] }, n);
    d instanceof Promise ? e.push(d.then((h) => Se(h, r, m, t, l))) : Se(d, r, m, t, l);
  }
  return (
    s.length && r.issues.push({ code: "unrecognized_keys", keys: s, input: t, inst: i }),
    e.length ? Promise.all(e).then(() => r) : r
  );
}
var Or = p("$ZodObject", (e, t) => {
    if ((_.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get)) {
      let u = t.shape;
      Object.defineProperty(t, "shape", {
        get: () => {
          let c = { ...u };
          return (Object.defineProperty(t, "shape", { value: c }), c);
        },
      });
    }
    let n = W(() => Sr(t));
    g(e._zod, "propValues", () => {
      let u = t.shape,
        c = {};
      for (let a in u) {
        let l = u[a]._zod;
        if (l.values) {
          c[a] ?? (c[a] = new Set());
          for (let m of l.values) c[a].add(m);
        }
      }
      return c;
    });
    let o = J,
      i = t.catchall,
      s;
    e._zod.parse = (u, c) => {
      s ?? (s = n.value);
      let a = u.value;
      if (!o(a))
        return (u.issues.push({ expected: "object", code: "invalid_type", input: a, inst: e }), u);
      u.value = {};
      let l = [],
        m = s.shape;
      for (let d of s.keys) {
        let h = m[d],
          $ = h._zod.optout === "optional",
          b = h._zod.run({ value: a[d], issues: [] }, c);
        b instanceof Promise ? l.push(b.then((ce) => Se(ce, u, d, a, $))) : Se(b, u, d, a, $);
      }
      return i ? Er(l, a, u, c, n.value, e) : l.length ? Promise.all(l).then(() => u) : u;
    };
  }),
  Vo = p("$ZodObjectJIT", (e, t) => {
    Or.init(e, t);
    let r = e._zod.parse,
      n = W(() => Sr(t)),
      o = (d) => {
        let h = new ue(["shape", "payload", "ctx"]),
          $ = n.value,
          b = (A) => {
            let w = pe(A);
            return `shape[${w}]._zod.run({ value: input[${w}], issues: [] }, ctx)`;
          };
        h.write("const input = payload.value;");
        let ce = Object.create(null),
          Vr = 0;
        for (let A of $.keys) ce[A] = `key_${Vr++}`;
        h.write("const newResult = {};");
        for (let A of $.keys) {
          let w = ce[A],
            O = pe(A),
            Br = d[A]?._zod?.optout === "optional";
          (h.write(`const ${w} = ${b(A)};`),
            Br
              ? h.write(`
        if (${w}.issues.length) {
          if (${O} in input) {
            payload.issues = payload.issues.concat(${w}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${O}, ...iss.path] : [${O}]
            })));
          }
        }
        
        if (${w}.value === undefined) {
          if (${O} in input) {
            newResult[${O}] = undefined;
          }
        } else {
          newResult[${O}] = ${w}.value;
        }
        
      `)
              : h.write(`
        if (${w}.issues.length) {
          payload.issues = payload.issues.concat(${w}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${O}, ...iss.path] : [${O}]
          })));
        }
        
        if (${w}.value === undefined) {
          if (${O} in input) {
            newResult[${O}] = undefined;
          }
        } else {
          newResult[${O}] = ${w}.value;
        }
        
      `));
        }
        (h.write("payload.value = newResult;"), h.write("return payload;"));
        let Jr = h.compile();
        return (A, w) => Jr(d, A, w);
      },
      i,
      s = J,
      u = !Y.jitless,
      a = u && Le.value,
      l = t.catchall,
      m;
    e._zod.parse = (d, h) => {
      m ?? (m = n.value);
      let $ = d.value;
      return s($)
        ? u && a && h?.async === !1 && h.jitless !== !0
          ? (i || (i = o(t.shape)), (d = i(d, h)), l ? Er([], $, d, h, m, e) : d)
          : r(d, h)
        : (d.issues.push({ expected: "object", code: "invalid_type", input: $, inst: e }), d);
    };
  });
function dr(e, t, r, n) {
  for (let i of e) if (i.issues.length === 0) return ((t.value = i.value), t);
  let o = e.filter((i) => !F(i));
  return o.length === 1
    ? ((t.value = o[0].value), o[0])
    : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: e.map((i) => i.issues.map((s) => P(s, n, k()))),
      }),
      t);
}
var Jt = p("$ZodUnion", (e, t) => {
  (_.init(e, t),
    g(e._zod, "optin", () =>
      t.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0
    ),
    g(e._zod, "optout", () =>
      t.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0
    ),
    g(e._zod, "values", () => {
      if (t.options.every((o) => o._zod.values))
        return new Set(t.options.flatMap((o) => Array.from(o._zod.values)));
    }),
    g(e._zod, "pattern", () => {
      if (t.options.every((o) => o._zod.pattern)) {
        let o = t.options.map((i) => i._zod.pattern);
        return new RegExp(`^(${o.map((i) => ee(i.source)).join("|")})$`);
      }
    }));
  let r = t.options.length === 1,
    n = t.options[0]._zod.run;
  e._zod.parse = (o, i) => {
    if (r) return n(o, i);
    let s = !1,
      u = [];
    for (let c of t.options) {
      let a = c._zod.run({ value: o.value, issues: [] }, i);
      if (a instanceof Promise) (u.push(a), (s = !0));
      else {
        if (a.issues.length === 0) return a;
        u.push(a);
      }
    }
    return s ? Promise.all(u).then((c) => dr(c, o, e, i)) : dr(u, o, e, i);
  };
});
function hr(e, t, r, n) {
  let o = e.filter((i) => i.issues.length === 0);
  return o.length === 1
    ? ((t.value = o[0].value), t)
    : (o.length === 0
        ? t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: r,
            errors: e.map((i) => i.issues.map((s) => P(s, n, k()))),
          })
        : t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: r,
            errors: [],
            inclusive: !1,
          }),
      t);
}
var Jo = p("$ZodXor", (e, t) => {
    (Jt.init(e, t), (t.inclusive = !1));
    let r = t.options.length === 1,
      n = t.options[0]._zod.run;
    e._zod.parse = (o, i) => {
      if (r) return n(o, i);
      let s = !1,
        u = [];
      for (let c of t.options) {
        let a = c._zod.run({ value: o.value, issues: [] }, i);
        a instanceof Promise ? (u.push(a), (s = !0)) : u.push(a);
      }
      return s ? Promise.all(u).then((c) => hr(c, o, e, i)) : hr(u, o, e, i);
    };
  }),
  Bo = p("$ZodDiscriminatedUnion", (e, t) => {
    ((t.inclusive = !1), Jt.init(e, t));
    let r = e._zod.parse;
    g(e._zod, "propValues", () => {
      let o = {};
      for (let i of t.options) {
        let s = i._zod.propValues;
        if (!s || Object.keys(s).length === 0)
          throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(i)}"`);
        for (let [u, c] of Object.entries(s)) {
          o[u] || (o[u] = new Set());
          for (let a of c) o[u].add(a);
        }
      }
      return o;
    });
    let n = W(() => {
      let o = t.options,
        i = new Map();
      for (let s of o) {
        let u = s._zod.propValues?.[t.discriminator];
        if (!u || u.size === 0)
          throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(s)}"`);
        for (let c of u) {
          if (i.has(c)) throw new Error(`Duplicate discriminator value "${String(c)}"`);
          i.set(c, s);
        }
      }
      return i;
    });
    e._zod.parse = (o, i) => {
      let s = o.value;
      if (!J(s))
        return (o.issues.push({ code: "invalid_type", expected: "object", input: s, inst: e }), o);
      let u = n.value.get(s?.[t.discriminator]);
      return u
        ? u._zod.run(o, i)
        : t.unionFallback
          ? r(o, i)
          : (o.issues.push({
              code: "invalid_union",
              errors: [],
              note: "No matching discriminator",
              discriminator: t.discriminator,
              input: s,
              path: [t.discriminator],
              inst: e,
            }),
            o);
    };
  }),
  Ko = p("$ZodIntersection", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value,
          i = t.left._zod.run({ value: o, issues: [] }, n),
          s = t.right._zod.run({ value: o, issues: [] }, n);
        return i instanceof Promise || s instanceof Promise
          ? Promise.all([i, s]).then(([c, a]) => _r(r, c, a))
          : _r(r, i, s);
      }));
  });
function Mt(e, t) {
  if (e === t) return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t) return { valid: !0, data: e };
  if (L(e) && L(t)) {
    let r = Object.keys(t),
      n = Object.keys(e).filter((i) => r.indexOf(i) !== -1),
      o = { ...e, ...t };
    for (let i of n) {
      let s = Mt(e[i], t[i]);
      if (!s.valid) return { valid: !1, mergeErrorPath: [i, ...s.mergeErrorPath] };
      o[i] = s.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let r = [];
    for (let n = 0; n < e.length; n++) {
      let o = e[n],
        i = t[n],
        s = Mt(o, i);
      if (!s.valid) return { valid: !1, mergeErrorPath: [n, ...s.mergeErrorPath] };
      r.push(s.data);
    }
    return { valid: !0, data: r };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function _r(e, t, r) {
  let n = new Map(),
    o;
  for (let u of t.issues)
    if (u.code === "unrecognized_keys") {
      o ?? (o = u);
      for (let c of u.keys) (n.has(c) || n.set(c, {}), (n.get(c).l = !0));
    } else e.issues.push(u);
  for (let u of r.issues)
    if (u.code === "unrecognized_keys")
      for (let c of u.keys) (n.has(c) || n.set(c, {}), (n.get(c).r = !0));
    else e.issues.push(u);
  let i = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if ((i.length && o && e.issues.push({ ...o, keys: i }), F(e))) return e;
  let s = Mt(t.value, r.value);
  if (!s.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
  return ((e.value = s.data), e);
}
var Ir = p("$ZodTuple", (e, t) => {
  _.init(e, t);
  let r = t.items;
  e._zod.parse = (n, o) => {
    let i = n.value;
    if (!Array.isArray(i))
      return (n.issues.push({ input: i, inst: e, expected: "tuple", code: "invalid_type" }), n);
    n.value = [];
    let s = [],
      u = [...r].reverse().findIndex((l) => l._zod.optin !== "optional"),
      c = u === -1 ? 0 : r.length - u;
    if (!t.rest) {
      let l = i.length > r.length,
        m = i.length < c - 1;
      if (l || m)
        return (
          n.issues.push({
            ...(l
              ? { code: "too_big", maximum: r.length, inclusive: !0 }
              : { code: "too_small", minimum: r.length }),
            input: i,
            inst: e,
            origin: "array",
          }),
          n
        );
    }
    let a = -1;
    for (let l of r) {
      if ((a++, a >= i.length && a >= c)) continue;
      let m = l._zod.run({ value: i[a], issues: [] }, o);
      m instanceof Promise ? s.push(m.then((d) => we(d, n, a))) : we(m, n, a);
    }
    if (t.rest) {
      let l = i.slice(r.length);
      for (let m of l) {
        a++;
        let d = t.rest._zod.run({ value: m, issues: [] }, o);
        d instanceof Promise ? s.push(d.then((h) => we(h, n, a))) : we(d, n, a);
      }
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
});
function we(e, t, r) {
  (e.issues.length && t.issues.push(...S(r, e.issues)), (t.value[r] = e.value));
}
var Wo = p("$ZodRecord", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        if (!L(o))
          return (
            r.issues.push({ expected: "record", code: "invalid_type", input: o, inst: e }),
            r
          );
        let i = [],
          s = t.keyType._zod.values;
        if (s) {
          r.value = {};
          let u = new Set();
          for (let a of s)
            if (typeof a == "string" || typeof a == "number" || typeof a == "symbol") {
              u.add(typeof a == "number" ? a.toString() : a);
              let l = t.valueType._zod.run({ value: o[a], issues: [] }, n);
              l instanceof Promise
                ? i.push(
                    l.then((m) => {
                      (m.issues.length && r.issues.push(...S(a, m.issues)), (r.value[a] = m.value));
                    })
                  )
                : (l.issues.length && r.issues.push(...S(a, l.issues)), (r.value[a] = l.value));
            }
          let c;
          for (let a in o) u.has(a) || ((c = c ?? []), c.push(a));
          c &&
            c.length > 0 &&
            r.issues.push({ code: "unrecognized_keys", input: o, inst: e, keys: c });
        } else {
          r.value = {};
          for (let u of Reflect.ownKeys(o)) {
            if (u === "__proto__") continue;
            let c = t.keyType._zod.run({ value: u, issues: [] }, n);
            if (c instanceof Promise)
              throw new Error("Async schemas not supported in object keys currently");
            if (typeof u == "string" && he.test(u) && c.issues.length) {
              let m = t.keyType._zod.run({ value: Number(u), issues: [] }, n);
              if (m instanceof Promise)
                throw new Error("Async schemas not supported in object keys currently");
              m.issues.length === 0 && (c = m);
            }
            if (c.issues.length) {
              t.mode === "loose"
                ? (r.value[u] = o[u])
                : r.issues.push({
                    code: "invalid_key",
                    origin: "record",
                    issues: c.issues.map((m) => P(m, n, k())),
                    input: u,
                    path: [u],
                    inst: e,
                  });
              continue;
            }
            let l = t.valueType._zod.run({ value: o[u], issues: [] }, n);
            l instanceof Promise
              ? i.push(
                  l.then((m) => {
                    (m.issues.length && r.issues.push(...S(u, m.issues)),
                      (r.value[c.value] = m.value));
                  })
                )
              : (l.issues.length && r.issues.push(...S(u, l.issues)), (r.value[c.value] = l.value));
          }
        }
        return i.length ? Promise.all(i).then(() => r) : r;
      }));
  }),
  Go = p("$ZodMap", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        if (!(o instanceof Map))
          return (r.issues.push({ expected: "map", code: "invalid_type", input: o, inst: e }), r);
        let i = [];
        r.value = new Map();
        for (let [s, u] of o) {
          let c = t.keyType._zod.run({ value: s, issues: [] }, n),
            a = t.valueType._zod.run({ value: u, issues: [] }, n);
          c instanceof Promise || a instanceof Promise
            ? i.push(
                Promise.all([c, a]).then(([l, m]) => {
                  gr(l, m, r, s, o, e, n);
                })
              )
            : gr(c, a, r, s, o, e, n);
        }
        return i.length ? Promise.all(i).then(() => r) : r;
      }));
  });
function gr(e, t, r, n, o, i, s) {
  (e.issues.length &&
    (te.has(typeof n)
      ? r.issues.push(...S(n, e.issues))
      : r.issues.push({
          code: "invalid_key",
          origin: "map",
          input: o,
          inst: i,
          issues: e.issues.map((u) => P(u, s, k())),
        })),
    t.issues.length &&
      (te.has(typeof n)
        ? r.issues.push(...S(n, t.issues))
        : r.issues.push({
            origin: "map",
            code: "invalid_element",
            input: o,
            inst: i,
            key: n,
            issues: t.issues.map((u) => P(u, s, k())),
          })),
    r.value.set(e.value, t.value));
}
var qo = p("$ZodSet", (e, t) => {
  (_.init(e, t),
    (e._zod.parse = (r, n) => {
      let o = r.value;
      if (!(o instanceof Set))
        return (r.issues.push({ input: o, inst: e, expected: "set", code: "invalid_type" }), r);
      let i = [];
      r.value = new Set();
      for (let s of o) {
        let u = t.valueType._zod.run({ value: s, issues: [] }, n);
        u instanceof Promise ? i.push(u.then((c) => vr(c, r))) : vr(u, r);
      }
      return i.length ? Promise.all(i).then(() => r) : r;
    }));
});
function vr(e, t) {
  (e.issues.length && t.issues.push(...e.issues), t.value.add(e.value));
}
var Xo = p("$ZodEnum", (e, t) => {
    _.init(e, t);
    let r = Q(t.entries),
      n = new Set(r);
    ((e._zod.values = n),
      (e._zod.pattern = new RegExp(
        `^(${r
          .filter((o) => te.has(typeof o))
          .map((o) => (typeof o == "string" ? E(o) : o.toString()))
          .join("|")})$`
      )),
      (e._zod.parse = (o, i) => {
        let s = o.value;
        return (
          n.has(s) || o.issues.push({ code: "invalid_value", values: r, input: s, inst: e }),
          o
        );
      }));
  }),
  Yo = p("$ZodLiteral", (e, t) => {
    if ((_.init(e, t), t.values.length === 0))
      throw new Error("Cannot create literal schema with no valid values");
    let r = new Set(t.values);
    ((e._zod.values = r),
      (e._zod.pattern = new RegExp(
        `^(${t.values.map((n) => (typeof n == "string" ? E(n) : n ? E(n.toString()) : String(n))).join("|")})$`
      )),
      (e._zod.parse = (n, o) => {
        let i = n.value;
        return (
          r.has(i) || n.issues.push({ code: "invalid_value", values: t.values, input: i, inst: e }),
          n
        );
      }));
  }),
  Ho = p("$ZodFile", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        let o = r.value;
        return (
          o instanceof File ||
            r.issues.push({ expected: "file", code: "invalid_type", input: o, inst: e }),
          r
        );
      }));
  }),
  Qo = p("$ZodTransform", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        if (n.direction === "backward") throw new K(e.constructor.name);
        let o = t.transform(r.value, r);
        if (n.async)
          return (o instanceof Promise ? o : Promise.resolve(o)).then((s) => ((r.value = s), r));
        if (o instanceof Promise) throw new I();
        return ((r.value = o), r);
      }));
  });
function zr(e, t) {
  return e.issues.length && t === void 0 ? { issues: [], value: void 0 } : e;
}
var Ar = p("$ZodOptional", (e, t) => {
    (_.init(e, t),
      (e._zod.optin = "optional"),
      (e._zod.optout = "optional"),
      g(e._zod, "values", () =>
        t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0
      ),
      g(e._zod, "pattern", () => {
        let r = t.innerType._zod.pattern;
        return r ? new RegExp(`^(${ee(r.source)})?$`) : void 0;
      }),
      (e._zod.parse = (r, n) => {
        if (t.innerType._zod.optin === "optional") {
          let o = t.innerType._zod.run(r, n);
          return o instanceof Promise ? o.then((i) => zr(i, r.value)) : zr(o, r.value);
        }
        return r.value === void 0 ? r : t.innerType._zod.run(r, n);
      }));
  }),
  ei = p("$ZodExactOptional", (e, t) => {
    (Ar.init(e, t),
      g(e._zod, "values", () => t.innerType._zod.values),
      g(e._zod, "pattern", () => t.innerType._zod.pattern),
      (e._zod.parse = (r, n) => t.innerType._zod.run(r, n)));
  }),
  ti = p("$ZodNullable", (e, t) => {
    (_.init(e, t),
      g(e._zod, "optin", () => t.innerType._zod.optin),
      g(e._zod, "optout", () => t.innerType._zod.optout),
      g(e._zod, "pattern", () => {
        let r = t.innerType._zod.pattern;
        return r ? new RegExp(`^(${ee(r.source)}|null)$`) : void 0;
      }),
      g(e._zod, "values", () =>
        t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0
      ),
      (e._zod.parse = (r, n) => (r.value === null ? r : t.innerType._zod.run(r, n))));
  }),
  ri = p("$ZodDefault", (e, t) => {
    (_.init(e, t),
      (e._zod.optin = "optional"),
      g(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (r, n) => {
        if (n.direction === "backward") return t.innerType._zod.run(r, n);
        if (r.value === void 0) return ((r.value = t.defaultValue), r);
        let o = t.innerType._zod.run(r, n);
        return o instanceof Promise ? o.then((i) => xr(i, t)) : xr(o, t);
      }));
  });
function xr(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var ni = p("$ZodPrefault", (e, t) => {
    (_.init(e, t),
      (e._zod.optin = "optional"),
      g(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (r, n) => (
        n.direction === "backward" || (r.value === void 0 && (r.value = t.defaultValue)),
        t.innerType._zod.run(r, n)
      )));
  }),
  oi = p("$ZodNonOptional", (e, t) => {
    (_.init(e, t),
      g(e._zod, "values", () => {
        let r = t.innerType._zod.values;
        return r ? new Set([...r].filter((n) => n !== void 0)) : void 0;
      }),
      (e._zod.parse = (r, n) => {
        let o = t.innerType._zod.run(r, n);
        return o instanceof Promise ? o.then((i) => br(i, e)) : br(o, e);
      }));
  });
function br(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: t }),
    e
  );
}
var ii = p("$ZodSuccess", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => {
        if (n.direction === "backward") throw new K("ZodSuccess");
        let o = t.innerType._zod.run(r, n);
        return o instanceof Promise
          ? o.then((i) => ((r.value = i.issues.length === 0), r))
          : ((r.value = o.issues.length === 0), r);
      }));
  }),
  si = p("$ZodCatch", (e, t) => {
    (_.init(e, t),
      g(e._zod, "optin", () => t.innerType._zod.optin),
      g(e._zod, "optout", () => t.innerType._zod.optout),
      g(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (r, n) => {
        if (n.direction === "backward") return t.innerType._zod.run(r, n);
        let o = t.innerType._zod.run(r, n);
        return o instanceof Promise
          ? o.then(
              (i) => (
                (r.value = i.value),
                i.issues.length &&
                  ((r.value = t.catchValue({
                    ...r,
                    error: { issues: i.issues.map((s) => P(s, n, k())) },
                    input: r.value,
                  })),
                  (r.issues = [])),
                r
              )
            )
          : ((r.value = o.value),
            o.issues.length &&
              ((r.value = t.catchValue({
                ...r,
                error: { issues: o.issues.map((i) => P(i, n, k())) },
                input: r.value,
              })),
              (r.issues = [])),
            r);
      }));
  }),
  ui = p("$ZodNaN", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) => (
        (typeof r.value != "number" || !Number.isNaN(r.value)) &&
          r.issues.push({ input: r.value, inst: e, expected: "nan", code: "invalid_type" }),
        r
      )));
  }),
  ci = p("$ZodPipe", (e, t) => {
    (_.init(e, t),
      g(e._zod, "values", () => t.in._zod.values),
      g(e._zod, "optin", () => t.in._zod.optin),
      g(e._zod, "optout", () => t.out._zod.optout),
      g(e._zod, "propValues", () => t.in._zod.propValues),
      (e._zod.parse = (r, n) => {
        if (n.direction === "backward") {
          let i = t.out._zod.run(r, n);
          return i instanceof Promise ? i.then((s) => ke(s, t.in, n)) : ke(i, t.in, n);
        }
        let o = t.in._zod.run(r, n);
        return o instanceof Promise ? o.then((i) => ke(i, t.out, n)) : ke(o, t.out, n);
      }));
  });
function ke(e, t, r) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues }, r);
}
var Bt = p("$ZodCodec", (e, t) => {
  (_.init(e, t),
    g(e._zod, "values", () => t.in._zod.values),
    g(e._zod, "optin", () => t.in._zod.optin),
    g(e._zod, "optout", () => t.out._zod.optout),
    g(e._zod, "propValues", () => t.in._zod.propValues),
    (e._zod.parse = (r, n) => {
      if ((n.direction || "forward") === "forward") {
        let i = t.in._zod.run(r, n);
        return i instanceof Promise ? i.then((s) => Pe(s, t, n)) : Pe(i, t, n);
      } else {
        let i = t.out._zod.run(r, n);
        return i instanceof Promise ? i.then((s) => Pe(s, t, n)) : Pe(i, t, n);
      }
    }));
});
function Pe(e, t, r) {
  if (e.issues.length) return ((e.aborted = !0), e);
  if ((r.direction || "forward") === "forward") {
    let o = t.transform(e.value, e);
    return o instanceof Promise ? o.then((i) => Ze(e, i, t.out, r)) : Ze(e, o, t.out, r);
  } else {
    let o = t.reverseTransform(e.value, e);
    return o instanceof Promise ? o.then((i) => Ze(e, i, t.in, r)) : Ze(e, o, t.in, r);
  }
}
function Ze(e, t, r, n) {
  return e.issues.length ? ((e.aborted = !0), e) : r._zod.run({ value: t, issues: e.issues }, n);
}
var ai = p("$ZodReadonly", (e, t) => {
  (_.init(e, t),
    g(e._zod, "propValues", () => t.innerType._zod.propValues),
    g(e._zod, "values", () => t.innerType._zod.values),
    g(e._zod, "optin", () => t.innerType?._zod?.optin),
    g(e._zod, "optout", () => t.innerType?._zod?.optout),
    (e._zod.parse = (r, n) => {
      if (n.direction === "backward") return t.innerType._zod.run(r, n);
      let o = t.innerType._zod.run(r, n);
      return o instanceof Promise ? o.then($r) : $r(o);
    }));
});
function $r(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
var li = p("$ZodTemplateLiteral", (e, t) => {
    _.init(e, t);
    let r = [];
    for (let n of t.parts)
      if (typeof n == "object" && n !== null) {
        if (!n._zod.pattern)
          throw new Error(
            `Invalid template literal part, no pattern found: ${[...n._zod.traits].shift()}`
          );
        let o = n._zod.pattern instanceof RegExp ? n._zod.pattern.source : n._zod.pattern;
        if (!o) throw new Error(`Invalid template literal part: ${n._zod.traits}`);
        let i = o.startsWith("^") ? 1 : 0,
          s = o.endsWith("$") ? o.length - 1 : o.length;
        r.push(o.slice(i, s));
      } else if (n === null || De.has(typeof n)) r.push(E(`${n}`));
      else throw new Error(`Invalid template literal part: ${n}`);
    ((e._zod.pattern = new RegExp(`^${r.join("")}$`)),
      (e._zod.parse = (n, o) =>
        typeof n.value != "string"
          ? (n.issues.push({ input: n.value, inst: e, expected: "string", code: "invalid_type" }),
            n)
          : ((e._zod.pattern.lastIndex = 0),
            e._zod.pattern.test(n.value) ||
              n.issues.push({
                input: n.value,
                inst: e,
                code: "invalid_format",
                format: t.format ?? "template_literal",
                pattern: e._zod.pattern.source,
              }),
            n)));
  }),
  pi = p(
    "$ZodFunction",
    (e, t) => (
      _.init(e, t),
      (e._def = t),
      (e._zod.def = t),
      (e.implement = (r) => {
        if (typeof r != "function") throw new Error("implement() must be called with a function");
        return function (...n) {
          let o = e._def.input ? ze(e._def.input, n) : n,
            i = Reflect.apply(r, this, o);
          return e._def.output ? ze(e._def.output, i) : i;
        };
      }),
      (e.implementAsync = (r) => {
        if (typeof r != "function")
          throw new Error("implementAsync() must be called with a function");
        return async function (...n) {
          let o = e._def.input ? await be(e._def.input, n) : n,
            i = await Reflect.apply(r, this, o);
          return e._def.output ? await be(e._def.output, i) : i;
        };
      }),
      (e._zod.parse = (r, n) =>
        typeof r.value != "function"
          ? (r.issues.push({ code: "invalid_type", expected: "function", input: r.value, inst: e }),
            r)
          : (e._def.output && e._def.output._zod.def.type === "promise"
              ? (r.value = e.implementAsync(r.value))
              : (r.value = e.implement(r.value)),
            r)),
      (e.input = (...r) => {
        let n = e.constructor;
        return Array.isArray(r[0])
          ? new n({
              type: "function",
              input: new Ir({ type: "tuple", items: r[0], rest: r[1] }),
              output: e._def.output,
            })
          : new n({ type: "function", input: r[0], output: e._def.output });
      }),
      (e.output = (r) => {
        let n = e.constructor;
        return new n({ type: "function", input: e._def.input, output: r });
      }),
      e
    )
  ),
  fi = p("$ZodPromise", (e, t) => {
    (_.init(e, t),
      (e._zod.parse = (r, n) =>
        Promise.resolve(r.value).then((o) => t.innerType._zod.run({ value: o, issues: [] }, n))));
  }),
  mi = p("$ZodLazy", (e, t) => {
    (_.init(e, t),
      g(e._zod, "innerType", () => t.getter()),
      g(e._zod, "pattern", () => e._zod.innerType?._zod?.pattern),
      g(e._zod, "propValues", () => e._zod.innerType?._zod?.propValues),
      g(e._zod, "optin", () => e._zod.innerType?._zod?.optin ?? void 0),
      g(e._zod, "optout", () => e._zod.innerType?._zod?.optout ?? void 0),
      (e._zod.parse = (r, n) => e._zod.innerType._zod.run(r, n)));
  }),
  di = p("$ZodCustom", (e, t) => {
    (x.init(e, t),
      _.init(e, t),
      (e._zod.parse = (r, n) => r),
      (e._zod.check = (r) => {
        let n = r.value,
          o = t.fn(n);
        if (o instanceof Promise) return o.then((i) => yr(i, r, n, e));
        yr(o, r, n, e);
      }));
  });
function yr(e, t, r, n) {
  if (!e) {
    let o = {
      code: "custom",
      input: r,
      inst: n,
      path: [...(n._zod.def.path ?? [])],
      continue: !n._zod.def.abort,
    };
    (n._zod.def.params && (o.params = n._zod.def.params), t.issues.push(G(o)));
  }
}
var _i = () => {
  let e = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" },
  };
  function t(o) {
    return e[o] ?? null;
  }
  let r = {
      regex: "input",
      email: "email address",
      url: "URL",
      emoji: "emoji",
      uuid: "UUID",
      uuidv4: "UUIDv4",
      uuidv6: "UUIDv6",
      nanoid: "nanoid",
      guid: "GUID",
      cuid: "cuid",
      cuid2: "cuid2",
      ulid: "ULID",
      xid: "XID",
      ksuid: "KSUID",
      datetime: "ISO datetime",
      date: "ISO date",
      time: "ISO time",
      duration: "ISO duration",
      ipv4: "IPv4 address",
      ipv6: "IPv6 address",
      mac: "MAC address",
      cidrv4: "IPv4 range",
      cidrv6: "IPv6 range",
      base64: "base64-encoded string",
      base64url: "base64url-encoded string",
      json_string: "JSON string",
      e164: "E.164 number",
      jwt: "JWT",
      template_literal: "input",
    },
    n = { nan: "NaN" };
  return (o) => {
    switch (o.code) {
      case "invalid_type": {
        let i = n[o.expected] ?? o.expected,
          s = Je(o.input),
          u = n[s] ?? s;
        return `Invalid input: expected ${i}, received ${u}`;
      }
      case "invalid_value":
        return o.values.length === 1
          ? `Invalid input: expected ${me(o.values[0])}`
          : `Invalid option: expected one of ${le(o.values, "|")}`;
      case "too_big": {
        let i = o.inclusive ? "<=" : "<",
          s = t(o.origin);
        return s
          ? `Too big: expected ${o.origin ?? "value"} to have ${i}${o.maximum.toString()} ${s.unit ?? "elements"}`
          : `Too big: expected ${o.origin ?? "value"} to be ${i}${o.maximum.toString()}`;
      }
      case "too_small": {
        let i = o.inclusive ? ">=" : ">",
          s = t(o.origin);
        return s
          ? `Too small: expected ${o.origin} to have ${i}${o.minimum.toString()} ${s.unit}`
          : `Too small: expected ${o.origin} to be ${i}${o.minimum.toString()}`;
      }
      case "invalid_format": {
        let i = o;
        return i.format === "starts_with"
          ? `Invalid string: must start with "${i.prefix}"`
          : i.format === "ends_with"
            ? `Invalid string: must end with "${i.suffix}"`
            : i.format === "includes"
              ? `Invalid string: must include "${i.includes}"`
              : i.format === "regex"
                ? `Invalid string: must match pattern ${i.pattern}`
                : `Invalid ${r[i.format] ?? o.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${o.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${o.keys.length > 1 ? "s" : ""}: ${le(o.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${o.origin}`;
      case "invalid_union":
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${o.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Tr() {
  return { localeError: _i() };
}
var Kt = {};
ae(Kt, { en: () => Tr });
var jr,
  gi = Symbol("ZodOutput"),
  vi = Symbol("ZodInput"),
  Oe = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(t, ...r) {
      let n = r[0];
      return (
        this._map.set(t, n),
        n && typeof n == "object" && "id" in n && this._idmap.set(n.id, t),
        this
      );
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(t) {
      let r = this._map.get(t);
      return (
        r && typeof r == "object" && "id" in r && this._idmap.delete(r.id),
        this._map.delete(t),
        this
      );
    }
    get(t) {
      let r = t._zod.parent;
      if (r) {
        let n = { ...(this.get(r) ?? {}) };
        delete n.id;
        let o = { ...n, ...this._map.get(t) };
        return Object.keys(o).length ? o : void 0;
      }
      return this._map.get(t);
    }
    has(t) {
      return this._map.has(t);
    }
  };
function Nr() {
  return new Oe();
}
(jr = globalThis).__zod_globalRegistry ?? (jr.__zod_globalRegistry = Nr());
var D = globalThis.__zod_globalRegistry;
function xi(e, t) {
  return new e({ type: "string", ...f(t) });
}
function bi(e, t) {
  return new e({ type: "string", coerce: !0, ...f(t) });
}
function $i(e, t) {
  return new e({ type: "string", format: "email", check: "string_format", abort: !1, ...f(t) });
}
function yi(e, t) {
  return new e({ type: "string", format: "guid", check: "string_format", abort: !1, ...f(t) });
}
function wi(e, t) {
  return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, ...f(t) });
}
function ki(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...f(t),
  });
}
function Pi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...f(t),
  });
}
function Zi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...f(t),
  });
}
function Si(e, t) {
  return new e({ type: "string", format: "url", check: "string_format", abort: !1, ...f(t) });
}
function Ei(e, t) {
  return new e({ type: "string", format: "emoji", check: "string_format", abort: !1, ...f(t) });
}
function Oi(e, t) {
  return new e({ type: "string", format: "nanoid", check: "string_format", abort: !1, ...f(t) });
}
function Ii(e, t) {
  return new e({ type: "string", format: "cuid", check: "string_format", abort: !1, ...f(t) });
}
function Ai(e, t) {
  return new e({ type: "string", format: "cuid2", check: "string_format", abort: !1, ...f(t) });
}
function Ti(e, t) {
  return new e({ type: "string", format: "ulid", check: "string_format", abort: !1, ...f(t) });
}
function ji(e, t) {
  return new e({ type: "string", format: "xid", check: "string_format", abort: !1, ...f(t) });
}
function Ni(e, t) {
  return new e({ type: "string", format: "ksuid", check: "string_format", abort: !1, ...f(t) });
}
function Ci(e, t) {
  return new e({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...f(t) });
}
function Ri(e, t) {
  return new e({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...f(t) });
}
function Li(e, t) {
  return new e({ type: "string", format: "mac", check: "string_format", abort: !1, ...f(t) });
}
function Fi(e, t) {
  return new e({ type: "string", format: "cidrv4", check: "string_format", abort: !1, ...f(t) });
}
function Di(e, t) {
  return new e({ type: "string", format: "cidrv6", check: "string_format", abort: !1, ...f(t) });
}
function Mi(e, t) {
  return new e({ type: "string", format: "base64", check: "string_format", abort: !1, ...f(t) });
}
function Ui(e, t) {
  return new e({ type: "string", format: "base64url", check: "string_format", abort: !1, ...f(t) });
}
function Vi(e, t) {
  return new e({ type: "string", format: "e164", check: "string_format", abort: !1, ...f(t) });
}
function Ji(e, t) {
  return new e({ type: "string", format: "jwt", check: "string_format", abort: !1, ...f(t) });
}
var Bi = { Any: null, Minute: -1, Second: 0, Millisecond: 3, Microsecond: 6 };
function Ki(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...f(t),
  });
}
function Wi(e, t) {
  return new e({ type: "string", format: "date", check: "string_format", ...f(t) });
}
function Gi(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...f(t),
  });
}
function qi(e, t) {
  return new e({ type: "string", format: "duration", check: "string_format", ...f(t) });
}
function Xi(e, t) {
  return new e({ type: "number", checks: [], ...f(t) });
}
function Yi(e, t) {
  return new e({ type: "number", coerce: !0, checks: [], ...f(t) });
}
function Hi(e, t) {
  return new e({ type: "number", check: "number_format", abort: !1, format: "safeint", ...f(t) });
}
function Qi(e, t) {
  return new e({ type: "number", check: "number_format", abort: !1, format: "float32", ...f(t) });
}
function es(e, t) {
  return new e({ type: "number", check: "number_format", abort: !1, format: "float64", ...f(t) });
}
function ts(e, t) {
  return new e({ type: "number", check: "number_format", abort: !1, format: "int32", ...f(t) });
}
function rs(e, t) {
  return new e({ type: "number", check: "number_format", abort: !1, format: "uint32", ...f(t) });
}
function ns(e, t) {
  return new e({ type: "boolean", ...f(t) });
}
function os(e, t) {
  return new e({ type: "boolean", coerce: !0, ...f(t) });
}
function is(e, t) {
  return new e({ type: "bigint", ...f(t) });
}
function ss(e, t) {
  return new e({ type: "bigint", coerce: !0, ...f(t) });
}
function us(e, t) {
  return new e({ type: "bigint", check: "bigint_format", abort: !1, format: "int64", ...f(t) });
}
function cs(e, t) {
  return new e({ type: "bigint", check: "bigint_format", abort: !1, format: "uint64", ...f(t) });
}
function as(e, t) {
  return new e({ type: "symbol", ...f(t) });
}
function ls(e, t) {
  return new e({ type: "undefined", ...f(t) });
}
function ps(e, t) {
  return new e({ type: "null", ...f(t) });
}
function fs(e) {
  return new e({ type: "any" });
}
function ms(e) {
  return new e({ type: "unknown" });
}
function ds(e, t) {
  return new e({ type: "never", ...f(t) });
}
function hs(e, t) {
  return new e({ type: "void", ...f(t) });
}
function _s(e, t) {
  return new e({ type: "date", ...f(t) });
}
function gs(e, t) {
  return new e({ type: "date", coerce: !0, ...f(t) });
}
function vs(e, t) {
  return new e({ type: "nan", ...f(t) });
}
function Cr(e, t) {
  return new _e({ check: "less_than", ...f(t), value: e, inclusive: !1 });
}
function Rr(e, t) {
  return new _e({ check: "less_than", ...f(t), value: e, inclusive: !0 });
}
function Lr(e, t) {
  return new ge({ check: "greater_than", ...f(t), value: e, inclusive: !1 });
}
function Fr(e, t) {
  return new ge({ check: "greater_than", ...f(t), value: e, inclusive: !0 });
}
function zs(e) {
  return Lr(0, e);
}
function xs(e) {
  return Cr(0, e);
}
function bs(e) {
  return Rr(0, e);
}
function $s(e) {
  return Fr(0, e);
}
function ys(e, t) {
  return new xt({ check: "multiple_of", ...f(t), value: e });
}
function ws(e, t) {
  return new yt({ check: "max_size", ...f(t), maximum: e });
}
function ks(e, t) {
  return new wt({ check: "min_size", ...f(t), minimum: e });
}
function Ps(e, t) {
  return new kt({ check: "size_equals", ...f(t), size: e });
}
function Zs(e, t) {
  return new Pt({ check: "max_length", ...f(t), maximum: e });
}
function Ss(e, t) {
  return new Zt({ check: "min_length", ...f(t), minimum: e });
}
function Es(e, t) {
  return new St({ check: "length_equals", ...f(t), length: e });
}
function Os(e, t) {
  return new Et({ check: "string_format", format: "regex", ...f(t), pattern: e });
}
function Is(e) {
  return new Ot({ check: "string_format", format: "lowercase", ...f(e) });
}
function As(e) {
  return new It({ check: "string_format", format: "uppercase", ...f(e) });
}
function Ts(e, t) {
  return new At({ check: "string_format", format: "includes", ...f(t), includes: e });
}
function js(e, t) {
  return new Tt({ check: "string_format", format: "starts_with", ...f(t), prefix: e });
}
function Ns(e, t) {
  return new jt({ check: "string_format", format: "ends_with", ...f(t), suffix: e });
}
function Cs(e, t, r) {
  return new Nt({ check: "property", property: e, schema: t, ...f(r) });
}
function Rs(e, t) {
  return new Ct({ check: "mime_type", mime: e, ...f(t) });
}
function X(e) {
  return new Rt({ check: "overwrite", tx: e });
}
function Ls(e) {
  return X((t) => t.normalize(e));
}
function Fs() {
  return X((e) => e.trim());
}
function Ds() {
  return X((e) => e.toLowerCase());
}
function Ms() {
  return X((e) => e.toUpperCase());
}
function Us() {
  return X((e) => Re(e));
}
function Vs(e, t, r) {
  return new e({ type: "array", element: t, ...f(r) });
}
function Js(e, t, r) {
  return new e({ type: "union", options: t, ...f(r) });
}
function Bs(e, t, r) {
  return new e({ type: "union", options: t, inclusive: !1, ...f(r) });
}
function Ks(e, t, r, n) {
  return new e({ type: "union", options: r, discriminator: t, ...f(n) });
}
function Ws(e, t, r) {
  return new e({ type: "intersection", left: t, right: r });
}
function Gs(e, t, r, n) {
  let o = r instanceof _,
    i = o ? n : r,
    s = o ? r : null;
  return new e({ type: "tuple", items: t, rest: s, ...f(i) });
}
function qs(e, t, r, n) {
  return new e({ type: "record", keyType: t, valueType: r, ...f(n) });
}
function Xs(e, t, r, n) {
  return new e({ type: "map", keyType: t, valueType: r, ...f(n) });
}
function Ys(e, t, r) {
  return new e({ type: "set", valueType: t, ...f(r) });
}
function Hs(e, t, r) {
  let n = Array.isArray(t) ? Object.fromEntries(t.map((o) => [o, o])) : t;
  return new e({ type: "enum", entries: n, ...f(r) });
}
function Qs(e, t, r) {
  return new e({ type: "enum", entries: t, ...f(r) });
}
function eu(e, t, r) {
  return new e({ type: "literal", values: Array.isArray(t) ? t : [t], ...f(r) });
}
function tu(e, t) {
  return new e({ type: "file", ...f(t) });
}
function ru(e, t) {
  return new e({ type: "transform", transform: t });
}
function nu(e, t) {
  return new e({ type: "optional", innerType: t });
}
function ou(e, t) {
  return new e({ type: "nullable", innerType: t });
}
function iu(e, t, r) {
  return new e({
    type: "default",
    innerType: t,
    get defaultValue() {
      return typeof r == "function" ? r() : Fe(r);
    },
  });
}
function su(e, t, r) {
  return new e({ type: "nonoptional", innerType: t, ...f(r) });
}
function uu(e, t) {
  return new e({ type: "success", innerType: t });
}
function cu(e, t, r) {
  return new e({ type: "catch", innerType: t, catchValue: typeof r == "function" ? r : () => r });
}
function au(e, t, r) {
  return new e({ type: "pipe", in: t, out: r });
}
function lu(e, t) {
  return new e({ type: "readonly", innerType: t });
}
function pu(e, t, r) {
  return new e({ type: "template_literal", parts: t, ...f(r) });
}
function fu(e, t) {
  return new e({ type: "lazy", getter: t });
}
function mu(e, t) {
  return new e({ type: "promise", innerType: t });
}
function du(e, t, r) {
  let n = f(r);
  return (n.abort ?? (n.abort = !0), new e({ type: "custom", check: "custom", fn: t, ...n }));
}
function hu(e, t, r) {
  return new e({ type: "custom", check: "custom", fn: t, ...f(r) });
}
function _u(e) {
  let t = Dr(
    (r) => (
      (r.addIssue = (n) => {
        if (typeof n == "string") r.issues.push(G(n, r.value, t._zod.def));
        else {
          let o = n;
          (o.fatal && (o.continue = !1),
            o.code ?? (o.code = "custom"),
            o.input ?? (o.input = r.value),
            o.inst ?? (o.inst = t),
            o.continue ?? (o.continue = !t._zod.def.abort),
            r.issues.push(G(o)));
        }
      }),
      e(r.value, r)
    )
  );
  return t;
}
function Dr(e, t) {
  let r = new x({ check: "custom", ...f(t) });
  return ((r._zod.check = e), r);
}
function gu(e) {
  let t = new x({ check: "describe" });
  return (
    (t._zod.onattach = [
      (r) => {
        let n = D.get(r) ?? {};
        D.add(r, { ...n, description: e });
      },
    ]),
    (t._zod.check = () => {}),
    t
  );
}
function vu(e) {
  let t = new x({ check: "meta" });
  return (
    (t._zod.onattach = [
      (r) => {
        let n = D.get(r) ?? {};
        D.add(r, { ...n, ...e });
      },
    ]),
    (t._zod.check = () => {}),
    t
  );
}
function zu(e, t) {
  let r = f(t),
    n = r.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
    o = r.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  r.case !== "sensitive" &&
    ((n = n.map((h) => (typeof h == "string" ? h.toLowerCase() : h))),
    (o = o.map((h) => (typeof h == "string" ? h.toLowerCase() : h))));
  let i = new Set(n),
    s = new Set(o),
    u = e.Codec ?? Bt,
    c = e.Boolean ?? Vt,
    a = e.String ?? Ee,
    l = new a({ type: "string", error: r.error }),
    m = new c({ type: "boolean", error: r.error }),
    d = new u({
      type: "pipe",
      in: l,
      out: m,
      transform: (h, $) => {
        let b = h;
        return (
          r.case !== "sensitive" && (b = b.toLowerCase()),
          i.has(b)
            ? !0
            : s.has(b)
              ? !1
              : ($.issues.push({
                  code: "invalid_value",
                  expected: "stringbool",
                  values: [...i, ...s],
                  input: $.value,
                  inst: d,
                  continue: !1,
                }),
                {})
        );
      },
      reverseTransform: (h, $) => (h === !0 ? n[0] || "true" : o[0] || "false"),
      error: r.error,
    });
  return d;
}
function xu(e, t, r, n = {}) {
  let o = f(n),
    i = {
      ...f(n),
      check: "string_format",
      type: "string",
      format: t,
      fn: typeof r == "function" ? r : (u) => r.test(u),
      ...o,
    };
  return (r instanceof RegExp && (i.pattern = r), new e(i));
}
function M(e) {
  let t = e?.target ?? "draft-2020-12";
  return (
    t === "draft-4" && (t = "draft-04"),
    t === "draft-7" && (t = "draft-07"),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? D,
      target: t,
      unrepresentable: e?.unrepresentable ?? "throw",
      override: e?.override ?? (() => {}),
      io: e?.io ?? "output",
      counter: 0,
      seen: new Map(),
      cycles: e?.cycles ?? "ref",
      reused: e?.reused ?? "inline",
      external: e?.external ?? void 0,
    }
  );
}
function v(e, t, r = { path: [], schemaPath: [] }) {
  var n;
  let o = e._zod.def,
    i = t.seen.get(e);
  if (i) return (i.count++, r.schemaPath.includes(e) && (i.cycle = r.path), i.schema);
  let s = { schema: {}, count: 1, cycle: void 0, path: r.path };
  t.seen.set(e, s);
  let u = e._zod.toJSONSchema?.();
  if (u) s.schema = u;
  else {
    let l = { ...r, schemaPath: [...r.schemaPath, e], path: r.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, s.schema, l);
    else {
      let d = s.schema,
        h = t.processors[o.type];
      if (!h) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      h(e, t, d, l);
    }
    let m = e._zod.parent;
    m && (s.ref || (s.ref = m), v(m, t, l), (t.seen.get(m).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && Object.assign(s.schema, c),
    t.io === "input" && y(e) && (delete s.schema.examples, delete s.schema.default),
    t.io === "input" &&
      s.schema._prefault &&
      ((n = s.schema).default ?? (n.default = s.schema._prefault)),
    delete s.schema._prefault,
    t.seen.get(e).schema
  );
}
function U(e, t) {
  let r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  let n = new Map();
  for (let s of e.seen.entries()) {
    let u = e.metadataRegistry.get(s[0])?.id;
    if (u) {
      let c = n.get(u);
      if (c && c !== s[0])
        throw new Error(
          `Duplicate schema id "${u}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`
        );
      n.set(u, s[0]);
    }
  }
  let o = (s) => {
      let u = e.target === "draft-2020-12" ? "$defs" : "definitions";
      if (e.external) {
        let m = e.external.registry.get(s[0])?.id,
          d = e.external.uri ?? (($) => $);
        if (m) return { ref: d(m) };
        let h = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
        return ((s[1].defId = h), { defId: h, ref: `${d("__shared")}#/${u}/${h}` });
      }
      if (s[1] === r) return { ref: "#" };
      let a = `#/${u}/`,
        l = s[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: l, ref: a + l };
    },
    i = (s) => {
      if (s[1].schema.$ref) return;
      let u = s[1],
        { ref: c, defId: a } = o(s);
      ((u.def = { ...u.schema }), a && (u.defId = a));
      let l = u.schema;
      for (let m in l) delete l[m];
      l.$ref = c;
    };
  if (e.cycles === "throw")
    for (let s of e.seen.entries()) {
      let u = s[1];
      if (u.cycle)
        throw new Error(`Cycle detected: #/${u.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let s of e.seen.entries()) {
    let u = s[1];
    if (t === s[0]) {
      i(s);
      continue;
    }
    if (e.external) {
      let a = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && a) {
        i(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      i(s);
      continue;
    }
    if (u.cycle) {
      i(s);
      continue;
    }
    if (u.count > 1 && e.reused === "ref") {
      i(s);
      continue;
    }
  }
}
function V(e, t) {
  let r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  let n = (s) => {
    let u = e.seen.get(s);
    if (u.ref === null) return;
    let c = u.def ?? u.schema,
      a = { ...c },
      l = u.ref;
    if (((u.ref = null), l)) {
      n(l);
      let d = e.seen.get(l),
        h = d.schema;
      if (
        (h.$ref &&
        (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0")
          ? ((c.allOf = c.allOf ?? []), c.allOf.push(h))
          : Object.assign(c, h),
        Object.assign(c, a),
        s._zod.parent === l)
      )
        for (let b in c) b === "$ref" || b === "allOf" || b in a || delete c[b];
      if (h.$ref && d.def)
        for (let b in c)
          b === "$ref" ||
            b === "allOf" ||
            (b in d.def && JSON.stringify(c[b]) === JSON.stringify(d.def[b]) && delete c[b]);
    }
    let m = s._zod.parent;
    if (m && m !== l) {
      n(m);
      let d = e.seen.get(m);
      if (d?.schema.$ref && ((c.$ref = d.schema.$ref), d.def))
        for (let h in c)
          h === "$ref" ||
            h === "allOf" ||
            (h in d.def && JSON.stringify(c[h]) === JSON.stringify(d.def[h]) && delete c[h]);
    }
    e.override({ zodSchema: s, jsonSchema: c, path: u.path ?? [] });
  };
  for (let s of [...e.seen.entries()].reverse()) n(s[0]);
  let o = {};
  if (
    (e.target === "draft-2020-12"
      ? (o.$schema = "https://json-schema.org/draft/2020-12/schema")
      : e.target === "draft-07"
        ? (o.$schema = "http://json-schema.org/draft-07/schema#")
        : e.target === "draft-04"
          ? (o.$schema = "http://json-schema.org/draft-04/schema#")
          : e.target,
    e.external?.uri)
  ) {
    let s = e.external.registry.get(t)?.id;
    if (!s) throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(s);
  }
  Object.assign(o, r.def ?? r.schema);
  let i = e.external?.defs ?? {};
  for (let s of e.seen.entries()) {
    let u = s[1];
    u.def && u.defId && (i[u.defId] = u.def);
  }
  e.external ||
    (Object.keys(i).length > 0 &&
      (e.target === "draft-2020-12" ? (o.$defs = i) : (o.definitions = i)));
  try {
    let s = JSON.parse(JSON.stringify(o));
    return (
      Object.defineProperty(s, "~standard", {
        value: {
          ...t["~standard"],
          jsonSchema: {
            input: Wt(t, "input", e.processors),
            output: Wt(t, "output", e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      s
    );
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function y(e, t) {
  let r = t ?? { seen: new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  let n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return y(n.element, r);
  if (n.type === "set") return y(n.valueType, r);
  if (n.type === "lazy") return y(n.getter(), r);
  if (
    n.type === "promise" ||
    n.type === "optional" ||
    n.type === "nonoptional" ||
    n.type === "nullable" ||
    n.type === "readonly" ||
    n.type === "default" ||
    n.type === "prefault"
  )
    return y(n.innerType, r);
  if (n.type === "intersection") return y(n.left, r) || y(n.right, r);
  if (n.type === "record" || n.type === "map") return y(n.keyType, r) || y(n.valueType, r);
  if (n.type === "pipe") return y(n.in, r) || y(n.out, r);
  if (n.type === "object") {
    for (let o in n.shape) if (y(n.shape[o], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (let o of n.options) if (y(o, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (let o of n.items) if (y(o, r)) return !0;
    return !!(n.rest && y(n.rest, r));
  }
  return !1;
}
var bu =
    (e, t = {}) =>
    (r) => {
      let n = M({ ...r, processors: t });
      return (v(e, n), U(n, e), V(n, e));
    },
  Wt =
    (e, t, r = {}) =>
    (n) => {
      let { libraryOptions: o, target: i } = n ?? {},
        s = M({ ...(o ?? {}), target: i, io: t, processors: r });
      return (v(e, s), U(s, e), V(s, e));
    };
var $u = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" },
  yu = (e, t, r, n) => {
    let o = r;
    o.type = "string";
    let { minimum: i, maximum: s, format: u, patterns: c, contentEncoding: a } = e._zod.bag;
    if (
      (typeof i == "number" && (o.minLength = i),
      typeof s == "number" && (o.maxLength = s),
      u &&
        ((o.format = $u[u] ?? u),
        o.format === "" && delete o.format,
        u === "time" && delete o.format),
      a && (o.contentEncoding = a),
      c && c.size > 0)
    ) {
      let l = [...c];
      l.length === 1
        ? (o.pattern = l[0].source)
        : l.length > 1 &&
          (o.allOf = [
            ...l.map((m) => ({
              ...(t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0"
                ? { type: "string" }
                : {}),
              pattern: m.source,
            })),
          ]);
    }
  },
  wu = (e, t, r, n) => {
    let o = r,
      {
        minimum: i,
        maximum: s,
        format: u,
        multipleOf: c,
        exclusiveMaximum: a,
        exclusiveMinimum: l,
      } = e._zod.bag;
    (typeof u == "string" && u.includes("int") ? (o.type = "integer") : (o.type = "number"),
      typeof l == "number" &&
        (t.target === "draft-04" || t.target === "openapi-3.0"
          ? ((o.minimum = l), (o.exclusiveMinimum = !0))
          : (o.exclusiveMinimum = l)),
      typeof i == "number" &&
        ((o.minimum = i),
        typeof l == "number" &&
          t.target !== "draft-04" &&
          (l >= i ? delete o.minimum : delete o.exclusiveMinimum)),
      typeof a == "number" &&
        (t.target === "draft-04" || t.target === "openapi-3.0"
          ? ((o.maximum = a), (o.exclusiveMaximum = !0))
          : (o.exclusiveMaximum = a)),
      typeof s == "number" &&
        ((o.maximum = s),
        typeof a == "number" &&
          t.target !== "draft-04" &&
          (a <= s ? delete o.maximum : delete o.exclusiveMaximum)),
      typeof c == "number" && (o.multipleOf = c));
  },
  ku = (e, t, r, n) => {
    r.type = "boolean";
  },
  Pu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("BigInt cannot be represented in JSON Schema");
  },
  Zu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("Symbols cannot be represented in JSON Schema");
  },
  Su = (e, t, r, n) => {
    t.target === "openapi-3.0"
      ? ((r.type = "string"), (r.nullable = !0), (r.enum = [null]))
      : (r.type = "null");
  },
  Eu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("Undefined cannot be represented in JSON Schema");
  },
  Ou = (e, t, r, n) => {
    if (t.unrepresentable === "throw") throw new Error("Void cannot be represented in JSON Schema");
  },
  Iu = (e, t, r, n) => {
    r.not = {};
  },
  Au = (e, t, r, n) => {},
  Tu = (e, t, r, n) => {},
  ju = (e, t, r, n) => {
    if (t.unrepresentable === "throw") throw new Error("Date cannot be represented in JSON Schema");
  },
  Nu = (e, t, r, n) => {
    let o = e._zod.def,
      i = Q(o.entries);
    (i.every((s) => typeof s == "number") && (r.type = "number"),
      i.every((s) => typeof s == "string") && (r.type = "string"),
      (r.enum = i));
  },
  Cu = (e, t, r, n) => {
    let o = e._zod.def,
      i = [];
    for (let s of o.values)
      if (s === void 0) {
        if (t.unrepresentable === "throw")
          throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      } else if (typeof s == "bigint") {
        if (t.unrepresentable === "throw")
          throw new Error("BigInt literals cannot be represented in JSON Schema");
        i.push(Number(s));
      } else i.push(s);
    if (i.length !== 0)
      if (i.length === 1) {
        let s = i[0];
        ((r.type = s === null ? "null" : typeof s),
          t.target === "draft-04" || t.target === "openapi-3.0" ? (r.enum = [s]) : (r.const = s));
      } else
        (i.every((s) => typeof s == "number") && (r.type = "number"),
          i.every((s) => typeof s == "string") && (r.type = "string"),
          i.every((s) => typeof s == "boolean") && (r.type = "boolean"),
          i.every((s) => s === null) && (r.type = "null"),
          (r.enum = i));
  },
  Ru = (e, t, r, n) => {
    if (t.unrepresentable === "throw") throw new Error("NaN cannot be represented in JSON Schema");
  },
  Lu = (e, t, r, n) => {
    let o = r,
      i = e._zod.pattern;
    if (!i) throw new Error("Pattern not found in template literal");
    ((o.type = "string"), (o.pattern = i.source));
  },
  Fu = (e, t, r, n) => {
    let o = r,
      i = { type: "string", format: "binary", contentEncoding: "binary" },
      { minimum: s, maximum: u, mime: c } = e._zod.bag;
    (s !== void 0 && (i.minLength = s),
      u !== void 0 && (i.maxLength = u),
      c
        ? c.length === 1
          ? ((i.contentMediaType = c[0]), Object.assign(o, i))
          : (Object.assign(o, i), (o.anyOf = c.map((a) => ({ contentMediaType: a }))))
        : Object.assign(o, i));
  },
  Du = (e, t, r, n) => {
    r.type = "boolean";
  },
  Mu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("Custom types cannot be represented in JSON Schema");
  },
  Uu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("Function types cannot be represented in JSON Schema");
  },
  Vu = (e, t, r, n) => {
    if (t.unrepresentable === "throw")
      throw new Error("Transforms cannot be represented in JSON Schema");
  },
  Ju = (e, t, r, n) => {
    if (t.unrepresentable === "throw") throw new Error("Map cannot be represented in JSON Schema");
  },
  Bu = (e, t, r, n) => {
    if (t.unrepresentable === "throw") throw new Error("Set cannot be represented in JSON Schema");
  },
  Ku = (e, t, r, n) => {
    let o = r,
      i = e._zod.def,
      { minimum: s, maximum: u } = e._zod.bag;
    (typeof s == "number" && (o.minItems = s),
      typeof u == "number" && (o.maxItems = u),
      (o.type = "array"),
      (o.items = v(i.element, t, { ...n, path: [...n.path, "items"] })));
  },
  Wu = (e, t, r, n) => {
    let o = r,
      i = e._zod.def;
    ((o.type = "object"), (o.properties = {}));
    let s = i.shape;
    for (let a in s) o.properties[a] = v(s[a], t, { ...n, path: [...n.path, "properties", a] });
    let u = new Set(Object.keys(s)),
      c = new Set(
        [...u].filter((a) => {
          let l = i.shape[a]._zod;
          return t.io === "input" ? l.optin === void 0 : l.optout === void 0;
        })
      );
    (c.size > 0 && (o.required = Array.from(c)),
      i.catchall?._zod.def.type === "never"
        ? (o.additionalProperties = !1)
        : i.catchall
          ? i.catchall &&
            (o.additionalProperties = v(i.catchall, t, {
              ...n,
              path: [...n.path, "additionalProperties"],
            }))
          : t.io === "output" && (o.additionalProperties = !1));
  },
  Gu = (e, t, r, n) => {
    let o = e._zod.def,
      i = o.inclusive === !1,
      s = o.options.map((u, c) => v(u, t, { ...n, path: [...n.path, i ? "oneOf" : "anyOf", c] }));
    i ? (r.oneOf = s) : (r.anyOf = s);
  },
  qu = (e, t, r, n) => {
    let o = e._zod.def,
      i = v(o.left, t, { ...n, path: [...n.path, "allOf", 0] }),
      s = v(o.right, t, { ...n, path: [...n.path, "allOf", 1] }),
      u = (a) => "allOf" in a && Object.keys(a).length === 1,
      c = [...(u(i) ? i.allOf : [i]), ...(u(s) ? s.allOf : [s])];
    r.allOf = c;
  },
  Xu = (e, t, r, n) => {
    let o = r,
      i = e._zod.def;
    o.type = "array";
    let s = t.target === "draft-2020-12" ? "prefixItems" : "items",
      u = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems",
      c = i.items.map((d, h) => v(d, t, { ...n, path: [...n.path, s, h] })),
      a = i.rest
        ? v(i.rest, t, {
            ...n,
            path: [...n.path, u, ...(t.target === "openapi-3.0" ? [i.items.length] : [])],
          })
        : null;
    t.target === "draft-2020-12"
      ? ((o.prefixItems = c), a && (o.items = a))
      : t.target === "openapi-3.0"
        ? ((o.items = { anyOf: c }),
          a && o.items.anyOf.push(a),
          (o.minItems = c.length),
          a || (o.maxItems = c.length))
        : ((o.items = c), a && (o.additionalItems = a));
    let { minimum: l, maximum: m } = e._zod.bag;
    (typeof l == "number" && (o.minItems = l), typeof m == "number" && (o.maxItems = m));
  },
  Yu = (e, t, r, n) => {
    let o = r,
      i = e._zod.def;
    o.type = "object";
    let s = i.keyType,
      c = s._zod.bag?.patterns;
    if (i.mode === "loose" && c && c.size > 0) {
      let l = v(i.valueType, t, { ...n, path: [...n.path, "patternProperties", "*"] });
      o.patternProperties = {};
      for (let m of c) o.patternProperties[m.source] = l;
    } else
      ((t.target === "draft-07" || t.target === "draft-2020-12") &&
        (o.propertyNames = v(i.keyType, t, { ...n, path: [...n.path, "propertyNames"] })),
        (o.additionalProperties = v(i.valueType, t, {
          ...n,
          path: [...n.path, "additionalProperties"],
        })));
    let a = s._zod.values;
    if (a) {
      let l = [...a].filter((m) => typeof m == "string" || typeof m == "number");
      l.length > 0 && (o.required = l);
    }
  },
  Hu = (e, t, r, n) => {
    let o = e._zod.def,
      i = v(o.innerType, t, n),
      s = t.seen.get(e);
    t.target === "openapi-3.0"
      ? ((s.ref = o.innerType), (r.nullable = !0))
      : (r.anyOf = [i, { type: "null" }]);
  },
  Qu = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    i.ref = o.innerType;
  },
  ec = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    ((i.ref = o.innerType), (r.default = JSON.parse(JSON.stringify(o.defaultValue))));
  },
  tc = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    ((i.ref = o.innerType),
      t.io === "input" && (r._prefault = JSON.parse(JSON.stringify(o.defaultValue))));
  },
  rc = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    i.ref = o.innerType;
    let s;
    try {
      s = o.catchValue(void 0);
    } catch {
      throw new Error("Dynamic catch values are not supported in JSON Schema");
    }
    r.default = s;
  },
  nc = (e, t, r, n) => {
    let o = e._zod.def,
      i = t.io === "input" ? (o.in._zod.def.type === "transform" ? o.out : o.in) : o.out;
    v(i, t, n);
    let s = t.seen.get(e);
    s.ref = i;
  },
  oc = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    ((i.ref = o.innerType), (r.readOnly = !0));
  },
  ic = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    i.ref = o.innerType;
  },
  sc = (e, t, r, n) => {
    let o = e._zod.def;
    v(o.innerType, t, n);
    let i = t.seen.get(e);
    i.ref = o.innerType;
  },
  uc = (e, t, r, n) => {
    let o = e._zod.innerType;
    v(o, t, n);
    let i = t.seen.get(e);
    i.ref = o;
  },
  Ie = {
    string: yu,
    number: wu,
    boolean: ku,
    bigint: Pu,
    symbol: Zu,
    null: Su,
    undefined: Eu,
    void: Ou,
    never: Iu,
    any: Au,
    unknown: Tu,
    date: ju,
    enum: Nu,
    literal: Cu,
    nan: Ru,
    template_literal: Lu,
    file: Fu,
    success: Du,
    custom: Mu,
    function: Uu,
    transform: Vu,
    map: Ju,
    set: Bu,
    array: Ku,
    object: Wu,
    union: Gu,
    intersection: qu,
    tuple: Xu,
    record: Yu,
    nullable: Hu,
    nonoptional: Qu,
    default: ec,
    prefault: tc,
    catch: rc,
    pipe: nc,
    readonly: oc,
    promise: ic,
    optional: sc,
    lazy: uc,
  };
function Mr(e, t) {
  if ("_idmap" in e) {
    let n = e,
      o = M({ ...t, processors: Ie }),
      i = {};
    for (let c of n._idmap.entries()) {
      let [a, l] = c;
      v(l, o);
    }
    let s = {},
      u = { registry: n, uri: t?.uri, defs: i };
    o.external = u;
    for (let c of n._idmap.entries()) {
      let [a, l] = c;
      (U(o, l), (s[a] = V(o, l)));
    }
    if (Object.keys(i).length > 0) {
      let c = o.target === "draft-2020-12" ? "$defs" : "definitions";
      s.__shared = { [c]: i };
    }
    return { schemas: s };
  }
  let r = M({ ...t, processors: Ie });
  return (v(e, r), U(r, e), V(r, e));
}
var cc = {};
ae(cc, {
  $ZodAny: () => Ro,
  $ZodArray: () => Uo,
  $ZodAsyncError: () => I,
  $ZodBase64: () => Zo,
  $ZodBase64URL: () => So,
  $ZodBigInt: () => Zr,
  $ZodBigIntFormat: () => To,
  $ZodBoolean: () => Vt,
  $ZodCIDRv4: () => ko,
  $ZodCIDRv6: () => Po,
  $ZodCUID: () => fo,
  $ZodCUID2: () => mo,
  $ZodCatch: () => si,
  $ZodCheck: () => x,
  $ZodCheckBigIntFormat: () => $t,
  $ZodCheckEndsWith: () => jt,
  $ZodCheckGreaterThan: () => ge,
  $ZodCheckIncludes: () => At,
  $ZodCheckLengthEquals: () => St,
  $ZodCheckLessThan: () => _e,
  $ZodCheckLowerCase: () => Ot,
  $ZodCheckMaxLength: () => Pt,
  $ZodCheckMaxSize: () => yt,
  $ZodCheckMimeType: () => Ct,
  $ZodCheckMinLength: () => Zt,
  $ZodCheckMinSize: () => wt,
  $ZodCheckMultipleOf: () => xt,
  $ZodCheckNumberFormat: () => bt,
  $ZodCheckOverwrite: () => Rt,
  $ZodCheckProperty: () => Nt,
  $ZodCheckRegex: () => Et,
  $ZodCheckSizeEquals: () => kt,
  $ZodCheckStartsWith: () => Tt,
  $ZodCheckStringFormat: () => q,
  $ZodCheckUpperCase: () => It,
  $ZodCodec: () => Bt,
  $ZodCustom: () => di,
  $ZodCustomStringFormat: () => Io,
  $ZodDate: () => Mo,
  $ZodDefault: () => ri,
  $ZodDiscriminatedUnion: () => Bo,
  $ZodE164: () => Eo,
  $ZodEmail: () => co,
  $ZodEmoji: () => lo,
  $ZodEncodeError: () => K,
  $ZodEnum: () => Xo,
  $ZodError: () => Be,
  $ZodExactOptional: () => ei,
  $ZodFile: () => Ho,
  $ZodFunction: () => pi,
  $ZodGUID: () => so,
  $ZodIPv4: () => $o,
  $ZodIPv6: () => yo,
  $ZodISODate: () => zo,
  $ZodISODateTime: () => vo,
  $ZodISODuration: () => bo,
  $ZodISOTime: () => xo,
  $ZodIntersection: () => Ko,
  $ZodJWT: () => Oo,
  $ZodKSUID: () => go,
  $ZodLazy: () => mi,
  $ZodLiteral: () => Yo,
  $ZodMAC: () => wo,
  $ZodMap: () => Go,
  $ZodNaN: () => ui,
  $ZodNanoID: () => po,
  $ZodNever: () => Fo,
  $ZodNonOptional: () => oi,
  $ZodNull: () => Co,
  $ZodNullable: () => ti,
  $ZodNumber: () => Pr,
  $ZodNumberFormat: () => Ao,
  $ZodObject: () => Or,
  $ZodObjectJIT: () => Vo,
  $ZodOptional: () => Ar,
  $ZodPipe: () => ci,
  $ZodPrefault: () => ni,
  $ZodPromise: () => fi,
  $ZodReadonly: () => ai,
  $ZodRealError: () => Z,
  $ZodRecord: () => Wo,
  $ZodRegistry: () => Oe,
  $ZodSet: () => qo,
  $ZodString: () => Ee,
  $ZodStringFormat: () => z,
  $ZodSuccess: () => ii,
  $ZodSymbol: () => jo,
  $ZodTemplateLiteral: () => li,
  $ZodTransform: () => Qo,
  $ZodTuple: () => Ir,
  $ZodType: () => _,
  $ZodULID: () => ho,
  $ZodURL: () => ao,
  $ZodUUID: () => uo,
  $ZodUndefined: () => No,
  $ZodUnion: () => Jt,
  $ZodUnknown: () => Lo,
  $ZodVoid: () => Do,
  $ZodXID: () => _o,
  $ZodXor: () => Jo,
  $brand: () => Wr,
  $constructor: () => p,
  $input: () => vi,
  $output: () => gi,
  Doc: () => ue,
  JSONSchema: () => Ur,
  JSONSchemaGenerator: () => Ae,
  NEVER: () => Kr,
  TimePrecision: () => Bi,
  _any: () => fs,
  _array: () => Vs,
  _base64: () => Mi,
  _base64url: () => Ui,
  _bigint: () => is,
  _boolean: () => ns,
  _catch: () => cu,
  _check: () => Dr,
  _cidrv4: () => Fi,
  _cidrv6: () => Di,
  _coercedBigint: () => ss,
  _coercedBoolean: () => os,
  _coercedDate: () => gs,
  _coercedNumber: () => Yi,
  _coercedString: () => bi,
  _cuid: () => Ii,
  _cuid2: () => Ai,
  _custom: () => du,
  _date: () => _s,
  _decode: () => sr,
  _decodeAsync: () => cr,
  _default: () => iu,
  _discriminatedUnion: () => Ks,
  _e164: () => Vi,
  _email: () => $i,
  _emoji: () => Ei,
  _encode: () => ir,
  _encodeAsync: () => ur,
  _endsWith: () => Ns,
  _enum: () => Hs,
  _file: () => tu,
  _float32: () => Qi,
  _float64: () => es,
  _gt: () => Lr,
  _gte: () => Fr,
  _guid: () => yi,
  _includes: () => Ts,
  _int: () => Hi,
  _int32: () => ts,
  _int64: () => us,
  _intersection: () => Ws,
  _ipv4: () => Ci,
  _ipv6: () => Ri,
  _isoDate: () => Wi,
  _isoDateTime: () => Ki,
  _isoDuration: () => qi,
  _isoTime: () => Gi,
  _jwt: () => Ji,
  _ksuid: () => Ni,
  _lazy: () => fu,
  _length: () => Es,
  _literal: () => eu,
  _lowercase: () => Is,
  _lt: () => Cr,
  _lte: () => Rr,
  _mac: () => Li,
  _map: () => Xs,
  _max: () => Rr,
  _maxLength: () => Zs,
  _maxSize: () => ws,
  _mime: () => Rs,
  _min: () => Fr,
  _minLength: () => Ss,
  _minSize: () => ks,
  _multipleOf: () => ys,
  _nan: () => vs,
  _nanoid: () => Oi,
  _nativeEnum: () => Qs,
  _negative: () => xs,
  _never: () => ds,
  _nonnegative: () => $s,
  _nonoptional: () => su,
  _nonpositive: () => bs,
  _normalize: () => Ls,
  _null: () => ps,
  _nullable: () => ou,
  _number: () => Xi,
  _optional: () => nu,
  _overwrite: () => X,
  _parse: () => ve,
  _parseAsync: () => xe,
  _pipe: () => au,
  _positive: () => zs,
  _promise: () => mu,
  _property: () => Cs,
  _readonly: () => lu,
  _record: () => qs,
  _refine: () => hu,
  _regex: () => Os,
  _safeDecode: () => lr,
  _safeDecodeAsync: () => fr,
  _safeEncode: () => ar,
  _safeEncodeAsync: () => pr,
  _safeParse: () => $e,
  _safeParseAsync: () => ye,
  _set: () => Ys,
  _size: () => Ps,
  _slugify: () => Us,
  _startsWith: () => js,
  _string: () => xi,
  _stringFormat: () => xu,
  _stringbool: () => zu,
  _success: () => uu,
  _superRefine: () => _u,
  _symbol: () => as,
  _templateLiteral: () => pu,
  _toLowerCase: () => Ds,
  _toUpperCase: () => Ms,
  _transform: () => ru,
  _trim: () => Fs,
  _tuple: () => Gs,
  _uint32: () => rs,
  _uint64: () => cs,
  _ulid: () => Ti,
  _undefined: () => ls,
  _union: () => Js,
  _unknown: () => ms,
  _uppercase: () => As,
  _url: () => Si,
  _uuid: () => wi,
  _uuidv4: () => ki,
  _uuidv6: () => Pi,
  _uuidv7: () => Zi,
  _void: () => hs,
  _xid: () => ji,
  _xor: () => Bs,
  clone: () => T,
  config: () => k,
  createStandardJSONSchemaMethod: () => Wt,
  createToJSONSchemaMethod: () => bu,
  decode: () => Qn,
  decodeAsync: () => to,
  describe: () => gu,
  encode: () => Hn,
  encodeAsync: () => eo,
  extractDefs: () => U,
  finalize: () => V,
  flattenError: () => xn,
  formatError: () => bn,
  globalConfig: () => Y,
  globalRegistry: () => D,
  initializeContext: () => M,
  isValidBase64: () => Ut,
  isValidBase64URL: () => wr,
  isValidJWT: () => kr,
  locales: () => Kt,
  meta: () => vu,
  parse: () => ze,
  parseAsync: () => be,
  prettifyError: () => yn,
  process: () => v,
  regexes: () => se,
  registry: () => Nr,
  safeDecode: () => no,
  safeDecodeAsync: () => io,
  safeEncode: () => ro,
  safeEncodeAsync: () => oo,
  safeParse: () => Lt,
  safeParseAsync: () => Ft,
  toDotPath: () => Ht,
  toJSONSchema: () => Mr,
  treeifyError: () => $n,
  util: () => j,
  version: () => Dt,
});
var Ae = class {
  get metadataRegistry() {
    return this.ctx.metadataRegistry;
  }
  get target() {
    return this.ctx.target;
  }
  get unrepresentable() {
    return this.ctx.unrepresentable;
  }
  get override() {
    return this.ctx.override;
  }
  get io() {
    return this.ctx.io;
  }
  get counter() {
    return this.ctx.counter;
  }
  set counter(t) {
    this.ctx.counter = t;
  }
  get seen() {
    return this.ctx.seen;
  }
  constructor(t) {
    let r = t?.target ?? "draft-2020-12";
    (r === "draft-4" && (r = "draft-04"),
      r === "draft-7" && (r = "draft-07"),
      (this.ctx = M({
        processors: Ie,
        target: r,
        ...(t?.metadata && { metadata: t.metadata }),
        ...(t?.unrepresentable && { unrepresentable: t.unrepresentable }),
        ...(t?.override && { override: t.override }),
        ...(t?.io && { io: t.io }),
      })));
  }
  process(t, r = { path: [], schemaPath: [] }) {
    return v(t, this.ctx, r);
  }
  emit(t, r) {
    (r &&
      (r.cycles && (this.ctx.cycles = r.cycles),
      r.reused && (this.ctx.reused = r.reused),
      r.external && (this.ctx.external = r.external)),
      U(this.ctx, t));
    let n = V(this.ctx, t),
      { "~standard": o, ...i } = n;
    return i;
  }
};
var Ur = {};
export {
  Kr as a,
  p as b,
  Wr as c,
  K as d,
  k as e,
  Ne as f,
  g,
  T as h,
  f as i,
  ln as j,
  j as k,
  Be as l,
  xn as m,
  bn as n,
  $n as o,
  yn as p,
  ve as q,
  ze as r,
  xe as s,
  be as t,
  $e as u,
  Lt as v,
  ye as w,
  Ft as x,
  ir as y,
  sr as z,
  ur as A,
  cr as B,
  ar as C,
  lr as D,
  pr as E,
  fr as F,
  se as G,
  x as H,
  _ as I,
  Ee as J,
  z as K,
  so as L,
  uo as M,
  co as N,
  ao as O,
  lo as P,
  po as Q,
  fo as R,
  mo as S,
  ho as T,
  _o as U,
  go as V,
  vo as W,
  zo as X,
  xo as Y,
  bo as Z,
  $o as _,
  yo as $,
  wo as aa,
  ko as ba,
  Po as ca,
  Zo as da,
  So as ea,
  Eo as fa,
  Oo as ga,
  Io as ha,
  Pr as ia,
  Ao as ja,
  Vt as ka,
  Zr as la,
  To as ma,
  jo as na,
  No as oa,
  Co as pa,
  Ro as qa,
  Lo as ra,
  Fo as sa,
  Do as ta,
  Mo as ua,
  Uo as va,
  Or as wa,
  Vo as xa,
  Jt as ya,
  Jo as za,
  Bo as Aa,
  Ko as Ba,
  Ir as Ca,
  Wo as Da,
  Go as Ea,
  qo as Fa,
  Xo as Ga,
  Yo as Ha,
  Ho as Ia,
  Qo as Ja,
  Ar as Ka,
  ei as La,
  ti as Ma,
  ri as Na,
  ni as Oa,
  oi as Pa,
  ii as Qa,
  si as Ra,
  ui as Sa,
  ci as Ta,
  Bt as Ua,
  ai as Va,
  li as Wa,
  pi as Xa,
  fi as Ya,
  mi as Za,
  di as _a,
  Tr as $a,
  Kt as ab,
  gi as bb,
  vi as cb,
  Nr as db,
  D as eb,
  xi as fb,
  bi as gb,
  $i as hb,
  yi as ib,
  wi as jb,
  ki as kb,
  Pi as lb,
  Zi as mb,
  Si as nb,
  Ei as ob,
  Oi as pb,
  Ii as qb,
  Ai as rb,
  Ti as sb,
  ji as tb,
  Ni as ub,
  Ci as vb,
  Ri as wb,
  Li as xb,
  Fi as yb,
  Di as zb,
  Mi as Ab,
  Ui as Bb,
  Vi as Cb,
  Ji as Db,
  Bi as Eb,
  Ki as Fb,
  Wi as Gb,
  Gi as Hb,
  qi as Ib,
  Xi as Jb,
  Yi as Kb,
  Hi as Lb,
  Qi as Mb,
  es as Nb,
  ts as Ob,
  rs as Pb,
  ns as Qb,
  os as Rb,
  is as Sb,
  ss as Tb,
  us as Ub,
  cs as Vb,
  as as Wb,
  ls as Xb,
  ps as Yb,
  fs as Zb,
  ms as _b,
  ds as $b,
  hs as ac,
  _s as bc,
  gs as cc,
  vs as dc,
  Cr as ec,
  Rr as fc,
  Lr as gc,
  Fr as hc,
  zs as ic,
  xs as jc,
  bs as kc,
  $s as lc,
  ys as mc,
  ws as nc,
  ks as oc,
  Ps as pc,
  Zs as qc,
  Ss as rc,
  Es as sc,
  Os as tc,
  Is as uc,
  As as vc,
  Ts as wc,
  js as xc,
  Ns as yc,
  Cs as zc,
  Rs as Ac,
  X as Bc,
  Ls as Cc,
  Fs as Dc,
  Ds as Ec,
  Ms as Fc,
  Us as Gc,
  Vs as Hc,
  tu as Ic,
  du as Jc,
  hu as Kc,
  _u as Lc,
  gu as Mc,
  vu as Nc,
  zu as Oc,
  xu as Pc,
  bu as Qc,
  Wt as Rc,
  yu as Sc,
  wu as Tc,
  ku as Uc,
  Pu as Vc,
  Zu as Wc,
  Su as Xc,
  Eu as Yc,
  Ou as Zc,
  Iu as _c,
  Au as $c,
  Tu as ad,
  ju as bd,
  Nu as cd,
  Cu as dd,
  Ru as ed,
  Lu as fd,
  Fu as gd,
  Du as hd,
  Mu as id,
  Uu as jd,
  Vu as kd,
  Ju as ld,
  Bu as md,
  Ku as nd,
  Wu as od,
  Gu as pd,
  qu as qd,
  Xu as rd,
  Yu as sd,
  Hu as td,
  Qu as ud,
  ec as vd,
  tc as wd,
  rc as xd,
  nc as yd,
  oc as zd,
  ic as Ad,
  sc as Bd,
  uc as Cd,
  Mr as Dd,
  cc as Ed,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-2E2SRQEX.mjs.map
