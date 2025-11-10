import type {RouteRecordRaw} from "vue-router";

export const LANDING_ROUTE = Object.freeze({
    _NAME: 'landing',
});

export const SERVICE_ROUTE = Object.freeze({
    _NAME: 'home',
});


export const serviceRoutes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: ()=> import('@/views/home/HomePage.vue')
    },
    {
        path: '/sign/sign-in',
        name: 'signIn',
        component: ()=> import('@/views/sign/SignInPage.vue')
    },
    {
        path: '/sign/sign-up',
        name: 'signUp',
        component: ()=> import('@/views/sign/SignUpPage.vue')
    },
    {
        path: '/products',
        name: 'products',
        component: ()=> import('@/views/product/ProductsPage.vue')
    },
    {
        path: '/products/:id',
        name: 'productDetail',
        component: ()=> import('@/views/product/ProductDetailPage.vue')
    },
    {
        path: '/support',
        name: 'support',
        component: ()=> import('@/views/support/SupportPage.vue')
    },
    {
        path: '/mypage',
        name: 'mypage',
        component: ()=> import('@/views/mypage/MyPage.vue')
    },
    {
        path: '/mypage/edit',
        name: 'profileEdit',
        component: ()=> import('@/views/mypage/ProfileEditPage.vue')
    },
    {
        path: '/cart',
        name: 'cart',
        component: ()=> import('@/views/cart/CartPage.vue')
    },
    {
        path: '/payment',
        name: 'payment',
        component: ()=> import('@/views/payment/PaymentPage.vue')
    },
    {
        path: '/orders/:id',
        name: 'orderDetail',
        component: ()=> import('@/views/order/OrderDetailPage.vue')
    }
];