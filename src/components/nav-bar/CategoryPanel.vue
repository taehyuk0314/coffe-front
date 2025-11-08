<template>
  <Transition name="category-panel">
    <div v-if="isOpen" class="category-panel-overlay" @click="close">
      <div class="category-panel" @click.stop>
        <div class="panel-header">
          <h3>전체 카테고리</h3>
          <button @click="close" class="close-btn">✕</button>
        </div>
        <div class="panel-content">
          <div class="category-group">
            <h4 class="category-group-title">
              <span class="category-group-icon">☕</span>
              커피 원두
            </h4>
            <div class="category-items">
              <router-link
                :to="{ name: 'products', query: { category: 'beans', type: 'blend' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🌰</span>
                <div class="item-info">
                  <span class="item-name">블렌드 원두</span>
                  <span class="item-desc">균형잡힌 맛의 블렌드</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'beans', type: 'single' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🌱</span>
                <div class="item-info">
                  <span class="item-name">싱글 오리진</span>
                  <span class="item-desc">단일 산지의 특별한 맛</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'beans', type: 'decaf' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🌙</span>
                <div class="item-info">
                  <span class="item-name">디카페인</span>
                  <span class="item-desc">카페인 없는 커피</span>
                </div>
              </router-link>
            </div>
          </div>

          <div class="category-group">
            <h4 class="category-group-title">
              <span class="category-group-icon">⚙️</span>
              커피 머신
            </h4>
            <div class="category-items">
              <router-link
                :to="{ name: 'products', query: { category: 'machine', type: 'espresso' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">☕</span>
                <div class="item-info">
                  <span class="item-name">에스프레소 머신</span>
                  <span class="item-desc">가정용 & 업소용</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'machine', type: 'drip' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">💧</span>
                <div class="item-info">
                  <span class="item-name">드립 커피 메이커</span>
                  <span class="item-desc">간편한 드립 커피</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'machine', type: 'grinder' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">⚡</span>
                <div class="item-info">
                  <span class="item-name">그라인더</span>
                  <span class="item-desc">전동 & 수동 그라인더</span>
                </div>
              </router-link>
            </div>
          </div>

          <div class="category-group">
            <h4 class="category-group-title">
              <span class="category-group-icon">🫖</span>
              핸드드립
            </h4>
            <div class="category-items">
              <router-link
                :to="{ name: 'products', query: { category: 'handdrip', type: 'dripper' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🔻</span>
                <div class="item-info">
                  <span class="item-name">드리퍼</span>
                  <span class="item-desc">V60, 칼리타 등</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'handdrip', type: 'kettle' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🫖</span>
                <div class="item-info">
                  <span class="item-name">드립 포트</span>
                  <span class="item-desc">정밀한 물 조절</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'handdrip', type: 'filter' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">📄</span>
                <div class="item-info">
                  <span class="item-name">필터</span>
                  <span class="item-desc">종이 & 금속 필터</span>
                </div>
              </router-link>
            </div>
          </div>

          <div class="category-group">
            <h4 class="category-group-title">
              <span class="category-group-icon">🎁</span>
              액세서리
            </h4>
            <div class="category-items">
              <router-link
                :to="{ name: 'products', query: { category: 'accessory', type: 'cup' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">☕</span>
                <div class="item-info">
                  <span class="item-name">컵 & 머그</span>
                  <span class="item-desc">다양한 디자인</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'accessory', type: 'tumbler' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🥤</span>
                <div class="item-info">
                  <span class="item-name">텀블러</span>
                  <span class="item-desc">휴대용 보온병</span>
                </div>
              </router-link>
              <router-link
                :to="{ name: 'products', query: { category: 'accessory', type: 'storage' }}"
                class="category-item"
                @click="close"
              >
                <span class="item-icon">🏺</span>
                <div class="item-info">
                  <span class="item-name">보관 용기</span>
                  <span class="item-desc">원두 보관</span>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const close = () => {
  emit('close')
}
</script>

<style scoped lang="scss">
/* 카테고리 패널 오버레이 */
.category-panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: $z-index-modal-backdrop;
  @include flex-center;
}

/* 카테고리 패널 */
.category-panel {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 400px;
  max-width: 90vw;
  background: $white;
  box-shadow: 2px 0 16px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
  z-index: $z-index-modal;
  @include custom-scrollbar;
}

/* 패널 헤더 */
.panel-header {
  @include flex-between;
  padding: $spacing-xl $spacing-lg;
  border-bottom: 1px solid $gray-200;
  background: $white;
  position: sticky;
  top: 0;
  z-index: 10;

  h3 {
    margin: 0;
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $gray-900;
  }
}

.close-btn {
  @include button-reset;
  width: 2rem;
  height: 2rem;
  @include flex-center;
  border-radius: $radius-md;
  font-size: $font-size-xl;
  color: $gray-600;
  transition: $transition-base;

  &:hover {
    background: $gray-100;
    color: $gray-900;
  }
}

/* 패널 콘텐츠 */
.panel-content {
  padding: $spacing-lg;
}

/* 카테고리 그룹 */
.category-group {
  margin-bottom: $spacing-2xl;

  &:last-child {
    margin-bottom: 0;
  }
}

.category-group-title {
  @include flex-start;
  gap: $spacing-sm;
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $gray-900;
  margin: 0 0 $spacing-md 0;
  padding-bottom: $spacing-sm;
  border-bottom: 2px solid $gray-200;
}

.category-group-icon {
  font-size: $font-size-xl;
}

/* 카테고리 아이템 */
.category-items {
  @include flex-column;
  gap: $spacing-xs;
}

.category-item {
  @include flex-start;
  gap: $spacing-md;
  padding: $spacing-md;
  border-radius: $radius-md;
  text-decoration: none;
  transition: $transition-base;
  cursor: pointer;

  &:hover {
    background: $primary-lighter;
    transform: translateX(4px);
  }
}

.item-icon {
  font-size: $font-size-2xl;
  flex-shrink: 0;
}

.item-info {
  @include flex-column;
  gap: $spacing-xs / 2;
  flex: 1;
}

.item-name {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $gray-900;
}

.item-desc {
  font-size: $font-size-sm;
  color: $gray-600;
}

/* 트랜지션 */
.category-panel-enter-active,
.category-panel-leave-active {
  transition: opacity $transition-slow;

  .category-panel {
    transition: transform $transition-slow;
  }
}

.category-panel-enter-from,
.category-panel-leave-to {
  opacity: 0;

  .category-panel {
    transform: translateX(-100%);
  }
}

/* 반응형 */
@include mobile {
  .category-panel {
    width: 100%;
    max-width: 100vw;
  }
}
</style>

