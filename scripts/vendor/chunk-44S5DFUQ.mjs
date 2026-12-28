var e = ".ttf,.otf,.woff,.woff2";
var r = {
  variable: "Variable",
  100: "Thin",
  200: "Extra Light",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "Semibold",
  700: "Bold",
  800: "Extra Bold",
  900: "Black",
};
function s(t) {
  return !t.mimeType.startsWith("font/") || t.properties?.kind !== "font" || !t.properties.font
    ? !1
    : "fontFamily" in t.properties.font;
}
export { e as a, r as b, s as c };
//# sourceMappingURL=https://app.framerstatic.com/chunk-44S5DFUQ.mjs.map
