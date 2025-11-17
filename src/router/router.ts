import {createRouter, createWebHistory} from "vue-router";
import {serviceRoutes} from "./service-routes";
import { getAccessToken } from "@lib/token";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...serviceRoutes,
    ],
});

// 라우터 가드
// - meta.requiresAuth 가 true 인 라우트는 액세스 토큰 존재 시 통과
// - 토큰이 없으면 로그인 페이지로 리다이렉트 하며, 원래 경로는 redirect 쿼리로 보존
router.beforeEach((to, _from, next) => {
    const requiresAuth = Boolean(to.meta?.requiresAuth)
    if (!requiresAuth) {
        next()
        return
    }
    const token = getAccessToken()
    if (token) {
        next()
        return
    }
    next({ name: 'signIn', query: { redirect: to.fullPath } })
})

export default router;