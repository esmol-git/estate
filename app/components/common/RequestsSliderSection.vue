<template>
  <section
    class="bg-gray-50 dark:bg-gray-800 py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <div
        v-if="title"
        class="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        <h2 class="text-3xl lg:text-4xl font-bold text-center">
          <span class="text-secondary-600 dark:text-secondary-400">ПОПУЛЯРНЫЕ</span> <span class="text-gray-900 dark:text-white">ЗАПРОСЫ</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
        </h2>
        <UButton
          to="/wanted"
          color="primary"
          variant="outline"
          size="md"
          class="cursor-pointer"
        >
          Все запросы
          <Icon name="heroicons:arrow-right" class="w-4 h-4 ml-1" />
        </UButton>
      </div>

      <!-- Swiper слайдер -->
      <div
        ref="sliderContainer"
        class="relative scroll-animate scroll-fade-up"
        :class="{ 'animate-fade-in-up-delay-100': isMounted }"
      >
        <ClientOnly>
          <template #default>
            <div v-if="Swiper && SwiperSlide && breakpoints" class="relative">
              <component
                :is="Swiper"
                :modules="modules"
                :slides-per-view="1"
                :space-between="24"
                :breakpoints="breakpoints"
                :pagination="{
                  clickable: true,
                  dynamicBullets: true,
                }"
                class="requests-swiper"
                @swiper="onSwiper"
                @slideChange="onSlideChange"
              >
                <component
                  :is="SwiperSlide"
                  v-for="request in requests"
                  :key="request.id"
                  class="h-auto"
                >
                  <div class="h-full">
                    <EstateRequestCard
                      :request="request"
                      @offer="handleOffer(request)"
                    />
                  </div>
                </component>
              </component>

              <!-- Кастомные кнопки навигации - скрыты на мобильных -->
              <button
                class="swiper-button-prev-custom hidden lg:flex"
                :class="{ 'opacity-50 cursor-not-allowed': isBeginning }"
                :disabled="isBeginning"
                @click="slidePrev"
                aria-label="Предыдущий слайд"
              >
                <Icon name="heroicons:chevron-left" class="w-6 h-6" />
              </button>
              <button
                class="swiper-button-next-custom hidden lg:flex"
                :class="{ 'opacity-50 cursor-not-allowed': isEnd }"
                :disabled="isEnd"
                @click="slideNext"
                aria-label="Следующий слайд"
              >
                <Icon name="heroicons:chevron-right" class="w-6 h-6" />
              </button>
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <EstateRequestCard
                v-for="request in requests.slice(0, 3)"
                :key="request.id"
                :request="request"
                @offer="handleOffer(request)"
              />
            </div>
          </template>
          <template #fallback>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <EstateRequestCard
                v-for="request in requests.slice(0, 3)"
                :key="request.id"
                :request="request"
                @offer="handleOffer(request)"
              />
            </div>
          </template>
        </ClientOnly>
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
import { ref, onMounted, markRaw, shallowRef, nextTick } from 'vue'
import { useScrollAnimation } from '~/composables/useScrollAnimation'
import type { Request } from '~/types'

interface Props {
  title?: string
  requests: Request[]
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'ПОПУЛЯРНЫЕ ЗАПРОСЫ',
  containerClass: ''
})

const isMounted = ref(false)
const sliderContainer = ref<HTMLElement | null>(null)
const swiperRef = ref<any>(null)

// Состояние навигации
const isBeginning = ref(true)
const isEnd = ref(false)

// Swiper компоненты и модули
// Используем shallowRef для компонентов, чтобы избежать реактивности
const Swiper = shallowRef<any>(null)
const SwiperSlide = shallowRef<any>(null)
const modules = ref<any[]>([])
const breakpoints = ref<any>(null)

// Импортируем Swiper только на клиенте
if (import.meta.client) {
  onMounted(async () => {
    const swiperModule = await import('swiper/vue')
    const modulesModule = await import('swiper/modules')
    
    // Используем markRaw для компонентов, чтобы они не стали реактивными
    Swiper.value = markRaw(swiperModule.Swiper)
    SwiperSlide.value = markRaw(swiperModule.SwiperSlide)
    
    // Модули тоже помечаем как markRaw
    modules.value = [
      markRaw(modulesModule.Navigation),
      markRaw(modulesModule.Pagination)
    ]
    
    breakpoints.value = {
      640: {
        slidesPerView: 1,
        spaceBetween: 24,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    }
  })
}

// Обработчики событий Swiper
const onSwiper = (swiper: any) => {
  swiperRef.value = swiper
  // Обновляем состояние после небольшой задержки, чтобы Swiper успел инициализироваться
  nextTick(() => {
    updateNavigationState(swiper)
  })
}

const onSlideChange = (swiper: any) => {
  updateNavigationState(swiper)
}

// Обновление состояния навигации
const updateNavigationState = (swiper: any) => {
  if (swiper) {
    isBeginning.value = swiper.isBeginning ?? true
    isEnd.value = swiper.isEnd ?? false
  }
}

// Методы для навигации
const slideNext = () => {
  if (!swiperRef.value) return
  
  // Проверяем, что метод существует и мы не в конце
  if (typeof swiperRef.value.slideNext === 'function' && !swiperRef.value.isEnd) {
    try {
      swiperRef.value.slideNext()
    } catch (error) {
      console.error('Error sliding next:', error)
    }
  }
}

const slidePrev = () => {
  if (!swiperRef.value) return
  
  // Проверяем, что метод существует и мы не в начале
  if (typeof swiperRef.value.slidePrev === 'function' && !swiperRef.value.isBeginning) {
    try {
      swiperRef.value.slidePrev()
    } catch (error) {
      console.error('Error sliding prev:', error)
    }
  }
}

const handleOffer = (request: Request) => {
  // Обработка клика на кнопку "Предложить"
  // В production здесь будет логика открытия формы или модального окна
}

// Инициализируем анимацию при скролле для контейнера слайдера
useScrollAnimation(sliderContainer)

onMounted(() => {
  isMounted.value = true
})
</script>

<style scoped>
/* Стили для кастомных кнопок навигации Swiper */
.requests-swiper {
  position: relative;
  padding-bottom: 50px;
}

/* Обеспечиваем одинаковую высоту всех слайдов */
.requests-swiper :deep(.swiper-slide) {
  height: auto;
  display: flex;
}

.requests-swiper :deep(.swiper-slide > div) {
  width: 100%;
  display: flex;
  height: 100%;
}

.swiper-button-prev-custom,
.swiper-button-next-custom {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  color: var(--color-gray-900);
  outline: none;
}

.swiper-button-prev-custom {
  left: -24px;
}

.swiper-button-next-custom {
  right: -24px;
}

.swiper-button-prev-custom:hover,
.swiper-button-next-custom:hover {
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-50%) scale(1.1);
}

.swiper-button-prev-custom:active,
.swiper-button-next-custom:active {
  transform: translateY(-50%) scale(0.95);
}

/* Темная тема */
.dark .swiper-button-prev-custom,
.dark .swiper-button-next-custom {
  background: rgba(31, 41, 55, 0.95);
  border-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.dark .swiper-button-prev-custom:hover,
.dark .swiper-button-next-custom:hover {
  background: rgba(31, 41, 55, 1);
}

/* Стили для пагинации */
:deep(.swiper-pagination-bullet) {
  background: var(--color-primary-500);
  opacity: 0.3;
}

:deep(.swiper-pagination-bullet-active) {
  opacity: 1;
  background: var(--color-primary-500);
}

.dark :deep(.swiper-pagination-bullet) {
  background: var(--color-primary-400);
}
</style>

