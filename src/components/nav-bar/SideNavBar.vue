<template>
    <header class="main-header">
        <!-- 메인 네비게이션 -->
        <div class="main-nav">
            <div class="container">
                <div class="main-nav-content">
                    <!-- 로고 -->
                    <div class="logo-section">
                        <button @click="router.push({ name: 'products'})" class="logo">
                            <span class="logo-icon">☕</span>
                            <span class="logo-text">Coffee Shop</span>
                        </button>
                    </div>

                    <!-- 검색 바 -->
                    <div class="search-section">
                        <div class="search-wrapper">
                            <input
                                v-model="state.searchQuery"
                                type="text"
                                class="search-input"
                                placeholder="상품을 검색해보세요..."
                                @keyup.enter="onSearch"
                            />
                            <button @click="onSearch" class="search-button">
                                <span class="search-icon">🔍</span>
                            </button>
                        </div>
                    </div>

                    <!-- 우측 아이콘 -->
                    <div class="actions-section">
                        <button class="action-btn" title="장바구니" @click="router.push({ name: 'cart' })">
                            <span class="action-icon">🛒</span>
                            <span v-if="state.cartCount > 0" class="badge">{{ state.cartCount }}</span>
                        </button>
                        <button class="action-btn" title="마이페이지" @click="router.push({ name: 'mypage' })">
                            <span class="action-icon">👤</span>
                        </button>
                        <button @click="state.drawer = !state.drawer" class="mobile-menu-btn">
                            <span class="menu-icon">☰</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 카테고리 네비게이션 -->
        <nav class="category-nav">
            <div class="container">
                <div class="category-nav-content">
                    <button @click="state.categoryDrawer = !state.categoryDrawer" class="category-btn">
                        <span class="category-icon">☰</span>
                        <span>카테고리</span>
                    </button>
                    <div class="nav-links">
                        <router-link
                            v-for="(item, index) in navRoute"
                            :key="index"
                            :to="{ name: item.value, query: item.query }"
                            class="nav-link"
                            :class="{ 'active': route.name == item.value && route.query?.type == item.query.type }"
                        >
                            {{ item.name }}
                        </router-link>
                    </div>
                </div>
            </div>
        </nav>

        <!-- 카테고리 사이드 패널 -->
        <CategoryPanel :is-open="state.categoryDrawer" @close="state.categoryDrawer = false" />

        <!-- 모바일 드로어 -->
        <Transition name="drawer">
            <div v-if="state.drawer" class="mobile-drawer-overlay" @click="state.drawer = false">
                <div class="mobile-drawer" @click.stop>
                    <div class="drawer-header">
                        <h3>메뉴</h3>
                        <button @click="state.drawer = false" class="close-btn">✕</button>
                    </div>
                    <div class="drawer-content">
                        <div class="drawer-section">
                            <h4>카테고리</h4>
                            <router-link
                                v-for="(item, index) in navRoute"
                                :key="index"
                                :to="{ name: item.value, query: item.query }"
                                class="drawer-link"
                                @click="state.drawer = false"
                            >
                                {{ item.name }}
                            </router-link>
                        </div>
                        <div class="drawer-section">
                            <h4>계정</h4>
                            <router-link to="/sign/sign-in" class="drawer-link" @click="state.drawer = false">
                                로그인
                            </router-link>
                            <router-link to="/sign/sign-up" class="drawer-link" @click="state.drawer = false">
                                회원가입
                            </router-link>
                        </div>
                        <div class="drawer-section">
                            <button @click="router.push({ name: 'support'})" class="drawer-link">고객센터</button>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </header>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import CategoryPanel from './CategoryPanel.vue'

const router = useRouter()
const route = useRoute()

const state = reactive({
    drawer: false as boolean,
    categoryDrawer: false as boolean,
    searchQuery: '' as string,
    cartCount: 3 as number,
    items: ['1', '2', '3']
})

const navRoute = computed(() => [
    { name: '신상품', value: 'products', query: { type: 'new' } },
    { name: '베스트', value: 'products', query: { type: 'best' } },
    { name: '알뜰쇼핑', value: 'products', query: { type: 'low' } },
    { name: '특가/혜택', value: 'products', query: { type: 'special' } },
])

const onSearch = () => {
    console.log('검색:', state.searchQuery)
    // TODO: 검색 기능 구현
}
</script>

<style scoped lang="scss">
.main-header {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
}

/* 메인 네비게이션 */
.main-nav {
    padding: 1rem 0;
    border-bottom: 1px solid #e5e7eb;
}

.main-nav-content {
    display: flex;
    align-items: center;
    gap: 2rem;
}

.logo-section {
    flex-shrink: 0;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
    padding: 0;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.05);
    }
}

.logo-icon {
    font-size: 2rem;
}

.logo-text {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.search-section {
    flex: 1;
    max-width: 600px;
}

.search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.search-input {
    width: 100%;
    padding: 0.75rem 3rem 0.75rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 2rem;
    font-size: 0.95rem;
    transition: all 0.2s;
    font-family: inherit;

    &:focus {
        outline: none;
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    &::placeholder {
        color: #9ca3af;
    }
}

.search-button {
    position: absolute;
    right: 0.5rem;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    border: none;
    border-radius: 50%;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.05);
    }
}

.search-icon {
    font-size: 1.2rem;
}

.actions-section {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.action-btn {
    position: relative;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 50%;
    transition: background 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background: #f3f4f6;
    }
}

.action-icon {
    font-size: 1.5rem;
}

.badge {
    position: absolute;
    top: 0;
    right: 0;
    background: #ef4444;
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.125rem 0.375rem;
    border-radius: 1rem;
    min-width: 1.25rem;
    text-align: center;
}

.mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    font-size: 1.5rem;
}

/* 카테고리 네비게이션 */
.category-nav {
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
}

.category-nav-content {
    display: flex;
    align-items: center;
    gap: 2rem;
    padding: 0.75rem 0;
}

.category-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: white;
    border: 1px solid #e5e7eb;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s;
    font-family: inherit;

    &:hover {
        background: #6366f1;
        color: white;
        border-color: #6366f1;
    }
}

.category-icon {
    font-size: 1.2rem;
}

.nav-links {
    display: flex;
    gap: 2rem;
    flex: 1;
}

.nav-link {
    color: #4b5563;
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 0;
    position: relative;
    transition: color 0.2s;

    &:hover {
        color: #6366f1;
    }

    &.active {
        color: #6366f1;

        &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: #6366f1;
        }
    }
}

/* 모바일 드로어 */
.mobile-drawer-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 2000;
}

.mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 80%;
    max-width: 320px;
    background: white;
    box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
    overflow-y: auto;
}

.drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #e5e7eb;

    h3 {
        margin: 0;
        font-size: 1.25rem;
    }
}

.close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.25rem;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.25rem;
    transition: background 0.2s;

    &:hover {
        background: #f3f4f6;
    }
}

.drawer-content {
    padding: 1rem;
}

.drawer-section {
    margin-bottom: 2rem;

    h4 {
        font-size: 0.875rem;
        color: #6b7280;
        text-transform: uppercase;
        margin: 0 0 1rem 0;
        padding: 0 0.5rem;
    }
}

.drawer-link {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.75rem 1rem;
    color: #1f2937;
    text-decoration: none;
    border-radius: 0.5rem;
    transition: all 0.2s;
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-size: 1rem;

    &:hover {
        background: #f3f4f6;
        color: #6366f1;
    }
}

/* 트랜지션 */
.drawer-enter-active,
.drawer-leave-active {
    transition: opacity 0.3s;

    .mobile-drawer {
        transition: transform 0.3s;
    }
}

.drawer-enter-from,
.drawer-leave-to {
    opacity: 0;

    .mobile-drawer {
        transform: translateX(100%);
    }
}

/* 반응형 */
@media (max-width: 968px) {
    .search-section {
        display: none;
    }

    .mobile-menu-btn {
        display: flex;
    }

    .category-nav-content {
        justify-content: center;
    }

    .nav-links {
        display: none;
    }
}

@media (max-width: 640px) {
    .logo-text {
        display: none;
    }

    .actions-section {
        gap: 0.5rem;
    }

    .action-btn {
        padding: 0.25rem;
    }
}
</style>