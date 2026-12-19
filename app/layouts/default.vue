<template>
    <div class="app-wrapper">

        <ClientOnly>
            <slot />
            <Menu />
            <Preloader />
        </ClientOnly>

    </div>
</template>

<script setup>
import Menu from '~/component/menu.vue'
import Preloader from '~/component/preloader.vue'
</script>