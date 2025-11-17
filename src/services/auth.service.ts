import http from '@lib/http'
import type { AuthTokens } from '@lib/token'

export type LoginPayload = {
    email: string
    password: string
}

export type LoginResponse = {
    accessToken: string
    refreshToken: string
    user?: {
        id: number | string
        email: string
        name?: string
        [key: string]: unknown
    }
}

export type MeResponse = {
    id: number | string
    email: string
    name?: string
    [key: string]: unknown
}

// 인증 관련 API 래퍼
// - login: 자격증명으로 액세스/리프레시 토큰 발급
// - refresh: 리프레시 토큰으로 새 토큰 재발급
// - me: 액세스 토큰으로 내 프로필 조회
export const authService = {
    login: async (payload: LoginPayload): Promise<LoginResponse> => {
        const { data } = await http.post<LoginResponse>('/auth/login', payload)
        return data
    },

    refresh: async (refreshToken: string): Promise<AuthTokens> => {
        const { data } = await http.post<{ accessToken: string; refreshToken: string }>('/auth/refresh', {
            refreshToken,
        })
        return { accessToken: data.accessToken, refreshToken: data.refreshToken }
    },

    me: async (): Promise<MeResponse> => {
        const { data } = await http.get<MeResponse>('/auth/me')
        return data
    },
}


