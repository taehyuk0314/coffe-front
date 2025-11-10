<template>
  <div class="app">
    <!-- 상단 바 (모든 페이지에서 표시) -->
    <top-bar />
    
    <!-- 메인 네비게이션 바 (로그인/회원가입 제외) -->
    <side-nav-bar v-if="!isAuthPage" />
    
    <!-- 메인 컨텐츠 -->
    <main class="main-content" :class="{ 'auth-page': isAuthPage }">
      <router-view />
    </main>

    <!-- 모바일 하단 탭바 -->
    <mobile-tab-bar v-if="!isAuthPage" />

    <!-- 푸터는 로그인/회원가입 페이지에서 숨김 -->
    <footer v-if="!isAuthPage" class="main-footer">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-section">
            <h3 class="footer-title">Coffee Shop</h3>
            <p class="footer-desc">
              최고의 커피 경험을 제공하는<br />
              프리미엄 커피 쇼핑몰
            </p>
            <div class="social-links">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">📷</a>
              <a href="#" class="social-link">🐦</a>
              <a href="#" class="social-link">📺</a>
            </div>
          </div>

          <div class="footer-section">
            <h4 class="footer-heading">쇼핑 정보</h4>
            <ul class="footer-links">
              <li><a href="#">신상품</a></li>
              <li><a href="#">베스트</a></li>
              <li><a href="#">특가/혜택</a></li>
              <li><a href="#">이벤트</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4 class="footer-heading">고객 지원</h4>
            <ul class="footer-links">
              <li><a href="#">공지사항</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">1:1 문의</a></li>
              <li><a href="#">배송 조회</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4 class="footer-heading">회사 정보</h4>
            <ul class="footer-links">
              <li><a href="#">회사 소개</a></li>
              <li><a href="#">이용약관</a></li>
              <li><a href="#">개인정보처리방침</a></li>
              <li><a href="#">제휴 문의</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="copyright">
            © 2024 Coffee Shop. All rights reserved.
          </p>
          <p class="company-info">
            상호: Coffee Shop | 대표: 홍길동 | 사업자등록번호: 123-45-67890<br />
            주소: 서울특별시 강남구 테헤란로 123 | 전화: 02-1234-5678
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TopBar from '@/components/nav-bar/TopBar.vue'
import SideNavBar from '@/components/nav-bar/SideNavBar.vue'
import MobileTabBar from '@/components/nav-bar/MobileTabBar.vue'

const route = useRoute()

// 로그인/회원가입 페이지인지 확인
const isAuthPage = computed(() => {
  return route.name === 'signIn' || route.name === 'signUp'
})
</script>

<style lang="scss">
/* 전역 리셋 및 기본 스타일 */
:root {
  --color-primary: #917056; /* oatmeal */
  --color-primary-700: #917056;
  --color-primary-50: #917056;
  --gradient-start: #917056;
  --gradient-end: #917056;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #917056;
  background: #ffffff;
  line-height: 1.6;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
}

/* 스크롤바 스타일 */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;

  &:hover {
    background: #555;
  }
}
</style>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  
  &.auth-page {
    // 로그인/회원가입 페이지는 전체 화면 사용
    min-height: calc(100vh - 40px) ;
  }
}

/* 푸터 */
.main-footer {
  background: #1f2937;
  color: #e5e7eb;
  padding: 3rem 0 1.5rem;
  margin-top: auto;
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-desc {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #9ca3af;
  margin-bottom: 1rem;
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-link {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #374151;
  border-radius: 50%;
  font-size: 1.25rem;
  transition: all 0.2s;

  &:hover {
    background: #6366f1;
    transform: translateY(-2px);
  }
}

.footer-heading {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #f9fafb;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  li a {
    color: #9ca3af;
    font-size: 0.95rem;
    transition: color 0.2s;

    &:hover {
      color: var(--color-primary-700);
    }
  }
}

.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid #374151;
  text-align: center;
}

.copyright {
  font-size: 0.95rem;
  color: #9ca3af;
  margin-bottom: 0.5rem;
}

.company-info {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.6;
}

/* 반응형 */
@media (max-width: 968px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

@media (max-width: 640px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-section {
    text-align: center;
  }

  .social-links {
    justify-content: center;
  }

  .footer-links {
    align-items: center;
  }

  /* 모바일에서 하단 탭바 공간 확보 */
  .main-content {
    padding-bottom: 72px;
  }
}
</style>
