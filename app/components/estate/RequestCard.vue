<template>
  <div class="relative h-full flex flex-col group">
    <UCard
      class="h-full flex flex-col shadow-md hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-900 overflow-hidden"
      :ui="{
        body: 'p-0 flex flex-col flex-1 min-h-0',
      }"
    >
      <!-- Бейдж "Новое объявление" -->
      <div class="absolute top-4 left-4 z-10">
        <UBadge color="primary" variant="solid" size="lg" class="font-bold shadow-lg">
          Новое объявление
        </UBadge>
      </div>

      <!-- Контент карточки -->
      <div class="flex flex-col flex-1 p-6 pt-16 min-h-0">
        <!-- Блок с текстом - занимает доступное пространство -->
        <div class="flex flex-col flex-1 min-h-0">
          <!-- Заголовок -->
          <h3 class="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2 leading-tight">
            {{ request.title }}
          </h3>

          <!-- Хештег -->
          <div class="mb-5">
            <UBadge color="primary" variant="soft" size="md" class="font-semibold">
              {{ request.hashtag }}
            </UBadge>
          </div>

          <!-- Описание - растягивается на доступное пространство -->
          <p class="text-base text-gray-600 dark:text-gray-300 line-clamp-3 flex-1 leading-relaxed min-h-0">
            {{ request.description }}
          </p>
        </div>

        <!-- Блок с бюджетом и кнопкой - всегда внизу -->
        <div class="mt-auto flex-shrink-0">
          <!-- Бюджет -->
          <div class="flex items-start gap-4 mb-6 p-5 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
            <div class="flex-shrink-0 w-12 h-12 rounded-full bg-secondary-100 dark:bg-secondary-900 flex items-center justify-center">
              <Icon 
                name="heroicons:banknotes" 
                class="w-6 h-6 text-secondary-600 dark:text-secondary-400" 
              />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Бюджет:</p>
              <p class="text-lg font-bold text-gray-900 dark:text-white break-words">
                {{ request.budget }}
              </p>
            </div>
          </div>

          <!-- Кнопка -->
          <UButton
            color="primary"
            variant="solid"
            size="lg"
            block
            class="cursor-pointer font-semibold shadow-md hover:shadow-lg transition-shadow py-3 text-base"
            @click="$emit('offer')"
          >
            Предложить свою квартиру
          </UButton>
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { Request } from '~/types'

interface Props {
  request: Request
}

defineProps<Props>()

defineEmits<{
  offer: []
}>()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

