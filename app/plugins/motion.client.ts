import { MotionPlugin } from '@vueuse/motion'

export default defineNuxtPlugin({
  name: 'motion',
  enforce: 'pre', // Загружаем раньше других плагинов
  setup(nuxtApp) {
    nuxtApp.vueApp.use(MotionPlugin)
  }
})

