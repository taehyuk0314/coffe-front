<template>
    <div class="products-page">
        <div class="container">
            <!-- 페이지 헤더 -->
            <div class="page-header">
                <h1 class="page-title">{{ pageTitle }}</h1>
                <p class="page-subtitle">{{ pageSubtitle }}</p>
            </div>

            <!-- 필터 및 정렬 -->
            <div class="filter-section">
                <div class="filter-left">
                    <button
                        v-for="filter in filters"
                        :key="filter.value"
                        class="filter-btn"
                        :class="{ 'active': currentFilter === filter.value }"
                        @click="currentFilter = filter.value"
                    >
                        {{ filter.label }}
                    </button>
                </div>
                <div class="filter-right">
                    <select v-model="sortBy" class="sort-select">
                        <option value="popular">인기순</option>
                        <option value="newest">최신순</option>
                        <option value="price-low">낮은 가격순</option>
                        <option value="price-high">높은 가격순</option>
                    </select>
                    <button
                        class="view-toggle"
                        @click="viewMode = viewMode === 'grid' ? 'list' : 'grid'"
                    >
                        {{ viewMode === 'grid' ? '📋' : '📱' }}
                    </button>
                </div>
            </div>

            <!-- 상품 그리드 -->
            <div class="products-container" :class="`view-${viewMode}`">
                <div
                    v-for="product in filteredProducts"
                    :key="product.id"
                    class="product-card"
                    @click="viewProduct(product)"
                >
                    <div class="product-image">
                        <div class="product-badges">
                            <span v-if="product.isNew" class="badge badge-new">NEW</span>
                            <span v-if="product.isBest" class="badge badge-best">BEST</span>
                            <span v-if="product.discount" class="badge badge-sale">{{ product.discount }}%</span>
                        </div>
                        <span class="product-icon">{{ product.icon }}</span>
                        <button class="wishlist-btn" @click.stop="toggleWishlist(product)">
                            {{ product.isWished ? '❤️' : '🤍' }}
                        </button>
                    </div>

                    <div class="product-details">
                        <div class="product-category">{{ product.category }}</div>
                        <h3 class="product-name">{{ product.name }}</h3>
                        <p class="product-description">{{ product.description }}</p>

                        <div class="product-rating">
                            <span class="stars">⭐⭐⭐⭐⭐</span>
                            <span class="rating-text">({{ product.reviews }})</span>
                        </div>

                        <div class="product-footer">
                            <div class="product-price-section">
                <span v-if="product.originalPrice" class="original-price">
                  {{ formatPrice(product.originalPrice) }}원
                </span>
                                <span class="product-price">{{ formatPrice(product.price) }}원</span>
                            </div>
                            <BaseButton
                                label="장바구니"
                                variant="primary"
                                size="small"
                                @click.stop="addToCart(product)"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <!-- 빈 상태 -->
            <div v-if="filteredProducts.length === 0" class="empty-state">
                <div class="empty-icon">📦</div>
                <h3>상품이 없습니다</h3>
                <p>다른 필터를 선택해보세요</p>
            </div>

            <!-- 페이지네이션 -->
            <div v-if="filteredProducts.length > 0" class="pagination">
                <BaseButton
                    variant="secondary"
                    outlined
                    :disabled="currentPage === 1"
                    @click="currentPage--"
                    label="이전"
                />
                <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
                <BaseButton
                    variant="secondary"
                    outlined
                    :disabled="currentPage === totalPages"
                    @click="currentPage++"
                    label="다음"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const route = useRoute()
const router = useRouter()

const tab = ref(1)
const currentFilter = ref('all')
const sortBy = ref('popular')
const viewMode = ref<'grid' | 'list'>('grid')
const currentPage = ref(1)
const itemsPerPage = 12

const filters = ref([
    { label: '전체', value: 'all' },
    { label: '원두', value: 'beans' },
    { label: '머신', value: 'machine' },
    { label: '핸드드립', value: 'handdrip' },
    { label: '액세서리', value: 'accessory' }
])

const products = ref([
    {
        id: 1,
        name: '에티오피아 예가체프',
        category: '원두',
        categoryType: 'beans',
        icon: '☕',
        description: '플로럴한 향과 밝은 산미가 특징인 프리미엄 원두',
        price: 18000,
        originalPrice: 20000,
        discount: 10,
        isNew: false,
        isBest: true,
        isWished: false,
        reviews: 128
    },
    {
        id: 2,
        name: '콜롬비아 수프리모',
        category: '원두',
        categoryType: 'beans',
        icon: '☕',
        description: '부드러운 맛과 균형잡힌 바디감',
        price: 16000,
        originalPrice: null,
        discount: 0,
        isNew: true,
        isBest: false,
        isWished: false,
        reviews: 95
    },
    {
        id: 3,
        name: '브라질 산토스',
        category: '원두',
        categoryType: 'beans',
        icon: '☕',
        description: '고소한 맛과 낮은 산미',
        price: 14000,
        originalPrice: null,
        discount: 0,
        isNew: false,
        isBest: false,
        isWished: true,
        reviews: 203
    },
    {
        id: 4,
        name: '케냐 AA',
        category: '원두',
        categoryType: 'beans',
        icon: '☕',
        description: '강한 산미와 와인 같은 풍미',
        price: 20000,
        originalPrice: 25000,
        discount: 20,
        isNew: false,
        isBest: true,
        isWished: false,
        reviews: 156
    },
    {
        id: 5,
        name: '에스프레소 머신 Pro',
        category: '머신',
        categoryType: 'machine',
        icon: '⚙️',
        description: '가정용 프리미엄 에스프레소 머신',
        price: 450000,
        originalPrice: 500000,
        discount: 10,
        isNew: true,
        isBest: true,
        isWished: false,
        reviews: 87
    },
    {
        id: 6,
        name: '드립 커피 메이커',
        category: '머신',
        categoryType: 'machine',
        icon: '⚙️',
        description: '간편한 드립 커피 제조기',
        price: 120000,
        originalPrice: null,
        discount: 0,
        isNew: false,
        isBest: false,
        isWished: false,
        reviews: 64
    },
    {
        id: 7,
        name: '하리오 V60 드리퍼',
        category: '핸드드립',
        categoryType: 'handdrip',
        icon: '🫖',
        description: '세계적으로 유명한 원추형 드리퍼',
        price: 25000,
        originalPrice: null,
        discount: 0,
        isNew: false,
        isBest: true,
        isWished: true,
        reviews: 312
    },
    {
        id: 8,
        name: '커피 드립 포트',
        category: '핸드드립',
        categoryType: 'handdrip',
        icon: '🫖',
        description: '정밀한 물 조절이 가능한 포트',
        price: 45000,
        originalPrice: 50000,
        discount: 10,
        isNew: true,
        isBest: false,
        isWished: false,
        reviews: 78
    },
    {
        id: 9,
        name: '세라믹 커피 컵 세트',
        category: '액세서리',
        categoryType: 'accessory',
        icon: '🎁',
        description: '고급 세라믹 컵 4개 세트',
        price: 35000,
        originalPrice: null,
        discount: 0,
        isNew: false,
        isBest: false,
        isWished: false,
        reviews: 145
    },
    {
        id: 10,
        name: '전동 커피 그라인더',
        category: '액세서리',
        categoryType: 'accessory',
        icon: '🎁',
        description: '15단계 분쇄 조절 가능',
        price: 85000,
        originalPrice: 95000,
        discount: 10,
        isNew: true,
        isBest: true,
        isWished: false,
        reviews: 92
    }
])

const pageTitle = computed(() => {
    const type = route.query.type as string
    const titles: Record<string, string> = {
        'new': '신상품',
        'best': '베스트 상품',
        'low': '알뜰쇼핑',
        'special': '특가/혜택'
    }
    return titles[type] || '전체 상품'
})

const pageSubtitle = computed(() => {
    const type = route.query.type as string
    const subtitles: Record<string, string> = {
        'new': '최신 출시된 상품들을 만나보세요',
        'best': '가장 인기있는 상품들을 모았습니다',
        'low': '합리적인 가격의 상품들',
        'special': '특별한 할인 혜택을 놓치지 마세요'
    }
    return subtitles[type] || '다양한 커피 상품을 둘러보세요'
})

const filteredProducts = computed(() => {
    let result = products.value

    // 카테고리 필터
    if (currentFilter.value !== 'all') {
        result = result.filter(p => p.categoryType === currentFilter.value)
    }

    // 정렬
    switch (sortBy.value) {
        case 'newest':
            result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
            break
        case 'price-low':
            result = [...result].sort((a, b) => a.price - b.price)
            break
        case 'price-high':
            result = [...result].sort((a, b) => b.price - a.price)
            break
        default: // popular
            result = [...result].sort((a, b) => b.reviews - a.reviews)
    }

    return result
})

const totalPages = computed(() => {
    return Math.ceil(filteredProducts.value.length / itemsPerPage)
})

const formatPrice = (price: number) => {
    return price.toLocaleString()
}

const addToCart = (product: any) => {
    console.log('장바구니에 추가:', product)
    // TODO: 장바구니 기능 구현
}

const toggleWishlist = (product: any) => {
    product.isWished = !product.isWished
    console.log('위시리스트 토글:', product)
}

const viewProduct = (product: any) => {
    router.push({ name: 'productDetail', params: { id: product.id } })
}

onMounted(() => {
    // 라우트 쿼리에 따라 초기 필터 설정 가능
    console.log('Products page mounted, query:', route.query)
})
</script>

<style scoped lang="scss">
.products-page {
    min-height: 100vh;
    background: #f9fafb;
    padding: 2rem 0;
}

.container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
}

/* 페이지 헤더 */
.page-header {
    text-align: center;
    margin-bottom: 3rem;
}

.page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #917056;
    margin: 0 0 0.5rem 0;
}

.page-subtitle {
    font-size: 1.125rem;
    color: #6b7280;
    margin: 0;
}

/* 필터 섹션 */
.filter-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    flex-wrap: wrap;
}

.filter-left {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.filter-btn {
    padding: 0.5rem 1rem;
    border: 2px solid #e5e7eb;
    background: white;
    border-radius: 2rem;
    cursor: pointer;
    transition: all 0.2s;
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 500;

    &:hover {
        border-color: var(--color-primary-700);
        color: var(--color-primary-700);
    }

    &.active {
        background: var(--color-primary);
        color: #ffffff;
        border-color: var(--color-primary);
    }
}

.filter-right {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.sort-select {
    padding: 0.5rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.5rem;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.95rem;
    background: white;

    &:focus {
        outline: none;
        border-color: var(--color-primary-700);
    }
}

.view-toggle {
    padding: 0.5rem 0.75rem;
    border: 2px solid #e5e7eb;
    background: white;
    border-radius: 0.5rem;
    cursor: pointer;
    font-size: 1.25rem;
    transition: all 0.2s;

    &:hover {
        border-color: var(--color-primary-700);
    }
}

/* 상품 컨테이너 */
.products-container {
    display: grid;
    gap: 2rem;
    margin-bottom: 3rem;

    &.view-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    }

    &.view-list {
        grid-template-columns: 1fr;

        .product-card {
            display: flex;
            flex-direction: row;

            .product-image {
                width: 250px;
                height: 250px;
            }

            .product-details {
                flex: 1;
            }
        }
    }
}

/* 상품 카드 */
.product-card {
    background: white;
    border-radius: 1rem;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }
}

.product-image {
    position: relative;
    height: 250px;
    background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
    display: flex;
    align-items: center;
    justify-content: center;
}

.product-badges {
    position: absolute;
    top: 1rem;
    left: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.badge {
    padding: 0.25rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    color: white;

    &.badge-new {
        background: #10b981;
    }

    &.badge-best {
        background: #f59e0b;
    }

    &.badge-sale {
        background: #ef4444;
    }
}

.product-icon {
    font-size: 5rem;
}

.wishlist-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: white;
    border: none;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    &:hover {
        transform: scale(1.1);
    }
}

.product-details {
    padding: 1.5rem;
}

.product-category {
    font-size: 0.875rem;
    color: var(--color-primary-700);
    font-weight: 600;
    margin-bottom: 0.5rem;
}

.product-name {
    font-size: 1.125rem;
    font-weight: 600;
    margin: 0 0 0.5rem 0;
    color: #917056;
}

.product-description {
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0 0 1rem 0;
    line-height: 1.5;
}

.product-rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.stars {
    font-size: 0.875rem;
}

.rating-text {
    font-size: 0.875rem;
    color: #6b7280;
}

.product-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.product-price-section {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.original-price {
    font-size: 0.875rem;
    color: #9ca3af;
    text-decoration: line-through;
}

.product-price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--color-primary-700);
}

/* 빈 상태 */
.empty-state {
    text-align: center;
    padding: 5rem 2rem;
}

.empty-icon {
    font-size: 5rem;
    margin-bottom: 1rem;
}

.empty-state h3 {
    font-size: 1.5rem;
    color: #917056;
    margin: 0 0 0.5rem 0;
}

.empty-state p {
    font-size: 1rem;
    color: #6b7280;
    margin: 0;
}

/* 페이지네이션 */
.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding: 2rem 0;
}

.page-info {
    font-weight: 500;
    color: #4b5563;
}

/* 반응형 */
@media (max-width: 968px) {
    .filter-section {
        flex-direction: column;
        align-items: stretch;
    }

    .filter-left,
    .filter-right {
        justify-content: center;
    }

    .products-container.view-list .product-card {
        flex-direction: column;

        .product-image {
            width: 100%;
            height: 250px;
        }
    }
}

@media (max-width: 640px) {
    .page-title {
        font-size: 2rem;
    }

    .products-container {
        grid-template-columns: 1fr !important;
    }
}
</style>