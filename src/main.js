import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

import "primeicons/primeicons.css";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";

import ToastPlugin, { useToast } from "vue-toast-notification";
import "vue-toast-notification/dist/theme-bootstrap.css";

import ToastService from "primevue/toastservice";
import { createPinia } from "pinia";

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const app = createApp(App);
app.use(pinia);
app.use(router);
app.use(ToastPlugin);
app.use(ToastService);
app.use(useToast);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});
app.mount("#app");
