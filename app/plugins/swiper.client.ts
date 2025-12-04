// Swiper для Vue 3
// Импортируем Swiper и его модули
import { Swiper, SwiperSlide } from 'swiper/vue'
import type { SwiperOptions } from 'swiper/types'

// Импортируем стили Swiper
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

export default defineNuxtPlugin((nuxtApp) => {
  // Регистрируем Swiper компоненты глобально
  nuxtApp.vueApp.component('Swiper', Swiper)
  nuxtApp.vueApp.component('SwiperSlide', SwiperSlide)
})

// Экспортируем типы для использования в компонентах
export type { SwiperOptions }

