<template>
  <section 
    class="bg-white dark:bg-gray-900 py-16 lg:py-20 border-t border-secondary-200 dark:border-secondary-800"
    :class="containerClass"
  >
    <CommonContainer>
      <h2 
        v-if="title"
        class="text-3xl lg:text-4xl font-bold mb-12 text-center"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <span class="text-gray-900 dark:text-white">КАК МЫ</span> <span class="text-secondary-600 dark:text-secondary-400">РАБОТАЕМ</span>
        <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
      </h2>
      
      <!-- Используем кастомную реализацию шагов, так как USteps может быть недоступен -->
      <div 
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        :class="{ 'animate-fade-in-up-delay-100': isMounted }"
      >
        <div
          v-for="(step, index) in steps"
          :key="index"
          class="flex flex-col scroll-animate scroll-fade-up"
        >
          <!-- Номер шага в красном круге -->
          <div class="flex items-start gap-4 mb-4">
            <div 
              class="shrink-0 w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center text-xl font-bold shadow-lg"
            >
              {{ index + 1 }}
            </div>
            
            <!-- Заголовок -->
            <div class="flex-1 pt-1">
              <h3 class="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {{ step.title }}
              </h3>
            </div>
          </div>
          
          <!-- Описание -->
          <p class="text-gray-600 dark:text-gray-300 text-base lg:text-lg leading-relaxed ml-0 sm:ml-12 lg:ml-16">
            {{ step.description }}
          </p>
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
import type { WorkStep } from '~/types'

interface Props {
  title?: string
  steps: WorkStep[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'КАК МЫ РАБОТАЕМ',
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

