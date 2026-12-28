import { j as g } from "./chunk-G5F2SAWJ.mjs";
import { c as f, d as y, g as T } from "./chunk-IEX7BYPW.mjs";
import { c as u } from "./chunk-4JY5UMT2.mjs";
function C(e) {
  return e.endsWith("@framer.com") || e.endsWith("@framer.team");
}
var K = ["admin", "editor"];
function M({ role: e, members: n }) {
  return e === "admin" && n.filter((i) => i.role === "admin").length === 1;
}
function F(e) {
  return e.filter((n) => n.role === "editor");
}
function N({ role: e, members: n, hasOtherWorkspaces: i }) {
  return !i || n.length <= 1 ? !1 : M({ role: e, members: n }) ? F(n).length > 0 : !0;
}
function b(e) {
  return e === "viewer" || e === "contentEditor";
}
function Y(e, n) {
  return e === "viewer" ? "viewer" : e === "contentEditor" ? "contentEditor" : n;
}
function L(e) {
  return e === "admin" || e === "editor";
}
function P(e) {
  return e === "admin" || e === "editor" || e === "contentEditor";
}
function I(e) {
  return e !== "external" && e !== "externalContent";
}
var l = {
    viewer: "Viewer",
    editor: "Editor",
    contentEditor: "Content editor",
    admin: "Admin",
    external: "Project editor",
    externalContent: "Project content editor",
  },
  d = {
    viewer: "View only access",
    editor: "Edit and publish all projects",
    contentEditor: "Edit content, no design access",
    admin: "Full access to workspace and billing",
    external: "Can only edit projects invited to",
    externalContent: "Can only edit content in projects invited to",
  };
function E(e) {
  return l[e];
}
function G(e, n) {
  return e
    ? (n ?? 0) > 0 ||
        (e.license.teamEditors?.contentEditors ?? 0) > 0 ||
        e.members.some((i) => i.role === "contentEditor") ||
        e.invitedUsers.some((i) => i.role === "contentEditor" && !C(i.email))
    : !1;
}
function H(e) {
  let n = E(e.role);
  return !e.isProjectEditor || !b(e.role) ? n : `${n}, ${E("external")}`;
}
function $(e, n) {
  return e === "external" || e === "externalContent" || b(e)
    ? !1
    : e === "admin"
      ? !0
      : n !== "admin";
}
function q(e, n) {
  return [
    { label: l.admin, action: "admin", description: d.admin, visible: e === "admin" },
    { label: l.editor, action: "editor", description: d.editor, visible: L(e) },
    {
      label: l.contentEditor,
      action: "contentEditor",
      description: d.contentEditor,
      visible: n && P(e),
    },
    { label: l.viewer, action: "viewer", description: d.viewer, visible: I(e) },
    { label: l.external, action: "external", description: d.external, visible: L(e) },
  ];
}
var h = {
  locale: "Locale",
  advancedAnalytics: "Convert",
  customProxySetup: "Advanced hosting",
  bandwidth: "Bandwidth",
  bandwidthV2: "Bandwidth",
  pages: "Pages",
  cmsCollections: "CMS collections",
  cmsItems: "CMS items",
};
function A(e) {
  return e === "bandwidth" || e === "bandwidthV2";
}
function Z(e, n) {
  return e === n || (A(e) && A(n));
}
function ee(e) {
  return e === "advancedAnalytics" || e === "customProxySetup";
}
var ne = (e) => h[e];
function te(e) {
  return e ? e in h : !1;
}
var x = { aiCredits: "Monthly credits", contentEditors: "Content editor seat" };
function se(e) {
  return x[e];
}
function ie(e) {
  return e ? e in x : !1;
}
function re(e) {
  return e === "month" ? "content_editors_monthly" : "content_editors_yearly";
}
function oe(e) {
  switch (e) {
    case "aiCredits":
      return !1;
    case "contentEditors":
      return !0;
    default:
      u(e);
  }
}
function R(e, n, i) {
  if (n.pages > (i.maxPages ?? 1 / 0)) return "pages";
  if (n.cmsCollections > (i.maxCmsCollections ?? 1 / 0)) return "cmsCollections";
  if (n.cmsItems > (i.maxCmsItems ?? 1 / 0)) return "cmsItems";
  if (n.locales > (i.maxLocales ?? 1 / 0)) return "locales";
  if (n.editors > (i.maxEditors ?? 1 / 0)) return "editors";
  if (e !== "freeSite" && n.abTests > (i.maxAbTests ?? 1 / 0)) return "abTests";
  let r = i.maxBandwidthInGB ?? 1 / 0,
    { previousMonth: m, twoMonthsAgo: U, currentMonth: s } = n.bandwidthInGB,
    c = m > r && U > r,
    p = m > r && s > r;
  if ((c || p) && !(g === r)) return "bandwidth";
}
var O = {
  pages: "You currently have more pages than this plan allows for.",
  cmsCollections: "You currently have more CMS collections than this plan allows for.",
  cmsItems: "You currently have more CMS items than this plan allows for.",
  locales: "You currently have more locales than this plan allows for.",
  editors: "You currently have more editors in your project than this plan allows for.",
  abTests: "You currently have more A/B tests in your project than this plan allows for.",
  bandwidth: "Your current bandwidth usage exceeds this plan\u2019s limit.",
};
function de(e) {
  return O[e];
}
function Te({ isEnterprise: e, count: n, maxLimit: i, selfServeMax: r }) {
  return e ? 3 : n <= i ? 1 : n <= r ? 0 : 2;
}
var w = ((t) => (
  (t.fileUploadLimitInMB = "fileUploadLimitInMB"),
  (t.pages = "pages"),
  (t.automations = "automations"),
  (t.cmsCollections = "cmsCollections"),
  (t.cmsItems = "cmsItems"),
  (t.localeAddon = "localeAddon"),
  (t.abTests = "abTests"),
  (t.trackingEventsLimit = "trackingEventsLimit"),
  (t.bandwidthInGB = "bandwidthInGB"),
  (t.analyticsRangeInDays = "analyticsRangeInDays"),
  (t.staticFiles = "staticFiles"),
  (t.aiCredits = "aiCredits"),
  (t.canUseFunnels = "canUseFunnels"),
  (t.canUseTriggers = "canUseTriggers"),
  (t.canInviteEditors = "canInviteEditors"),
  (t.canInviteProjectEditors = "canInviteProjectEditors"),
  (t.canPublishToCustomDomain = "canPublishToCustomDomain"),
  (t.canUseBranching = "canUseBranching"),
  (t.canUseCustomCanonicalUrl = "canUseCustomCanonicalUrl"),
  (t.canUseCustomHeaders = "canUseCustomHeaders"),
  (t.canUseFirewall = "canUseFirewall"),
  (t.canUseCustomLocaleRegions = "canUseCustomLocaleRegions"),
  (t.canUseEditorPermissions = "canUseEditorPermissions"),
  (t.canUseInternalRewrites = "canUseInternalRewrites"),
  (t.canUsePasswordProtection = "canUsePasswordProtection"),
  (t.canUseRedirects = "canUseRedirects"),
  (t.canUseStagingEnvironment = "canUseStagingEnvironment"),
  (t.canUseUTMTracking = "canUseUTMTracking"),
  (t.canUseWellKnown = "canUseWellKnown"),
  (t.customDomainRecoverUpsell = "customDomainRecoverUpsell"),
  (t.domainToBuyUpsell = "domainToBuyUpsell"),
  t
))(w || {});
function ge(e) {
  switch (e) {
    case "abTests":
    case "canUseFunnels":
    case "canUseTriggers":
    case "trackingEventsLimit":
      return ["advancedAnalytics"];
    case "canUseCustomCanonicalUrl":
    case "canUseCustomHeaders":
    case "canUseFirewall":
    case "staticFiles":
      return ["customProxySetup"];
    case "aiCredits":
    case "automations":
    case "bandwidthInGB":
    case "canInviteEditors":
    case "canInviteProjectEditors":
    case "canPublishToCustomDomain":
    case "canUseBranching":
    case "canUseCustomLocaleRegions":
    case "canUseEditorPermissions":
    case "canUseInternalRewrites":
    case "canUsePasswordProtection":
    case "canUseRedirects":
    case "canUseStagingEnvironment":
    case "canUseUTMTracking":
    case "canUseWellKnown":
    case "cmsCollections":
    case "cmsItems":
    case "customDomainRecoverUpsell":
    case "domainToBuyUpsell":
    case "fileUploadLimitInMB":
    case "localeAddon":
    case "pages":
    case "analyticsRangeInDays":
    case null:
      return [];
    default:
      u(e);
  }
}
function Ce(e) {
  return e in w;
}
function Le(e, n) {
  return e !== null ? e : n.abTests > 0 ? "abTests" : null;
}
function a(e, n, i) {
  return e.find(({ resourceLimits: r }) => (r[i] ?? 1 / 0) > (n[i] ?? 1 / 0))?.licenseType ?? null;
}
function o(e, n, i) {
  return e.find(({ featureFlags: r }) => r[n] === i)?.licenseType ?? null;
}
function Ee(e, n, i, r, m) {
  let s = i
    .filter(({ licenseType: c }) => T(c, n) && f(c) && c !== "basicSite2025")
    .filter(({ resourceLimits: c, licenseType: p }) => !R(n, m, c) && !y(p));
  switch (e) {
    case "pages":
      return a(s, r, "pages");
    case "fileUploadLimitInMB":
      return a(s, r, "fileUploadLimitInMB");
    case "staticFiles":
      return a(s, r, "staticFiles");
    case "cmsCollections":
      return a(s, r, "cmsCollections");
    case "cmsItems":
      return a(s, r, "cmsItems");
    case "canUseEditorPermissions":
      return o(s, "canUseEditorPermissions", "on");
    case "canPublishToCustomDomain":
    case "customDomainRecoverUpsell":
    case "domainToBuyUpsell":
      return o(s, "canPublishToCustomDomain", "on");
    case "canInviteEditors":
    case "canInviteProjectEditors":
      return a(s, r, "maxEditors");
    case "localeAddon":
      return a(s, r, "maxLocales");
    case "canUseBranching":
      return o(s, "canUseBranching", "on");
    case "canUseUTMTracking":
      return o(s, "canUseUTMTracking", "on");
    case "canUseFunnels":
      return o(s, "canUseFunnels", "upsell");
    case "canUseTriggers":
      return o(s, "canUseTriggers", "upsell");
    case "abTests":
      return a(s, r, "maxAbTests");
    case "trackingEventsLimit":
      return a(s, r, "maxTrackingEventsLimit");
    case "canUseRedirects":
      return o(s, "canUseRedirects", "on");
    case "canUseInternalRewrites":
      return o(s, "canUseInternalRewrites", "on");
    case "canUseCustomHeaders":
      return o(s, "canUseCustomHeaders", "on");
    case "canUseCustomCanonicalUrl":
      return o(s, "canUseCustomCanonicalUrl", "upsell");
    case "canUseFirewall":
      return o(s, "canUseFirewall", "on");
    case "canUseCustomLocaleRegions":
      return o(s, "canUseCustomLocaleRegions", "on");
    case "canUsePasswordProtection":
      return o(s, "canUsePasswordProtection", "on");
    case "canUseStagingEnvironment":
      return o(s, "canUseStagingEnvironment", "on");
    case "canUseWellKnown":
      return o(s, "canUseWellKnown", "on");
    case "analyticsRangeInDays":
      return a(s, r, "analyticsRangeInDays");
    case "bandwidthInGB":
      return a(s, r, "bandwidthInGB");
    case "aiCredits":
      return a(s, r, "aiCredits");
    case "automations":
      return a(s, r, "automations");
  }
}
export {
  C as a,
  K as b,
  M as c,
  F as d,
  N as e,
  b as f,
  Y as g,
  l as h,
  d as i,
  E as j,
  G as k,
  H as l,
  $ as m,
  q as n,
  A as o,
  Z as p,
  ee as q,
  ne as r,
  te as s,
  se as t,
  ie as u,
  re as v,
  oe as w,
  R as x,
  de as y,
  Te as z,
  ge as A,
  Ce as B,
  Le as C,
  Ee as D,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-SVSO5KTQ.mjs.map
