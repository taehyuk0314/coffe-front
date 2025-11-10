<template>
    <div class="mypage">
        <div class="mypage-container">
            <!-- 프로필 헤더 -->
            <div class="profile-header">
                <div class="profile-banner">
                    <div class="profile-info">
                        <div class="profile-avatar">
                            <img v-if="state.user.avatar" :src="state.user.avatar" alt="프로필 이미지" />
                            <span v-else class="avatar-placeholder">{{ state.user.name.charAt(0) }}</span>
                        </div>
                        <div class="profile-details">
                            <h1 class="profile-name">{{ state.user.name }}</h1>
                            <p class="profile-email">{{ state.user.email }}</p>
                            <div class="profile-badges">
                                <span class="badge badge-vip">{{ state.user.grade }}</span>
                                <span class="badge badge-point">{{ state.user.point.toLocaleString() }}P</span>
                            </div>
                        </div>
                    </div>
                    <button class="edit-profile-btn" @click="router.push({ name: 'profileEdit' })">
                        <span>✏️</span>
                        <span>프로필 수정</span>
                    </button>
                </div>
            </div>

            <!-- 빠른 메뉴 -->
            <div class="quick-menu">
                <div class="quick-menu-item" @click="router.push({ name: 'orders' })">
                    <div class="quick-menu-icon">📦</div>
                    <div class="quick-menu-label">주문내역</div>
                    <div class="quick-menu-count">{{ state.orderCount }}</div>
                </div>
                <div class="quick-menu-item" @click="state.activeTab = 'wishlist'">
                    <div class="quick-menu-icon">❤️</div>
                    <div class="quick-menu-label">찜한상품</div>
                    <div class="quick-menu-count">{{ state.wishlistCount }}</div>
                </div>
                <div class="quick-menu-item" @click="state.activeTab = 'coupons'">
                    <div class="quick-menu-icon">🎟️</div>
                    <div class="quick-menu-label">쿠폰</div>
                    <div class="quick-menu-count">{{ state.couponCount }}</div>
                </div>
                <div class="quick-menu-item" @click="state.activeTab = 'reviews'">
                    <div class="quick-menu-icon">⭐</div>
                    <div class="quick-menu-label">리뷰</div>
                    <div class="quick-menu-count">{{ state.reviewCount }}</div>
                </div>
            </div>

            <!-- 탭 네비게이션 -->
            <div class="tab-navigation">
                <button
                    v-for="tab in tabs"
                    :key="tab.value"
                    class="tab-button"
                    :class="{ active: state.activeTab === tab.value }"
                    @click="state.activeTab = tab.value"
                >
                    <span class="tab-icon">{{ tab.icon }}</span>
                    <span class="tab-label">{{ tab.label }}</span>
                </button>
            </div>

            <!-- 탭 컨텐츠 -->
            <div class="tab-content">
                <!-- 주문 내역 -->
                <div v-if="state.activeTab === 'orders'" class="content-section">
                    <h2 class="section-title">주문 내역</h2>
                    <div class="order-list">
                        <div v-for="order in state.orders" :key="order.id" class="order-card">
                            <div class="order-header">
                                <div class="order-date">{{ order.date }}</div>
                                <div class="order-status" :class="`status-${order.status}`">
                                    {{ getOrderStatusText(order.status) }}
                                </div>
                            </div>
                            <div class="order-items">
                                <div v-for="item in order.items" :key="item.id" class="order-item">
                                    <img :src="item.image" :alt="item.name" class="item-image" />
                                    <div class="item-info">
                                        <div class="item-name">{{ item.name }}</div>
                                        <div class="item-options">{{ item.options }}</div>
                                        <div class="item-quantity">수량: {{ item.quantity }}개</div>
                                    </div>
                                    <div class="item-price">{{ item.price.toLocaleString() }}원</div>
                                </div>
                            </div>
                            <div class="order-footer">
                                <div class="order-total">
                                    총 결제금액: <strong>{{ order.total.toLocaleString() }}원</strong>
                                </div>
                                <div class="order-actions">
                                    <BaseButton
                                        variant="secondary"
                                        size="small"
                                        outlined
                                        @click="router.push({ name: 'orderDetail', params: { id: order.id }, query: { status: order.status } })"
                                    >
                                        주문 상세
                                    </BaseButton>
                                    <BaseButton v-if="order.status === 'delivered'" variant="primary" size="small">
                                        리뷰 작성
                                    </BaseButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 찜한 상품 -->
                <div v-if="state.activeTab === 'wishlist'" class="content-section">
                    <h2 class="section-title">찜한 상품</h2>
                    <div class="product-grid">
                        <div v-for="product in state.wishlist" :key="product.id" class="product-card">
                            <div class="product-image-wrapper">
                                <img :src="product.image" :alt="product.name" class="product-image" />
                                <button class="wishlist-btn active" @click="removeFromWishlist(product.id)">
                                    ❤️
                                </button>
                            </div>
                            <div class="product-info">
                                <h3 class="product-name">{{ product.name }}</h3>
                                <div class="product-rating">
                                    <span class="rating-stars">⭐ {{ product.rating }}</span>
                                    <span class="rating-count">({{ product.reviewCount }})</span>
                                </div>
                                <div class="product-price">
                                    <span v-if="product.discount" class="original-price">
                                        {{ product.originalPrice.toLocaleString() }}원
                                    </span>
                                    <span class="current-price">{{ product.price.toLocaleString() }}원</span>
                                    <span v-if="product.discount" class="discount-badge">
                                        {{ product.discount }}%
                                    </span>
                                </div>
                                <BaseButton variant="primary" size="small" block>장바구니 담기</BaseButton>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 쿠폰 -->
                <div v-if="state.activeTab === 'coupons'" class="content-section">
                    <h2 class="section-title">내 쿠폰</h2>
                    <div class="coupon-list">
                        <div v-for="coupon in state.coupons" :key="coupon.id" class="coupon-card">
                            <div class="coupon-left">
                                <div class="coupon-icon">🎟️</div>
                                <div class="coupon-info">
                                    <h3 class="coupon-name">{{ coupon.name }}</h3>
                                    <p class="coupon-desc">{{ coupon.description }}</p>
                                    <p class="coupon-expire">{{ coupon.expireDate }}까지</p>
                                </div>
                            </div>
                            <div class="coupon-right">
                                <div class="coupon-discount">{{ coupon.discount }}</div>
                                <BaseButton variant="primary" size="small" outlined>사용하기</BaseButton>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 리뷰 -->
                <div v-if="state.activeTab === 'reviews'" class="content-section">
                    <h2 class="section-title">내가 작성한 리뷰</h2>
                    <div class="review-list">
                        <div v-for="review in state.reviews" :key="review.id" class="review-card">
                            <div class="review-header">
                                <div class="review-product">
                                    <img :src="review.productImage" :alt="review.productName" class="review-product-image" />
                                    <div class="review-product-info">
                                        <h4 class="review-product-name">{{ review.productName }}</h4>
                                        <div class="review-rating">
                                            <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= review.rating }">
                                                ⭐
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div class="review-date">{{ review.date }}</div>
                            </div>
                            <div class="review-content">
                                <p>{{ review.content }}</p>
                            </div>
                            <div v-if="review.images && review.images.length > 0" class="review-images">
                                <img v-for="(img, idx) in review.images" :key="idx" :src="img" alt="리뷰 이미지" class="review-image" />
                            </div>
                            <div class="review-footer">
                                <button class="review-action-btn">수정</button>
                                <button class="review-action-btn delete">삭제</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 설정 -->
                <div v-if="state.activeTab === 'settings'" class="content-section">
                    <h2 class="section-title">설정</h2>
                    <div class="settings-list">
                        <div class="settings-group">
                            <h3 class="settings-group-title">계정 설정</h3>
                            <div class="settings-item" @click="state.showEditModal = true">
                                <div class="settings-item-left">
                                    <span class="settings-icon">👤</span>
                                    <span class="settings-label">프로필 수정</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">🔒</span>
                                    <span class="settings-label">비밀번호 변경</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">📍</span>
                                    <span class="settings-label">배송지 관리</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                        </div>

                        <div class="settings-group">
                            <h3 class="settings-group-title">알림 설정</h3>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">🔔</span>
                                    <span class="settings-label">주문 알림</span>
                                </div>
                                <label class="toggle-switch">
                                    <input type="checkbox" v-model="state.notifications.order" />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">📧</span>
                                    <span class="settings-label">이메일 수신</span>
                                </div>
                                <label class="toggle-switch">
                                    <input type="checkbox" v-model="state.notifications.email" />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">💬</span>
                                    <span class="settings-label">SMS 수신</span>
                                </div>
                                <label class="toggle-switch">
                                    <input type="checkbox" v-model="state.notifications.sms" />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                        </div>

                        <div class="settings-group">
                            <h3 class="settings-group-title">기타</h3>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">❓</span>
                                    <span class="settings-label">고객센터</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                            <div class="settings-item">
                                <div class="settings-item-left">
                                    <span class="settings-icon">📄</span>
                                    <span class="settings-label">이용약관</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                            <div class="settings-item danger">
                                <div class="settings-item-left">
                                    <span class="settings-icon">🚪</span>
                                    <span class="settings-label">로그아웃</span>
                                </div>
                                <span class="settings-arrow">›</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()

const state = reactive({
    user: {
        name: '김커피',
        email: 'coffee@example.com',
        avatar: '',
        grade: 'VIP',
        point: 15000
    },
    orderCount: 12,
    wishlistCount: 8,
    couponCount: 5,
    reviewCount: 7,
    activeTab: 'orders',
    showEditModal: false,
    notifications: {
        order: true,
        email: true,
        sms: false
    },
    orders: [
        {
            id: 1,
            date: '2024.11.05',
            status: 'delivered',
            items: [
                {
                    id: 1,
                    name: '콜롬비아 수프리모',
                    options: '원두 / 200g',
                    quantity: 2,
                    price: 15000,
                    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop'
                }
            ],
            total: 30000
        },
        {
            id: 2,
            date: '2024.11.01',
            status: 'shipping',
            items: [
                {
                    id: 2,
                    name: '에티오피아 예가체프',
                    options: '원두 / 500g',
                    quantity: 1,
                    price: 28000,
                    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop'
                },
                {
                    id: 3,
                    name: '케냐 AA',
                    options: '원두 / 200g',
                    quantity: 1,
                    price: 18000,
                    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200&h=200&fit=crop'
                }
            ],
            total: 46000
        }
    ],
    wishlist: [
        {
            id: 1,
            name: '브라질 산토스',
            price: 12000,
            originalPrice: 15000,
            discount: 20,
            rating: 4.8,
            reviewCount: 124,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop'
        },
        {
            id: 2,
            name: '과테말라 안티구아',
            price: 16000,
            originalPrice: 0,
            discount: 0,
            rating: 4.9,
            reviewCount: 89,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=300&fit=crop'
        },
        {
            id: 3,
            name: '코스타리카 따라주',
            price: 18000,
            originalPrice: 22000,
            discount: 18,
            rating: 4.7,
            reviewCount: 156,
            image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&h=300&fit=crop'
        },
        {
            id: 4,
            name: '하와이 코나',
            price: 35000,
            originalPrice: 0,
            discount: 0,
            rating: 5.0,
            reviewCount: 67,
            image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop'
        }
    ],
    coupons: [
        {
            id: 1,
            name: '신규 회원 환영 쿠폰',
            description: '전 상품 10% 할인',
            discount: '10%',
            expireDate: '2024.12.31'
        },
        {
            id: 2,
            name: '생일 축하 쿠폰',
            description: '20,000원 이상 구매시',
            discount: '5,000원',
            expireDate: '2024.11.30'
        },
        {
            id: 3,
            name: 'VIP 등급 쿠폰',
            description: '전 상품 15% 할인',
            discount: '15%',
            expireDate: '2024.12.15'
        }
    ],
    reviews: [
        {
            id: 1,
            productName: '콜롬비아 수프리모',
            productImage: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=80&h=80&fit=crop',
            rating: 5,
            content: '향이 정말 좋고 맛도 부드러워요. 매일 아침 이 커피로 하루를 시작합니다!',
            date: '2024.11.06',
            images: [
                'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=150&h=150&fit=crop',
                'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=150&h=150&fit=crop'
            ]
        },
        {
            id: 2,
            productName: '에티오피아 예가체프',
            productImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=80&h=80&fit=crop',
            rating: 4,
            content: '산미가 적당하고 과일향이 느껴져서 좋아요. 다만 가격이 조금 비싼 것 같아요.',
            date: '2024.11.03',
            images: []
        }
    ]
})

const tabs = [
    { value: 'orders', label: '주문내역', icon: '📦' },
    { value: 'wishlist', label: '찜한상품', icon: '❤️' },
    { value: 'coupons', label: '쿠폰', icon: '🎟️' },
    { value: 'reviews', label: '리뷰', icon: '⭐' },
    { value: 'settings', label: '설정', icon: '⚙️' }
]

const getOrderStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
        pending: '결제 대기',
        paid: '결제 완료',
        preparing: '상품 준비중',
        shipping: '배송중',
        delivered: '배송 완료',
        cancelled: '주문 취소'
    }
    return statusMap[status] || status
}

const removeFromWishlist = (productId: number) => {
    state.wishlist = state.wishlist.filter(item => item.id !== productId)
    state.wishlistCount = state.wishlist.length
}
</script>

<style scoped lang="scss">
.mypage {
    min-height: calc(100vh - 200px);
    background: #f9fafb;
    padding: 2rem 0;
}

.mypage-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
}

/* 프로필 헤더 */
.profile-header {
    margin-bottom: 2rem;
}

.profile-banner {
    background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
    border-radius: 1rem;
    padding: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.profile-info {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.profile-avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}

.avatar-placeholder {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-primary-700);
}

.profile-details {
    color: white;
}

.profile-name {
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 0.5rem 0;
}

.profile-email {
    font-size: 1rem;
    opacity: 0.9;
    margin: 0 0 1rem 0;
}

.profile-badges {
    display: flex;
    gap: 0.5rem;
}

.badge {
    padding: 0.375rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.875rem;
    font-weight: 600;
}

.badge-vip {
    background: rgba(255, 215, 0, 0.9);
    color: #1f2937;
}

.badge-point {
    background: rgba(255, 255, 255, 0.2);
    color: white;
}

.edit-profile-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: white;
    color: #6366f1;
    border: none;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
}

/* 빠른 메뉴 */
.quick-menu {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
}

.quick-menu-item {
    background: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }
}

.quick-menu-icon {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
}

.quick-menu-label {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 0.25rem;
}

.quick-menu-count {
    font-size: 1.5rem;
    font-weight: 700;
    color: #6366f1;
}

/* 탭 네비게이션 */
.tab-navigation {
    display: flex;
    gap: 0.5rem;
    background: white;
    padding: 0.5rem;
    border-radius: 0.75rem;
    margin-bottom: 2rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.tab-button {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.875rem 1rem;
    background: none;
    border: none;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        background: #f3f4f6;
    }

    &.active {
        background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
        color: #ffffff;
    }
}

.tab-icon {
    font-size: 1.25rem;
}

/* 탭 컨텐츠 */
.tab-content {
    background: white;
    border-radius: 0.75rem;
    padding: 2rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.content-section {
    animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.section-title {
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0 0 1.5rem 0;
    color: #1f2937;
}

/* 주문 내역 */
.order-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.order-card {
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    padding: 1.5rem;
    transition: all 0.2s;

    &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
}

.order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #e5e7eb;
}

.order-date {
    font-size: 0.875rem;
    color: #6b7280;
}

.order-status {
    padding: 0.375rem 0.875rem;
    border-radius: 1rem;
    font-size: 0.875rem;
    font-weight: 600;

    &.status-delivered {
        background: #dcfce7;
        color: #16a34a;
    }

    &.status-shipping {
        background: #dbeafe;
        color: #2563eb;
    }

    &.status-preparing {
        background: #fef3c7;
        color: #d97706;
    }
}

.order-items {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1rem;
}

.order-item {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.item-image {
    width: 80px;
    height: 80px;
    border-radius: 0.5rem;
    object-fit: cover;
}

.item-info {
    flex: 1;
}

.item-name {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
}

.item-options {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 0.25rem;
}

.item-quantity {
    font-size: 0.875rem;
    color: #9ca3af;
}

.item-price {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
}

.order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
}

.order-total {
    font-size: 1rem;
    color: #6b7280;

    strong {
        font-size: 1.25rem;
        color: var(--color-primary-700);
    }
}

.order-actions {
    display: flex;
    gap: 0.5rem;
}

/* 찜한 상품 */
.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
}

.product-card {
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    overflow: hidden;
    transition: all 0.2s;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }
}

.product-image-wrapper {
    position: relative;
    padding-top: 100%;
    overflow: hidden;
}

.product-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.wishlist-btn {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: none;
    background: white;
    font-size: 1.25rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    transition: all 0.2s;

    &:hover {
        transform: scale(1.1);
    }

    &.active {
        animation: heartbeat 0.5s ease-in-out;
    }
}

@keyframes heartbeat {
    0%, 100% {
        transform: scale(1);
    }
    25% {
        transform: scale(1.3);
    }
    50% {
        transform: scale(1.1);
    }
}

.product-info {
    padding: 1rem;
}

.product-name {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 0.5rem 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.product-rating {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.875rem;
    margin-bottom: 0.75rem;
}

.rating-stars {
    color: #f59e0b;
}

.rating-count {
    color: #9ca3af;
}

.product-price {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.original-price {
    font-size: 0.875rem;
    color: #9ca3af;
    text-decoration: line-through;
}

.current-price {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1f2937;
}

.discount-badge {
    padding: 0.25rem 0.5rem;
    background: #ef4444;
    color: white;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 0.25rem;
}

/* 쿠폰 */
.coupon-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.coupon-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border: 2px dashed #e5e7eb;
    border-radius: 0.75rem;
    transition: all 0.2s;

    &:hover {
        border-color: #6366f1;
        background: #f9fafb;
    }
}

.coupon-left {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.coupon-icon {
    font-size: 2.5rem;
}

.coupon-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.coupon-name {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
}

.coupon-desc {
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0;
}

.coupon-expire {
    font-size: 0.75rem;
    color: #9ca3af;
    margin: 0;
}

.coupon-right {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
}

.coupon-discount {
    font-size: 1.5rem;
    font-weight: 700;
    color: #6366f1;
}

/* 리뷰 */
.review-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.review-card {
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    padding: 1.5rem;
}

.review-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.review-product {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.review-product-image {
    width: 60px;
    height: 60px;
    border-radius: 0.5rem;
    object-fit: cover;
}

.review-product-name {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 0.5rem 0;
}

.review-rating {
    display: flex;
    gap: 0.125rem;
}

.star {
    font-size: 1rem;
    opacity: 0.3;

    &.filled {
        opacity: 1;
    }
}

.review-date {
    font-size: 0.875rem;
    color: #9ca3af;
}

.review-content {
    margin-bottom: 1rem;
    line-height: 1.6;
    color: #4b5563;
}

.review-images {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.review-image {
    width: 100px;
    height: 100px;
    border-radius: 0.5rem;
    object-fit: cover;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.05);
    }
}

.review-footer {
    display: flex;
    gap: 0.5rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
}

.review-action-btn {
    padding: 0.5rem 1rem;
    background: none;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        background: #f3f4f6;
    }

    &.delete {
        color: #ef4444;
        border-color: #ef4444;

        &:hover {
            background: #fef2f2;
        }
    }
}

/* 설정 */
.settings-list {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.settings-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.settings-group-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 0.75rem 0;
}

.settings-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        background: #f9fafb;
    }

    &.danger {
        color: #ef4444;

        &:hover {
            background: #fef2f2;
        }
    }
}

.settings-item-left {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.settings-icon {
    font-size: 1.5rem;
}

.settings-label {
    font-size: 1rem;
    font-weight: 500;
}

.settings-arrow {
    font-size: 1.5rem;
    color: #9ca3af;
}

/* 토글 스위치 */
.toggle-switch {
    position: relative;
    display: inline-block;
    width: 48px;
    height: 24px;

    input {
        opacity: 0;
        width: 0;
        height: 0;

        &:checked + .toggle-slider {
            background: #6366f1;

            &::before {
                transform: translateX(24px);
            }
        }
    }
}

.toggle-slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #cbd5e1;
    border-radius: 24px;
    transition: 0.3s;

    &::before {
        position: absolute;
        content: '';
        height: 18px;
        width: 18px;
        left: 3px;
        bottom: 3px;
        background: white;
        border-radius: 50%;
        transition: 0.3s;
    }
}

/* 반응형 */
@media (max-width: 968px) {
    .profile-banner {
        flex-direction: column;
        gap: 1.5rem;
        text-align: center;
    }

    .profile-info {
        flex-direction: column;
    }

    .quick-menu {
        grid-template-columns: repeat(2, 1fr);
    }

    .tab-button {
        flex-direction: column;
        gap: 0.25rem;
        padding: 0.75rem 0.5rem;

        .tab-label {
            font-size: 0.75rem;
        }
    }

    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 640px) {
    .mypage {
        padding: 1rem 0;
    }

    .profile-avatar {
        width: 80px;
        height: 80px;
    }

    .profile-name {
        font-size: 1.5rem;
    }

    .quick-menu {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.75rem;
    }

    .quick-menu-item {
        padding: 1rem;
    }

    .quick-menu-icon {
        font-size: 2rem;
    }

    .tab-content {
        padding: 1rem;
    }

    .order-item {
        flex-direction: column;
        align-items: flex-start;
    }

    .item-image {
        width: 100%;
        height: 200px;
    }

    .order-footer {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
    }

    .product-grid {
        grid-template-columns: 1fr;
    }

    .coupon-card {
        flex-direction: column;
        gap: 1rem;
    }
}
</style>