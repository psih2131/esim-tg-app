import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
    const isLoading = ref(false)

    // const modalController = ref({
    //     'status': false,
    //     'name': null,
        
    // })


    // const changeOptionData = (newData) => {
    //     optionsData.value = newData
    //     console.log('new value store', optionsData.value)
    // }



    return {
        isLoading,
    }
})