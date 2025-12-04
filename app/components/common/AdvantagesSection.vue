<template>
  <section 
    class="bg-secondary-700 dark:bg-secondary-900 text-white py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <h2 
        v-if="title"
        class="text-3xl lg:text-4xl font-bold mb-12 text-center"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <span class="text-secondary-300">НАШИ</span> <span class="text-white">ПРЕИМУЩЕСТВА</span>
        <span class="block w-24 h-1 bg-secondary-300 mx-auto mt-4 rounded-full"></span>
      </h2>
      
      <div 
        class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        :class="{ 'animate-fade-in-up-delay-100': isMounted }"
      >
        <div
          v-for="(advantage, index) in advantages"
          :key="index"
          class="flex gap-4 scroll-animate scroll-fade-up"
        >
          <!-- Вертикальная линия -->
          <div class="shrink-0 w-1 bg-white/20 rounded-full"></div>
          
          <!-- Контент -->
          <div class="flex-1">
            <h3 class="text-xl lg:text-2xl font-bold mb-2">
              {{ advantage.title }}
            </h3>
            <p class="text-gray-200 dark:text-gray-300 text-base lg:text-lg">
              {{ advantage.description }}
            </p>
          </div>
        </div>
      </div>
      
      <div 
        v-if="$slots.default"
        class="mt-12"
        :class="{ 'animate-fade-in-up-delay-200': isMounted }"
      >
        <slot />
      </div>
    </CommonContainer>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useScrollAnimations } from '~/composables/useScrollAnimation'
import type { Advantage } from '~/types'

interface Props {
  title?: string
  advantages: Advantage[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'НАШИ ПРЕИМУЩЕСТВА',
  containerClass: ''
})

const isMounted = ref(false)

// Инициализируем анимации при скролле для всех элементов с классом .scroll-animate
useScrollAnimations()

onMounted(() => {
  isMounted.value = true
})
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>

