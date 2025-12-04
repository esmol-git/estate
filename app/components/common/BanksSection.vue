<template>
  <section 
    class="bg-white dark:bg-gray-900 py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <h2 
        v-if="title"
        class="text-3xl lg:text-4xl font-bold mb-8 text-center"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <span class="text-secondary-600 dark:text-secondary-400">БАНКИ</span>
        <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
      </h2>
      
      <!-- Marquee контейнер -->
      <div 
        class="relative py-4 overflow-visible"
        :class="{ 'animate-fade-in-up-delay-100': isMounted }"
      >
        <UMarquee pause-on-hover>
          <div
            v-for="(bank, index) in banks"
            :key="index"
            class="relative inline-flex items-center justify-center px-8 py-4 shrink-0"
          >
            <!-- Контейнер для логотипа с отступом для бейджа -->
            <div class="relative pt-2 pr-2">
              <!-- Логотип банка -->
              <NuxtImg
                :src="getImageSrc(bank.image)"
                :alt="bank.name"
                width="200"
                height="80"
                sizes="(max-width: 768px) 150px, 200px"
                class="max-h-20 w-auto object-contain"
                loading="lazy"
                fit="contain"
                format="webp"
                @error="(event: any) => handleImageError(event as Event)"
              />
              <!-- Бейдж -5%* - позиционируем сверху справа, но не обрезаем -->
              <div class="absolute top-0 right-0 z-10 bg-primary-500 text-white text-xs font-bold px-2 py-1 rounded shadow-md whitespace-nowrap transform translate-x-1/4 -translate-y-1/4">
                -5%*
              </div>
            </div>
          </div>
        </UMarquee>
      </div>
      
      <!-- Подпись -->
      <p 
        class="text-sm text-gray-600 dark:text-gray-400 text-center mt-6"
        :class="{ 'animate-fade-in-up-delay-200': isMounted }"
      >
        *только при покупке на сайте
      </p>
      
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
import { getImageSrc, useImagePlaceholder } from '~/composables/useImagePlaceholder'
import type { Bank } from '~/types'

const { handleImageError } = useImagePlaceholder()

interface Props {
  title?: string
  banks: Bank[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'БАНКИ',
  containerClass: ''
})

const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})
</script>
