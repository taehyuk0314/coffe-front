import { defineStore } from 'pinia'
import { authService, type LoginPayload, type MeResponse } from '@services/auth.service'
import { getAccessToken, getRefreshToken, setTokens, clearTokens, type AuthTokens } from '@lib/token'

type AuthState = {
    accessToken: string | null
    refreshToken: string | null
    user: MeResponse | null
    loading: boolean
}

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        // 앱 시작 시 저장소(localStorage)에 남아있는 토큰을 불러와 초기화
        accessToken: getAccessToken(),
        refreshToken: getRefreshToken(),
        user: null,
        loading: false,
    }),
    getters: {
        // 액세스 토큰 존재 여부로 인증 상태 판단
        isAuthenticated: (state) => !!state.accessToken,
    },
    actions: {
        async login(payload: LoginPayload): Promise<void> {
            this.loading = true
            try {
                // 1) 로그인 API 호출로 토큰 수령
                const resp = await authService.login(payload)
                const tokens: AuthTokens = {
                    accessToken: resp.accessToken,
                    refreshToken: resp.refreshToken,
                }
                // 2) 토큰을 저장(로컬 & 스토어 동기화)
                setTokens(tokens)
                this.accessToken = tokens.accessToken
                this.refreshToken = tokens.refreshToken
                // 3) 유저 정보가 함께 오면 세팅, 없으면 /auth/me로 조회
                if (resp.user) {
                    this.user = resp.user as MeResponse
                } else {
                    // 선택: 프로필 추가 조회
                    this.user = await authService.me().catch(() => null as unknown as MeResponse)
                }
            } finally {
                this.loading = false
            }
        },
        async refresh(): Promise<void> {
            // 저장된 리프레시 토큰으로 새 토큰 재발급
            const rt = this.refreshToken || getRefreshToken()
            if (!rt) {
                throw new Error('No refresh token')
            }
            const tokens = await authService.refresh(rt)
            setTokens(tokens)
            this.accessToken = tokens.accessToken
            this.refreshToken = tokens.refreshToken
        },
        logout(): void {
            // 토큰 및 유저 상태 초기화
            clearTokens()
            this.accessToken = null
            this.refreshToken = null
            this.user = null
        },
    },
    persist: true,
})


