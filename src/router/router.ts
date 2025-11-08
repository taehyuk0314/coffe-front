import {createRouter, createWebHistory} from "vue-router";
import {serviceRoutes} from "./service-routes";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...serviceRoutes,
    ],
});

export default router;