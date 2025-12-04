<template>
  <section 
    class="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden"
    :class="containerClass"
  >
    <!-- Фоновое изображение -->
    <div 
      class="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
      :style="{
        backgroundImage: `url('/images/hero-bg.jpg')`
      }"
    >
      <!-- Overlay для затемнения -->
      <div class="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/70 to-gray-900/80"></div>
      <!-- Дополнительный градиент для глубины -->
      <div class="absolute inset-0 bg-gradient-to-r from-secondary-600/30 to-transparent"></div>
    </div>

    <!-- Контент -->
    <div class="relative z-10 container mx-auto px-4 py-12 sm:py-16 lg:py-20 w-full">
      <div class="max-w-4xl mx-auto text-center">
        <h1 
          class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 drop-shadow-lg" 
          :class="{ 'animate-fade-in-up': isMounted }"
        >
          <span class="text-white">Ваш надежный</span> <span class="text-secondary-300">партнер</span>
          <br class="hidden sm:block" />
          <span class="text-white">в сфере недвижимости</span>
        </h1>
        <p 
          class="text-lg sm:text-xl lg:text-2xl mb-8 text-gray-100 drop-shadow-md" 
          :class="{ 'animate-fade-in-up-delay-100': isMounted }"
        >
          {{ description }}
        </p>
        
        <!-- Действия -->
        <div 
          v-if="$slots.actions"
          :class="{ 'animate-fade-in-up-delay-200': isMounted }"
        >
          <slot name="actions" />
        </div>
        <div 
          v-else-if="buttonText"
          :class="{ 'animate-fade-in-up-delay-200': isMounted }"
          class="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <UButton 
            size="xl" 
            color="primary" 
            variant="solid" 
            :to="buttonTo"
            class="cursor-pointer px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all h-14 min-h-14"
            @click="buttonClick"
          >
            {{ buttonText }}
          </UButton>
          <UButton 
            v-if="secondaryButtonText"
            size="xl" 
            color="neutral" 
            variant="outline" 
            :to="secondaryButtonTo"
            class="cursor-pointer px-8 py-4 text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all bg-transparent h-14 min-h-14"
            @click="secondaryButtonClick"
          >
            {{ secondaryButtonText }}
          </UButton>
        </div>
      </div>
    </div>

    <!-- Декоративные элементы -->
    <div class="absolute bottom-0 left-0 right-0 z-10">
      <svg class="w-full h-12 sm:h-16 lg:h-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0 C300,100 600,100 1200,0 L1200,120 L0,120 Z" fill="currentColor" class="text-gray-50 dark:text-gray-900"></path>
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Props {
  title: string
  description?: string
  buttonText?: string
  buttonTo?: string
  secondaryButtonText?: string
  secondaryButtonTo?: string
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  description: '',
  buttonText: '',
  buttonTo: undefined,
  secondaryButtonText: '',
  secondaryButtonTo: undefined,
  containerClass: ''
})

const emit = defineEmits<{
  buttonClick: []
  secondaryButtonClick: []
}>()

const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

const buttonClick = () => {
  emit('buttonClick')
}

const secondaryButtonClick = () => {
  emit('secondaryButtonClick')
}
</script>

