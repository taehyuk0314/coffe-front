<template>
  <div class="cart">
    <div class="cart-container">
      <h1 class="page-title">장바구니</h1>

      <div v-if="cartItems.length > 0" class="cart-grid">
        <section class="cart-list">
          <div class="cart-toolbar">
            <label class="checkbox">
              <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
              <span>전체 선택</span>
            </label>
            <button class="text-btn danger" :disabled="!hasSelected" @click="removeSelected">선택 삭제</button>
          </div>

          <div class="cart-item" v-for="item in cartItems" :key="item.id">
            <label class="checkbox item-check">
              <input type="checkbox" v-model="item.selected" />
            </label>
            <div class="item-thumb">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="item-info">
              <div class="item-title">{{ item.name }}</div>
              <div class="item-option">{{ item.option }}</div>
              <div class="item-meta">
                <span v-if="item.stock <= 5" class="low-stock">재고 {{ item.stock }}개</span>
                <span v-if="item.discountRate" class="discount">-{{ item.discountRate }}%</span>
              </div>
              <div class="qty-control">
                <button class="qty-btn" @click="decreaseQty(item)" :disabled="item.quantity <= 1">−</button>
                <input class="qty-input" type="number" v-model.number="item.quantity" min="1" :max="item.stock" />
                <button class="qty-btn" @click="increaseQty(item)" :disabled="item.quantity >= item.stock">＋</button>
              </div>
            </div>
            <div class="item-price">
              <div class="price-current">{{ itemTotal(item).toLocaleString() }}원</div>
              <div v-if="item.discountRate" class="price-original">{{ (item.price * item.quantity).toLocaleString() }}원</div>
              <button class="text-btn" @click="removeItem(item.id)">삭제</button>
            </div>
          </div>
        </section>

        <aside class="cart-summary">
          <div class="summary-card">
            <h2 class="summary-title">주문 요약</h2>

            <div class="coupon-box">
              <input
                v-model="couponCode"
                class="coupon-input"
                type="text"
                placeholder="쿠폰 코드 입력 (예: WELCOME10, FREESHIP)"
                @keyup.enter="applyCoupon"
              />
              <BaseButton variant="primary" size="small" @click="applyCoupon">적용</BaseButton>
            </div>
            <p v-if="couponMessage" class="coupon-message" :class="{ error: couponError }">{{ couponMessage }}</p>

            <div class="summary-row">
              <span>상품 금액</span>
              <strong>{{ subtotal.toLocaleString() }}원</strong>
            </div>
            <div class="summary-row">
              <span>할인</span>
              <strong class="accent">− {{ discount.toLocaleString() }}원</strong>
            </div>
            <div class="summary-row">
              <span>배송비</span>
              <strong>{{ shipping.toLocaleString() }}원</strong>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-total">
              <span>결제 예정 금액</span>
              <strong>{{ total.toLocaleString() }}원</strong>
            </div>

            <p v-if="freeShippingRemain > 0" class="free-tip">
              {{ freeShippingRemain.toLocaleString() }}원 추가 구매 시 무료배송!
            </p>

            <BaseButton variant="primary" size="large" :disabled="cartItems.length === 0" block @click="goPayment">
              주문하기
            </BaseButton>
          </div>

          <div class="benefit-card">
            <h3>혜택 안내</h3>
            <ul>
              <li>VIP 고객 추가 5% 적립</li>
              <li>리뷰 작성 시 최대 1,000P 지급</li>
              <li>첫 주문 무료배송 쿠폰 제공</li>
            </ul>
          </div>
        </aside>
      </div>

      <div v-else class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h2>장바구니가 비어있어요</h2>
        <p>마음에 드는 커피를 담아보세요.</p>
        <div class="empty-actions">
          <BaseButton variant="primary" size="large" @click="goProducts">상품 보러가기</BaseButton>
          <BaseButton variant="secondary" size="large" outlined @click="goHome">홈으로</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

interface CartItem {
  id: number
  name: string
  option: string
  image: string
  price: number
  discountRate?: number // percent
  stock: number
  quantity: number
  selected: boolean
}

const router = useRouter()

const cartItems = reactive<CartItem[]>([
  {
    id: 1,
    name: '콜롬비아 수프리모',
    option: '원두 / 200g',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop',
    price: 15000,
    discountRate: 10,
    stock: 10,
    quantity: 2,
    selected: true
  },
  {
    id: 2,
    name: '에티오피아 예가체프',
    option: '원두 / 500g',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop',
    price: 28000,
    stock: 5,
    quantity: 1,
    selected: true
  }
])

const SHIPPING_THRESHOLD = 50000
const SHIPPING_FEE = 3000

const couponCode = ref('')
const appliedCoupon = ref<'WELCOME10' | 'FREESHIP' | ''>('')
const couponMessage = ref('')
const couponError = ref(false)

const selectAll = computed({
  get: () => cartItems.length > 0 && cartItems.every((i) => i.selected),
  set: (val: boolean) => {
    cartItems.forEach((i) => (i.selected = val))
  }
})

const hasSelected = computed(() => cartItems.some((i) => i.selected))

const itemTotal = (item: CartItem) => {
  const base = item.price * item.quantity
  if (!item.discountRate) return base
  return Math.round(base * (1 - item.discountRate / 100))
}

const selectedItems = computed(() => cartItems.filter((i) => i.selected))
const subtotal = computed(() => selectedItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0))
const itemDiscount = computed(() => selectedItems.value.reduce((sum, i) => sum + ((i.discountRate ? Math.round(i.price * i.quantity * (i.discountRate / 100)) : 0)), 0))
const couponDiscount = computed(() => {
  if (appliedCoupon.value === 'WELCOME10') {
    // 10% of discounted subtotal
    const discountedSubtotal = subtotal.value - itemDiscount.value
    return Math.round(discountedSubtotal * 0.1)
  }
  return 0
})

const discount = computed(() => itemDiscount.value + couponDiscount.value)

const shipping = computed(() => {
  if (appliedCoupon.value === 'FREESHIP') return 0
  const afterDiscount = subtotal.value - discount.value
  return afterDiscount >= SHIPPING_THRESHOLD || afterDiscount === 0 ? 0 : SHIPPING_FEE
})

const total = computed(() => Math.max(0, subtotal.value - discount.value + shipping.value))
const freeShippingRemain = computed(() => {
  if (appliedCoupon.value === 'FREESHIP') return 0
  const afterDiscount = subtotal.value - discount.value
  return afterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_THRESHOLD - afterDiscount
})

const increaseQty = (item: CartItem) => {
  if (item.quantity < item.stock) item.quantity += 1
}

const decreaseQty = (item: CartItem) => {
  if (item.quantity > 1) item.quantity -= 1
}

const removeItem = (id: number) => {
  const idx = cartItems.findIndex((i) => i.id === id)
  if (idx !== -1) cartItems.splice(idx, 1)
}

const removeSelected = () => {
  for (let i = cartItems.length - 1; i >= 0; i -= 1) {
    if (cartItems[i].selected) cartItems.splice(i, 1)
  }
}

const toggleSelectAll = () => {
  const next = !selectAll.value
  cartItems.forEach((i) => (i.selected = next))
}

const applyCoupon = () => {
  couponMessage.value = ''
  couponError.value = false
  const code = couponCode.value.trim().toUpperCase()
  if (!code) return

  if (code === 'WELCOME10' || code === 'FREESHIP') {
    appliedCoupon.value = code
    couponMessage.value = code === 'WELCOME10' ? '10% 할인이 적용되었습니다.' : '무료배송이 적용되었습니다.'
    couponCode.value = ''
  } else {
    couponError.value = true
    couponMessage.value = '유효하지 않은 쿠폰 코드입니다.'
  }
}

const goProducts = () => router.push({ name: 'products' })
const goHome = () => router.push({ name: 'home' })
const goPayment = () => {
  router.push({
    name: 'payment',
    query: {
      subtotal: String(subtotal.value),
      discount: String(discount.value),
      shipping: String(shipping.value),
    },
  })
}
</script>

<style scoped lang="scss">
.cart {
  min-height: calc(100vh - 200px);
  background: #f9fafb;
  padding: 2rem 0;
}

.cart-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  margin: 0 0 1.25rem 0;
  font-size: 1.75rem;
  font-weight: 800;
  color: #917056;
}

.cart-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr);
  gap: 1.5rem;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-toolbar {
  background: #fff;
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #e5e7eb;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #374151;
}

.text-btn {
  background: none;
  border: none;
  color: #6366f1;
  cursor: pointer;
}

.text-btn.danger {
  color: #ef4444;
}

.cart-item {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  display: grid;
  grid-template-columns: auto 96px 1fr auto;
  gap: 1rem;
  padding: 1rem;
}

.item-check input {
  width: 1rem;
  height: 1rem;
}

.item-thumb img {
  width: 96px;
  height: 96px;
  object-fit: cover;
  border-radius: 0.5rem;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.item-title {
  font-weight: 700;
  color: #917056;
}

.item-option {
  color: #6b7280;
  font-size: 0.95rem;
}

.item-meta {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.low-stock {
  color: #ef4444;
  font-size: 0.85rem;
}

.discount {
  color: #22c55e;
  font-weight: 700;
  font-size: 0.85rem;
}

.qty-control {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.25rem;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border-radius: 0.5rem;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  cursor: pointer;
}

.qty-input {
  width: 56px;
  height: 32px;
  text-align: center;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.item-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
}

.price-current {
  font-weight: 800;
  color: #917056;
}

.price-original {
  color: #9ca3af;
  text-decoration: line-through;
  font-size: 0.9rem;
}

.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.summary-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.summary-title {
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
}

.coupon-box {
  display: flex;
  gap: 0.5rem;
}

.coupon-input {
  flex: 1;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-family: inherit;
}

.coupon-message {
  font-size: 0.9rem;
  color: #16a34a;
}

.coupon-message.error {
  color: #ef4444;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #374151;
}

.summary-divider {
  height: 1px;
  background: #e5e7eb;
}

.summary-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.125rem;
  font-weight: 800;
}

.free-tip {
  color: #4f46e5;
  font-size: 0.95rem;
}

.benefit-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 1rem;
}

.benefit-card h3 {
  margin: 0 0 0.5rem;
}

.benefit-card ul {
  margin: 0;
  padding-left: 1.1rem;
  color: #4b5563;
}

.cart-empty {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 3rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
}

.empty-icon {
  font-size: 3rem;
}

.empty-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

@media (max-width: 968px) {
  .cart-grid {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: auto 80px 1fr auto;
  }

  .item-thumb img {
    width: 80px;
    height: 80px;
  }
}
</style>