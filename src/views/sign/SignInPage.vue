<template>
    <div class="login-page">
        <div class="login-container">
            <!-- 왼쪽 섹션 - 브랜딩 -->
            <div class="login-branding">
                <div @click="homePageClick" class="branding-content">
                    <div class="logo-section">
                        <div class="logo-icon">☕</div>
                        <h1 class="brand-name">Coffee Shop</h1>
                    </div>
                    <p class="brand-tagline">당신의 완벽한 커피 한 잔을 위한 여정</p>
                    <div class="decorative-elements">
                        <div class="coffee-bean bean-1">☕</div>
                        <div class="coffee-bean bean-2">☕</div>
                        <div class="coffee-bean bean-3">☕</div>
                    </div>
                </div>
            </div>

            <!-- 오른쪽 섹션 - 로그인 폼 -->
            <div class="login-form-section">
                <div class="login-form-container">
                    <div class="form-header">
                        <h2 class="form-title">환영합니다</h2>
                        <p class="form-subtitle">계정에 로그인하세요</p>
                    </div>

                    <form @submit.prevent="handleLogin" class="login-form">
                        <div class="form-group">
                            <label for="email" class="form-label">이메일</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📧</span>
                                <input
                                    id="email"
                                    v-model="state.id"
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
                                    v-model="state.password"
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
                        </div>

                        <div class="form-options">
                            <label class="checkbox-label">
                                <input type="checkbox" v-model="rememberMe" />
                                <span>로그인 상태 유지</span>
                            </label>
                            <a href="#" class="forgot-password">비밀번호 찾기</a>
                        </div>

                        <BaseButton
                            type="submit"
                            :disabled="!isValidate || isLoading"
                            :loading="isLoading"
                            label="로그인"
                            variant="primary"
                            size="large"
                            block
                        />

                        <div class="divider">
                            <span>또는</span>
                        </div>

                        <div class="social-login">
                            <BaseButton
                                variant="secondary"
                                size="large"
                                outlined
                                block
                                @click="handleSocialLogin('google')"
                            >
                                <template #default>
                                    <span class="social-icon google-icon">G</span>
                                    <span>Google로 계속하기</span>
                                </template>
                            </BaseButton>
                            <BaseButton
                                variant="warning"
                                size="large"
                                outlined
                                block
                                @click="handleSocialLogin('kakao')"
                            >
                                <template #default>
                                    <span class="social-icon kakao-icon">K</span>
                                    <span>카카오로 계속하기</span>
                                </template>
                            </BaseButton>
                        </div>

                        <div class="signup-link">
                            계정이 없으신가요?
                            <router-link to="/sign/sign-up" class="signup-link-text">회원가입</router-link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'
import { useAuthStore } from '@store/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const state = reactive({
    id: '' as string,
    password: '' as string
})

const errors = reactive({
    email: '' as string,
    password: '' as string
})

const showPassword = ref(false)
const rememberMe = ref(false)
const isLoading = ref(false)

const isValidate = computed(() => {
    if (!state?.id) {
        return false
    }
    if (!state?.password) {
        return false
    }
    return true
})

const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const homePageClick = () => {
    router.push({ name: 'home'})
}

const handleLogin = async () => {
    // 에러 초기화
    errors.email = ''
    errors.password = ''

    // 유효성 검사
    if (!state.id) {
        errors.email = '이메일을 입력해주세요'
        return
    }
    if (!validateEmail(state.id)) {
        errors.email = '올바른 이메일 형식이 아닙니다'
        return
    }
    if (!state.password) {
        errors.password = '비밀번호를 입력해주세요'
        return
    }
    if (state.password.length < 6) {
        errors.password = '비밀번호는 6자 이상이어야 합니다'
        return
    }
    // 로그인 처리
    isLoading.value = true
    try {
        await auth.login({ email: state.id, password: state.password })
        const redirect = (route.query.redirect as string) || undefined
        if (redirect) {
            router.replace(redirect)
        } else {
            router.push({ name: 'home' })
        }
    } catch (error) {
        console.error('로그인 실패:', error)
        errors.password = '이메일 또는 비밀번호가 올바르지 않습니다'
    } finally {
        isLoading.value = false
    }
}

const handleSocialLogin = (provider: string) => {
    console.log(`${provider} 로그인 시도`)
    // TODO: 소셜 로그인 구현
}
</script>

<style scoped lang="scss">
.login-page {
    min-height: calc(100vh - 40px);
    @include flex-center;
    background: $secondary-gradient;
    padding: $spacing-lg $spacing-md;
}

.login-container {
    display: flex;
    width: 100%;
    max-width: 1100px;
    min-height: 550px;
    background: $white;
    border-radius: $radius-xl;
    overflow: hidden;
    @include box-shadow-xl;
}

/* 왼쪽 브랜딩 섹션 */
.login-branding {
    flex: 1;
    background: $primary-gradient;
    padding: $spacing-2xl;
    @include flex-center;
    position: relative;
    overflow: hidden;
}

.branding-content {
    text-align: center;
    color: $white;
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
}

.decorative-elements {
    margin-top: 3rem;
    position: relative;
}

.coffee-bean {
    position: absolute;
    font-size: 2rem;
    opacity: 0.2;
    animation: rotate 20s linear infinite;
}

.bean-1 {
    top: -50px;
    left: 20%;
    animation-delay: 0s;
}

.bean-2 {
    top: 50px;
    right: 20%;
    animation-delay: -7s;
}

.bean-3 {
    bottom: -30px;
    left: 50%;
    animation-delay: -14s;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

/* 오른쪽 폼 섹션 */
.login-form-section {
    flex: 1;
    padding: 3rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.login-form-container {
    width: 100%;
    max-width: 400px;
}

.form-header {
    margin-bottom: 2rem;
    text-align: center;
}

.form-title {
    font-size: 2rem;
    font-weight: 700;
    color: #917056;
    margin: 0 0 0.5rem 0;
}

.form-subtitle {
    font-size: 1rem;
    color: #6b7280;
    margin: 0;
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #917056;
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
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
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

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.875rem;
}

.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    color: #4b5563;

    input[type="checkbox"] {
        cursor: pointer;
        width: 1rem;
        height: 1rem;
    }
}

.forgot-password {
    color: #6366f1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
        color: #4f46e5;
        text-decoration: underline;
    }
}

.divider {
    display: flex;
    align-items: center;
    text-align: center;
    color: #9ca3af;
    font-size: 0.875rem;
    margin: 1rem 0;

    &::before,
    &::after {
        content: '';
        flex: 1;
        border-bottom: 1px solid #e5e7eb;
    }

    span {
        padding: 0 1rem;
    }
}

.social-login {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.social-icon {
    width: 1.5rem;
    height: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    border-radius: 50%;
    margin-right: 0.5rem;
}

.google-icon {
    background: #4285f4;
    color: white;
}

.kakao-icon {
    background: #fee500;
    color: #000000;
}

.signup-link {
    text-align: center;
    font-size: 0.875rem;
    color: #6b7280;
    margin-top: 1rem;
}

.signup-link-text {
    color: #6366f1;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
        color: #4f46e5;
        text-decoration: underline;
    }
}

/* 반응형 디자인 */
@media (max-width: 968px) {
    .login-branding {
        display: none;
    }

    .login-container {
        max-width: 500px;
    }
}

@media (max-width: 640px) {
    .login-form-section {
        padding: 2rem 1.5rem;
    }

    .form-title {
        font-size: 1.75rem;
    }

    .brand-name {
        font-size: 2rem;
    }
}
</style>
