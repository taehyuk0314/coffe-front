import { getAccessToken, getRefreshToken, setTokens, clearTokens, type AuthTokens } from './token'
import type { AxiosError, AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig, RawAxiosRequestHeaders } from 'axios'
import axios from 'axios'

type RefreshResponse = {
    accessToken: string
    refreshToken: string
}

// 백엔드 API 베이스 URL
// - 개발/운영 환경에 따라 .env.* 의 VITE_API_BASE_URL 값을 사용
const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

// 공용 Axios 인스턴스
const http: AxiosInstance = axios.create({
    baseURL,
    withCredentials: false,
    timeout: 20000,
})

// --- Request 인터셉터 ---
// 매 요청 전에 저장된 액세스 토큰을 Authorization 헤더에 자동으로 주입
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = getAccessToken()
    if (token) {
        const headers: RawAxiosRequestHeaders = { ...(config.headers as RawAxiosRequestHeaders) }
        headers.Authorization = `Bearer ${token}`
        config.headers = headers as any
    }
    return config
})

let isRefreshing = false
let pendingQueue: Array<{
    resolve: (value: unknown) => void
    reject: (reason?: unknown) => void
    config: AxiosRequestConfig
}> = []

// 액세스 토큰 갱신 중 들어온 요청을 큐에 쌓아두었다가,
// 갱신이 끝나면 새 토큰으로 재시도(resolve)하거나 실패(reject) 처리
const enqueueRequest = (config: AxiosRequestConfig) => {
    return new Promise((resolve, reject) => {
        pendingQueue.push({ resolve, reject, config })
    })
}

const flushQueue = (error: unknown, newToken?: string) => {
    pendingQueue.forEach(({ resolve, reject, config }) => {
        if (error) {
            reject(error)
            return
        }
        const headers: RawAxiosRequestHeaders = { ...(config.headers as RawAxiosRequestHeaders) }
        if (newToken) {
            headers.Authorization = `Bearer ${newToken}`
        }
        const updatedConfig: AxiosRequestConfig = { ...config, headers: headers as any }
        resolve(http(updatedConfig))
    })
    pendingQueue = []
}

// 리프레시 토큰으로 새 액세스/리프레시 토큰을 발급받아 저장
const refreshTokens = async (): Promise<AuthTokens> => {
    const refreshToken = getRefreshToken()
    if (!refreshToken) {
        throw new Error('Missing refresh token')
    }
    const resp = await axios.post<RefreshResponse>(`${baseURL}/auth/refresh`, { refreshToken })
    const tokens: AuthTokens = {
        accessToken: resp.data.accessToken,
        refreshToken: resp.data.refreshToken,
    }
    setTokens(tokens)
    return tokens
}

// --- Response 인터셉터 ---
// 401(만료) 응답 시: 중복 갱신을 방지하며 리프레시 → 대기열 요청 재시도 → 현재 요청 재시도
http.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config

        // If no config or status not 401, just reject
        const status = error.response?.status
        if (!originalRequest || status !== 401) {
            return Promise.reject(error)
        }

        // Avoid refresh loop for auth endpoints
        const url = (originalRequest.url ?? '').toLowerCase()
        if (url.includes('/auth/login') || url.includes('/auth/refresh')) {
            return Promise.reject(error)
        }

        // If already refreshing, queue this request
        if (isRefreshing) {
            return enqueueRequest(originalRequest)
        }

        // Start refresh flow
        isRefreshing = true
        try {
            const tokens = await refreshTokens()
            isRefreshing = false
            flushQueue(null, tokens.accessToken)
            // Retry current request with new token
            const headers: RawAxiosRequestHeaders = { ...(originalRequest.headers as RawAxiosRequestHeaders) }
            headers.Authorization = `Bearer ${tokens.accessToken}`
            originalRequest.headers = headers as any
            return http(originalRequest)
        } catch (refreshErr) {
            isRefreshing = false
            clearTokens()
            flushQueue(refreshErr)
            return Promise.reject(refreshErr)
        }
    }
)

export default http


