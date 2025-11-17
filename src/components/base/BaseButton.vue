<template>
  <button
    :class="[
      'base-button',
      `base-button--${variant}`,
      `base-button--${size}`,
      {
        'base-button--disabled': disabled,
        'base-button--loading': loading,
        'base-button--block': block,
        'base-button--outlined': outlined
      }
    ]"
    :disabled="disabled || loading"
    :type="type"
    @click="handleClick"
  >
    <span v-if="loading" class="base-button__spinner"></span>
    <span v-if="icon && iconPosition === 'left'" class="base-button__icon base-button__icon--left">
      <slot name="icon">{{ icon }}</slot>
    </span>
    <span v-if="$slots.default || label" class="base-button__content">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="icon && iconPosition === 'right'" class="base-button__icon base-button__icon--right">
      <slot name="icon">{{ icon }}</slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'text' | 'light-brown'
  size?: 'small' | 'medium' | 'large'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  outlined?: boolean
  icon?: string
  iconPosition?: 'left' | 'right'
  label?: string
}

const props = withDefaults(defineProps<BaseButtonProps>(), {
  variant: 'primary',
  size: 'medium',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
  outlined: false,
  iconPosition: 'left'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>
