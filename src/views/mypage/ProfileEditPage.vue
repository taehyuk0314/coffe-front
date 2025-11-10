<template>
  <div class="profile-edit">
    <div class="container">
      <div class="page-header">
        <button class="back-btn" @click="router.back()">←</button>
        <h1 class="page-title">프로필 수정</h1>
      </div>

      <div class="edit-grid">
        <!-- 좌측: 프로필 카드 -->
        <section class="card profile-card">
          <h2 class="card-title">프로필</h2>
          <div class="avatar-section">
            <div class="avatar">
              <img v-if="previewAvatar" :src="previewAvatar" alt="프로필" />
              <div v-else class="avatar-placeholder">{{ initials }}</div>
            </div>
            <div class="avatar-actions">
              <label class="upload-btn">
                <input type="file" accept="image/*" @change="onAvatarChange" />
                이미지 업로드
              </label>
              <button v-if="previewAvatar" class="text-btn" @click="removeAvatar">기본 이미지로</button>
            </div>
          </div>

          <div class="stats">
            <div class="stat">
              <div class="stat-value">VIP</div>
              <div class="stat-label">등급</div>
            </div>
            <div class="stat">
              <div class="stat-value">15,000P</div>
              <div class="stat-label">포인트</div>
            </div>
            <div class="stat">
              <div class="stat-value">12</div>
              <div class="stat-label">주문</div>
            </div>
          </div>
        </section>

        <!-- 우측: 폼 영역 -->
        <section class="card form-card">
          <h2 class="card-title">계정 정보</h2>

          <form @submit.prevent="handleSubmit" class="form">
            <div class="form-grid">
              <div class="form-group">
                <label for="name">이름</label>
                <input id="name" v-model="form.name" :class="{ error: errors.name }" placeholder="이름" />
                <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
              </div>
              <div class="form-group">
                <label for="email">이메일</label>
                <input id="email" v-model="form.email" :class="{ error: errors.email }" type="email" placeholder="you@email.com" />
                <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
              </div>
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label for="phone">휴대전화</label>
                <input id="phone" v-model="form.phone" :class="{ error: errors.phone }" placeholder="010-0000-0000" />
                <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
              </div>
              <div class="form-group">
                <label for="birth">생년월일</label>
                <input id="birth" v-model="form.birth" placeholder="YYYY-MM-DD" />
              </div>
            </div>

            <div class="divider"></div>

            <h3 class="section-title">비밀번호 변경 (선택)</h3>
            <div class="form-grid">
              <div class="form-group">
                <label for="password">새 비밀번호</label>
                <input id="password" v-model="form.password" type="password" placeholder="새 비밀번호" />
              </div>
              <div class="form-group">
                <label for="password2">새 비밀번호 확인</label>
                <input id="password2" v-model="form.password2" type="password" placeholder="비밀번호 확인" />
              </div>
            </div>

            <div class="divider"></div>

            <h2 class="card-title">주소</h2>
            <div class="form-group">
              <label for="zip">우편번호</label>
              <div class="address-row">
                <input id="zip" v-model="form.zip" placeholder="우편번호" />
                <BaseButton variant="secondary" outlined size="small" @click="fillSampleAddress">주소 찾기</BaseButton>
              </div>
            </div>
            <div class="form-group">
              <label for="address1">기본 주소</label>
              <input id="address1" v-model="form.address1" :class="{ error: errors.address1 }" placeholder="기본 주소" />
              <span v-if="errors.address1" class="error-text">{{ errors.address1 }}</span>
            </div>
            <div class="form-group">
              <label for="address2">상세 주소</label>
              <input id="address2" v-model="form.address2" placeholder="상세 주소" />
            </div>

            <div class="divider"></div>

            <h2 class="card-title">알림 및 개인정보</h2>
            <div class="toggles">
              <label class="toggle">
                <input type="checkbox" v-model="prefs.order" />
                <span>주문/배송 알림 수신</span>
              </label>
              <label class="toggle">
                <input type="checkbox" v-model="prefs.email" />
                <span>이메일 수신 동의</span>
              </label>
              <label class="toggle">
                <input type="checkbox" v-model="prefs.sms" />
                <span>문자 메시지 수신 동의</span>
              </label>
              <label class="toggle">
                <input type="checkbox" v-model="prefs.marketing" />
                <span>마케팅 정보 수신 동의 (선택)</span>
              </label>
            </div>

            <div class="actions">
              <BaseButton variant="secondary" outlined size="large" @click="router.push({ name: 'mypage' })">취소</BaseButton>
              <BaseButton :loading="saving" variant="primary" size="large" type="submit">저장</BaseButton>
            </div>

            <p v-if="saved" class="save-success">저장되었습니다!</p>
          </form>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()

const form = reactive({
  name: '김커피',
  email: 'coffee@example.com',
  phone: '010-1234-5678',
  birth: '',
  password: '',
  password2: '',
  zip: '',
  address1: '',
  address2: ''
})

const prefs = reactive({ order: true, email: true, sms: false, marketing: false })

const errors = reactive({ name: '', email: '', phone: '', address1: '' })

const avatarFile = ref<File | null>(null)
const previewAvatar = ref<string>('')

const initials = computed(() => (form.name ? form.name.charAt(0) : 'U'))

const saving = ref(false)
const saved = ref(false)

const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const validatePhone = (phone: string) => /^(01[016789])-(\d{3,4})-(\d{4})$/.test(phone)

const clearErrors = () => { errors.name = errors.email = errors.phone = errors.address1 = '' }

const validate = () => {
  clearErrors()
  if (!form.name) errors.name = '이름을 입력해주세요.'
  if (!form.email) errors.email = '이메일을 입력해주세요.'
  else if (!validateEmail(form.email)) errors.email = '이메일 형식이 올바르지 않습니다.'
  if (!form.phone) errors.phone = '휴대전화를 입력해주세요.'
  else if (!validatePhone(form.phone)) errors.phone = '휴대전화 형식이 올바르지 않습니다.'
  if (!form.address1) errors.address1 = '기본 주소를 입력해주세요.'

  if (form.password || form.password2) {
    if (form.password.length < 6) errors.name ||= '비밀번호는 6자 이상이어야 합니다.'
    if (form.password !== form.password2) errors.name ||= '비밀번호가 일치하지 않습니다.'
  }

  return !(errors.name || errors.email || errors.phone || errors.address1)
}

const onAvatarChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  avatarFile.value = file
  previewAvatar.value = URL.createObjectURL(file)
}

const removeAvatar = () => {
  avatarFile.value = null
  previewAvatar.value = ''
}

const fillSampleAddress = () => {
  form.zip = '06236'
  form.address1 = '서울 강남구 테헤란로 152'
}

const handleSubmit = async () => {
  if (!validate()) return
  saving.value = true
  try {
    await new Promise((r) => setTimeout(r, 1000))
    saved.value = true
    setTimeout(() => (saved.value = false), 2500)
    router.push({ name: 'mypage' })
  } finally {
    saving.value = false
  }
}
</script>

<style scoped lang="scss">
.profile-edit { min-height: 100vh; background: #f9fafb; padding: 2rem 0; }
.container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }

.page-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
.back-btn { background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.4rem 0.6rem; cursor: pointer; }
.page-title { margin: 0; font-size: 1.75rem; font-weight: 800; color: #917056; }

.edit-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr); gap: 1rem; }
.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1.25rem; }
.card-title { margin: 0 0 0.75rem; font-size: 1.125rem; }

.profile-card { display: flex; flex-direction: column; gap: 1rem; }
.avatar-section { display: flex; align-items: center; gap: 1rem; }
.avatar { width: 104px; height: 104px; border-radius: 50%; overflow: hidden; background: #fff; border: 1px solid #e5e7eb; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar-placeholder { font-size: 2rem; font-weight: 700; color: #6366f1; }
.avatar-actions { display: flex; flex-direction: column; gap: 0.25rem; }
.upload-btn { border: 1px solid #e5e7eb; background: #f9fafb; border-radius: 0.5rem; padding: 0.5rem 0.75rem; cursor: pointer; }
.upload-btn input { display: none; }
.text-btn { background: none; border: none; color: #6366f1; cursor: pointer; padding: 0; text-align: left; }

.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
.stat { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.75rem; text-align: center; }
.stat-value { font-weight: 800; color: #917056; }
.stat-label { color: #6b7280; font-size: 0.85rem; }

.form-card .form { display: flex; flex-direction: column; gap: 1rem; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { font-size: 0.95rem; font-weight: 600; color: #917056; }
.form-group input { border: 1.5px solid #e5e7eb; border-radius: 0.5rem; padding: 0.625rem 0.75rem; font-family: inherit; font-size: 1rem; transition: border-color 0.2s, box-shadow 0.2s; }
.form-group input:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.12); }
.form-group input.error { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.15); }
.address-row { display: flex; gap: 0.5rem; }

.toggles { display: grid; gap: 0.5rem; }
.toggle { display: inline-flex; align-items: center; gap: 0.5rem; color: #917056; }

.divider { height: 1px; background: #e5e7eb; margin: 0.25rem 0; }
.section-title { margin: 0 0 0.5rem; font-size: 1.05rem; color: #111827; }

.actions { display: flex; gap: 0.5rem; justify-content: flex-end; }
.save-success { color: #16a34a; font-weight: 600; }

@media (max-width: 968px) {
  .edit-grid { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
}
</style>
