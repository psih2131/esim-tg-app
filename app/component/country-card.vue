<template>
    <NuxtLink class="country-card" :to="`/catalog/${dataCountry.code.toLowerCase()}`">
        <img class="country-card__flag" :src="flag" alt="">
        <span class="country-card__info">
            <span class="country-card__name">{{ countryName }}</span>
            <span class="country-card__meta">{{ tariffMeta }}</span>
        </span>
        <span class="country-card__offer">
            <span class="country-card__price">{{ priceMeta }}</span>
            <span class="country-card__meta">{{ volumeMeta }}</span>
        </span>
        <span class="country-card__go" aria-hidden="true">
            <svg viewBox="0 0 24 24">
                <path d="M9 6l6 6-6 6" />
            </svg>
        </span>
    </NuxtLink>
</template>

<script setup>
const props = defineProps({
   dataCountry: { type: Object, required: true },
})



const flag = computed(() => {
    return `https://flagcdn.com/108x81/${props.dataCountry.code.toLowerCase()}.png`
})

const countryName = computed(function () {
    const code = props.dataCountry.code
    if (!code) return props.dataCountry.name || ''

    const names = new Intl.DisplayNames(['ru'], { type: 'region' })
    return names.of(code) || props.dataCountry.name || code
})

function plural(value, forms) {
    const number = Math.abs(Number(value)) || 0
    const mod100 = number % 100
    const mod10 = number % 10

    if (mod100 > 10 && mod100 < 20) return forms[2]
    if (mod10 === 1) return forms[0]
    if (mod10 > 1 && mod10 < 5) return forms[1]
    return forms[2]
}

function formatPrice(value) {
    const amount = Math.round(Number(value) / 100) / 100
    return `${amount}$`
}

function formatVolume(value) {
    const bytes = Number(value)
    const gb = bytes / 1073741824

    if (gb >= 1) {
        const rounded = Math.round(gb * 10) / 10
        return `${rounded} ГБ`
    }

    return `${Math.round(bytes / 1048576)} МБ`
}

function formatRange(min, max, format) {
    if (min === max) return format(min)
    return `${format(min)}–${format(max)}`
}

const tariffMeta = computed(function () {
    const country = props.dataCountry
    const count = country.tariffCount
    const period = formatRange(country.minDuration, country.maxDuration, function (value) {
        return String(value)
    })

    return `${count} ${plural(count, ['тариф', 'тарифа', 'тарифов'])} · ${period} ${plural(country.maxDuration, ['день', 'дня', 'дней'])}`
})

const priceMeta = computed(function () {
    return `от ${formatPrice(props.dataCountry.minPrice)}`
})

const volumeMeta = computed(function () {
    const country = props.dataCountry
    return formatRange(country.minVolume, country.maxVolume, formatVolume)
})
</script>
