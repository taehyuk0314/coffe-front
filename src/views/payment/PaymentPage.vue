<template>
  <div class="payment">
    <div class="payment-container">
      <h1 class="page-title">결제</h1>

      <div class="payment-grid">
        <!-- 좌측: 배송 / 결제 정보 -->
        <section class="checkout-section">
          <!-- 배송 정보 -->
          <div class="card">
            <div class="card-header">
              <h2>배송 정보</h2>
            </div>
            <div class="card-body">
              <div class="form-grid">
                <div class="form-group">
                  <label for="recipient">수령인</label>
                  <input id="recipient" v-model="form.recipient" :class="{ error: errors.recipient }" placeholder="홍길동" />
                  <span class="error-text" v-if="errors.recipient">{{ errors.recipient }}</span>
                </div>
                <div class="form-group">
                  <label for="phone">연락처</label>
                  <input id="phone" v-model="form.phone" :class="{ error: errors.phone }" placeholder="010-1234-5678" />
                  <span class="error-text" v-if="errors.phone">{{ errors.phone }}</span>
                </div>
              </div>

              <div class="form-group">
                <label for="address1">주소</label>
                <div class="address-row">
                  <input id="zip" v-model="form.zip" class="zip" placeholder="우편번호" />
                  <BaseButton variant="secondary" size="small" outlined @click="fillSampleAddress">주소 찾기</BaseButton>
                </div>
                <input id="address1" v-model="form.address1" :class="{ error: errors.address1 }" placeholder="기본 주소" />
                <input id="address2" v-model="form.address2" placeholder="상세 주소" />
                <span class="error-text" v-if="errors.address1">{{ errors.address1 }}</span>
              </div>

              <div class="form-group">
                <label for="request">배송 요청사항</label>
                <select id="request" v-model="form.request">
                  <option value="">선택 없음</option>
                  <option value="door">문 앞에 놓아주세요</option>
                  <option value="security">경비실에 맡겨주세요</option>
                  <option value="call">배송 전 연락주세요</option>
                </select>
              </div>
            </div>
          </div>

          <!-- 결제 수단 -->
          <div class="card">
            <div class="card-header">
              <h2>결제 수단</h2>
            </div>
            <div class="card-body">
              <div class="pay-methods">
                <button
                  v-for="m in methods"
                  :key="m.value"
                  class="pay-method"
                  :class="{ active: form.method === m.value }"
                  @click="form.method = m.value"
                >
                  <span class="icon">{{ m.icon }}</span>
                  <span>{{ m.label }}</span>
                </button>
              </div>

              <div v-if="form.method === 'card'" class="method-panel">
                <div class="form-grid">
                  <div class="form-group">
                    <label for="cardNumber">카드 번호</label>
                    <input id="cardNumber" v-model="form.card.number" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div class="form-group">
                    <label for="cardExpiry">유효기간 (MM/YY)</label>
                    <input id="cardExpiry" v-model="form.card.expiry" placeholder="08/27" />
                  </div>
                </div>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="cardOwner">카드 소유자명</label>
                    <input id="cardOwner" v-model="form.card.owner" placeholder="HONG GILDONG" />
                  </div>
                  <div class="form-group">
                    <label for="cardCvc">CVC</label>
                    <input id="cardCvc" v-model="form.card.cvc" placeholder="***" />
                  </div>
                </div>
              </div>

              <div v-else-if="form.method === 'kakao'" class="method-panel hint">
                카카오페이 창이 열려 결제를 진행합니다.
              </div>
              <div v-else-if="form.method === 'naver'" class="method-panel hint">
                네이버페이 창이 열려 결제를 진행합니다.
              </div>
            </div>
          </div>

          <!-- 약관 동의 -->
          <div class="card">
            <div class="card-header">
              <h2>약관 동의</h2>
            </div>
            <div class="card-body">
              <label class="agree">
                <input type="checkbox" v-model="agreements.all" @change="toggleAllAgreements" />
                <span>전체 동의</span>
              </label>
              <div class="agreements">
                <label>
                  <input type="checkbox" v-model="agreements.terms" />
                  <span>[필수] 결제 이용약관에 동의합니다.</span>
                </label>
                <label>
                  <input type="checkbox" v-model="agreements.refund" />
                  <span>[필수] 환불/취소 규정을 확인했습니다.</span>
                </label>
                <label>
                  <input type="checkbox" v-model="agreements.personal" />
                  <span>[필수] 개인정보 제3자 제공에 동의합니다.</span>
                </label>
                <label>
                  <input type="checkbox" v-model="agreements.marketing" />
                  <span>[선택] 마케팅 정보 수신에 동의합니다.</span>
                </label>
              </div>
            </div>
          </div>
        </section>

        <!-- 우측: 주문 요약 -->
        <aside class="summary">
          <div class="summary-card">
            <h2 class="summary-title">주문 요약</h2>
            <div class="summary-row"><span>상품 금액</span><strong>{{ summary.subtotal.toLocaleString() }}원</strong></div>
            <div class="summary-row"><span>할인</span><strong class="accent">− {{ summary.discount.toLocaleString() }}원</strong></div>
            <div class="summary-row"><span>배송비</span><strong>{{ summary.shipping.toLocaleString() }}원</strong></div>
            <div class="summary-divider"></div>
            <div class="summary-total"><span>결제 금액</span><strong>{{ summary.total.toLocaleString() }}원</strong></div>

            <BaseButton
              :disabled="!canPay || placing"
              :loading="placing"
              variant="primary"
              size="large"
              block
              @click="placeOrder"
            >
              결제하기
            </BaseButton>

            <button class="text-btn" @click="router.push({ name: 'cart' })">장바구니로 돌아가기</button>
          </div>

          <div class="help-card">
            <h3>도움이 필요하신가요?</h3>
            <ul>
              <li>결제가 진행되지 않으면 창을 새로고침 후 다시 시도해주세요.</li>
              <li>여전히 문제가 있으면 고객센터로 연락 주세요.</li>
            </ul>
            <BaseButton variant="secondary" outlined block @click="router.push({ name: 'support' })">고객센터</BaseButton>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()
const route = useRoute()

const defaultSummary = {
  subtotal: 43000,
  discount: 3800,
  shipping: 3000,
}

const summary = reactive({
  subtotal: Number(route.query.subtotal ?? defaultSummary.subtotal) || 0,
  discount: Number(route.query.discount ?? defaultSummary.discount) || 0,
  shipping: Number(route.query.shipping ?? defaultSummary.shipping) || 0,
  total: 0,
})

const form = reactive({
  recipient: '',
  phone: '',
  zip: '',
  address1: '',
  address2: '',
  request: '',
  method: 'card' as 'card' | 'kakao' | 'naver',
  card: {
    number: '',
    expiry: '',
    owner: '',
    cvc: '',
  },
})

const errors = reactive({
  recipient: '',
  phone: '',
  address1: '',
})

const agreements = reactive({
  all: false,
  terms: false,
  refund: false,
  personal: false,
  marketing: false,
})

const placing = ref(false)

const canPay = computed(() => {
  const requiredAgreements = agreements.terms && agreements.refund && agreements.personal
  const addressOk = !!form.recipient && !!form.phone && !!form.address1
  return requiredAgreements && addressOk
})

onMounted(() => {
  summary.total = Math.max(0, summary.subtotal - summary.discount + summary.shipping)
})

const fillSampleAddress = () => {
  form.zip = '06236'
  form.address1 = '서울 강남구 테헤란로 152'
}

const toggleAllAgreements = () => {
  const next = agreements.all
  agreements.terms = next
  agreements.refund = next
  agreements.personal = next
  agreements.marketing = next
}

const validate = () => {
  errors.recipient = form.recipient ? '' : '수령인을 입력해주세요.'
  errors.phone = form.phone ? '' : '연락처를 입력해주세요.'
  errors.address1 = form.address1 ? '' : '주소를 입력해주세요.'
  return !errors.recipient && !errors.phone && !errors.address1
}

const placeOrder = async () => {
  if (!validate() || !canPay.value) return
  placing.value = true
  try {
    await new Promise((r) => setTimeout(r, 1500))
    alert('결제가 완료되었습니다. 감사합니다!')
    router.push({ name: 'home' })
  } catch (e) {
    console.error(e)
  } finally {
    placing.value = false
  }
}
</script>

<style scoped lang="scss">
.payment {
  min-height: calc(100vh - 200px);
  background: #f9fafb;
  padding: 2rem 0;
}

.payment-container {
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

.payment-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(320px, 1fr);
  gap: 1.5rem;
}

.checkout-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
}

.card-header {
  padding: 1rem 1rem 0.25rem;
}

.card-header h2 {
  margin: 0;
  font-size: 1.25rem;
}

.card-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.95rem;
  font-weight: 600;
  color: #374151;
}

.form-group input,
.form-group select {
  border: 1.5px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 0.625rem 0.75rem;
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

.form-group input.error {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
}

.error-text {
  font-size: 0.8rem;
  color: #ef4444;
}

.address-row {
  display: flex;
  gap: 0.5rem;
}

.address-row .zip {
  flex: 0 0 140px;
}

.pay-methods {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

.pay-method {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background: #f9fafb;
  height: 42px;
  cursor: pointer;
}

.pay-method .icon { font-size: 1.1rem; }

.pay-method.active {
  background: #eef2ff;
  border-color: #6366f1;
  color: #4f46e5;
}

.method-panel {
  background: #f9fafb;
  border: 1px dashed #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
}

.method-panel.hint { color: #4b5563; }

.summary {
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

.summary-title { margin: 0 0 0.25rem; font-size: 1.25rem; }

.summary-row { display: flex; align-items: center; justify-content: space-between; color: #917056; }

.summary-divider { height: 1px; background: #e5e7eb; }

.summary-total { display: flex; align-items: center; justify-content: space-between; font-size: 1.125rem; font-weight: 800; }

.text-btn { background: none; border: none; color: #917056; cursor: pointer; }

.help-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; }

.help-card h3 { margin: 0 0 0.5rem; color: #917056; }

.help-card ul { margin: 0; padding-left: 1.1rem; color: #4b5563; }

@media (max-width: 968px) {
  .payment-grid { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
}
</style>