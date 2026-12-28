import {
  Hi as v,
  Hl as te,
  Mi as X,
  Rl as N,
  Wl as c,
  hm as oe,
  ul as ee,
} from "./chunk-4PJ76OJM.mjs";
import { Al as Z, Kb as j, Ol as h, el as k, fb as _ } from "./chunk-BCFF2FHF.mjs";
import { a as Q } from "./chunk-VBCXFFMV.mjs";
import { c as s, l as g } from "./chunk-3GZKYRCF.mjs";
import { r as A } from "./chunk-TTM6VDD2.mjs";
import { o as L } from "./chunk-72INWGMI.mjs";
import { c as H } from "./chunk-UG4USCCD.mjs";
import { d as q } from "./chunk-6ZUE4GRD.mjs";
import { a as J } from "./chunk-MSHSIAEI.mjs";
import { b as U, d as K } from "./chunk-ARJ7WQTJ.mjs";
import { b as a, c as T } from "./chunk-4JY5UMT2.mjs";
var re = 1e3,
  ne = [
    { value: " ", message: (e) => `The ${e} cannot contain spaces` },
    { value: "*", message: (e) => `The ${e} cannot contain *` },
    { value: "|", message: (e) => `The ${e} cannot contain |` },
  ];
function ie(e, t, o) {
  if (((e = e.trim()), !e)) return { result: "empty" };
  if (e.length > re)
    return { result: "error", message: `The ${t} is too long (max ${re} characters)` };
  if (o?.blockInvalidCharacters) {
    let r;
    o.blockInvalidCharacters === "spaces-only"
      ? (r = ne.filter((n) => n.value === " "))
      : o.blockInvalidCharacters === "all"
        ? (r = ne)
        : Array.isArray(o.blockInvalidCharacters)
          ? (r = o.blockInvalidCharacters)
          : T(o.blockInvalidCharacters);
    for (let n of r) if (e.includes(n.value)) return { result: "error", message: n.message(t) };
  }
  return t === "path" && !e.startsWith("/")
    ? { result: "error", message: "The path must begin with /" }
    : { result: "ok", normalizedValue: e };
}
var ae = "Please enter a valid path",
  Pe = /\\\(/gu,
  be = /\\\)/gu;
function ve(e) {
  return e.replace(Pe, "(").replace(be, ")");
}
function x(e) {
  return ve(e);
}
var xe = /:[a-z]\w*[?+*]/i,
  De = /^\/_framer\/login/u,
  Se = /\/\.well-known/u,
  w = /^\/\.well-known\/acme-challenge(\/|$)/u,
  F = /^\/\.well-known\/(\*|\(|:[^/]+)/u;
function at(e, t, o = [], r) {
  for (let n of o)
    if (t === n.path && n.id !== r)
      return {
        result: "error",
        message: `A ${e === "proxy" ? "file" : e} for this path already exists`,
      };
  return { result: "ok", normalizedValue: void 0 };
}
var _e = /[(){}]/gu;
function st(e, t, o = {}) {
  let r = ie(t, "path", { blockInvalidCharacters: "spaces-only" });
  if (r.result !== "ok") return r;
  if (((t = r.normalizedValue), xe.exec(t))) return { result: "error", message: ae };
  if (t.includes("?")) return { result: "error", message: "Can't use query parameters (?)" };
  if (t.includes("#")) return { result: "error", message: "Can't use a scroll target (#)" };
  if (t.includes("$")) return { result: "error", message: "The path cannot contain $" };
  if (t.includes("|")) return { result: "error", message: "The path cannot contain |" };
  for (let i of t.matchAll(_e))
    if (
      (a(i.index, "validateRouteNodePath: match.index should be defined"),
      t.charAt(i.index - 1) !== "\\")
    )
      return { result: "error", message: ae };
  let n = [De];
  return (
    e === "redirect" || (e === "rewrite" && o.allowWellKnownRewrites) || e === "proxy"
      ? n.push(w, F)
      : n.push(Se),
    n.some((i) => i.test(t))
      ? { result: "error", message: "Reserved path, not allowed" }
      : { result: "ok", normalizedValue: t }
  );
}
function se(e) {
  for (let t in e) return e[t];
}
var de = ":missing-slug";
function pt(e, t) {
  return t.replace(g, (o, r) => {
    let n = e.properties[r];
    return n?.title ? `:${v(n.title)}` : de;
  });
}
function ft(e, t, o, r = "title") {
  return e.replace(g, (n, d) => {
    if (r === "value" && d === o.id) {
      let i = se(t);
      if (i) return i;
    }
    return `:${v(o.name)}`;
  });
}
function le(e, t) {
  return e.replace(g, (o, r) => (t ? `:${v(t.name)}` : de));
}
var bt = "/unknown";
function ke(e, t, o) {
  let r = o.get(e) ?? e;
  return t.get(r);
}
function Le(e, t, o) {
  let r;
  return (
    o !== k && (r = h(e).getWebPageIdToRawPathLocalizedMap(e).get(t)?.[o]),
    r || h(e).getWebPageIdToRawPathMap(e).get(t)
  );
}
function vt(e, t, o = k, r, n) {
  let d = e.root.getABTestingParentIdMap(),
    i = e.root.getDataIdentifierByWebPageIdMap(),
    f = te(e)?.loaded?.getSlugVariableByIdentifierMap(),
    u = d.get(t.id) ?? t.id,
    l = Le(e, u, o);
  if (!l) return;
  let y = i.get(u);
  if (!y) return x(l);
  if (r) return x(X(l, r, n) ?? "");
  let Ee = f?.get(y);
  return x(le(l, Ee));
}
function Ae(e, t) {
  if (!t) return;
  let o = h(e).getWebPageIdToRawPathMap(e),
    r = e.root.getABTestingParentIdMap();
  return ke(t.id, o, r);
}
function xt(e, t) {
  if (!_(t, !0)) return !1;
  let o = Ae(e, t);
  return K(o) && Z.has(o);
}
function Dt(e, t) {
  if (!t) return;
  let o = e.getNodeWithTrait(t.abTestingParentId, _) ?? t;
  return h(e).getRawWebPagePathLocalizedByWebPageId(e, o.id);
}
var D = "colorStyles",
  we = { id: D },
  ce = class e extends s("ColorStyleTokenListNode", c) {
    constructor(t) {
      let o = { ...t, id: D };
      (super(o), N(this, we, o));
    }
    static get(t) {
      return t.get(D);
    }
    static getAllTokenNodes(t) {
      return e.get(t)?.children.toArray() ?? J();
    }
    static getTokenNodes(t) {
      let o = e.getAllTokenNodes(t);
      return o.some((r) => r.softDeleted) ? o.filter((r) => !r.softDeleted) : o;
    }
    static ensure(t) {
      let o = t.get(D);
      return (
        a(
          !t.isViewOnly,
          "CanvasTree: Cannot ensure the ColorStyleTokenListNode in view only mode."
        ),
        j(o) ? o : t.insertNode(new e())
      );
    }
  };
var ue = "agentSkills";
function Fe(e) {
  if (e.name !== void 0) return ee(e.name);
}
function $t(e, t) {
  return e.children.find((o) => Fe(o) === t);
}
function zt(e, t, o) {
  let r = W.get(e);
  if (!r) return;
  let n = r.children.filter((u) => u.trigger !== "always"),
    d = n[t],
    i = n[o];
  if (!d || !i) return;
  let f = r.children.findIndex((u) => u.id === i.id);
  e.move(d.id, r.id, f);
}
var W = class e extends s("AgentSkillsListNode", c) {
  constructor(t) {
    super({ ...t, id: ue });
  }
  static get(t) {
    return t.get(ue);
  }
  static ensure(t) {
    let o = e.get(t);
    return (
      o ||
      (a(!t.isViewOnly, "CanvasTree: Cannot ensure the AgentSkillsListNode in view only mode."),
      t.insertNode(new e(), t.root.id))
    );
  }
};
function jt(e) {
  return e === "/" ? "Home" : e;
}
function qt(e) {
  return e === "/"
    ? "Home"
    : ((e = Ve(e)),
      (e = We(e)),
      (e = pe(e)),
      (e = Oe(e)),
      (e = e.trim()),
      (e = e.split(" ").map(q).join(" ")),
      e);
}
function We(e) {
  return e.replace(/-+/gu, " ");
}
function Ve(e) {
  return e.replace(g, "");
}
var me = /\s*\/[/\s]*/gu;
function Oe(e) {
  return e.replace(me, " / ");
}
function pe(e) {
  return e.replace(/^[/\s]+|[/\s]+$/gu, "");
}
var Me = /\s+/gu,
  Ge = /-+/gu;
function Ht(e) {
  if (e === "Home") return "/";
  let t = e;
  return (
    (t = pe(t)),
    (t = t.replace(me, "-")),
    (t = t.replace(Me, "-")),
    (t = t.replace(Ge, "-")),
    (t = t.toLowerCase()),
    "/" + t
  );
}
var ze = "__created_at__",
  Be = { id: ze, initialValue: A(0), name: "Created", options: { displayTime: !0 }, type: "date" },
  Ye = "__updated_at__",
  Ue = { id: Ye, initialValue: A(0), name: "Edited", options: { displayTime: !0 }, type: "date" };
!1;
var S = "__cmsStatus__",
  Ke = 1;
function ye(e, t) {
  return typeof e != "number" ? Math.min(Ke, t) : Q(e, 0, t);
}
function fe(e) {
  return e === S;
}
function io(e, t) {
  return L.insert(e, ye(t, e.length), S);
}
function ao({ displayList: e, fromDisplayIndex: t, toDisplayIndex: o }) {
  let r = e.length - 1;
  if (r < 1 || t === o || t < 0 || t > r || o < 0 || o > r) return null;
  let n = e.indexOf(S);
  if (t === n) return { statusFieldIndex: o };
  let d = L.move(e, t, o),
    i = d.indexOf(S),
    f = e.filter((y) => !fe(y)),
    u = d.filter((y) => !fe(y)),
    l = {};
  return (
    H(u, f) || (l.variables = u),
    i !== n && (l.statusFieldIndex = i),
    l.variables === void 0 && l.statusFieldIndex === void 0 ? null : l
  );
}
function so(e, t) {
  if (e !== void 0) return t >= e ? e : e + 1;
}
function lo(e, t) {
  if (e !== void 0) return t >= e ? e : e - 1;
}
function co(e, t, o) {
  let r = ye(e, o);
  return t >= r ? e : r + 1;
}
function uo(e, t, o) {
  let r = e.isDraft ? 0 : 1,
    n = t.isDraft ? 0 : 1;
  return o === "ascending" ? r - n : n - r;
}
var m = "entity-ref-";
var je = "code-file-",
  qe = `${m}${je}`;
function ge(e) {
  return typeof e == "string" && e.startsWith(m);
}
function O(e) {
  return (a(!ge(e), "Invalid reference id"), `${m}${e}`);
}
function Ne(e) {
  return (a(!ge(e), "Invalid reference id"), `${qe}${e}`);
}
var He = "ComponentNode",
  Ze = "CodeFileNode",
  Je = {
    AssetsEntityTypeRootNode: {
      referenceTypes: [
        "BlockquoteStylePresetNode",
        "ColorStyleTokenNode",
        "ComponentPresetNode",
        "ExternalModuleNode",
        "ImageStylePresetNode",
        "InlineCodeStylePresetNode",
        "LayoutTemplateNode",
        "LinkStylePresetNode",
        "SharedEnumNode",
        "TableStylePresetNode",
        "TextStylePresetNode",
        "VectorSetNode",
        He,
        Ze,
      ],
      name: "Assets",
    },
    AbTestsEntityTypeRootNode: { referenceTypes: ["FunnelNode"], name: "A/B test" },
    ContentManagementEntityTypeRootNode: {
      referenceTypes: ["CollectionNode"],
      name: "Collections",
    },
    DesignPageEntityTypeRootNode: { referenceTypes: ["DesignPageNode"], name: "Design pages" },
    FunnelsEntityTypeRootNode: { referenceTypes: ["FunnelNode"], name: "Funnel" },
  };
function C(e) {
  let t = Je[e];
  return (a(t, `Missing entity type root descriptor for ${e}`), t);
}
var R = "contentManagementEntityRoot",
  I = "funnelsEntityRoot",
  E = "abTestsEntityRoot",
  P = "designPageEntityRoot",
  b = "assetsEntityRoot",
  Y = [R, I, E, P, b];
function Do(e) {
  switch (e) {
    case b:
      return "assets";
    case R:
      return "collection";
    case P:
      return "component";
    case I:
    case E:
      return "funnel";
    default:
      T(e);
  }
}
var Qe = new Set(Y),
  p = class extends c {
    constructor(t) {
      (super(t), this.assign(t ?? {}));
    }
    getName() {
      throw new Error("EntityTypeRootNode should not be used for getName");
    }
  },
  M = class extends s("FunnelsEntityTypeRootNode", p) {
    constructor(t) {
      let o = { ...t, id: I };
      (super(o), this.assign(o));
    }
    getName() {
      return C(this.__class).name;
    }
    static get(t) {
      return t.get(I);
    }
  },
  G = class extends s("AbTestsEntityTypeRootNode", p) {
    constructor(t) {
      let o = { ...t, id: E };
      (super(o), this.assign(o));
    }
    getName() {
      return C(this.__class).name;
    }
    static get(t) {
      return t.get(E);
    }
  },
  $ = class extends s("DesignPageEntityTypeRootNode", p) {
    constructor(t) {
      let o = { ...t, id: P };
      (super(o), this.assign(o));
    }
    getName() {
      return C(this.__class).name;
    }
    static get(t) {
      return t.get(P);
    }
  },
  z = class extends s("ContentManagementEntityTypeRootNode", p) {
    constructor(t) {
      let o = { ...t, id: R };
      (super(o), this.assign(o));
    }
    getName() {
      return C(this.__class).name;
    }
    static get(t) {
      return t.get(R);
    }
  },
  B = class extends s("AssetsEntityTypeRootNode", p) {
    constructor(t) {
      let o = { ...t, id: b };
      (super(o), this.assign(o));
    }
    getName() {
      return "Assets";
    }
    static get(t) {
      return t.get(b);
    }
  };
function So(e) {
  return e instanceof p;
}
function _o(e) {
  return U(e) && Qe.has(e);
}
function Xe(e) {
  switch (e) {
    case b:
      return new B();
    case I:
      return new M();
    case E:
      return new G();
    case R:
      return new z();
    case P:
      return new $();
    default:
      T(e);
  }
}
function et(e, t) {
  let o = e.get(t);
  return (
    a(!e.isViewOnly, "CanvasTree: Cannot ensure the EntityTypeRootNode in view only mode."),
    o || e.insertNode(Xe(t), e.root.id)
  );
}
function ko(e) {
  if (!e.isViewOnly) for (let t of Y) e.has(t) || et(e, t);
}
function Lo(e) {
  for (let t of Y) if (!e.has(t)) return !1;
  return !0;
}
var Te = class extends s("EntityFolderNode", c) {
  constructor(t) {
    (super(t), N(this, {}, t));
  }
  getName() {
    let t = this.resolveValue("name");
    return (a(t, "EntityFolderNode must have a name"), t);
  }
};
var tt = "getName";
function he(e) {
  return tt in e;
}
var Ce = `${m}code-file-`;
function Re(e) {
  return (
    a(e.startsWith(m), "EntityReferenceNode must have a valid id"),
    e.startsWith(Ce) ? e.slice(Ce.length) : e.slice(m.length)
  );
}
var Ie = class extends s("EntityReferenceNode", c) {
  get referenceId() {
    return Re(this.id);
  }
  static createIdFromProps(t) {
    return O("123");
  }
  constructor(t) {
    (super(t), N(this, {}, t));
  }
  clone(t) {
    return (
      console.warn(
        "EntityReferenceNode.clone() should not be used, id needs to point to a valid reference node."
      ),
      super.clone(t)
    );
  }
  cloneWithCallback(t, o) {
    return (
      console.warn(
        "EntityReferenceNode.cloneWithCallback() should not be used, id needs to point to a valid reference node."
      ),
      super.cloneWithCallback(t, o)
    );
  }
  getName() {
    let t = this.tree();
    a(t, "EntityReferenceNode must have a tree");
    let o = t.get(this.referenceId);
    return o && he(o) ? o.getName() : o?.resolveValue("name") || "Unknown";
  }
  static get(t, o, r) {
    let n = t.get(o);
    if (!n) return null;
    let d = oe(n) ? Ne(o) : O(o),
      i = t.get(d);
    return !i || (r && ![...i.ancestors()].some((f) => f.id === r)) ? null : i;
  }
};
export {
  ue as a,
  Fe as b,
  $t as c,
  zt as d,
  W as e,
  ie as f,
  x as g,
  at as h,
  st as i,
  pt as j,
  ft as k,
  le as l,
  bt as m,
  vt as n,
  Ae as o,
  xt as p,
  Dt as q,
  jt as r,
  qt as s,
  Ht as t,
  ze as u,
  Be as v,
  Ye as w,
  Ue as x,
  S as y,
  fe as z,
  io as A,
  ao as B,
  so as C,
  lo as D,
  co as E,
  uo as F,
  D as G,
  ce as H,
  Te as I,
  he as J,
  ge as K,
  O as L,
  Ne as M,
  Re as N,
  Ie as O,
  He as P,
  Ze as Q,
  C as R,
  R as S,
  I as T,
  E as U,
  P as V,
  b as W,
  Do as X,
  M as Y,
  G as Z,
  $ as _,
  z as $,
  B as aa,
  So as ba,
  _o as ca,
  et as da,
  ko as ea,
  Lo as fa,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-F6WRW4OO.mjs.map
