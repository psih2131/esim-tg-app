<template>
    <button
        type="button"
        class="country-tariff"
        :class="{ 'is-selected': selected, 'is-regional': isRegional(tariffData) }"
        @click="emit('select', selected ? null : tariffData.packageCode)"
    >
        <span class="country-tariff__row">
            <span class="country-tariff__info">
                <span class="country-tariff__traffic">{{ tariffData.name }}</span>
                <span class="country-tariff__meta">
                    <span v-if="tariffData.speed" class="country-tariff__speed">{{ tariffData.speed }}</span>
                    <span v-if="tariffData.speed" class="country-tariff__dot" aria-hidden="true"></span>
                    <span class="country-tariff__days">{{ durationText(tariffData.duration, tariffData.durationUnit) }}</span>
                </span>
            </span>
            <span class="country-tariff__aside">
                <span class="country-tariff__price">{{ tariffData.retailPrice / 10000 }}$</span>
                <span class="country-tariff__mark" aria-hidden="true"></span>
            </span>
        </span>
        <span v-if="isRegional(tariffData) && !selected" class="country-tariff__hint">
            Чтобы увидеть список локаций, кликните по тарифу
        </span>
        <Transition name="locations">
            <span v-if="isRegional(tariffData) && selected" class="country-tariff__locations">
                <span class="country-tariff__locations-inner">
                    <span class="country-tariff__locations-title">Работает в следующих локациях</span>
                    <span
                        v-for="place in locationList(tariffData)"
                        :key="place.locationCode"
                        class="country-tariff__location"
                        :class="{ 'is-current': isCurrent(place.locationCode) }"
                    >
                        <span class="country-tariff__location-name">{{ placeName(place) }}</span>
                        <img class="country-tariff__location-flag" :src="flagUrl(place.locationCode)" alt="">
                    </span>
                </span>
            </span>
        </Transition>
    </button>
</template>

<script setup>
const props = defineProps({
    selected: { type: Boolean, default: false },
    tariffData: { type: Object, required: true },
    locationCode: { type: String, default: '' },
})

const emit = defineEmits(['select'])

const durationUnits = {
    DAY: ['день', 'дня', 'дней'],
}

function isRegional(tariff) {
    return String(tariff?.location || '').includes(',')
}

function locationList(tariff) {
    if (!tariff?.locationNetworkList) return []
    return tariff.locationNetworkList
}

function isCurrent(code) {
    return String(code || '').toUpperCase() === String(props.locationCode || '').toUpperCase()
}

function placeName(place) {
    const code = String(place?.locationCode || '').toUpperCase()
    if (!code) return place?.locationName || ''

    try {
        const names = new Intl.DisplayNames(['ru'], { type: 'region' })
        return names.of(code) || place?.locationName || code
    } catch {
        return place?.locationName || code
    }
}

function flagUrl(code) {
    return `https://flagcdn.com/108x81/${String(code || '').toLowerCase()}.png`
}

function durationText(duration, unit) {
    const forms = durationUnits[String(unit || '').toUpperCase()]

    if (!forms) {
        return `${duration} ${unit || ''}`.trim()
    }

    const value = Math.abs(Number(duration)) || 0
    const mod100 = value % 100
    const mod10 = value % 10
    let form = forms[2]

    if (mod100 < 11 || mod100 > 14) {
        if (mod10 === 1) form = forms[0]
        else if (mod10 > 1 && mod10 < 5) form = forms[1]
    }

    return `${duration} ${form}`
}
</script>
