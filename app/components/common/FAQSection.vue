<template>
  <section 
    class="bg-gray-50 dark:bg-gray-800 py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <h2 
        v-if="title"
        class="text-3xl lg:text-4xl font-bold mb-12 text-center"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <span class="text-gray-900 dark:text-white">ЧАСТО ЗАДАВАЕМЫЕ</span> <span class="text-secondary-600 dark:text-secondary-400">ВОПРОСЫ</span>
        <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
      </h2>
      
      <div 
        ref="accordionContainer"
        class="max-w-4xl mx-auto space-y-4 scroll-animate scroll-fade-up"
      >
        <UAccordion 
          :items="faqItems" 
          :multiple="false"
          :ui="{
            root: 'space-y-2',
            item: 'bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700',
            trigger: 'w-full flex items-center justify-between p-4 sm:p-6 text-left text-lg sm:text-xl font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
            content: 'px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-gray-600 dark:text-gray-300 transition-all duration-300',
          }"
        />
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
import { useScrollAnimation } from '~/composables/useScrollAnimation'
import type { FAQItem } from '~/types'

interface Props {
  title?: string
  faqItems: FAQItem[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ',
  containerClass: ''
})

const isMounted = ref(false)
const accordionContainer = ref<HTMLElement | null>(null)

// Инициализируем анимацию при скролле для контейнера аккордеона
useScrollAnimation(accordionContainer)

onMounted(() => {
  isMounted.value = true
})
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>

