<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0 scale-0 translate-y-4"
    enter-to-class="opacity-100 scale-100 translate-y-0"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="opacity-100 scale-100 translate-y-0"
    leave-to-class="opacity-0 scale-0 translate-y-4"
  >
    <button
      v-if="isVisible"
      class="fixed bottom-8 right-8 z-50 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center group cursor-pointer backdrop-blur-sm"
      :class="{
        'animate-bounce-slow': isVisible && !isScrolling
      }"
      @click="scrollToTop"
      aria-label="Наверх"
    >
      <Icon
        name="heroicons:arrow-up"
        class="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1"
      />
      
      <!-- Свечение при hover -->
      <span
        class="absolute inset-0 rounded-full bg-primary-400 opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300"
        aria-hidden="true"
      ></span>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useWindowScroll, useThrottleFn } from '@vueuse/core'

const { y } = useWindowScroll()
const isVisible = ref(false)
const isScrolling = ref(false)

// Показываем кнопку после прокрутки на 300px
const updateVisibility = useThrottleFn(() => {
  isVisible.value = y.value > 300
}, 100)

// Отслеживаем прокрутку
let scrollTimeout: NodeJS.Timeout | null = null
watch(y, () => {
  isScrolling.value = true
  if (scrollTimeout) {
    clearTimeout(scrollTimeout)
  }
  scrollTimeout = setTimeout(() => {
    isScrolling.value = false
  }, 150)
})

// Подписываемся на изменения скролла
watch(y, () => {
  updateVisibility()
}, { immediate: true })

// Плавная прокрутка наверх
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  updateVisibility()
})
</script>

<style scoped>
@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}
</style>

