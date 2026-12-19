<template>
    <div class="catalog-page">

        <BackButton url="/catalog/regions" />

        <div v-if="region" class="region-card">
            <img :src="region.image" alt="">
            <span class="region-card__caption">
                <span class="region-card__name">{{ region.name }}</span>
                <span class="region-card__count">{{ regionCount }}</span>
            </span>
        </div>

        <CatalogSearch v-model="searchQuery" />

        <div class="catalog-countries">
            <CountryCard
                v-for="country in visibleCountries"
                :key="country.code"
                :dataCountry="country"
            />
            <p v-if="showEmptySearch" class="catalog-search-empty">Страны не найдены</p>
        </div>
    </div>
</template>

<script setup>
import CatalogSearch from '~/component/catalog-search.vue'
import BackButton from '~/component/back-button.vue'
import CountryCard from '~/component/country-card.vue'
import { regions } from '~/data/regions'
import { useCounterStore } from '~/stores/main-store'

const route = useRoute()
const backendUrl = useRuntimeConfig().public.backendUrl
const store = useCounterStore()

const countries = ref([])
const searchQuery = ref('')

const region = computed(() => regions.find(item => item.id === route.params.id))

function getCountryName(country) {
    const code = country.code
    if (!code) return country.name || ''

    const names = new Intl.DisplayNames(['ru'], { type: 'region' })
    return names.of(code) || country.name || code
}

function plural(value, forms) {
    const number = Math.abs(Number(value)) || 0
    const mod100 = number % 100
    const mod10 = number % 10

    if (mod100 > 10 && mod100 < 20) return forms[2]
    if (mod10 === 1) return forms[0]
    if (mod10 > 1 && mod10 < 5) return forms[1]
    return forms[2]
}

const regionCountries = computed(() => {
    return countries.value.filter(country => country.region === route.params.id)
})

const regionCount = computed(() => {
    const count = regionCountries.value.length
    if (!count) return region.value?.count || ''
    return `${count} ${plural(count, ['страна', 'страны', 'стран'])}`
})

const visibleCountries = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) return regionCountries.value

    return regionCountries.value.filter((country) => {
        const ruName = getCountryName(country).toLowerCase()
        const enName = String(country.name || '').toLowerCase()
        return ruName.includes(query) || enName.includes(query)
    })
})

const showEmptySearch = computed(() => {
    return !store.isLoading && Boolean(searchQuery.value.trim()) && visibleCountries.value.length === 0
})

const getCountries = async () => {
    store.isLoading = true
    try {
        const response = await fetch(`${backendUrl}/api/v1/esim/country-tariff-summary`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })

        const data = await response.json()
        if (data.success) {
            countries.value = data.data
        }
    } catch (error) {
        console.error(error)
    } finally {
        store.isLoading = false
    }
}

onMounted(() => {
    getCountries()
})
</script>
