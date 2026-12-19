<template>
    <div v-if="store.isLoading" class="preloader">
        <span class="preloader__spinner"></span>
    </div>
</template>

<script setup>
import { useCounterStore } from '~/stores/main-store'

const store = useCounterStore()
</script>

<style scoped>
.preloader {
    position: fixed;
    inset: 0;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.72);
}

.preloader__spinner {
    width: 42px;
    height: 42px;
    border: 3px solid #eceaf3;
    border-top-color: #0d0d0d;
    border-radius: 50%;
    animation: preloader-spin 0.7s linear infinite;
}

@keyframes preloader-spin {
    to {
        transform: rotate(360deg);
    }
}
</style>
