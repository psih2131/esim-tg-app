<template>
    <div class="catalog-page">
        <CatalogNav />
        <CatalogSearch v-model="searchQuery" />
        <div class="catalog-countries">
            <CountryCard
                v-for="country in filteredCountries"
                :key="country.code"
                :dataCountry="country"
            />
            <p v-if="showEmptySearch" class="catalog-search-empty">Страны не найдены</p>
        </div>
    </div>
</template>

<script setup>
import CatalogSearch from '~/component/catalog-search.vue'
import CatalogNav from '~/component/catalog-nav.vue'
import CountryCard from '~/component/country-card.vue'
import { useCounterStore } from '~/stores/main-store'

const backendUrl = useRuntimeConfig().public.backendUrl
const store = useCounterStore()

const countries = ref([])
const searchQuery = ref('')

function getCountryName(country) {
    const code = country.code
    if (!code) return country.name || ''

    const names = new Intl.DisplayNames(['ru'], { type: 'region' })
    return names.of(code) || country.name || code
}

const filteredCountries = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) return countries.value

    return countries.value.filter((country) => {
        const ruName = getCountryName(country).toLowerCase()
        const enName = String(country.name || '').toLowerCase()
        return ruName.includes(query) || enName.includes(query)
    })
})

const showEmptySearch = computed(() => {
    return !store.isLoading && Boolean(searchQuery.value.trim()) && filteredCountries.value.length === 0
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
        console.log(data)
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
