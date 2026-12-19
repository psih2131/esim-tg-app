<template>
    <div class="catalog-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16.5 20 20.5" />
        </svg>
        <input
            v-model="model"
            type="search"
            placeholder="Поиск направления"
            autocomplete="off"
            spellcheck="false"
        >
        <button
            v-if="model"
            type="button"
            class="catalog-search__clear"
            aria-label="Сбросить поиск"
            @click="clearSearch"
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 7l10 10M17 7 7 17" />
            </svg>
        </button>
    </div>
</template>

<script setup>
const model = defineModel({ type: String, default: '' })

function clearSearch() {
    model.value = ''
}
</script>
