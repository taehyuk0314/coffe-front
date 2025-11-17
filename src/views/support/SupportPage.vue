<template>
  <div class="support">
    <div class="support-hero">
      <div class="support-hero__content">
        <span class="support-hero__badge">무엇을 도와드릴까요?</span>
        <h1 class="support-hero__title">Coffee Shop 고객센터</h1>
        <p class="support-hero__subtitle">
          주문, 결제, 멤버십 등 서비스 이용에 필요한 모든 도움을 한 곳에서 확인하세요.
          궁금한 점을 남겨주시면 신속하게 도와드릴게요.
        </p>
        <div class="support-hero__actions">
          <BaseButton size="large" variant="primary" @click="scrollToContact">
            상담 연결하기
          </BaseButton>
          <BaseButton size="large" variant="light-brown" outlined @click="router.push({ name: 'mypage' })">
            마이페이지 바로가기
          </BaseButton>
        </div>
        <div class="support-hero__stats">
          <div class="stat-card" v-for="stat in stats" :key="stat.label">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
      <div class="support-hero__illustration">
        <div class="illustration-panel">
          <div class="panel-line" v-for="line in illustrationLines" :key="line">
            <span class="dot"></span>
            <span class="line-text">{{ line }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="support-container">
      <section class="support-search">
        <h2 class="section-heading">무엇을 찾고 계신가요?</h2>
        <p class="section-subtitle">키워드나 카테고리로 원하는 도움말을 찾아보세요.</p>
        <div class="support-search__box">
          <span class="search-icon">🔍</span>
          <input
            v-model="state.searchQuery"
            type="text"
            placeholder="주문 취소는 어떻게 하나요?"
            @keyup.enter="focusFaqList"
          />
          <BaseButton variant="primary" @click="focusFaqList">
            검색
          </BaseButton>
        </div>
        <div class="category-chips">
          <button
            v-for="chip in categoryChips"
            :key="chip.value"
            class="category-chip"
            :class="{ active: state.selectedCategory === chip.value }"
            @click="state.selectedCategory = chip.value"
          >
            <span class="chip-icon">{{ chip.icon }}</span>
            <span>{{ chip.label }}</span>
          </button>
        </div>
      </section>

      <section class="support-categories">
        <div class="category-grid">
          <div
            class="category-card"
            v-for="category in supportCategories"
            :key="category.value"
            @click="state.selectedCategory = category.value"
          >
            <div class="category-card__icon">{{ category.icon }}</div>
            <h3 class="category-card__title">{{ category.title }}</h3>
            <p class="category-card__desc">{{ category.description }}</p>
            <ul class="category-card__list">
              <li v-for="item in category.popular" :key="item">
                {{ item }}
              </li>
            </ul>
            <BaseButton variant="text">
              자세히 보기
            </BaseButton>
          </div>
        </div>
      </section>

      <div class="support-main-grid">
        <section class="faq-section" ref="faqListRef">
          <div class="section-header">
            <h2 class="section-heading">자주 묻는 질문</h2>
            <span class="section-count">총 {{ filteredFaqs.length }}건</span>
          </div>
          <p class="section-subtitle">
            선택한 카테고리와 검색어에 맞는 질문을 확인하세요.
          </p>
          <div class="faq-list">
            <div
              class="faq-item"
              v-for="faq in filteredFaqs"
              :key="faq.id"
            >
              <button class="faq-question" @click="toggleFaq(faq.id)">
                <div class="faq-question__left">
                  <span class="faq-question__icon">{{ faq.icon }}</span>
                  <span class="faq-question__text">{{ faq.question }}</span>
                </div>
                <span class="faq-question__arrow" :class="{ open: isFaqOpen(faq.id) }">⌄</span>
              </button>
              <transition name="faq">
                <div v-if="isFaqOpen(faq.id)" class="faq-answer">
                  <p v-for="(paragraph, idx) in faq.answer" :key="idx">{{ paragraph }}</p>
                  <ul v-if="faq.tips && faq.tips.length" class="faq-tips">
                    <li v-for="tip in faq.tips" :key="tip">
                      {{ tip }}
                    </li>
                  </ul>
                  <div v-if="faq.tags && faq.tags.length" class="faq-tags">
                    <span v-for="tag in faq.tags" :key="tag" class="faq-tag">#{{ tag }}</span>
                  </div>
                </div>
              </transition>
            </div>
            <div v-if="!filteredFaqs.length" class="faq-empty">
              <div class="faq-empty__icon">🤔</div>
              <p class="faq-empty__text">검색 조건에 맞는 질문이 없습니다. 다른 키워드를 시도해보세요.</p>
            </div>
          </div>
        </section>

        <section class="guide-section">
          <h2 class="section-heading">이용 가이드</h2>
          <p class="section-subtitle">
            서비스 이용에 도움이 되는 안내를 확인하세요.
          </p>
          <div class="guide-list">
            <div class="guide-card" v-for="guide in guides" :key="guide.title">
              <div class="guide-card__icon">{{ guide.icon }}</div>
              <h3 class="guide-card__title">{{ guide.title }}</h3>
              <p class="guide-card__desc">{{ guide.description }}</p>
              <BaseButton variant="text" @click="selectGuide(guide)">
                {{ guide.cta }}
              </BaseButton>
            </div>
          </div>

          <div class="notice-board">
            <h3 class="notice-title">공지사항</h3>
            <ul class="notice-list">
              <li v-for="notice in notices" :key="notice.id" class="notice-item">
                <div class="notice-info">
                  <span class="notice-badge" :class="`type-${notice.type}`">{{ notice.typeLabel }}</span>
                  <span class="notice-text">{{ notice.title }}</span>
                </div>
                <span class="notice-date">{{ notice.date }}</span>
              </li>
            </ul>
          </div>

          <div class="support-timeline">
            <h3 class="timeline-title">도움 요청 절차</h3>
            <div class="timeline-steps">
              <div class="timeline-step" v-for="(step, index) in timeline" :key="step.title">
                <div class="timeline-step__index">{{ index + 1 }}</div>
                <div class="timeline-step__content">
                  <h4>{{ step.title }}</h4>
                  <p>{{ step.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section class="contact-section" ref="contactSection">
        <h2 class="section-heading">다양한 상담 채널</h2>
        <p class="section-subtitle">
          고객님의 상황에 맞는 상담 방법을 선택하세요.
        </p>
        <div class="contact-grid">
          <div class="contact-card" v-for="method in contactMethods" :key="method.title">
            <div class="contact-card__icon">{{ method.icon }}</div>
            <h3 class="contact-card__title">{{ method.title }}</h3>
            <p class="contact-card__desc">{{ method.description }}</p>
            <div class="contact-card__meta">
              <span>{{ method.hours }}</span>
              <span>{{ method.note }}</span>
            </div>
            <BaseButton
              :variant="method.variant"
              outlined
              block
              @click="navigateContact(method.link)"
            >
              {{ method.buttonLabel }}
            </BaseButton>
          </div>
        </div>
      </section>

      <section class="ticket-section">
        <div class="ticket-card">
          <div class="ticket-card__info">
            <h2 class="section-heading">문의 접수</h2>
            <p class="section-subtitle">
              자세한 내용을 남겨주시면 담당자가 빠르게 답변드릴게요.
            </p>
            <ul class="ticket-tips">
              <li v-for="tip in ticketTips" :key="tip">{{ tip }}</li>
            </ul>
            <div class="service-hours">
              <div class="service-hours__item">
                <span class="service-hours__label">평일</span>
                <span class="service-hours__value">{{ serviceHours.weekday }}</span>
              </div>
              <div class="service-hours__item">
                <span class="service-hours__label">주말 및 공휴일</span>
                <span class="service-hours__value">{{ serviceHours.weekend }}</span>
              </div>
            </div>
          </div>
          <form class="ticket-form" @submit.prevent="handleSubmit">
            <div v-if="formState.success" class="ticket-success">
              요청이 접수되었습니다. 빠른 시일 내에 연락드릴게요!
            </div>
            <div class="form-group">
              <label for="support-category">문의 유형</label>
              <select
                id="support-category"
                v-model="formState.category"
                :class="{ error: formState.errors.category }"
              >
                <option value="" disabled>선택해주세요</option>
                <option
                  v-for="opt in categoryChipsForSelect"
                  :key="opt.value"
                  :value="opt.value"
                >
                  {{ opt.label }}
                </option>
              </select>
              <span v-if="formState.errors.category" class="error-text">{{ formState.errors.category }}</span>
            </div>

            <div class="form-group">
              <label for="support-subject">제목</label>
              <input
                id="support-subject"
                type="text"
                v-model="formState.subject"
                :class="{ error: formState.errors.subject }"
                placeholder="문의 제목을 입력해주세요"
              />
              <span v-if="formState.errors.subject" class="error-text">{{ formState.errors.subject }}</span>
            </div>

            <div class="form-group">
              <label for="support-email">답변 받으실 이메일</label>
              <input
                id="support-email"
                type="email"
                v-model="formState.email"
                :class="{ error: formState.errors.email }"
                placeholder="you@email.com"
              />
              <span v-if="formState.errors.email" class="error-text">{{ formState.errors.email }}</span>
            </div>

            <div class="form-group">
              <label for="support-message">문의 내용</label>
              <textarea
                id="support-message"
                v-model="formState.message"
                :class="{ error: formState.errors.message }"
                rows="5"
                placeholder="상세 내용을 입력해주세요"
              ></textarea>
              <span v-if="formState.errors.message" class="error-text">{{ formState.errors.message }}</span>
            </div>

            <label class="agree-checkbox">
              <input type="checkbox" v-model="formState.agree" />
              <span>개인정보 수집 및 이용에 동의합니다.</span>
            </label>
            <span v-if="formState.errors.agree" class="error-text">{{ formState.errors.agree }}</span>

            <BaseButton type="submit" variant="primary" size="large" :loading="formState.isSubmitting" block>
              문의 접수하기
            </BaseButton>
          </form>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

type CategoryValue = 'all' | 'order' | 'payment' | 'member' | 'service' | 'product'

interface Faq {
  id: number
  icon: string
  category: Exclude<CategoryValue, 'all'>
  question: string
  answer: string[]
  tips?: string[]
  tags?: string[]
}

interface Guide {
  title: string
  description: string
  icon: string
  cta: string
  category?: Exclude<CategoryValue, 'all'>
}

interface Notice {
  id: number
  title: string
  date: string
  type: 'info' | 'update' | 'alert'
  typeLabel: string
}

interface ContactMethod {
  title: string
  description: string
  icon: string
  hours: string
  note: string
  buttonLabel: string
  link: string
  variant: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'text'
}

const router = useRouter()

const stats = [
  { label: '평균 응답 시간', value: '3분 이내' },
  { label: '고객 만족도', value: '98%' },
  { label: '실시간 상담 가능', value: '평일 09~21시' }
]

const illustrationLines = [
  '실시간 상담 연결',
  '주문 상태 확인',
  '전문 바리스타 상담'
]

const categoryChips: Array<{ value: CategoryValue; label: string; icon: string }> = [
  { value: 'all', label: '전체', icon: '✨' },
  { value: 'order', label: '주문/배송', icon: '📦' },
  { value: 'payment', label: '결제/환불', icon: '💳' },
  { value: 'member', label: '멤버십/포인트', icon: '🎁' },
  { value: 'service', label: '서비스 이용', icon: '🛠️' },
  { value: 'product', label: '상품/원두', icon: '☕' }
]

const categoryChipsForSelect = computed(() => categoryChips.filter((chip) => chip.value !== 'all'))

const supportCategories = [
  {
    value: 'order' as const,
    icon: '🚚',
    title: '주문 & 배송',
    description: '주문 조회, 배송 일정, 수령 관련 도움말을 확인하세요.',
    popular: ['배송 일정과 조회 방법', '부분 배송은 가능한가요?', '해외 배송은 지원하나요?']
  },
  {
    value: 'payment' as const,
    icon: '💳',
    title: '결제 & 환불',
    description: '결제 수단, 환불 신청 절차를 안내해드립니다.',
    popular: ['결제가 실패했어요', '환불 처리 기간은 얼마나 걸리나요?', '현금 영수증 발급 방법']
  },
  {
    value: 'member' as const,
    icon: '⭐',
    title: '멤버십 & 포인트',
    description: '등급 혜택과 포인트 적립/사용 방법을 안내합니다.',
    popular: ['포인트는 언제 적립되나요?', 'VIP 등급 유지 조건은?', '쿠폰 사용이 안돼요']
  },
  {
    value: 'product' as const,
    icon: '☕',
    title: '상품 & 추천',
    description: '취향에 맞는 원두 추천과 보관 방법을 알려드립니다.',
    popular: ['원두 보관은 어떻게 하나요?', '디카페인 원두가 있나요?', '추출 방법별 추천 원두']
  }
]

const faqs: Faq[] = [
  {
    id: 1,
    icon: '🚚',
    category: 'order',
    question: '주문한 상품은 언제 배송되나요?',
    answer: [
      '결제 완료 후 평균 1~2일 이내에 출고되며, 배송 지역에 따라 2~4일 내 수령 가능합니다.',
      '주문 상세 페이지에서 실시간 배송 상태를 확인하실 수 있습니다.'
    ],
    tips: ['주문 마감 시간: 평일 오후 3시', '일부 산간 지역은 배송이 지연될 수 있습니다.'],
    tags: ['배송', '주문 확인']
  },
  {
    id: 2,
    icon: '💳',
    category: 'payment',
    question: '결제가 실패했어요. 어떻게 해야 하나요?',
    answer: [
      '먼저 카드 정보와 한도, 공인인증서 유효기간을 확인해주세요.',
      '카드사 혹은 결제사 일시적 장애일 수 있으니 잠시 후 다시 시도해주세요.'
    ],
    tips: ['여러 번 실패 시 다른 결제 수단을 사용해보세요.', '지속적으로 문제 발생 시 고객센터로 문의해주세요.'],
    tags: ['결제 오류', '카드 결제']
  },
  {
    id: 3,
    icon: '↩️',
    category: 'order',
    question: '출고 전 주문을 취소하고 싶어요.',
    answer: [
      '마이페이지 > 주문내역에서 배송 준비중 상태라면 즉시 취소가 가능합니다.',
      '이미 출고된 경우에는 수령 후 반품 절차를 이용해주세요.'
    ],
    tags: ['주문 취소', '반품'],
    tips: ['배송 준비중 이후에는 취소가 제한됩니다.']
  },
  {
    id: 4,
    icon: '🎁',
    category: 'member',
    question: '포인트 적립은 언제 확인할 수 있나요?',
    answer: [
      '구매 확정 처리 후 익일 오전에 포인트가 적립됩니다.',
      '후기 작성 시 추가 포인트가 지급되며, 지급까지 최대 24시간이 소요됩니다.'
    ],
    tags: ['포인트', '멤버십'],
    tips: ['포인트 유효기간은 적립일 기준 12개월입니다.']
  },
  {
    id: 5,
    icon: '🛠️',
    category: 'service',
    question: '실시간 상담은 언제 가능한가요?',
    answer: [
      '실시간 채팅 상담은 평일 오전 9시부터 오후 9시까지 이용 가능합니다.',
      '이외 시간에는 문의 접수 양식을 통해 남겨주시면 빠르게 답변드릴게요.'
    ],
    tags: ['상담', '운영시간']
  },
  {
    id: 6,
    icon: '☕',
    category: 'product',
    question: '원두는 어떻게 보관하는 것이 좋나요?',
    answer: [
      '공기에 닿지 않도록 밀폐 용기에 담아 직사광선을 피해 서늘한 곳에 보관해주세요.',
      '개봉 후 2주 이내 드시는 것이 가장 좋으며, 냉동 보관 시에는 사용 분량만큼 나눠 보관하세요.'
    ],
    tags: ['원두 보관', '커피 팁']
  }
]

const guides: Guide[] = [
  {
    title: '배송 단계 살펴보기',
    description: '주문부터 수령까지 단계별로 진행 현황을 안내해드립니다.',
    icon: '📦',
    cta: '배송 가이드 보기',
    category: 'order'
  },
  {
    title: '환불/반품 절차 안내',
    description: '교환과 환불 신청 방법, 준비 서류를 확인하세요.',
    icon: '💸',
    cta: '환불 안내 보기',
    category: 'payment'
  },
  {
    title: '포인트 200% 활용법',
    description: '등급별 혜택과 다양한 적립 방법을 확인해보세요.',
    icon: '🎯',
    cta: '포인트 안내 보기',
    category: 'member'
  },
  {
    title: '취향별 원두 추천',
    description: '취향 설문을 통해 최적의 원두를 추천해드립니다.',
    icon: '☕',
    cta: '원두 추천 받기',
    category: 'product'
  }
]

const notices: Notice[] = [
  {
    id: 1,
    title: '설 연휴 배송 일정 안내',
    date: '2024.01.05',
    type: 'info',
    typeLabel: '공지'
  },
  {
    id: 2,
    title: '멤버십 혜택 개편 예정 안내',
    date: '2023.12.28',
    type: 'update',
    typeLabel: '업데이트'
  },
  {
    id: 3,
    title: '사칭 메일 주의 안내',
    date: '2023.12.15',
    type: 'alert',
    typeLabel: '주의'
  }
]

const timeline = [
  {
    title: '문의 접수',
    description: '문의 양식 또는 채널을 통해 내용을 전달해주세요.'
  },
  {
    title: '전문 상담 배정',
    description: '유형에 따라 전문 상담원이 배정되어 답변을 준비합니다.'
  },
  {
    title: '결과 안내',
    description: '등록된 연락처로 상담 결과와 진행 현황을 알려드립니다.'
  }
]

const contactMethods: ContactMethod[] = [
  {
    title: '전화 상담',
    description: '가장 빠르게 상담원을 만날 수 있는 채널입니다.',
    icon: '📞',
    hours: '평일 09:00 ~ 18:00',
    note: '점심시간 12:30 ~ 13:30',
    buttonLabel: '전화 연결하기',
    link: 'tel:02-1234-5678',
    variant: 'primary'
  },
  {
    title: '실시간 채팅',
    description: '텍스트 상담으로 상세한 안내를 받아보세요.',
    icon: '💬',
    hours: '평일 09:00 ~ 21:00',
    note: '주말 11:00 ~ 17:00 운영',
    buttonLabel: '채팅 시작하기',
    link: 'https://coffee-support.chat',
    variant: 'info'
  },
  {
    title: '이메일 문의',
    description: '사진이나 파일이 필요한 문의에 추천드립니다.',
    icon: '✉️',
    hours: '24시간 접수 가능',
    note: '영업일 기준 24시간 내 답변',
    buttonLabel: '메일 보내기',
    link: 'mailto:support@coffee-shop.com',
    variant: 'secondary'
  }
]

const ticketTips = [
  '주문번호 또는 결제 수단을 함께 남겨주세요.',
  '파일이 필요한 경우 이메일 문의를 이용해주세요.',
  '상담이 완료되면 만족도 조사를 통해 혜택을 드립니다.'
]

const serviceHours = {
  weekday: '09:00 ~ 18:00 (점심시간 12:30 ~ 13:30)',
  weekend: '토/일 및 공휴일 휴무'
}

const state = reactive({
  searchQuery: '',
  selectedCategory: 'all' as CategoryValue
})

const expandedFaqs = ref<number[]>([])
const faqListRef = ref<HTMLElement | null>(null)
const contactSection = ref<HTMLElement | null>(null)

const formState = reactive({
  category: '',
  subject: '',
  email: '',
  message: '',
  agree: false,
  isSubmitting: false,
  success: false,
  errors: {
    category: '',
    subject: '',
    email: '',
    message: '',
    agree: ''
  }
})

const filteredFaqs = computed(() => {
  const query = state.searchQuery.trim().toLowerCase()

  return faqs.filter((faq) => {
    const matchCategory = state.selectedCategory === 'all' || faq.category === state.selectedCategory
    const matchQuery =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.some((paragraph) => paragraph.toLowerCase().includes(query)) ||
      (faq.tags?.some((tag) => tag.toLowerCase().includes(query)) ?? false)

    return matchCategory && matchQuery
  })
})

const isFaqOpen = (id: number) => expandedFaqs.value.includes(id)

const toggleFaq = (id: number) => {
  if (expandedFaqs.value.includes(id)) {
    expandedFaqs.value = expandedFaqs.value.filter((item) => item !== id)
  } else {
    expandedFaqs.value.push(id)
  }
}

const focusFaqList = () => {
  faqListRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const scrollToContact = () => {
  contactSection.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const selectGuide = (guide: Guide) => {
  if (guide.category) {
    state.selectedCategory = guide.category
    focusFaqList()
  }
}

const navigateContact = (link: string) => {
  if (!link || typeof window === 'undefined') {
    return
  }

  if (link.startsWith('tel:') || link.startsWith('mailto:')) {
    window.location.href = link
    return
  }

  window.open(link, '_blank')
}

const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const clearErrors = () => {
  formState.errors.category = ''
  formState.errors.subject = ''
  formState.errors.email = ''
  formState.errors.message = ''
  formState.errors.agree = ''
}

const resetForm = () => {
  formState.category = ''
  formState.subject = ''
  formState.email = ''
  formState.message = ''
  formState.agree = false
}

const handleSubmit = async () => {
  clearErrors()

  if (!formState.category) {
    formState.errors.category = '문의 유형을 선택해주세요.'
  }
  if (!formState.subject) {
    formState.errors.subject = '제목을 입력해주세요.'
  }
  if (!formState.email) {
    formState.errors.email = '이메일을 입력해주세요.'
  } else if (!validateEmail(formState.email)) {
    formState.errors.email = '올바른 이메일 형식이 아닙니다.'
  }
  if (!formState.message) {
    formState.errors.message = '문의 내용을 입력해주세요.'
  }
  if (!formState.agree) {
    formState.errors.agree = '개인정보 이용에 동의해주세요.'
  }

  const hasError = Object.values(formState.errors).some((error) => !!error)
  if (hasError) {
    return
  }

  formState.isSubmitting = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    formState.success = true
    resetForm()
    setTimeout(() => {
      formState.success = false
    }, 3000)
  } catch (error) {
    console.error('지원 요청 실패', error)
  } finally {
    formState.isSubmitting = false
  }
}
</script>

<style scoped lang="scss">
.support {
  min-height: calc(100vh - 200px);
  background: #f3f4f6;
  padding-bottom: 4rem;
}

.support-hero {
  position: relative;
  max-width: 1280px;
  margin: 2rem auto 3rem;
  padding: 3rem;
  border-radius: 1.5rem;
  background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
  display: flex;
  gap: 2rem;
  overflow: hidden;
  color: white;
}

.support-hero__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.support-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
}

.support-hero__title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
}

.support-hero__subtitle {
  font-size: 1.05rem;
  line-height: 1.7;
  margin: 0;
  opacity: 0.92;
}

.support-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.support-hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.stat-card {
  padding: 1.25rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
}

.stat-label {
  font-size: 0.95rem;
  opacity: 0.85;
}

.support-hero__illustration {
  position: relative;
  flex: 0 0 280px;
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.illustration-panel {
  width: 200px;
  padding: 1.5rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.18);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.panel-line {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
}

.panel-line .dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
}

.illustration-bubble {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(6px);
  font-size: 1.5rem;
}

.bubble-1 {
  top: 20px;
  right: 30px;
}

.bubble-2 {
  bottom: 30px;
  left: 40px;
}

.bubble-3 {
  top: 40%;
  right: -20px;
}

.support-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.section-heading {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0;
  color: #917056;
}

.section-subtitle {
  margin: 0.5rem 0 1.5rem;
  color: #6b7280;
  font-size: 1rem;
}

.support-search {
  background: white;
  padding: 2rem;
  border-radius: 1.25rem;
  box-shadow: 0 20px 40px -24px rgba(79, 70, 229, 0.45);
}

.support-search__box {
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f3f4f6;
  padding: 0.75rem 1rem;
  border-radius: 999px;
}

.support-search__box input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  color: #1f2937;

  &:focus {
    outline: none;
  }
}

.search-icon {
  font-size: 1.25rem;
}

.category-chips {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.category-chip {
  border: none;
  padding: 0.625rem 1.25rem;
  border-radius: 999px;
  background: #f3f4f6;
  color: #4b5563;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &:hover {
    background: #e5e7eb;
  }

  &.active {
    background: #6366f1;
    color: #fff;
    box-shadow: 0 10px 25px -12px rgba(99, 102, 241, 0.6);
  }
}

.chip-icon {
  font-size: 1.2rem;
}

.support-categories .category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: white;
  border-radius: 1rem;
  padding: 1.75rem;
  box-shadow: 0 12px 30px -20px rgba(15, 23, 42, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px -25px rgba(79, 70, 229, 0.55);
  }
}

.category-card__icon {
  width: 3rem;
  height: 3rem;
  border-radius: 0.75rem;
  background: var(--color-primary-50);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--color-primary-700);
}

.category-card__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
}

.category-card__desc {
  margin: 0;
  color: #6b7280;
  line-height: 1.6;
}

.category-card__list {
  margin: 0;
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  color: #4b5563;
}

.support-main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  gap: 2rem;
}

.faq-section,
.guide-section,
.contact-section,
.ticket-section {
  background: white;
  padding: 2rem;
  border-radius: 1.25rem;
  box-shadow: 0 25px 45px -30px rgba(15, 23, 42, 0.45);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.section-count {
  font-size: 0.95rem;
  color: #6366f1;
  font-weight: 600;
}

.faq-list {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  overflow: hidden;
  background: #f9fafb;
}

.faq-question {
  width: 100%;
  padding: 1rem 1.25rem;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  cursor: pointer;
}

.faq-question__left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.faq-question__icon {
  font-size: 1.5rem;
}

.faq-question__text {
  font-size: 1.05rem;
  font-weight: 600;
  color: #1f2937;
  text-align: left;
}

.faq-question__arrow {
  font-size: 1.25rem;
  transform: rotate(-90deg);
  transition: transform 0.2s;

  &.open {
    transform: rotate(0deg);
  }
}

.faq-answer {
  padding: 0 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  color: #4b5563;
  line-height: 1.6;
}

.faq-tips {
  margin: 0;
  padding-left: 1.2rem;
  color: #4f46e5;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.faq-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.faq-tag {
  padding: 0.25rem 0.75rem;
  background: #eef2ff;
  color: #4f46e5;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

.faq-empty {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: #6b7280;
}

.faq-empty__icon {
  font-size: 2rem;
}

.guide-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.guide-card {
  background: #f9fafb;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.guide-card__icon {
  font-size: 2rem;
}

.guide-card__title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
}

.guide-card__desc {
  margin: 0;
  color: #6b7280;
  line-height: 1.5;
}

.notice-board {
  margin-top: 2rem;
  background: #f9fafb;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.notice-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  color: #917056;
}

.notice-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.notice-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.notice-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.notice-badge {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.notice-badge.type-info {
  background: #dbeafe;
  color: #2563eb;
}

.notice-badge.type-update {
  background: #ede9fe;
  color: #7c3aed;
}

.notice-badge.type-alert {
  background: #fee2e2;
  color: #dc2626;
}

.notice-text {
  color: #917056;
  font-weight: 500;
}

.notice-date {
  color: #9ca3af;
  font-size: 0.9rem;
}

.support-timeline {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.timeline-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  color: #917056;
}

.timeline-steps {
  display: grid;
  gap: 1rem;
}

.timeline-step {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.timeline-step__index {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.75rem;
  background: #eef2ff;
  color: #4f46e5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.timeline-step__content h4 {
  margin: 0 0 0.35rem;
  color: #1f2937;
}

.timeline-step__content p {
  margin: 0;
  color: #6b7280;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.contact-card {
  border: 1px solid #e5e7eb;
  border-radius: 1.25rem;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #f9fafb;
}

.contact-card__icon {
  font-size: 2rem;
}

.contact-card__title {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: #1f2937;
}

.contact-card__desc {
  margin: 0;
  color: #6b7280;
  line-height: 1.6;
}

.contact-card__meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.95rem;
  color: #4b5563;
}

.ticket-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 2rem;
}

.ticket-card__info {
  background: #917056;
  border-radius: 1.25rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.ticket-tips {
  margin: 0;
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: #4f46e5;
}

.service-hours {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.service-hours__item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
  color: #1f2937;
}

.service-hours__label {
  font-weight: 600;
  color: #4f46e5;
}

.ticket-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.95rem;
  font-weight: 600;
  color: #374151;
}

.form-group input,
.form-group select,
.form-group textarea {
  border: 1.5px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
  }
}

.form-group textarea {
  resize: vertical;
}

.agree-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: #4b5563;
}

.agree-checkbox input {
  width: 1rem;
  height: 1rem;
}

.error-text {
  font-size: 0.8rem;
  color: #ef4444;
}

.ticket-success {
  padding: 1rem;
  border-radius: 0.75rem;
  background: #dcfce7;
  color: #166534;
  font-weight: 600;
  text-align: center;
}

.faq-enter-active,
.faq-leave-active {
  transition: all 0.2s ease;
}

.faq-enter-from,
.faq-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 1100px) {
  .support-hero {
    flex-direction: column;
  }

  .support-hero__illustration {
    flex: 1;
    min-height: 220px;
  }

  .support-main-grid {
    grid-template-columns: 1fr;
  }

  .ticket-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .support-hero {
    padding: 2.5rem 2rem;
  }

  .support-hero__title {
    font-size: 2.1rem;
  }

  .support-search,
  .faq-section,
  .guide-section,
  .contact-section,
  .ticket-section {
    padding: 1.5rem;
  }

  .support-search__box {
    flex-direction: column;
    align-items: stretch;
    border-radius: 1rem;
  }

  .support-search__box input {
    width: 100%;
  }

  .support-container {
    gap: 2rem;
  }
}

@media (max-width: 540px) {
  .support-hero__actions {
    flex-direction: column;
  }

  .support-hero__stats {
    grid-template-columns: 1fr;
  }

  .category-card {
    padding: 1.25rem;
  }

  .guide-list {
    grid-template-columns: 1fr;
  }

  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>