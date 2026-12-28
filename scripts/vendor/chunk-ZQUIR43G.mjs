import { Vk as s, Wk as h } from "./chunk-PRAQNHGP.mjs";
import { Yl as c } from "./chunk-4PJ76OJM.mjs";
import { l } from "./chunk-JXSHCXNA.mjs";
import { g as f } from "./chunk-353CJT4I.mjs";
import { b as C } from "./chunk-AYNVEX5D.mjs";
import { a as u } from "./chunk-2FCXHKEL.mjs";
import { f as p } from "./chunk-E3TH4M7W.mjs";
import { b as i } from "./chunk-4JY5UMT2.mjs";
import { e as a } from "./chunk-WLHSDIGQ.mjs";
var m = a(u());
function y(o) {
  return (0, m.jsx)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    "aria-hidden": "true",
    focusable: "false",
    ...o,
    children: (0, m.jsx)("path", {
      d: "M 4.855 1.01 C 5.447 0.179 6.758 0.665 6.665 1.681 C 6.614 2.25 6.567 2.759 6.537 3.093 C 6.515 3.33 6.664 3.549 6.891 3.617 C 7.588 3.826 9.072 4.272 10.169 4.601 C 10.823 4.797 11.093 5.577 10.699 6.135 C 9.839 7.353 8.445 9.328 7.317 10.926 C 6.754 11.723 5.5 11.325 5.5 10.349 C 5.5 9.754 5.5 9.211 5.5 8.87 C 5.5 8.65 5.356 8.456 5.146 8.392 C 4.479 8.188 3.007 7.739 1.915 7.406 C 1.261 7.206 0.996 6.425 1.392 5.869 C 2.257 4.656 3.665 2.679 4.855 1.01 Z",
      fill: "transparent",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  });
}
var S = "framerComponentPresetProps",
  g;
async function x(o) {
  if (p.isTest) return [];
  let t = [s.codeblock, s.youtube, s.vimeo];
  f.isOn("richTextVideoModule") && t.push(s.video);
  let { modules: n } = await o.lookUpModules(t.map(h));
  return t.map((e, d) => {
    let r = n[d];
    (i(r, "Can't find module"),
      i(e, "Component is undefined"),
      i(r.files.module, "Module file is not set"));
    let I = l(
      r.id,
      r.saveId,
      r.files.module,
      "exportSpecifier" in e && C(e.exportSpecifier) ? e.exportSpecifier : "default"
    );
    return { name: e.title, moduleId: r.id, componentIdentifier: I.value };
  });
}
function M(o) {
  return ((g ??= x(o)), g);
}
function H(o) {
  return M(o.stores.modulesStore);
}
function P(o) {
  let t = [],
    n = c.getModuleNodes(o);
  for (let e of n)
    e.annotations &&
      S in e.annotations &&
      t.push({ name: e.title, moduleId: e.id, componentIdentifier: e.codeComponentIdentifier });
  return t;
}
function K(o) {
  return P(o.tree);
}
function W(o, t) {
  let n = new Set();
  for (let e of t) n.add(e.moduleId);
  return o
    .filter((e) => !n.has(e.moduleId))
    .concat(t)
    .sort((e, d) => e.name.localeCompare(d.name));
}
async function v(o, t) {
  let n = await M(t),
    e = P(o);
  return W(n, e);
}
async function N(o) {
  return v(o.tree, o.stores.modulesStore);
}
export { y as a, H as b, K as c, W as d, N as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-ZQUIR43G.mjs.map
