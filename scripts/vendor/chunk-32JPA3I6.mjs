import { a as p, b as r } from "./chunk-WOJLEYRY.mjs";
import { b as a, g as n } from "./chunk-353CJT4I.mjs";
import { i as o, j as i } from "./chunk-JZYECHIP.mjs";
import { b as m } from "./chunk-ZXPZRVKN.mjs";
var l = class {
    constructor(t) {
      this.callbacks = t;
    }
    callbacks;
    experimentListeners = new Map();
    employeesOnlySettingsListeners = new Map();
    projectFeaturesListeners = new Map();
    startUpdatesStream() {
      (Object.keys(a).forEach((t) => {
        let e = (s) => {
          this.callbacks.updateExperiments({ [t]: s });
        };
        (n.addListener(t, e), this.experimentListeners.set(t, e));
      }),
        Object.keys(o).forEach((t) => {
          let e = (s) => {
            this.callbacks.updateEmployeesOnlySettings({ [t]: s });
          };
          (i.addListener(t, e), this.employeesOnlySettingsListeners.set(t, e));
        }));
    }
    getInitialExperiments() {
      let t = {};
      return (
        Object.keys(a).forEach((e) => {
          t[e] = n.get(e);
        }),
        t
      );
    }
    getInitialEmployeesOnlySettings() {
      let t = {};
      return (
        Object.keys(o).forEach((e) => {
          t[e] = i.get(e);
        }),
        t
      );
    }
    initProjectFeatures() {
      r.updated
        .then(() => {
          let t = {};
          (Object.keys(p).forEach((e) => {
            t[e] = r.get(e);
          }),
            this.callbacks.updateProjectFeatures(t),
            this.projectFeaturesListeners.size === 0 &&
              Object.keys(p).forEach((e) => {
                let s = (y) => {
                  this.callbacks.updateProjectFeatures({ [e]: y });
                };
                (r.addListener(e, s), this.projectFeaturesListeners.set(e, s));
              }));
        })
        .catch(m);
    }
    stopUpdatesStream() {
      for (let [t, e] of this.experimentListeners) n.removeListener(t, e);
      for (let [t, e] of this.employeesOnlySettingsListeners) i.removeListener(t, e);
      for (let [t, e] of this.projectFeaturesListeners) r.removeListener(t, e);
      (this.experimentListeners.clear(),
        this.employeesOnlySettingsListeners.clear(),
        this.projectFeaturesListeners.clear());
    }
  },
  c = class {
    constructor(t, e) {
      this.remoteFlags = t;
      let s = new l(this.remoteFlags);
      (s.startUpdatesStream(),
        this.remoteFlags.updateExperiments(s.getInitialExperiments()),
        this.remoteFlags.updateEmployeesOnlySettings(s.getInitialEmployeesOnlySettings()),
        e?.addEventListener("abort", () => s.stopUpdatesStream(), { once: !0 }));
    }
    remoteFlags;
  };
export { l as a, c as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-32JPA3I6.mjs.map
