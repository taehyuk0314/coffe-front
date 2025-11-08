import './assets/main.scss'
import './assets/scss/base.scss'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import {createApp} from 'vue'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import App from './App.vue'
import {createPinia} from "pinia";
import {createVuetify} from "vuetify";
import i18n from "./common/locales/i18n";
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import router from "@router/router.ts";

(async () => {
    const pinia = createPinia()
    const vuetify = createVuetify({
        components,
        directives,
    })
    pinia.use(piniaPluginPersistedstate)
    const app = createApp(App)
    app.use(vuetify)
    app.use(pinia);
    app.use(i18n);
    app.use(router);
    app.mount('#app');
})();
