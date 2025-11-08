<template>
  <div class="home-page">
    <!-- 히어로 섹션 -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          당신의 완벽한 커피를<br />
          찾아보세요
        </h1>
        <p class="hero-subtitle">
          엄선된 원두부터 프리미엄 커피 용품까지<br />
          모든 것이 한 곳에
        </p>
        <div class="hero-actions">
          <BaseButton
            label="쇼핑 시작하기"
            variant="primary"
            size="large"
            @click="router.push({ name: 'products', query: { type: 'new' }})"
          />
          <BaseButton
            label="베스트 상품 보기"
            variant="secondary"
            size="large"
            outlined
            @click="router.push({ name: 'products', query: { type: 'best' }})"
          />
        </div>
      </div>
      <div class="hero-image">
        <div class="coffee-cup">☕</div>
      </div>
    </section>

    <!-- 카테고리 섹션 -->
    <section class="categories-section">
      <div class="container">
        <h2 class="section-title">인기 카테고리</h2>
        <div class="categories-grid">
          <div
            v-for="category in categories"
            :key="category.id"
            class="category-card"
            @click="router.push({ name: 'products', query: { type: category.type }})"
          >
            <div class="category-icon">{{ category.icon }}</div>
            <h3 class="category-name">{{ category.name }}</h3>
            <p class="category-desc">{{ category.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 특징 섹션 -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title">왜 Coffee Shop을 선택해야 할까요?</h2>
        <div class="features-grid">
          <div v-for="feature in features" :key="feature.id" class="feature-card">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 베스트 상품 섹션 -->
    <section class="products-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">베스트 상품</h2>
          <BaseButton
            label="전체 보기"
            variant="text"
            @click="router.push({ name: 'products', query: { type: 'best' }})"
          />
        </div>
        <div class="products-grid">
          <div v-for="product in bestProducts" :key="product.id" class="product-card">
            <div class="product-image">
              <div class="product-badge" v-if="product.badge">{{ product.badge }}</div>
              <span class="product-placeholder">{{ product.icon }}</span>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-footer">
                <span class="product-price">{{ formatPrice(product.price) }}원</span>
                <BaseButton
                  label="장바구니"
                  variant="primary"
                  size="small"
                  @click="addToCart(product)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA 섹션 -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">지금 가입하고 특별 혜택을 받으세요</h2>
          <p class="cta-subtitle">신규 회원 가입 시 10% 할인 쿠폰을 드립니다</p>
          <BaseButton
            label="회원가입하기"
            variant="success"
            size="large"
            @click="router.push({ name: 'signUp' })"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()

const categories = ref([
  {
    id: 1,
    name: '원두',
    icon: '🌰',
    type: 'beans',
    description: '세계 각지의 프리미엄 원두'
  },
  {
    id: 2,
    name: '커피 머신',
    icon: '⚙️',
    type: 'machine',
    description: '가정용 & 업소용 머신'
  },
  {
    id: 3,
    name: '핸드드립',
    icon: '🫖',
    type: 'handdrip',
    description: '드리퍼, 필터, 주전자'
  },
  {
    id: 4,
    name: '액세서리',
    icon: '🎁',
    type: 'accessory',
    description: '컵, 텀블러, 그라인더'
  }
])

const features = ref([
  {
    id: 1,
    icon: '🚚',
    title: '빠른 배송',
    description: '당일 주문 시 익일 배송 가능'
  },
  {
    id: 2,
    icon: '💯',
    title: '품질 보증',
    description: '엄선된 프리미엄 상품만 판매'
  },
  {
    id: 3,
    icon: '💰',
    title: '합리적인 가격',
    description: '최저가 보장 및 정기 할인'
  },
  {
    id: 4,
    icon: '🎯',
    title: '전문 상담',
    description: '커피 전문가의 1:1 상담'
  }
])

const bestProducts = ref([
  {
    id: 1,
    name: '에티오피아 예가체프',
    icon: '☕',
    description: '플로럴한 향과 밝은 산미',
    price: 18000,
    badge: 'BEST'
  },
  {
    id: 2,
    name: '콜롬비아 수프리모',
    icon: '☕',
    description: '부드러운 맛과 균형잡힌 바디',
    price: 16000,
    badge: 'NEW'
  },
  {
    id: 3,
    name: '브라질 산토스',
    icon: '☕',
    description: '고소한 맛과 낮은 산미',
    price: 14000,
    badge: null
  },
  {
    id: 4,
    name: '케냐 AA',
    icon: '☕',
    description: '강한 산미와 와인 같은 풍미',
    price: 20000,
    badge: 'HOT'
  }
])

const formatPrice = (price: number) => {
  return price.toLocaleString()
}

const addToCart = (product: any) => {
  console.log('장바구니에 추가:', product)
  // TODO: 장바구니 기능 구현
}
</script>

<style scoped lang="scss">
.home-page {
  min-height: 100vh;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* 히어로 섹션 */
.hero-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 600px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 600px;
    height: 600px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
  }
}

.hero-content {
  flex: 1;
  z-index: 1;
  max-width: 600px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin: 0 0 1.5rem 0;
  line-height: 1.2;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.hero-subtitle {
  font-size: 1.25rem;
  margin: 0 0 2.5rem 0;
  opacity: 0.95;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-image {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.coffee-cup {
  font-size: 15rem;
  animation: float 3s ease-in-out infinite;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(-5deg);
  }
  50% {
    transform: translateY(-30px) rotate(5deg);
  }
}

/* 카테고리 섹션 */
.categories-section {
  padding: 5rem 0;
  background: #f9fafb;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin: 0 0 3rem 0;
  color: #1f2937;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.category-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
}

.category-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.category-name {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: #1f2937;
}

.category-desc {
  font-size: 0.95rem;
  color: #6b7280;
  margin: 0;
}

/* 특징 섹션 */
.features-section {
  padding: 5rem 0;
  background: white;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  text-align: center;
  padding: 2rem;
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 0.75rem 0;
  color: #1f2937;
}

.feature-desc {
  font-size: 0.95rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

/* 상품 섹션 */
.products-section {
  padding: 5rem 0;
  background: #f9fafb;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }
}

.product-image {
  position: relative;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: #ef4444;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.product-placeholder {
  font-size: 5rem;
}

.product-info {
  padding: 1.5rem;
}

.product-name {
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: #1f2937;
}

.product-desc {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 1rem 0;
  line-height: 1.5;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #6366f1;
}

/* CTA 섹션 */
.cta-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 1rem 0;
}

.cta-subtitle {
  font-size: 1.125rem;
  margin: 0 0 2rem 0;
  opacity: 0.95;
}

/* 반응형 */
@media (max-width: 968px) {
  .hero-section {
    flex-direction: column;
    text-align: center;
    padding: 3rem 1.5rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-image {
    margin-top: 2rem;
  }

  .coffee-cup {
    font-size: 10rem;
  }

  .hero-actions {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .cta-title {
    font-size: 1.75rem;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>