// plugins/bootstrap-vue-next.js
import * as components from "bootstrap-vue-next";

export default {
  install(app) {
    // 1. اگر مجموعه Plugins وجود داشت، همه را نصب کن
    if (components.Plugins && typeof components.Plugins === "object") {
      for (const plugin of Object.values(components.Plugins)) {
        if (plugin && typeof plugin.install === "function") {
          app.use(plugin);
        }
      }
    }

    // 2. رجیستر همه‌ی کامپوننت‌ها
    for (const [name, comp] of Object.entries(components)) {
      if (name.startsWith("B") && typeof comp === "object" && comp !== null) {
        app.component(name, comp);
      }
    }

    // 3. رجیستر دایرکتیوها
    for (const [name, directive] of Object.entries(components)) {
      if (
        name.endsWith("Directive") &&
        typeof directive === "object" &&
        directive !== null
      ) {
        const directiveName = name.replace(/Directive$/, "").toLowerCase();
        app.directive(directiveName, directive);
      }
    }
  },
};
