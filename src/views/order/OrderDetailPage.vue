<template>
    <div class="order-detail">
        <div class="container">
            <!-- 헤더 -->
            <div class="page-header">
                <button class="back-btn" @click="router.back()">←</button>
                <div class="title-wrap">
                    <h1 class="page-title">주문 상세</h1>
                    <div class="sub">주문번호 <strong>#{{ order.id }}</strong> · {{ order.date }}</div>
                </div>
                <div class="header-actions">
                    <BaseButton variant="secondary" outlined size="small" @click="printInvoice">영수증</BaseButton>
                </div>
            </div>

            <!-- 상태 타임라인 -->
            <section class="card">
                <div class="status">
                    <div
                        v-for="(s, idx) in statusSteps"
                        :key="s.value"
                        class="step"
                        :class="{ done: isStepDone(s.value), current: order.status === s.value }"
                    >
                        <div class="dot">{{ idx + 1 }}</div>
                        <div class="label">{{ s.label }}</div>
                    </div>
                </div>
            </section>

            <div class="grid">
                <!-- 좌측: 아이템 리스트 -->
                <section class="card">
                    <h2 class="card-title">상품 내역</h2>
                    <div class="items">
                        <div v-for="item in order.items" :key="item.id" class="item">
                            <div class="thumb">
                                <img :src="item.image" :alt="item.name" />
                            </div>
                            <div class="info">
                                <div class="name">{{ item.name }}</div>
                                <div class="opt">{{ item.options }}</div>
                                <div class="qty">수량 {{ item.quantity }}개</div>
                            </div>
                            <div class="price">
                                <div class="cur">{{ (item.price * item.quantity).toLocaleString() }}원</div>
                                <BaseButton v-if="order.status === 'delivered'" size="small" variant="primary" outlined @click="writeReview(item)">리뷰 작성</BaseButton>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 우측: 요약 -->
                <aside class="summary">
                    <div class="card">
                        <h2 class="card-title">결제 요약</h2>
                        <div class="row"><span>상품 금액</span><strong>{{ summary.subtotal.toLocaleString() }}원</strong></div>
                        <div class="row"><span>할인</span><strong class="accent">− {{ summary.discount.toLocaleString() }}원</strong></div>
                        <div class="row"><span>배송비</span><strong>{{ summary.shipping.toLocaleString() }}원</strong></div>
                        <div class="divider"></div>
                        <div class="total"><span>결제 금액</span><strong>{{ summary.total.toLocaleString() }}원</strong></div>
                        <div class="pay-method">결제수단: <strong>{{ summary.methodLabel }}</strong></div>
                        <div class="actions">
                            <BaseButton variant="secondary" outlined block @click="reorder">다시 담기</BaseButton>
                            <BaseButton v-if="canCancel" variant="danger" block @click="cancelOrder">주문 취소</BaseButton>
                        </div>
                    </div>

                    <div class="card">
                        <h2 class="card-title">배송 정보</h2>
                        <div class="addr">
                            <div class="row"><span class="label">수령인</span><span>{{ shipping.recipient }}</span></div>
                            <div class="row"><span class="label">연락처</span><span>{{ shipping.phone }}</span></div>
                            <div class="row"><span class="label">주소</span><span>{{ shipping.address }}</span></div>
                            <div class="row"><span class="label">요청사항</span><span>{{ shipping.request || '없음' }}</span></div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const route = useRoute()
const router = useRouter()

// 데모용 데이터 (실사용 시 API 연동)
const order = reactive({
    id: Number(route.params.id) || 20241106,
    date: '2024.11.06',
    status: (route.query.status as string) || 'shipping', // pending | paid | preparing | shipping | delivered | cancelled
    items: [
        { id: 1, name: '콜롬비아 수프리모', options: '원두 / 200g', quantity: 2, price: 15000, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop' },
        { id: 2, name: '하리오 V60 드리퍼', options: '원두용 드리퍼', quantity: 1, price: 25000, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop' }
    ]
})

const summary = reactive({
    subtotal: order.items.reduce((s, i) => s + i.price * i.quantity, 0),
    discount: 3000,
    shipping: 3000,
    total: 0,
    methodLabel: '카드결제(비자)'
})
summary.total = Math.max(0, summary.subtotal - summary.discount + summary.shipping)

const shipping = reactive({
    recipient: '김커피',
    phone: '010-1234-5678',
    address: '서울 강남구 테헤란로 152',
    request: '문 앞에 놓아주세요'
})

const statusSteps = [
    { value: 'pending', label: '결제 대기' },
    { value: 'paid', label: '결제 완료' },
    { value: 'preparing', label: '상품 준비중' },
    { value: 'shipping', label: '배송중' },
    { value: 'delivered', label: '배송 완료' }
]

const isStepDone = (value: string) => {
    const orderIndex = statusSteps.findIndex(s => s.value === order.status)
    const stepIndex = statusSteps.findIndex(s => s.value === value)
    return stepIndex < orderIndex
}

const canCancel = computed(() => ['pending', 'paid', 'preparing'].includes(order.status))

const cancelOrder = async () => {
    if (!canCancel.value) return
    const ok = confirm('주문을 취소하시겠습니까?')
    if (!ok) return
    await new Promise(r => setTimeout(r, 600))
    order.status = 'cancelled'
    alert('주문이 취소되었습니다.')
}

const reorder = () => {
    router.push({ name: 'cart' })
}

const writeReview = (item: any) => {
    alert(`${item.name} 리뷰 작성으로 이동합니다.`)
}

const printInvoice = () => {
    window.print()
}
</script>

<style scoped lang="scss">
.order-detail { min-height: 100vh; background: #f9fafb; padding: 2rem 0; }
.container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }

.page-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; }
.back-btn { background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.4rem 0.6rem; cursor: pointer; }
.title-wrap { display: flex; flex-direction: column; gap: 0.25rem; }
.page-title { margin: 0; font-size: 1.5rem; font-weight: 800; color: #917056; }
.sub { color: #6b7280; font-size: 0.95rem; }

.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; }
.card-title { margin: 0 0 0.5rem; font-size: 1.125rem; }

.status { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.75rem; }
.step { display: flex; align-items: center; gap: 0.5rem; background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.75rem; color: #6b7280; }
.step .dot { width: 28px; height: 28px; border-radius: 8px; background: #eef2ff; color: #4f46e5; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; }
.step.done { background: #eef2ff; color: #4f46e5; border-color: #6366f1; }
.step.current { background: #917056; color: #fff; border-color: transparent; }

.grid { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(320px, 1fr); gap: 1rem; margin-top: 1rem; }

.items { display: flex; flex-direction: column; gap: 0.75rem; }
.item { display: grid; grid-template-columns: 90px 1fr auto; gap: 0.75rem; align-items: center; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.75rem; }
.thumb img { width: 90px; height: 90px; object-fit: cover; border-radius: 0.5rem; }
.info { display: flex; flex-direction: column; gap: 0.25rem; }
.name { font-weight: 700; color: #1f2937; }
.opt { color: #6b7280; font-size: 0.95rem; }
.qty { color: #9ca3af; font-size: 0.9rem; }
.price { display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; }
.cur { font-weight: 800; color: #917056; }

.summary { display: flex; flex-direction: column; gap: 1rem; }
.row { display: flex; align-items: center; justify-content: space-between; color: #917056; }
.divider { height: 1px; background: #e5e7eb; margin: 0.5rem 0; }
.total { display: flex; align-items: center; justify-content: space-between; font-size: 1.125rem; font-weight: 800; }
.accent { color: #ef4444; }

.addr { display: grid; gap: 0.5rem; }
.addr .row { justify-content: start; gap: 0.75rem; }
.addr .label { width: 72px; color: #6b7280; }

.header-actions { display: flex; gap: 0.5rem; }

@media (max-width: 968px) {
    .grid { grid-template-columns: 1fr; }
}
</style>
