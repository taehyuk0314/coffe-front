<template>
    <div class="search-page">
        <div class="container">
            <div class="header">
                <h2 class="title">검색 결과</h2>
                <p class="subtitle" v-if="query">"{{ query }}"의 검색 결과를 확인하세요.</p>
            </div>

            <div v-if="loading" class="state">검색 중...</div>
            <div v-else-if="error" class="state error">{{ error }}</div>
            <div v-else>
                <div v-if="results.items.length === 0" class="empty">
                    해당 검색어에 대한 결과가 없습니다.
                </div>
                <div v-else class="grid">
                    <div class="card" v-for="item in results.items" :key="item.id" @click="goDetail(item.id)">
                        <div class="thumb" :style="{ backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : '' }" />
                        <div class="info">
                            <div class="name">{{ item.name }}</div>
                            <div class="price" v-if="item.price != null">{{ formatPrice(item.price) }}</div>
                        </div>
                    </div>
                </div>

                <div class="pagination" v-if="results.total > results.size">
                    <button class="page-btn" :disabled="page <= 1" @click="changePage(page - 1)">이전</button>
                    <span class="page-info">{{ page }} / {{ totalPages }}</span>
                    <button class="page-btn" :disabled="page >= totalPages" @click="changePage(page + 1)">다음</button>
                </div>
            </div>
        </div>
    </div>
    </template>

<script setup lang="ts">
import { reactive, ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { searchProducts, type SearchResponse } from '@services/search.service'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const error = ref('')
const results = reactive<SearchResponse>({
    items: [],
    page: 1,
    size: 20,
    total: 0,
})

const query = computed(() => (route.query.q as string) ?? '')
const page = computed(() => Number(route.query.page ?? 1))
const size = computed(() => Number(route.query.size ?? 20))
const totalPages = computed(() => Math.max(1, Math.ceil(results.total / results.size)))

const fetchData = async () => {
    const q = query.value?.trim?.() ?? ''
    if (!q) {
        results.items = []
        results.page = page.value
        results.size = size.value
        results.total = 0
        return
    }
    loading.value = true
    error.value = ''
    try {
        const data = await searchProducts({ q, page: page.value, size: size.value })
        results.items = data.items
        results.page = data.page
        results.size = data.size
        results.total = data.total
    } catch (e) {
        error.value = '검색 중 오류가 발생했습니다.'
    } finally {
        loading.value = false
    }
}

const changePage = (nextPage: number) => {
    router.replace({ name: 'search', query: { ...route.query, page: nextPage } })
}

const goDetail = (id: string | number) => {
    router.push({ name: 'productDetail', params: { id } })
}

const formatPrice = (value: number) => {
    try {
        return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(value)
    } catch {
        return `${value}원`
    }
}

onMounted(fetchData)
watch(() => [query.value, page.value, size.value], fetchData)
</script>

<style scoped lang="scss">
.search-page {
    padding: 2rem 0;
}

.container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
}

.header {
    margin-bottom: 1.5rem;
}

.title {
    margin: 0 0 0.5rem 0;
    color: #917056;
}

.subtitle {
    margin: 0;
    color: #6b7280;
}

.state {
    padding: 2rem 0;
    color: #6b7280;

    &.error {
        color: #ef4444;
    }
}

.empty {
    padding: 2rem 0;
    color: #6b7280;
    text-align: center;
}

.grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;

    @media (max-width: 1024px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    @media (max-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.card {
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    background: #fff;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
}

.thumb {
    width: 100%;
    padding-top: 66%;
    background: #f3f4f6 no-repeat center / cover;
}

.info {
    padding: 0.75rem;
}

.name {
    font-weight: 600;
    color: #1f2937;
}

.price {
    margin-top: 0.25rem;
    color: #917056;
    font-weight: 700;
}

.pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-top: 1.5rem;
}

.page-btn {
    background: #917056;
    color: #fff;
    border: none;
    border-radius: 0.375rem;
    padding: 0.5rem 0.75rem;
    cursor: pointer;
}

.page-info {
    color: #6b7280;
}
</style>


