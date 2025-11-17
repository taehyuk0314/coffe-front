export type AuthTokens = {
    accessToken: string
    refreshToken: string
}

// JWT 액세스/리프레시 토큰을 로컬 스토리지에 안전하게 보관/조회/삭제하는 유틸리티
// - ACCESS_KEY: API 요청 시 Authorization 헤더에 실릴 토큰
// - REFRESH_KEY: 액세스 토큰 만료(401) 시 새 토큰을 발급받을 때 사용
const ACCESS_KEY = 'auth_access_token'
const REFRESH_KEY = 'auth_refresh_token'

// 액세스 토큰 조회
export const getAccessToken = (): string | null => {
    try {
        return localStorage.getItem(ACCESS_KEY)
    } catch {
        return null
    }
}

// 리프레시 토큰 조회
export const getRefreshToken = (): string | null => {
    try {
        return localStorage.getItem(REFRESH_KEY)
    } catch {
        return null
    }
}

// 액세스/리프레시 토큰 저장
export const setTokens = (tokens: AuthTokens): void => {
    try {
        localStorage.setItem(ACCESS_KEY, tokens.accessToken)
        localStorage.setItem(REFRESH_KEY, tokens.refreshToken)
    } catch {
        // no-op
    }
}

// 저장된 토큰 전체 삭제(로그아웃 등)
export const clearTokens = (): void => {
    try {
        localStorage.removeItem(ACCESS_KEY)
        localStorage.removeItem(REFRESH_KEY)
    } catch {
        // no-op
    }
}


