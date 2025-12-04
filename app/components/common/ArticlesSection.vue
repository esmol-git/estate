<template>
  <section 
    class="bg-white dark:bg-gray-900 py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <!-- Заголовок секции -->
      <h2 
        v-if="title"
        class="text-3xl lg:text-4xl font-bold mb-12 text-center"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <span class="text-secondary-600 dark:text-secondary-400">СТАТЬИ</span>
        <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
      </h2>

      <!-- Контейнер для статей -->
      <div 
        ref="articlesContainer"
        class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 scroll-animate scroll-fade-up"
      >
        <!-- Статья -->
        <UCard
          v-for="(article, index) in articles"
          :key="index"
          class="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-900"
          :ui="{
            body: 'p-0'
          }"
        >
          <!-- Изображение -->
          <div class="relative w-full h-48 lg:h-72 overflow-hidden rounded-t-lg">
            <NuxtImg
              :src="getImageSrc(article.image)"
              :alt="article.title"
              width="800"
              height="600"
              sizes="(max-width: 1024px) 100vw, 50vw"
              class="w-full h-full object-cover"
              loading="lazy"
              fit="cover"
              format="webp"
              @error="(event: any) => handleImageError(event as Event)"
            />
          </div>

          <!-- Контент -->
          <div class="flex flex-col flex-1 p-6">
            <!-- Дата -->
            <p class="text-sm text-primary-600 dark:text-primary-400 font-medium mb-3">
              {{ formatDate(article.date) }}
            </p>

            <!-- Заголовок -->
            <h3 class="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
              {{ article.title }}
            </h3>

            <!-- Описание -->
            <p class="text-base text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 flex-1">
              {{ article.excerpt }}
            </p>

            <!-- Ссылка -->
            <UButton
              :to="article.link"
              variant="outline"
              color="primary"
              size="md"
              class="self-start mt-auto cursor-pointer"
            >
              Читать далее
              <Icon name="heroicons:arrow-right" class="w-4 h-4 ml-1" />
            </UButton>
          </div>
        </UCard>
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
// Импортируем только нужную функцию для tree-shaking
import { format } from 'date-fns'
import { useScrollAnimation } from '~/composables/useScrollAnimation'
import { getImageSrc, useImagePlaceholder } from '~/composables/useImagePlaceholder'
import type { Article } from '~/types'

const { handleImageError } = useImagePlaceholder()

interface Props {
  title?: string
  articles: Article[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  containerClass: ''
})

const isMounted = ref(false)
const articlesContainer = ref<HTMLElement | null>(null)

const formatDate = (date: string | Date) => {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'dd.MM.yyyy')
  } catch {
    return typeof date === 'string' ? date : format(new Date(), 'dd.MM.yyyy')
  }
}

// Инициализируем анимацию при скролле для контейнера статей
useScrollAnimation(articlesContainer)

onMounted(() => {
  isMounted.value = true
})
</script>

<style scoped>
/* Обеспечиваем одинаковую высоту карточек */
.grid > * {
  display: flex;
  flex-direction: column;
}

/* Line clamp для ограничения текста */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

