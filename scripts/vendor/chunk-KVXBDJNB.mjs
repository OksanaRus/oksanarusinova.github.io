import {
  c as M,
  d as D,
  e as g,
  g as q,
  i as L,
  l as I,
  m as G,
  n as U,
  o as w,
  p,
  q as F,
  r as A,
  s as X,
  x as j,
  y as k,
} from "./chunk-NKFCO3IC.mjs";
import { Re as P } from "./chunk-4PJ76OJM.mjs";
import { i as B } from "./chunk-L2QYKMOJ.mjs";
import { h as H } from "./chunk-RJVD5SHM.mjs";
var ue = /["&'<>`]/g,
  pe = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
  fe = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g,
  ge = /[|\\{}()[\]^$+*?.]/g,
  z = new WeakMap();
function $(r, o) {
  if (((r = r.replace(o.subset ? de(o.subset) : ue, e)), o.subset || o.escapeOnly)) return r;
  return r.replace(pe, t).replace(fe, e);
  function t(n, a, i) {
    return o.format(
      (n.charCodeAt(0) - 55296) * 1024 + n.charCodeAt(1) - 56320 + 65536,
      i.charCodeAt(a + 2),
      o
    );
  }
  function e(n, a, i) {
    return o.format(n.charCodeAt(0), i.charCodeAt(a + 1), o);
  }
}
function de(r) {
  let o = z.get(r);
  return (o || ((o = he(r)), z.set(r, o)), o);
}
function he(r) {
  let o = [],
    t = -1;
  for (; ++t < r.length;) o.push(r[t].replace(ge, "\\$&"));
  return new RegExp("(?:" + o.join("|") + ")", "g");
}
var ye = /[\dA-Fa-f]/;
function K(r, o, t) {
  let e = "&#x" + r.toString(16).toUpperCase();
  return t && o && !ye.test(String.fromCharCode(o)) ? e : e + ";";
}
var Ne = /\d/;
function Y(r, o, t) {
  let e = "&#" + String(r);
  return t && o && !Ne.test(String.fromCharCode(o)) ? e : e + ";";
}
var W = [
  "AElig",
  "AMP",
  "Aacute",
  "Acirc",
  "Agrave",
  "Aring",
  "Atilde",
  "Auml",
  "COPY",
  "Ccedil",
  "ETH",
  "Eacute",
  "Ecirc",
  "Egrave",
  "Euml",
  "GT",
  "Iacute",
  "Icirc",
  "Igrave",
  "Iuml",
  "LT",
  "Ntilde",
  "Oacute",
  "Ocirc",
  "Ograve",
  "Oslash",
  "Otilde",
  "Ouml",
  "QUOT",
  "REG",
  "THORN",
  "Uacute",
  "Ucirc",
  "Ugrave",
  "Uuml",
  "Yacute",
  "aacute",
  "acirc",
  "acute",
  "aelig",
  "agrave",
  "amp",
  "aring",
  "atilde",
  "auml",
  "brvbar",
  "ccedil",
  "cedil",
  "cent",
  "copy",
  "curren",
  "deg",
  "divide",
  "eacute",
  "ecirc",
  "egrave",
  "eth",
  "euml",
  "frac12",
  "frac14",
  "frac34",
  "gt",
  "iacute",
  "icirc",
  "iexcl",
  "igrave",
  "iquest",
  "iuml",
  "laquo",
  "lt",
  "macr",
  "micro",
  "middot",
  "nbsp",
  "not",
  "ntilde",
  "oacute",
  "ocirc",
  "ograve",
  "ordf",
  "ordm",
  "oslash",
  "otilde",
  "ouml",
  "para",
  "plusmn",
  "pound",
  "quot",
  "raquo",
  "reg",
  "sect",
  "shy",
  "sup1",
  "sup2",
  "sup3",
  "szlig",
  "thorn",
  "times",
  "uacute",
  "ucirc",
  "ugrave",
  "uml",
  "uuml",
  "yacute",
  "yen",
  "yuml",
];
var d = {
  nbsp: "\xA0",
  iexcl: "\xA1",
  cent: "\xA2",
  pound: "\xA3",
  curren: "\xA4",
  yen: "\xA5",
  brvbar: "\xA6",
  sect: "\xA7",
  uml: "\xA8",
  copy: "\xA9",
  ordf: "\xAA",
  laquo: "\xAB",
  not: "\xAC",
  shy: "\xAD",
  reg: "\xAE",
  macr: "\xAF",
  deg: "\xB0",
  plusmn: "\xB1",
  sup2: "\xB2",
  sup3: "\xB3",
  acute: "\xB4",
  micro: "\xB5",
  para: "\xB6",
  middot: "\xB7",
  cedil: "\xB8",
  sup1: "\xB9",
  ordm: "\xBA",
  raquo: "\xBB",
  frac14: "\xBC",
  frac12: "\xBD",
  frac34: "\xBE",
  iquest: "\xBF",
  Agrave: "\xC0",
  Aacute: "\xC1",
  Acirc: "\xC2",
  Atilde: "\xC3",
  Auml: "\xC4",
  Aring: "\xC5",
  AElig: "\xC6",
  Ccedil: "\xC7",
  Egrave: "\xC8",
  Eacute: "\xC9",
  Ecirc: "\xCA",
  Euml: "\xCB",
  Igrave: "\xCC",
  Iacute: "\xCD",
  Icirc: "\xCE",
  Iuml: "\xCF",
  ETH: "\xD0",
  Ntilde: "\xD1",
  Ograve: "\xD2",
  Oacute: "\xD3",
  Ocirc: "\xD4",
  Otilde: "\xD5",
  Ouml: "\xD6",
  times: "\xD7",
  Oslash: "\xD8",
  Ugrave: "\xD9",
  Uacute: "\xDA",
  Ucirc: "\xDB",
  Uuml: "\xDC",
  Yacute: "\xDD",
  THORN: "\xDE",
  szlig: "\xDF",
  agrave: "\xE0",
  aacute: "\xE1",
  acirc: "\xE2",
  atilde: "\xE3",
  auml: "\xE4",
  aring: "\xE5",
  aelig: "\xE6",
  ccedil: "\xE7",
  egrave: "\xE8",
  eacute: "\xE9",
  ecirc: "\xEA",
  euml: "\xEB",
  igrave: "\xEC",
  iacute: "\xED",
  icirc: "\xEE",
  iuml: "\xEF",
  eth: "\xF0",
  ntilde: "\xF1",
  ograve: "\xF2",
  oacute: "\xF3",
  ocirc: "\xF4",
  otilde: "\xF5",
  ouml: "\xF6",
  divide: "\xF7",
  oslash: "\xF8",
  ugrave: "\xF9",
  uacute: "\xFA",
  ucirc: "\xFB",
  uuml: "\xFC",
  yacute: "\xFD",
  thorn: "\xFE",
  yuml: "\xFF",
  fnof: "\u0192",
  Alpha: "\u0391",
  Beta: "\u0392",
  Gamma: "\u0393",
  Delta: "\u0394",
  Epsilon: "\u0395",
  Zeta: "\u0396",
  Eta: "\u0397",
  Theta: "\u0398",
  Iota: "\u0399",
  Kappa: "\u039A",
  Lambda: "\u039B",
  Mu: "\u039C",
  Nu: "\u039D",
  Xi: "\u039E",
  Omicron: "\u039F",
  Pi: "\u03A0",
  Rho: "\u03A1",
  Sigma: "\u03A3",
  Tau: "\u03A4",
  Upsilon: "\u03A5",
  Phi: "\u03A6",
  Chi: "\u03A7",
  Psi: "\u03A8",
  Omega: "\u03A9",
  alpha: "\u03B1",
  beta: "\u03B2",
  gamma: "\u03B3",
  delta: "\u03B4",
  epsilon: "\u03B5",
  zeta: "\u03B6",
  eta: "\u03B7",
  theta: "\u03B8",
  iota: "\u03B9",
  kappa: "\u03BA",
  lambda: "\u03BB",
  mu: "\u03BC",
  nu: "\u03BD",
  xi: "\u03BE",
  omicron: "\u03BF",
  pi: "\u03C0",
  rho: "\u03C1",
  sigmaf: "\u03C2",
  sigma: "\u03C3",
  tau: "\u03C4",
  upsilon: "\u03C5",
  phi: "\u03C6",
  chi: "\u03C7",
  psi: "\u03C8",
  omega: "\u03C9",
  thetasym: "\u03D1",
  upsih: "\u03D2",
  piv: "\u03D6",
  bull: "\u2022",
  hellip: "\u2026",
  prime: "\u2032",
  Prime: "\u2033",
  oline: "\u203E",
  frasl: "\u2044",
  weierp: "\u2118",
  image: "\u2111",
  real: "\u211C",
  trade: "\u2122",
  alefsym: "\u2135",
  larr: "\u2190",
  uarr: "\u2191",
  rarr: "\u2192",
  darr: "\u2193",
  harr: "\u2194",
  crarr: "\u21B5",
  lArr: "\u21D0",
  uArr: "\u21D1",
  rArr: "\u21D2",
  dArr: "\u21D3",
  hArr: "\u21D4",
  forall: "\u2200",
  part: "\u2202",
  exist: "\u2203",
  empty: "\u2205",
  nabla: "\u2207",
  isin: "\u2208",
  notin: "\u2209",
  ni: "\u220B",
  prod: "\u220F",
  sum: "\u2211",
  minus: "\u2212",
  lowast: "\u2217",
  radic: "\u221A",
  prop: "\u221D",
  infin: "\u221E",
  ang: "\u2220",
  and: "\u2227",
  or: "\u2228",
  cap: "\u2229",
  cup: "\u222A",
  int: "\u222B",
  there4: "\u2234",
  sim: "\u223C",
  cong: "\u2245",
  asymp: "\u2248",
  ne: "\u2260",
  equiv: "\u2261",
  le: "\u2264",
  ge: "\u2265",
  sub: "\u2282",
  sup: "\u2283",
  nsub: "\u2284",
  sube: "\u2286",
  supe: "\u2287",
  oplus: "\u2295",
  otimes: "\u2297",
  perp: "\u22A5",
  sdot: "\u22C5",
  lceil: "\u2308",
  rceil: "\u2309",
  lfloor: "\u230A",
  rfloor: "\u230B",
  lang: "\u2329",
  rang: "\u232A",
  loz: "\u25CA",
  spades: "\u2660",
  clubs: "\u2663",
  hearts: "\u2665",
  diams: "\u2666",
  quot: '"',
  amp: "&",
  lt: "<",
  gt: ">",
  OElig: "\u0152",
  oelig: "\u0153",
  Scaron: "\u0160",
  scaron: "\u0161",
  Yuml: "\u0178",
  circ: "\u02C6",
  tilde: "\u02DC",
  ensp: "\u2002",
  emsp: "\u2003",
  thinsp: "\u2009",
  zwnj: "\u200C",
  zwj: "\u200D",
  lrm: "\u200E",
  rlm: "\u200F",
  ndash: "\u2013",
  mdash: "\u2014",
  lsquo: "\u2018",
  rsquo: "\u2019",
  sbquo: "\u201A",
  ldquo: "\u201C",
  rdquo: "\u201D",
  bdquo: "\u201E",
  dagger: "\u2020",
  Dagger: "\u2021",
  permil: "\u2030",
  lsaquo: "\u2039",
  rsaquo: "\u203A",
  euro: "\u20AC",
};
var Z = ["cent", "copy", "divide", "gt", "lt", "not", "para", "times"];
var Q = {}.hasOwnProperty,
  C = {},
  h;
for (h in d) Q.call(d, h) && (C[d[h]] = h);
var Ee = /[^\dA-Za-z]/;
function V(r, o, t, e) {
  let n = String.fromCharCode(r);
  if (Q.call(C, n)) {
    let a = C[n],
      i = "&" + a;
    return t &&
      W.includes(a) &&
      !Z.includes(a) &&
      (!e || (o && o !== 61 && Ee.test(String.fromCharCode(o))))
      ? i
      : i + ";";
  }
  return "";
}
function J(r, o, t) {
  let e = K(r, o, t.omitOptionalSemicolons),
    n;
  if (
    ((t.useNamedReferences || t.useShortestReferences) &&
      (n = V(r, o, t.omitOptionalSemicolons, t.attribute)),
    (t.useShortestReferences || !n) && t.useShortestReferences)
  ) {
    let a = Y(r, o, t.omitOptionalSemicolons);
    a.length < e.length && (e = a);
  }
  return n && (!t.useShortestReferences || n.length < e.length) ? n : e;
}
function u(r, o) {
  return $(r, Object.assign({ format: J }, o));
}
var xe = /^>|^->|<!--|-->|--!>|<!-$/g,
  be = [">"],
  Se = ["<", ">"];
function ee(r, o, t, e) {
  return e.settings.bogusComments
    ? "<?" + u(r.value, Object.assign({}, e.settings.characterReferences, { subset: be })) + ">"
    : "<!--" + r.value.replace(xe, n) + "-->";
  function n(a) {
    return u(a, Object.assign({}, e.settings.characterReferences, { subset: Se }));
  }
}
function te(r, o, t, e) {
  return (
    "<!" +
    (e.settings.upperDoctype ? "DOCTYPE" : "doctype") +
    (e.settings.tightDoctype ? "" : " ") +
    "html>"
  );
}
var c = re(1),
  O = re(-1),
  we = [];
function re(r) {
  return o;
  function o(t, e, n) {
    let a = t ? t.children : we,
      i = (e || 0) + r,
      s = a[i];
    if (!n) for (; s && p(s);) ((i += r), (s = a[i]));
    return s;
  }
}
var Ae = {}.hasOwnProperty;
function y(r) {
  return o;
  function o(t, e, n) {
    return Ae.call(r, t.tagName) && r[t.tagName](t, e, n);
  }
}
var f = y({
  body: Ce,
  caption: R,
  colgroup: R,
  dd: ve,
  dt: _e,
  head: R,
  html: ke,
  li: Re,
  optgroup: Te,
  option: He,
  p: Oe,
  rp: oe,
  rt: oe,
  tbody: De,
  td: ne,
  tfoot: qe,
  th: ne,
  thead: Me,
  tr: Le,
});
function R(r, o, t) {
  let e = c(t, o, !0);
  return !e || (e.type !== "comment" && !(e.type === "text" && p(e.value.charAt(0))));
}
function ke(r, o, t) {
  let e = c(t, o);
  return !e || e.type !== "comment";
}
function Ce(r, o, t) {
  let e = c(t, o);
  return !e || e.type !== "comment";
}
function Oe(r, o, t) {
  let e = c(t, o);
  return e
    ? e.type === "element" &&
        (e.tagName === "address" ||
          e.tagName === "article" ||
          e.tagName === "aside" ||
          e.tagName === "blockquote" ||
          e.tagName === "details" ||
          e.tagName === "div" ||
          e.tagName === "dl" ||
          e.tagName === "fieldset" ||
          e.tagName === "figcaption" ||
          e.tagName === "figure" ||
          e.tagName === "footer" ||
          e.tagName === "form" ||
          e.tagName === "h1" ||
          e.tagName === "h2" ||
          e.tagName === "h3" ||
          e.tagName === "h4" ||
          e.tagName === "h5" ||
          e.tagName === "h6" ||
          e.tagName === "header" ||
          e.tagName === "hgroup" ||
          e.tagName === "hr" ||
          e.tagName === "main" ||
          e.tagName === "menu" ||
          e.tagName === "nav" ||
          e.tagName === "ol" ||
          e.tagName === "p" ||
          e.tagName === "pre" ||
          e.tagName === "section" ||
          e.tagName === "table" ||
          e.tagName === "ul")
    : !t ||
        !(
          t.type === "element" &&
          (t.tagName === "a" ||
            t.tagName === "audio" ||
            t.tagName === "del" ||
            t.tagName === "ins" ||
            t.tagName === "map" ||
            t.tagName === "noscript" ||
            t.tagName === "video")
        );
}
function Re(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && e.tagName === "li");
}
function _e(r, o, t) {
  let e = c(t, o);
  return !!(e && e.type === "element" && (e.tagName === "dt" || e.tagName === "dd"));
}
function ve(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && (e.tagName === "dt" || e.tagName === "dd"));
}
function oe(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && (e.tagName === "rp" || e.tagName === "rt"));
}
function Te(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && e.tagName === "optgroup");
}
function He(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && (e.tagName === "option" || e.tagName === "optgroup"));
}
function Me(r, o, t) {
  let e = c(t, o);
  return !!(e && e.type === "element" && (e.tagName === "tbody" || e.tagName === "tfoot"));
}
function De(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && (e.tagName === "tbody" || e.tagName === "tfoot"));
}
function qe(r, o, t) {
  return !c(t, o);
}
function Le(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && e.tagName === "tr");
}
function ne(r, o, t) {
  let e = c(t, o);
  return !e || (e.type === "element" && (e.tagName === "td" || e.tagName === "th"));
}
var ae = y({ body: Ie, colgroup: Ge, head: Pe, html: Be, tbody: Ue });
function Be(r) {
  let o = c(r, -1);
  return !o || o.type !== "comment";
}
function Pe(r) {
  let o = new Set();
  for (let e of r.children)
    if (e.type === "element" && (e.tagName === "base" || e.tagName === "title")) {
      if (o.has(e.tagName)) return !1;
      o.add(e.tagName);
    }
  let t = r.children[0];
  return !t || t.type === "element";
}
function Ie(r) {
  let o = c(r, -1, !0);
  return (
    !o ||
    (o.type !== "comment" &&
      !(o.type === "text" && p(o.value.charAt(0))) &&
      !(
        o.type === "element" &&
        (o.tagName === "meta" ||
          o.tagName === "link" ||
          o.tagName === "script" ||
          o.tagName === "style" ||
          o.tagName === "template")
      ))
  );
}
function Ge(r, o, t) {
  let e = O(t, o),
    n = c(r, -1, !0);
  return t &&
    e &&
    e.type === "element" &&
    e.tagName === "colgroup" &&
    f(e, t.children.indexOf(e), t)
    ? !1
    : !!(n && n.type === "element" && n.tagName === "col");
}
function Ue(r, o, t) {
  let e = O(t, o),
    n = c(r, -1);
  return t &&
    e &&
    e.type === "element" &&
    (e.tagName === "thead" || e.tagName === "tbody") &&
    f(e, t.children.indexOf(e), t)
    ? !1
    : !!(n && n.type === "element" && n.tagName === "tr");
}
var N = {
  name: [
    [
      `	
\f\r &/=>`.split(""),
      `	
\f\r "&'/=>\``.split(""),
    ],
    [
      `\0	
\f\r "&'/<=>`.split(""),
      `\0	
\f\r "&'/<=>\``.split(""),
    ],
  ],
  unquoted: [
    [
      `	
\f\r &>`.split(""),
      `\0	
\f\r "&'<=>\``.split(""),
    ],
    [
      `\0	
\f\r "&'<=>\``.split(""),
      `\0	
\f\r "&'<=>\``.split(""),
    ],
  ],
  single: [
    ["&'".split(""), "\"&'`".split("")],
    ["\0&'".split(""), "\0\"&'`".split("")],
  ],
  double: [
    ['"&'.split(""), "\"&'`".split("")],
    ['\0"&'.split(""), "\0\"&'`".split("")],
  ],
};
function ie(r, o, t, e) {
  let n = e.schema,
    a = n.space === "svg" ? !1 : e.settings.omitOptionalTags,
    i =
      n.space === "svg"
        ? e.settings.closeEmptyElements
        : e.settings.voids.includes(r.tagName.toLowerCase()),
    s = [],
    m;
  n.space === "html" && r.tagName === "svg" && (e.schema = g);
  let l = Fe(e, r.properties),
    T = e.all(n.space === "html" && r.tagName === "template" ? r.content : r);
  return (
    (e.schema = n),
    T && (i = !1),
    (l || !a || !ae(r, o, t)) &&
      (s.push("<", r.tagName, l ? " " + l : ""),
      i &&
        (n.space === "svg" || e.settings.closeSelfClosing) &&
        ((m = l.charAt(l.length - 1)),
        (!e.settings.tightSelfClosing || m === "/" || (m && m !== '"' && m !== "'")) && s.push(" "),
        s.push("/")),
      s.push(">")),
    s.push(T),
    !i && (!a || !f(r, o, t)) && s.push("</" + r.tagName + ">"),
    s.join("")
  );
}
function Fe(r, o) {
  let t = [],
    e = -1,
    n;
  if (o) {
    for (n in o)
      if (o[n] !== null && o[n] !== void 0) {
        let a = Xe(r, n, o[n]);
        a && t.push(a);
      }
  }
  for (; ++e < t.length;) {
    let a = r.settings.tightAttributes ? t[e].charAt(t[e].length - 1) : void 0;
    e !== t.length - 1 && a !== '"' && a !== "'" && (t[e] += " ");
  }
  return t.join("");
}
function Xe(r, o, t) {
  let e = M(r.schema, o),
    n = r.settings.allowParseErrors && r.schema.space === "html" ? 0 : 1,
    a = r.settings.allowDangerousCharacters ? 0 : 1,
    i = r.quote,
    s;
  if (
    (e.overloadedBoolean && (t === e.attribute || t === "")
      ? (t = !0)
      : (e.boolean || e.overloadedBoolean) &&
        (typeof t != "string" || t === e.attribute || t === "") &&
        (t = !!t),
    t == null || t === !1 || (typeof t == "number" && Number.isNaN(t)))
  )
    return "";
  let m = u(
    e.attribute,
    Object.assign({}, r.settings.characterReferences, { subset: N.name[n][a] })
  );
  return t === !0 ||
    ((t = Array.isArray(t)
      ? (e.commaSeparated ? q : L)(t, { padLeft: !r.settings.tightCommaSeparatedLists })
      : String(t)),
    r.settings.collapseEmptyAttributes && !t)
    ? m
    : (r.settings.preferUnquoted &&
        (s = u(
          t,
          Object.assign({}, r.settings.characterReferences, {
            attribute: !0,
            subset: N.unquoted[n][a],
          })
        )),
      s !== t &&
        (r.settings.quoteSmart && w(t, i) > w(t, r.alternative) && (i = r.alternative),
        (s =
          i +
          u(
            t,
            Object.assign({}, r.settings.characterReferences, {
              subset: (i === "'" ? N.single : N.double)[n][a],
              attribute: !0,
            })
          ) +
          i)),
      m + (s && "=" + s));
}
var je = ["<", "&"];
function E(r, o, t, e) {
  return t && t.type === "element" && (t.tagName === "script" || t.tagName === "style")
    ? r.value
    : u(r.value, Object.assign({}, e.settings.characterReferences, { subset: je }));
}
function se(r, o, t, e) {
  return e.settings.allowDangerousHtml ? r.value : E(r, o, t, e);
}
function ce(r, o, t, e) {
  return e.all(r);
}
var me = B("type", {
  invalid: ze,
  unknown: $e,
  handlers: { comment: ee, doctype: te, element: ie, raw: se, root: ce, text: E },
});
function ze(r) {
  throw new Error("Expected node, not `" + r + "`");
}
function $e(r) {
  let o = r;
  throw new Error("Cannot compile unknown node `" + o.type + "`");
}
var Ke = {},
  Ye = {},
  We = [];
function _(r, o) {
  let t = o || Ke,
    e = t.quote || '"',
    n = e === '"' ? "'" : '"';
  if (e !== '"' && e !== "'") throw new Error("Invalid quote `" + e + "`, expected `'` or `\"`");
  return {
    one: Ze,
    all: Qe,
    settings: {
      omitOptionalTags: t.omitOptionalTags || !1,
      allowParseErrors: t.allowParseErrors || !1,
      allowDangerousCharacters: t.allowDangerousCharacters || !1,
      quoteSmart: t.quoteSmart || !1,
      preferUnquoted: t.preferUnquoted || !1,
      tightAttributes: t.tightAttributes || !1,
      upperDoctype: t.upperDoctype || !1,
      tightDoctype: t.tightDoctype || !1,
      bogusComments: t.bogusComments || !1,
      tightCommaSeparatedLists: t.tightCommaSeparatedLists || !1,
      tightSelfClosing: t.tightSelfClosing || !1,
      collapseEmptyAttributes: t.collapseEmptyAttributes || !1,
      allowDangerousHtml: t.allowDangerousHtml || !1,
      voids: t.voids || U,
      characterReferences: t.characterReferences || Ye,
      closeSelfClosing: t.closeSelfClosing || !1,
      closeEmptyElements: t.closeEmptyElements || !1,
    },
    schema: t.space === "svg" ? g : D,
    quote: e,
    alternative: n,
  }.one(Array.isArray(r) ? { type: "root", children: r } : r, void 0, void 0);
}
function Ze(r, o, t) {
  return me(r, o, t, this);
}
function Qe(r) {
  let o = [],
    t = (r && r.children) || We,
    e = -1;
  for (; ++e < t.length;) o[e] = this.one(t[e], e, r);
  return o.join("");
}
function x(r) {
  let o = this,
    t = { ...o.data("settings"), ...r };
  o.compiler = e;
  function e(n) {
    return _(n, t);
  }
}
function v(r) {
  F(r, [/\r?\n|\r/g, Ve]);
}
function Ve() {
  return { type: "break" };
}
function b() {
  return function (r) {
    v(r);
  };
}
function S(r) {
  let o = this;
  o.compiler = t;
  function t(e) {
    return G(e, { ...o.data("settings"), ...r, extensions: o.data("toMarkdownExtensions") || [] });
  }
}
var Je = /^(#{1,6})\s+(.+)$/mu,
  et = /\*\*(.*?)\*\*/u,
  tt = /\*(.*?)\*/u,
  rt = /^\s*[-*+]\s+(.+)$/mu,
  ot = /^\s*(\d+)\.\s+(.+)$/mu,
  nt = /^>\s+(.+)$/mu,
  at = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/u,
  it = /`([^`]+)`/u,
  st = /```[\s\S]*?```/u,
  ct = /^\s*\|.+\|\s*$/mu,
  mt = /~~(.*?)~~/u,
  lt = /^\s*[-*+]\s+\[[ x]\]\s+\S/m,
  ut = /^(-{3,}|_{3,})\s*$/mu,
  pt = /!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/u,
  ft = /<(https?:\/\/[^>]+)>/u;
function gt(r) {
  return !r || r.length === 0
    ? !1
    : [Je, et, tt, rt, ot, nt, at, it, st, ct, mt, lt, ut, pt, ft].some((t) => t.test(r));
}
function $r(r) {
  return gt(r) ? le(r) : r;
}
function le(r, { singleNewlinesAsHardBreaks: o = !0 } = {}) {
  let t = k();
  return (
    t.use(X),
    o && t.use(b),
    t.use(A),
    t.use(j, {
      allowDangerousHtml: !0,
      handlers: {
        break: function (n, a) {
          let i = { type: "element", tagName: "br", properties: {}, children: [] };
          return (n.patch(a, i), [n.applyData(a, i)]);
        },
      },
    }),
    t.use(x, { allowDangerousHtml: !0 }),
    t.processSync(r).toString()
  );
}
function Kr(r, o) {
  let t = le(r),
    e = document.createElement("div");
  return ((e.innerHTML = t), H.fromSchema(o).parseSlice(e, { preserveWhitespace: !0 }));
}
function Yr(r, o, t) {
  let e = {},
    n;
  for (n in t.nodes) e[n] = t.nodes[n].spec.toMarkdown;
  let a = {},
    i;
  for (i in t.marks) {
    let m = t.marks[i].spec.toMarkdown;
    a[i] = (...l) => m(...l, o);
  }
  let s = P(r, { schema: t, nodeHandlers: e, markHandlers: a });
  return k()
    .use(A)
    .use(S, {
      handlers: {
        text(...m) {
          let [l] = m;
          return l.data?.avoidEscaping ? l.value : I.text(...m);
        },
      },
      bullet: "-",
      emphasis: "_",
    })
    .stringify(s);
}
export { _ as a, b, S as c, gt as d, $r as e, le as f, Kr as g, Yr as h };
//# sourceMappingURL=https://app.framerstatic.com/chunk-KVXBDJNB.mjs.map
