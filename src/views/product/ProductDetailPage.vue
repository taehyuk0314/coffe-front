<template>
  <div class="product-detail">
    <div class="container">
      <!-- 상단 헤더 -->
      <div class="page-header">
        <button class="back-btn" @click="router.back()">←</button>
        <div class="breadcrumbs">
          <router-link :to="{ name: 'products' }">상품</router-link>
          <span>›</span>
          <span class="crumb">{{ product.category }}</span>
        </div>
      </div>

      <div class="detail-grid">
        <!-- 갤러리 -->
        <section class="gallery">
          <div class="main-media">
            <img :src="activeImage" :alt="product.name" />
            <div v-if="product.discount" class="ribbon">-{{ product.discount }}%</div>
          </div>
          <div class="thumbs">
            <button
              v-for="(img, i) in product.images"
              :key="i"
              class="thumb"
              :class="{ active: i === activeIndex }"
              @click="activeIndex = i"
            >
              <img :src="img" :alt="`${product.name} ${i+1}`" />
            </button>
          </div>
        </section>

        <!-- 정보/옵션 -->
        <section class="info">
          <div class="title-row">
            <div>
              <div class="category">{{ product.category }}</div>
              <h1 class="name">{{ product.name }}</h1>
            </div>
            <button class="wish-btn" :class="{ wished: wished }" @click="toggleWish">{{ wished ? '❤️' : '🤍' }}</button>
          </div>

          <div class="rating-row">
            <span class="stars">⭐⭐⭐⭐⭐</span>
            <span class="rating">{{ product.rating }}</span>
            <span class="reviews">({{ product.reviews }} 리뷰)</span>
          </div>

          <div class="price-row">
            <span v-if="product.originalPrice" class="original">{{ product.originalPrice.toLocaleString() }}원</span>
            <div class="price">
              <span class="current">{{ finalPrice.toLocaleString() }}원</span>
              <span v-if="product.discount" class="discount">-{{ product.discount }}%</span>
            </div>
          </div>

          <div class="option-grid">
            <div class="form-group">
              <label>용량</label>
              <div class="chip-group">
                <button
                  v-for="opt in weightOptions"
                  :key="opt.value"
                  class="chip"
                  :class="{ active: form.weight === opt.value }"
                  @click="form.weight = opt.value"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div class="form-group" v-if="product.categoryType === 'beans'">
              <label>분쇄도</label>
              <select v-model="form.grind">
                <option value="whole">원두 (갈지 않음)</option>
                <option value="espresso">에스프레소</option>
                <option value="pour">핸드드립</option>
                <option value="french">프렌치프레스</option>
              </select>
            </div>

            <div class="form-group qty">
              <label>수량</label>
              <div class="qty-control">
                <button class="qty-btn" @click="decrease">−</button>
                <input class="qty-input" type="number" v-model.number="form.qty" min="1" />
                <button class="qty-btn" @click="increase">＋</button>
              </div>
            </div>
          </div>

          <div class="action-grid">
            <BaseButton variant="secondary" outlined size="large" @click="addToCart">장바구니</BaseButton>
            <BaseButton variant="primary" size="large" @click="buyNow" block>바로 구매</BaseButton>
          </div>

          <ul class="benefits">
            <li>신규 회원 10% 쿠폰 제공</li>
            <li>5만원 이상 무료배송</li>
            <li>리뷰 작성 시 최대 1,000P</li>
          </ul>
        </section>
      </div>

      <!-- 탭 -->
      <div class="tabs">
        <button class="tab" :class="{ active: tab === 'detail' }" @click="tab = 'detail'">상세정보</button>
        <button class="tab" :class="{ active: tab === 'spec' }" @click="tab = 'spec'">상품정보</button>
        <button class="tab" :class="{ active: tab === 'review' }" @click="tab = 'review'">리뷰 ({{ product.reviews }})</button>
      </div>

      <div class="tab-panels">
        <section v-if="tab === 'detail'" class="panel">
          <h3>상품 소개</h3>
          <p class="desc">{{ product.description }}</p>
          <div class="detail-banner">
            <div class="banner-media">☕</div>
            <div class="banner-text">
              <h4>향미 노트</h4>
              <p>플로럴, 시트러스, 라이트 바디</p>
            </div>
          </div>
        </section>

        <section v-if="tab === 'spec'" class="panel">
          <h3>상품 정보</h3>
          <ul class="spec-list">
            <li><span>원산지</span><strong>{{ product.origin }}</strong></li>
            <li><span>로스팅</span><strong>Medium</strong></li>
            <li><span>유통기한</span><strong>제조일로부터 12개월</strong></li>
            <li><span>제조사</span><strong>Coffee Shop</strong></li>
          </ul>
        </section>

        <section v-if="tab === 'review'" class="panel">
          <h3>리뷰</h3>
          <div class="review-empty" v-if="!reviews.length">
            아직 리뷰가 없습니다. 첫 리뷰의 주인공이 되어보세요!
          </div>
          <div class="review-list" v-else>
            <div class="review-item" v-for="r in reviews" :key="r.id">
              <div class="review-head">
                <div class="stars">⭐⭐⭐⭐⭐</div>
                <span class="date">{{ r.date }}</span>
              </div>
              <p class="review-text">{{ r.text }}</p>
            </div>
          </div>
        </section>
      </div>

      <!-- 추천 상품 -->
      <section class="recommend">
        <h3 class="section-title">이 상품과 함께 많이 본 상품</h3>
        <div class="rec-grid">
          <div class="rec-card" v-for="rec in recommendations" :key="rec.id" @click="goDetail(rec.id)">
            <div class="rec-thumb">{{ rec.icon }}</div>
            <div class="rec-name">{{ rec.name }}</div>
            <div class="rec-price">{{ rec.price.toLocaleString() }}원</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const route = useRoute()
const router = useRouter()

const product = reactive({
  id: Number(route.params.id) || 1,
  name: '에티오피아 예가체프',
  category: '원두',
  categoryType: 'beans',
  description: '플로럴한 향과 밝은 산미가 특징인 프리미엄 원두',
  price: 18000,
  originalPrice: 20000 as number | null,
  discount: 10,
  rating: 4.8,
  reviews: 128,
  origin: 'Ethiopia',
  images: [
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=800&fit=crop'
  ]
})

const weightOptions = [
  { label: '200g', value: '200' },
  { label: '500g', value: '500' },
  { label: '1kg', value: '1000' }
]

const form = reactive({
  weight: '200',
  grind: 'whole',
  qty: 1
})

const activeIndex = ref(0)
const activeImage = computed(() => product.images[activeIndex.value])
const wished = ref(false)

const finalPrice = computed(() => {
  if (product.discount && product.originalPrice) {
    return Math.round(product.originalPrice * (1 - product.discount / 100))
  }
  return product.price
})

const reviews = ref<Array<{ id: number; date: string; text: string }>>([
  { id: 1, date: '2024.11.02', text: '향미가 뛰어나고 산미가 상큼합니다.' },
  { id: 2, date: '2024.10.21', text: '핸드드립으로 내리기 좋아요.' }
])

const recommendations = ref([
  { id: 2, name: '콜롬비아 수프리모', price: 16000, icon: '☕' },
  { id: 4, name: '케냐 AA', price: 20000, icon: '☕' },
  { id: 7, name: '하리오 V60 드리퍼', price: 25000, icon: '🫖' },
  { id: 10, name: '전동 커피 그라인더', price: 85000, icon: '🎁' }
])

const increase = () => { form.qty += 1 }
const decrease = () => { if (form.qty > 1) form.qty -= 1 }

const toggleWish = () => { wished.value = !wished.value }

const addToCart = () => {
  console.log('장바구니 담기', { productId: product.id, ...form })
}

const buyNow = () => {
  router.push({ name: 'cart' })
}

const goDetail = (id: number) => {
  router.push({ name: 'productDetail', params: { id } })
}
</script>

<style scoped lang="scss">
.product-detail {
  min-height: 100vh;
  background: #f9fafb;
  padding: 2rem 0;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.back-btn {
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 0.4rem 0.6rem;
  cursor: pointer;
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6b7280;
}

.breadcrumbs .crumb { color: #917056; font-weight: 600; }

.detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 2rem;
}

.gallery { display: flex; flex-direction: column; gap: 0.75rem; }

.main-media { position: relative; border-radius: 1rem; overflow: hidden; background: #fff; border: 1px solid #e5e7eb; }
.main-media img { width: 100%; height: 520px; object-fit: cover; display: block; }
.ribbon { position: absolute; top: 1rem; left: 1rem; background: #ef4444; color: #fff; font-weight: 700; padding: 0.35rem 0.6rem; border-radius: 0.5rem; }

.thumbs { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; }
.thumb { border: 2px solid transparent; border-radius: 0.5rem; overflow: hidden; background: #fff; }
.thumb.active { border-color: #6366f1; }
.thumb img { width: 100%; height: 80px; object-fit: cover; display: block; }

.info { display: flex; flex-direction: column; gap: 1rem; }
.title-row { display: flex; justify-content: space-between; gap: 0.5rem; align-items: start; }
.category { color: #6366f1; font-size: 0.9rem; font-weight: 600; }
.name { margin: 0.1rem 0 0; font-size: 1.75rem; }
.wish-btn { background: #fff; border: 1px solid #e5e7eb; border-radius: 50%; width: 44px; height: 44px; font-size: 1.25rem; cursor: pointer; }
.wish-btn.wished { border-color: #ef4444; }

.rating-row { display: flex; align-items: center; gap: 0.5rem; color: #6b7280; }
.rating { font-weight: 700; color: #111827; }

.price-row { display: flex; flex-direction: column; gap: 0.25rem; }
.original { color: #9ca3af; text-decoration: line-through; }
.price { display: flex; align-items: center; gap: 0.5rem; }
.current { font-size: 1.75rem; font-weight: 800; color: var(--color-primary-700); }
.discount { color: #ef4444; font-weight: 700; }

.option-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { font-size: 0.95rem; font-weight: 600; color: #374151; }
.chip-group { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.chip { padding: 0.5rem 0.9rem; border: 1.5px solid #e5e7eb; border-radius: 999px; background: #fff; cursor: pointer; }
.chip.active { border-color: #6366f1; background: #eef2ff; color: #4f46e5; }

.qty { align-items: start; }
.qty-control { display: inline-flex; align-items: center; gap: 0.25rem; }
.qty-btn { width: 36px; height: 36px; border-radius: 0.5rem; background: #f3f4f6; border: 1px solid #e5e7eb; cursor: pointer; }
.qty-input { width: 60px; height: 36px; text-align: center; border-radius: 0.5rem; border: 1px solid #e5e7eb; }

.action-grid { display: grid; grid-template-columns: 180px 1fr; gap: 0.5rem; }

.benefits { margin: 0; padding-left: 1.1rem; color: #4b5563; }

.tabs { margin-top: 2rem; display: flex; gap: 0.5rem; background: #fff; padding: 0.5rem; border-radius: 0.75rem; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.tab { flex: 1; border: none; background: none; padding: 0.875rem 1rem; border-radius: 0.5rem; color: #6b7280; cursor: pointer; }
.tab.active { background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end)); color: #ffffff; }

.tab-panels { background: #fff; border-radius: 0.75rem; padding: 1.5rem; margin-top: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.panel h3 { margin: 0 0 0.75rem; }
.desc { color: #4b5563; line-height: 1.7; }
.detail-banner { display: grid; grid-template-columns: 120px 1fr; gap: 1rem; align-items: center; background: #f9fafb; border: 1px dashed #e5e7eb; border-radius: 0.75rem; padding: 1rem; }
.banner-media { width: 100%; height: 100%; font-size: 2rem; display: flex; align-items: center; justify-content: center; background: #eef2ff; border-radius: 0.5rem; color: #4f46e5; }

.spec-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; }
.spec-list li { display: flex; align-items: center; justify-content: space-between; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.75rem 1rem; }
.spec-list span { color: #6b7280; }

.review-empty { color: #6b7280; }
.review-list { display: flex; flex-direction: column; gap: 1rem; }
.review-item { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1rem; }
.review-head { display: flex; justify-content: space-between; align-items: center; color: #6b7280; }
.review-text { margin: 0.25rem 0 0; color: #917056; }

.recommend { margin-top: 2rem; }
.section-title { font-size: 1.25rem; margin: 0 0 1rem; }
.rec-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 0.75rem; }
.rec-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; display: flex; flex-direction: column; gap: 0.25rem; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
.rec-card:hover { transform: translateY(-3px); box-shadow: 0 8px 16px rgba(0,0,0,0.08); }
.rec-thumb { font-size: 2rem; display: flex; align-items: center; justify-content: center; height: 100px; background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end)); color: #1f2937; border-radius: 0.5rem; }
.rec-name { font-weight: 600; color: #917056; }
.rec-price { color: #6366f1; font-weight: 700; }

@media (max-width: 968px) {
  .detail-grid { grid-template-columns: 1fr; }
  .main-media img { height: 360px; }
  .action-grid { grid-template-columns: 1fr; }
  .option-grid { grid-template-columns: 1fr; }
}
</style>