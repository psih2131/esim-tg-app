<template>
    <div class="country-page" :class="{ 'country-page--pay': selectedId !== null }">
        <BackButton url="/catalog/countries" />

        <div class="country-hero">
            <div class="country-hero__place">
                <img class="country-hero__flag" :src="`https://flagcdn.com/108x81/${locationCode.toLowerCase()}.png`" alt="">
                <div class="country-hero__text">
                    <h1 class="country-hero__name">{{ countryName }}</h1>
                    <p class="country-hero__operators">Оператор · Оператор</p>
                </div>
            </div>
            <div class="country-hero__stats">
                <div class="country-hero__stat">
                    <span class="country-hero__label">Скорость</span>
                    <span class="country-hero__value">{{ getUniqueSpeeds() }}</span>
                </div>
                <div class="country-hero__stat">
                    <span class="country-hero__label">Срок</span>
                    <span class="country-hero__value">{{ getDurationRange() }}</span>
                </div>
                <div class="country-hero__stat">
                    <span class="country-hero__label">Цена</span>
                    <span class="country-hero__value">{{ getMinPrice() }}</span>
                </div>
            </div>
        </div>

        <div class="country-tabs" :class="{ 'is-day': dataType === 2 }">
            <div
                class="country-tabs__item"
                :class="{ 'is-active': dataType === 1 }"
                @click="changeDataType(1)"
            >
                Длительный срок
            </div>
            <div
                class="country-tabs__item"
                :class="{ 'is-active': dataType === 2 }"
                @click="changeDataType(2)"
            >
                На день
            </div>
        </div>

        <div v-show="dataType === 1" class="country-panel">
            <div v-if="localTariffs.length" class="country-tariffs">
                <div class="country-tariffs__head">
                    <div class="country-tariffs__text">
                        <h2 class="country-tariffs__title">Местные</h2>
                        <p class="country-tariffs__note">Работают только на территории страны</p>
                    </div>
                    <span class="country-tariffs__count">{{ localTariffs.length }}</span>
                </div>
                <CountryTariff
                    v-for="tariff in localTariffs"
                    :key="tariff.packageCode"
                    :tariffData="tariff"
                    :locationCode="locationCode"
                    :selected="selectedId === tariff.packageCode"
                    @select="selectedId = $event"
                />
            </div>
            <div v-if="globalTariffs.length" class="country-tariffs">
                <div class="country-tariffs__head">
                    <div class="country-tariffs__text">
                        <h2 class="country-tariffs__title">Региональные</h2>
                        <p class="country-tariffs__note">Работают сразу в нескольких странах</p>
                    </div>
                    <span class="country-tariffs__count">{{ globalTariffs.length }}</span>
                </div>
                <CountryTariff
                    v-for="tariff in globalTariffs"
                    :key="tariff.packageCode"
                    :tariffData="tariff"
                    :locationCode="locationCode"
                    :selected="selectedId === tariff.packageCode"
                    @select="selectedId = $event"
                />
            </div>
        </div>

        <div v-show="dataType === 2" class="country-panel">
            <div v-if="localTariffs.length" class="country-tariffs">
                <div class="country-tariffs__head">
                    <div class="country-tariffs__text">
                        <h2 class="country-tariffs__title">Местные</h2>
                        <p class="country-tariffs__note">Работают только на территории страны</p>
                    </div>
                    <span class="country-tariffs__count">{{ localTariffs.length }}</span>
                </div>
                <CountryTariff
                    v-for="tariff in localTariffs"
                    :key="tariff.packageCode"
                    :tariffData="tariff"
                    :locationCode="locationCode"
                    :selected="selectedId === tariff.packageCode"
                    @select="selectedId = $event"
                />
            </div>
            <div v-if="globalTariffs.length" class="country-tariffs">
                <div class="country-tariffs__head">
                    <div class="country-tariffs__text">
                        <h2 class="country-tariffs__title">Региональные</h2>
                        <p class="country-tariffs__note">Работают сразу в нескольких странах</p>
                    </div>
                    <span class="country-tariffs__count">{{ globalTariffs.length }}</span>
                </div>
                <CountryTariff
                    v-for="tariff in globalTariffs"
                    :key="tariff.packageCode"
                    :tariffData="tariff"
                    :locationCode="locationCode"
                    :selected="selectedId === tariff.packageCode"
                    @select="selectedId = $event"
                />
            </div>
        </div>

        <PayButton :visible="selectedId !== null" :url="payUrl" />
    </div>
</template>

<script setup>
import BackButton from '~/component/back-button.vue'
import PayButton from '~/component/pay-button.vue'
import CountryTariff from '~/component/country-tariff.vue'
import { useCounterStore } from '~/stores/main-store'

const store = useCounterStore()
const route = useRoute()
const backendUrl = useRuntimeConfig().public.backendUrl
const selectedId = ref(null)
const dataType = ref(1)
const tariffs = ref([])

// Получение кода страны из URL
const locationCode = computed(function () {
    return String(route.params.slug || '').toUpperCase()
})


// Получение названия страны
const countryName = computed(function () {
    const code = locationCode.value
    if (!code) return 'Страна'

    const names = new Intl.DisplayNames(['ru'], { type: 'region' })
    return names.of(code) || code
})

// Получение URL для оплаты
const payUrl = computed(function () {
    if (!selectedId.value) return ''
    return `/order?country=${locationCode.value.toLowerCase()}&tariff=${selectedId.value}`
})

// Получение списка местных тарифов
const localTariffs = computed(function () {
    return tariffs.value.filter(function (tariff) {
        return tariff.location === locationCode.value
    })
})

// Получение списка региональных тарифов
const globalTariffs = computed(function () {
    return tariffs.value.filter(function (tariff) {
        return tariff.location !== locationCode.value
    })
})

// Уникальные скорости среди загруженных тарифов
function getUniqueSpeeds() {
    const speeds = []

    for (const tariff of tariffs.value) {
        const speed = String(tariff.speed || '').trim()
        if (!speed || speeds.includes(speed)) continue
        speeds.push(speed)
    }

    return speeds.join(' · ')
}

// Минимальная цена среди загруженных тарифов
function getMinPrice() {
    if (!tariffs.value.length) return ''

    const min = Math.min(...tariffs.value.map(function (tariff) {
        return Number(tariff.retailPrice)
    }))
    const amount = Math.round(min / 100) / 100

    return `от ${amount}$`
}

// Диапазон сроков среди загруженных тарифов
function getDurationRange() {
    if (!tariffs.value.length) return ''

    const durations = tariffs.value.map(function (tariff) {
        return Number(tariff.duration)
    })
    const min = Math.min(...durations)
    const max = Math.max(...durations)
    const range = min === max ? String(min) : `${min}–${max}`
    const number = Math.abs(max) || 0
    const mod100 = number % 100
    const mod10 = number % 10
    let unit = 'дней'

    if (mod100 < 11 || mod100 > 14) {
        if (mod10 === 1) unit = 'день'
        else if (mod10 > 1 && mod10 < 5) unit = 'дня'
    }

    return `${range} ${unit}`
}


// Получение списка тарифов
async function getServiceList() {
    try {
        store.isLoading = true
        const response = await fetch(`${backendUrl}/api/v1/esim/single-region-service-list`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                locationCode: locationCode.value,
                dataType: dataType.value,
            }),
        })
        const data = await response.json()

        if (data.success && data.data) {
            tariffs.value = data.data
        }
        console.log(data)
    } catch (error) {
        console.error(error)
    } finally {
        store.isLoading = false
    }
}

// Изменение типа данных
async function changeDataType(type = 1) {
    dataType.value = type
    selectedId.value = null
    tariffs.value = []
    await getServiceList()
}

// Загрузка данных при монтировании
onMounted(async function () {
    await changeDataType()
})
</script>
