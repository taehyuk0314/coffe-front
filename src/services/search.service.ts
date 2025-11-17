import http from '@lib/http'

export type SearchItem = {
    id: string | number
    name: string
    price?: number
    imageUrl?: string
    [key: string]: unknown
}

export type SearchResponse = {
    items: SearchItem[]
    page: number
    size: number
    total: number
}

export const searchProducts = async (params: { q: string; page?: number; size?: number }): Promise<SearchResponse> => {
    const { q, page = 1, size = 20 } = params
    const { data } = await http.get<SearchResponse>('/search', {
        params: { q, page, size },
    })
    return data
}


