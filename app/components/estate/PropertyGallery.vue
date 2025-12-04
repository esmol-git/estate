<template>
  <UCard :ui="{ body: { padding: 'p-0' } }">
    <!-- Главное изображение -->
    <div class="relative w-full h-96 overflow-hidden rounded-t-lg bg-gray-200 dark:bg-gray-700">
      <NuxtImg
        :src="getImageSrc(currentImage)"
        :alt="title"
        class="w-full h-full object-cover"
        loading="eager"
        width="1200"
        height="600"
        sizes="100vw"
        format="webp"
        @error="(event: any) => handleImageError(event as Event)"
      />

      <!-- Навигация -->
      <button
        v-if="validImages.length > 1 && currentIndex > 0"
        class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors z-10"
        @click="prevImage"
        aria-label="Предыдущее изображение"
      >
        <Icon name="heroicons:chevron-left" class="w-6 h-6" />
      </button>
      <button
        v-if="validImages.length > 1 && currentIndex < validImages.length - 1"
        class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors z-10"
        @click="nextImage"
        aria-label="Следующее изображение"
      >
        <Icon name="heroicons:chevron-right" class="w-6 h-6" />
      </button>

      <!-- Счетчик изображений -->
      <div
        v-if="validImages.length > 1"
        class="absolute bottom-4 right-4 bg-black/50 text-white text-sm px-3 py-1 rounded z-10"
      >
        {{ currentIndex + 1 }} / {{ validImages.length }}
      </div>
    </div>

    <!-- Миниатюры -->
    <div
      v-if="validImages.length > 1"
      class="grid grid-cols-4 md:grid-cols-6 gap-2 p-4 bg-gray-50 dark:bg-gray-800"
    >
      <button
        v-for="(image, index) in validImages"
        :key="index"
        class="relative aspect-square overflow-hidden rounded-lg border-2 transition-all bg-gray-200 dark:bg-gray-700"
        :class="currentIndex === index 
          ? 'border-primary-500 scale-105' 
          : 'border-transparent hover:border-primary-300'"
        @click="currentIndex = index"
      >
        <NuxtImg
          :src="getImageSrc(image)"
          :alt="`${title} - изображение ${index + 1}`"
          class="w-full h-full object-cover"
          loading="lazy"
          width="150"
          height="150"
          format="webp"
          @error="(event: any) => handleImageError(event as Event)"
        />
      </button>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { getImageSrc, useImagePlaceholder, PLACEHOLDER_IMAGE } from '~/composables/useImagePlaceholder'

const { handleImageError } = useImagePlaceholder()

interface Props {
  images: string[]
  title: string
}

const props = defineProps<Props>()

const currentIndex = ref(0)

// Обрабатываем массив изображений - если пустой, возвращаем placeholder
const validImages = computed(() => {
  if (!props.images || props.images.length === 0) {
    return [PLACEHOLDER_IMAGE]
  }
  return props.images
})

const currentImage = computed(() => {
  return getImageSrc(validImages.value[currentIndex.value])
})

const prevImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const nextImage = () => {
  if (currentIndex.value < validImages.value.length - 1) {
    currentIndex.value++
  }
}
</script>

