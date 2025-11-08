
<template>
    <v-text-field
        :type="type"
        :disabled="disabled"
    />

</template>
<script setup lang="ts">
const props = defineProps({
    disabled: {
        type: Boolean,
        default: false
    },
    type: {
        type: String,
        default: ''
    }
})
</script>

<style scoped>

</style>