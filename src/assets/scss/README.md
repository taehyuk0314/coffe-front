# SCSS 스타일 가이드

프로젝트의 스타일 시스템을 체계적으로 관리하기 위한 SCSS 파일들입니다.

## 📁 파일 구조

```
scss/
├── variables.scss    # 색상, 타이포그래피, 간격 등 변수
├── mixins.scss       # 재사용 가능한 스타일 믹스인
├── animations.scss   # 애니메이션 정의
└── base.scss         # 공통 컴포넌트 스타일 (BaseButton 등)
```

## 🎨 사용 방법

### 1. Vue 컴포넌트에서 사용

**중요: `vite.config.ts`에서 전역 설정되어 있어 import 불필요!**

```vue
<style scoped lang="scss">
// import 없이 바로 사용 가능!
.my-component {
  // 변수 사용
  background: $primary-gradient;
  padding: $spacing-lg;
  border-radius: $radius-md;
  
  // 믹스인 사용
  @include flex-center;
  @include box-shadow-lg;
}

.my-button {
  @include button-base;
  background: $primary-color;
  
  &:hover {
    background: $primary-dark;
  }
}

// 반응형
.my-section {
  @include tablet {
    padding: $spacing-sm;
  }
  
  @include mobile {
    display: none;
  }
}
</style>
```

### 2. 변수 예시

#### 색상
```scss
$primary-color: #6366f1;
$success-color: #10b981;
$danger-color: #ef4444;
$gray-500: #6b7280;
```

#### 그라디언트
```scss
$primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
$success-gradient: linear-gradient(135deg, #10b981 0%, #059669 100%);
```

#### 간격
```scss
$spacing-sm: 0.5rem;    // 8px
$spacing-md: 1rem;      // 16px
$spacing-lg: 1.5rem;    // 24px
$spacing-xl: 2rem;      // 32px
```

#### 타이포그래피
```scss
$font-size-sm: 0.875rem;
$font-size-base: 1rem;
$font-size-lg: 1.125rem;
$font-weight-medium: 500;
$font-weight-bold: 700;
```

### 3. 믹스인 예시

#### Flexbox
```scss
.container {
  @include flex-center;        // 중앙 정렬
  @include flex-between;        // 양쪽 정렬
  @include flex-column-center;  // 세로 중앙 정렬
}
```

#### 반응형
```scss
.responsive-box {
  width: 100%;
  
  @include tablet {
    width: 80%;
  }
  
  @include mobile {
    width: 100%;
  }
}
```

#### 텍스트
```scss
.title {
  @include text-ellipsis;           // 한 줄 말줄임
  @include text-clamp(3);            // 3줄 말줄임
  @include text-gradient($primary-gradient);  // 그라디언트 텍스트
}
```

#### 카드
```scss
.product-card {
  @include card;
  @include card-hover;  // 호버 시 들어올리기 효과
}
```

#### 버튼
```scss
.custom-button {
  @include button-base;
  background: $primary-color;
  
  &:hover {
    @include hover-lift;  // 호버 시 들어올리기
  }
}
```

#### 입력 필드
```scss
.custom-input {
  @include input-base;
}
```

#### 그림자
```scss
.card {
  @include box-shadow-md;
}

.modal {
  @include box-shadow-xl;
}
```

#### 위치
```scss
.centered-modal {
  @include absolute-center;  // 화면 중앙
}

.overlay {
  @include fixed-full;  // 전체 화면 오버레이
}
```

#### 그리드
```scss
.product-grid {
  @include grid-auto(280px, 2rem);  // 최소 280px, 간격 2rem
}

.three-columns {
  @include grid-columns(3, 1rem);  // 3열, 간격 1rem
}
```

### 4. 애니메이션 사용

```vue
<template>
  <div class="animate-fade-in">페이드 인</div>
  <div class="animate-slide-up">슬라이드 업</div>
  <div class="animate-bounce">바운스</div>
</template>

<style scoped lang="scss">
// 또는 직접 애니메이션 적용
.custom-animation {
  @include fade-in(0.5s);
}

.loading-spinner {
  animation: spin 1s linear infinite;
}
</style>
```

## 💡 Best Practices

### ✅ 권장사항

1. **변수 사용**: 하드코딩된 값 대신 변수 사용
```scss
// ❌ 나쁜 예
.box {
  color: #6366f1;
  padding: 16px;
}

// ✅ 좋은 예
.box {
  color: $primary-color;
  padding: $spacing-md;
}
```

2. **믹스인 활용**: 반복되는 스타일은 믹스인 사용
```scss
// ❌ 나쁜 예
.box1 {
  display: flex;
  align-items: center;
  justify-content: center;
}

.box2 {
  display: flex;
  align-items: center;
  justify-content: center;
}

// ✅ 좋은 예
.box1, .box2 {
  @include flex-center;
}
```

3. **반응형**: 미디어 쿼리 믹스인 사용
```scss
// ❌ 나쁜 예
@media (max-width: 640px) {
  .box { padding: 8px; }
}

// ✅ 좋은 예
.box {
  @include mobile {
    padding: $spacing-sm;
  }
}
```

### ❌ 피해야 할 것

1. 하드코딩된 색상 값
2. 매직 넘버 (의미 없는 숫자)
3. 중복된 스타일 코드
4. 인라인 미디어 쿼리

## 🔧 커스터마이징

프로젝트에 맞게 `variables.scss`의 값들을 수정하세요:

```scss
// 브랜드 색상 변경
$primary-color: #your-color;
$primary-gradient: linear-gradient(135deg, #color1 0%, #color2 100%);

// 간격 시스템 조정
$spacing-md: 1.25rem;  // 기본 간격 변경

// 폰트 크기 조정
$font-size-base: 1.125rem;  // 기본 폰트 크기 증가
```

## ⚙️ 전역 설정

`vite.config.ts`에 다음과 같이 설정되어 있습니다:

```typescript
css: {
  preprocessorOptions: {
    scss: {
      additionalData: `
        @import "@/assets/scss/variables";
        @import "@/assets/scss/mixins";
      `
    }
  }
}
```

이 설정 덕분에 모든 Vue 컴포넌트에서 **import 없이** 변수와 믹스인을 사용할 수 있습니다!

## 📚 참고

- [Sass 공식 문서](https://sass-lang.com/)
- [Vue Style Guide](https://vuejs.org/style-guide/)
- [BEM 방법론](http://getbem.com/)
- [Vite CSS 설정](https://vitejs.dev/config/shared-options.html#css-preprocessoroptions)

