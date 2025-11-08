<template>
    <div class="signup-page">
        <div class="signup-container">
            <!-- 왼쪽 섹션 - 브랜딩 -->
            <div class="signup-branding">
                <div class="branding-content">
                    <div @click="homePageClick" class="logo-section">
                        <div class="logo-icon">☕</div>
                        <h1 class="brand-name">Coffee Shop</h1>
                    </div>
                    <p class="brand-tagline">새로운 커피 경험을 시작하세요</p>
                    <div class="features-list">
                        <div class="feature-item">
                            <span class="feature-icon">✓</span>
                            <span>다양한 원두 선택</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">✓</span>
                            <span>빠른 배송</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">✓</span>
                            <span>회원 전용 혜택</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 오른쪽 섹션 - 회원가입 폼 -->
            <div class="signup-form-section">
                <div class="signup-form-container">
                    <div class="form-header">
                        <h2 class="form-title">회원가입</h2>
                        <p class="form-subtitle">Coffee Shop에 오신 것을 환영합니다</p>
                    </div>

                    <form @submit.prevent="handleSignUp" class="signup-form">
                        <div class="name-group">
                            <div class="form-group">
                                <label for="firstName" class="form-label">이름</label>
                                <div class="input-wrapper">
                                    <span class="input-icon">👤</span>
                                    <input
                                        id="firstName"
                                        v-model="state.sign.first"
                                        type="text"
                                        class="form-input"
                                        placeholder="홍길동"
                                        required
                                    />
                                </div>
                                <span v-if="errors.first" class="error-message">{{ errors.first }}</span>
                            </div>

                            <div class="form-group">
                                <label for="lastName" class="form-label">성</label>
                                <div class="input-wrapper">
                                    <span class="input-icon">👤</span>
                                    <input
                                        id="lastName"
                                        v-model="state.sign.last"
                                        type="text"
                                        class="form-input"
                                        placeholder="홍"
                                        required
                                    />
                                </div>
                                <span v-if="errors.last" class="error-message">{{ errors.last }}</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="email" class="form-label">이메일</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📧</span>
                                <input
                                    id="email"
                                    v-model="state.sign.email"
                                    type="email"
                                    class="form-input"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                            <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
                        </div>

                        <div class="form-group">
                            <label for="password" class="form-label">비밀번호</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔒</span>
                                <input
                                    id="password"
                                    v-model="state.sign.password"
                                    :type="showPassword ? 'text' : 'password'"
                                    class="form-input"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    class="toggle-password"
                                    @click="showPassword = !showPassword"
                                >
                                    {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                                </button>
                            </div>
                            <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
                            <span class="helper-text">최소 8자 이상, 영문/숫자/특수문자 포함</span>
                        </div>

                        <div class="form-group">
                            <label for="confirmPassword" class="form-label">비밀번호 확인</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔒</span>
                                <input
                                    id="confirmPassword"
                                    v-model="state.sign.confirmPassword"
                                    :type="showConfirmPassword ? 'text' : 'password'"
                                    class="form-input"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    class="toggle-password"
                                    @click="showConfirmPassword = !showConfirmPassword"
                                >
                                    {{ showConfirmPassword ? '👁️' : '👁️‍🗨️' }}
                                </button>
                            </div>
                            <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
                        </div>

                        <div class="terms-group">
                            <label class="checkbox-label">
                                <input type="checkbox" v-model="state.sign.terms" required />
                                <span>
                  <a href="#" class="terms-link">이용약관</a> 및
                  <a href="#" class="terms-link">개인정보처리방침</a>에 동의합니다
                </span>
                            </label>
                            <span v-if="errors.terms" class="error-message">{{ errors.terms }}</span>
                        </div>

                        <BaseButton
                            type="submit"
                            :disabled="!isValidate || isLoading"
                            :loading="isLoading"
                            label="회원가입"
                            variant="primary"
                            size="large"
                            block
                        />

                        <div class="signin-link">
                            이미 계정이 있으신가요?
                            <router-link to="/sign/sign-in" class="signin-link-text">로그인</router-link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()

const state = reactive({
    sign: {
        first: '',
        last: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false
    } as any
})

const errors = reactive({
    first: '' as string,
    last: '' as string,
    email: '' as string,
    password: '' as string,
    confirmPassword: '' as string,
    terms: '' as string
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)

const isValidate = computed(() => {
    return (
        state.sign.first &&
        state.sign.last &&
        state.sign.email &&
        state.sign.password &&
        state.sign.confirmPassword &&
        state.sign.terms &&
        state.sign.password === state.sign.confirmPassword
    )
})

const homePageClick = () => {
    router.push({ name: 'home'})
}

const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const validatePassword = (password: string) => {
    // 최소 8자, 영문, 숫자, 특수문자 포함
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
    return passwordRegex.test(password)
}

const handleSignUp = async () => {
    // 에러 초기화
    errors.first = ''
    errors.last = ''
    errors.email = ''
    errors.password = ''
    errors.confirmPassword = ''
    errors.terms = ''

    // 유효성 검사
    if (!state.sign.first) {
        errors.first = '이름을 입력해주세요'
        return
    }
    if (!state.sign.last) {
        errors.last = '성을 입력해주세요'
        return
    }
    if (!state.sign.email) {
        errors.email = '이메일을 입력해주세요'
        return
    }
    if (!validateEmail(state.sign.email)) {
        errors.email = '올바른 이메일 형식이 아닙니다'
        return
    }
    if (!state.sign.password) {
        errors.password = '비밀번호를 입력해주세요'
        return
    }
    if (!validatePassword(state.sign.password)) {
        errors.password = '비밀번호는 8자 이상, 영문/숫자/특수문자를 포함해야 합니다'
        return
    }
    if (state.sign.password !== state.sign.confirmPassword) {
        errors.confirmPassword = '비밀번호가 일치하지 않습니다'
        return
    }
    if (!state.sign.terms) {
        errors.terms = '이용약관에 동의해주세요'
        return
    }

    // 회원가입 처리
    isLoading.value = true
    try {
        // TODO: 실제 회원가입 API 호출
        await new Promise(resolve => setTimeout(resolve, 1500))
        console.log('회원가입 시도:', state.sign)
        router.push({ name: 'signIn' })
    } catch (error) {
        console.error('회원가입 실패:', error)
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped lang="scss">
.signup-page {
    min-height: calc(100vh - 40px);
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 1.5rem 1rem;
}

.signup-container {
    display: flex;
    width: 100%;
    max-width: 1100px;
    min-height: 600px;
    max-height: calc(100vh - 100px);
    background: white;
    border-radius: 1.5rem;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

/* 왼쪽 브랜딩 섹션 */
.signup-branding {
    flex: 1;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    padding: 3rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

.branding-content {
    text-align: center;
    color: white;
    z-index: 1;
}

.logo-section {
    cursor: pointer;
    margin-bottom: 2rem;
}

.logo-icon {
    font-size: 5rem;
    margin-bottom: 1rem;
    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

.brand-name {
    font-size: 2.5rem;
    font-weight: 700;
    margin: 0;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.brand-tagline {
    font-size: 1.1rem;
    opacity: 0.9;
    margin-top: 1rem;
    margin-bottom: 3rem;
}

.features-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    text-align: left;
    max-width: 300px;
    margin: 0 auto;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 1.1rem;
}

.feature-icon {
    width: 2rem;
    height: 2rem;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
}

/* 오른쪽 폼 섹션 */
.signup-form-section {
    flex: 1;
    padding: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow-y: auto;
}

.signup-form-container {
    width: 100%;
    max-width: 450px;
}

.form-header {
    margin-bottom: 2rem;
    text-align: center;
}

.form-title {
    font-size: 2rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 0.5rem 0;
}

.form-subtitle {
    font-size: 1rem;
    color: #6b7280;
    margin: 0;
}

.signup-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.name-group {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #374151;
}

.input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 1rem;
    font-size: 1.2rem;
    pointer-events: none;
}

.form-input {
    width: 100%;
    padding: 0.875rem 1rem 0.875rem 3rem;
    font-size: 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.5rem;
    transition: all 0.2s;
    font-family: inherit;

    &:focus {
        outline: none;
        border-color: #10b981;
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    }

    &::placeholder {
        color: #9ca3af;
    }
}

.toggle-password {
    position: absolute;
    right: 1rem;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    padding: 0.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.1);
    }
}

.error-message {
    font-size: 0.75rem;
    color: #ef4444;
    margin-top: 0.25rem;
}

.helper-text {
    font-size: 0.75rem;
    color: #6b7280;
    margin-top: 0.25rem;
}

.terms-group {
    margin-top: 0.5rem;
}

.checkbox-label {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    cursor: pointer;
    color: #4b5563;
    font-size: 0.875rem;

    input[type="checkbox"] {
        cursor: pointer;
        width: 1rem;
        height: 1rem;
        margin-top: 0.125rem;
        flex-shrink: 0;
    }
}

.terms-link {
    color: #10b981;
    text-decoration: none;
    font-weight: 500;

    &:hover {
        text-decoration: underline;
    }
}

.signin-link {
    text-align: center;
    font-size: 0.875rem;
    color: #6b7280;
    margin-top: 1rem;
}

.signin-link-text {
    color: #10b981;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
        color: #059669;
        text-decoration: underline;
    }
}

/* 반응형 디자인 */
@media (max-width: 968px) {
    .signup-branding {
        display: none;
    }

    .signup-container {
        max-width: 550px;
    }
}

@media (max-width: 640px) {
    .signup-form-section {
        padding: 2rem 1.5rem;
    }

    .name-group {
        grid-template-columns: 1fr;
    }

    .form-title {
        font-size: 1.75rem;
    }
}
</style>
