import { createApp } from "vue";
import App from "./App.vue";
import "./registerServiceWorker";
import { store } from "./store";
import router from "./router";
import Multiselect from "vue-multiselect";

const app = createApp(App)
  .use(router)
  .use(store);

// TODO find out why local registration in Setup messes up component
// and fix to avoid global registration
app.component("multiselect", Multiselect);

app.mount("#app");
