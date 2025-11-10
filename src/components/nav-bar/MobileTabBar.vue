<template>
  <nav class="mobile-tabbar">
    <button class="tab" :class="{ active: route.name === 'home' }" @click="go('home')">
      <span class="icon">🏠</span>
      <span class="label">홈</span>
    </button>
    <button class="tab" :class="{ active: route.name === 'products' }" @click="go('products')">
      <span class="icon">🛍️</span>
      <span class="label">상품</span>
    </button>
    <button class="tab" :class="{ active: route.name === 'cart' }" @click="go('cart')">
      <span class="icon">🛒</span>
      <span class="label">장바구니</span>
    </button>
    <button class="tab" :class="{ active: route.name === 'mypage' || route.name === 'profileEdit' }" @click="go('mypage')">
      <span class="icon">👤</span>
      <span class="label">마이</span>
    </button>
    <button class="tab" :class="{ active: route.name === 'support' }" @click="go('support')">
      <span class="icon">💬</span>
      <span class="label">고객센터</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const go = (name: string) => {
  if (route.name !== name) {
    router.push({ name })
  }
}
</script>

<style scoped lang="scss">
.mobile-tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 64px;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  align-items: center;
  z-index: 1100;

  // 데스크톱에서는 숨김
  display: none;
}

.tab {
  height: 100%;
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.1rem;
  color: #917056;
  font-size: 0.8rem;
}

.icon { font-size: 1.2rem; }

.tab.active { color: #917056; }

@media (max-width: 640px) {
  .mobile-tabbar { display: grid; }
}
</style>
