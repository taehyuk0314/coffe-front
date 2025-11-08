<template>
    <v-row>
        <v-col cols="12" md="4">
            <product/>
        </v-col>
    </v-row>
</template>
<script setup lang="ts">

import Product from "@/views/product/components/Product.vue";

const props = defineProps({
    
})

const state = reactive({

})
</script>