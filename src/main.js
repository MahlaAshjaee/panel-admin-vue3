import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import router from "./router";
import bootstrapInstaller from "./plugins/bootstrap-vue-next";
import registerFontAwesome from "./plugins/fontawesome";

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap-vue-next/dist/bootstrap-vue-next.css";
import VueFileAgentPlugin from "@boindil/vue-file-agent-next";
import "@boindil/vue-file-agent-next/dist/vue-file-agent-next.css";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import "./styles/main.css";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(bootstrapInstaller);

registerFontAwesome(app);
app.use(VueFileAgentPlugin);
app.mount("#app");
