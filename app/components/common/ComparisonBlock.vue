<template>
  <section
    class="bg-white dark:bg-gray-900 py-16 lg:py-20"
    :class="containerClass"
  >
    <CommonContainer>
      <!-- Заголовок с расчетом -->
      <div
        v-if="calculationText"
        class="text-sm lg:text-base text-gray-600 dark:text-gray-400 mb-6"
        :class="{ 'animate-fade-in-up': isMounted }"
      >
        {{ calculationText }}
      </div>

      <!-- Таблица сравнения -->
      <div
        class="overflow-x-auto"
        :class="{ 'animate-fade-in-up-delay-100': isMounted }"
      >
        <!-- Десктоп версия - таблица -->
        <div class="hidden lg:block">
          <div class="grid grid-cols-3 gap-4">
            <!-- Заголовки колонок -->
            <div class="text-sm font-medium text-gray-500 dark:text-gray-400">
              <!-- Пустая ячейка для первой колонки -->
            </div>
            <div
              class="bg-primary-500 text-white rounded-lg p-4 text-center font-bold text-lg"
            >
              {{ leftColumnTitle }}
            </div>
            <div
              class="bg-gray-500 text-white rounded-lg p-4 text-center font-bold text-lg"
            >
              {{ rightColumnTitle }}
            </div>

            <!-- Строки с данными -->
            <div
              v-for="(row, index) in rows"
              :key="index"
              class="contents"
            >
              <!-- Метрика (левая колонка) -->
              <div class="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Icon
                  v-if="row.icon"
                  :name="row.icon"
                  class="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0"
                />
                <span class="text-base font-medium text-gray-900 dark:text-white">
                  {{ row.label }}
                </span>
              </div>

              <!-- Значение для левой колонки -->
              <div class="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <div class="text-base text-gray-900 dark:text-white">
                  {{ row.leftValue }}
                </div>
              </div>

              <!-- Значение для правой колонки -->
              <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div class="text-base text-gray-900 dark:text-white">
                  {{ row.rightValue }}
                </div>
              </div>
            </div>

            <!-- Итого -->
            <div class="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg font-bold">
              <span class="text-lg text-gray-900 dark:text-white">Итого:</span>
            </div>
            <div class="p-4 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
              <div class="text-lg font-bold text-primary-600 dark:text-primary-400">
                {{ totalLeft }}
              </div>
            </div>
            <div class="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <div class="text-lg font-bold text-gray-900 dark:text-white">
                {{ totalRight }}
              </div>
            </div>
          </div>
        </div>

        <!-- Мобильная версия - карточки -->
        <div class="lg:hidden space-y-6">
          <div
            v-for="(row, index) in rows"
            :key="index"
            class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
          >
            <!-- Метрика -->
            <div class="flex items-center gap-3 mb-4">
              <Icon
                v-if="row.icon"
                :name="row.icon"
                class="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0"
              />
              <span class="text-base font-medium text-gray-900 dark:text-white">
                {{ row.label }}
              </span>
            </div>

            <!-- Значения -->
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {{ leftColumnTitle }}
                </div>
                <div class="text-sm text-gray-900 dark:text-white">
                  {{ row.leftValue }}
                </div>
              </div>
              <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {{ rightColumnTitle }}
                </div>
                <div class="text-sm text-gray-900 dark:text-white">
                  {{ row.rightValue }}
                </div>
              </div>
            </div>
          </div>

          <!-- Итого на мобильных -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <div class="text-base font-bold text-gray-900 dark:text-white mb-3">
              Итого:
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-primary-100 dark:bg-primary-900/30 rounded-lg p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {{ leftColumnTitle }}
                </div>
                <div class="text-sm font-bold text-primary-600 dark:text-primary-400">
                  {{ totalLeft }}
                </div>
              </div>
              <div class="bg-gray-200 dark:bg-gray-600 rounded-lg p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {{ rightColumnTitle }}
                </div>
                <div class="text-sm font-bold text-gray-900 dark:text-white">
                  {{ totalRight }}
                </div>
              </div>
            </div>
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
import type { ComparisonRow } from '~/types'

interface Props {
  calculationText?: string
  leftColumnTitle: string
  rightColumnTitle: string
  rows: ComparisonRow[]
  totalLeft: string
  totalRight: string
  containerClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  calculationText: '',
  leftColumnTitle: 'С нами через Агентство',
  rightColumnTitle: 'Самостоятельная продажа',
  rows: () => [],
  totalLeft: '',
  totalRight: '',
  containerClass: ''
})

const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>

