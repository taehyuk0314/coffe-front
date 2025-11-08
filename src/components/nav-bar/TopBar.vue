<template>
  <div class="top-bar">
    <div class="container">
      <div class="top-bar-content">
        <div class="top-bar-left">
          <span class="welcome-text">☕ 최고의 커피를 만나보세요</span>
        </div>
        <div class="top-bar-right">
          <button @click="onSignUp" class="top-link">회원가입</button>
          <span class="divider">|</span>
          <button @click="onSignIn" class="top-link">로그인</button>
          <span class="divider">|</span>
          <button @click="router.push({ name: 'support'})" class="top-link">고객센터</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onSignIn = () => {
  router.push({ name: 'signIn' })
}

const onSignUp = () => {
  router.push({ name: 'signUp' })
}
</script>

<style scoped lang="scss">
.top-bar {
  background: $primary-gradient;
  color: $white;
  font-size: $font-size-sm;
  padding: $spacing-sm 0;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 $spacing-md;
}

.top-bar-content {
  @include flex-between;
}

.welcome-text {
  font-weight: $font-weight-medium;
}

.top-bar-right {
  @include flex-start;
  gap: $spacing-sm;
}

.top-link {
  @include button-reset;
  color: $white;
  padding: $spacing-xs $spacing-sm;
  transition: $transition-base;

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
}

.divider {
  opacity: 0.5;
}

/* 반응형 */
@include mobile {
  .welcome-text {
    display: none;
  }

  .top-bar-content {
    justify-content: center;
  }
}
</style>

