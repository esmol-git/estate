<template>
  <CommonContainer>
    <div class="py-8">
      <!-- Заголовок -->
      <div class="mb-8">
        <h1 class="text-3xl lg:text-4xl font-bold mb-2">
          <span class="text-secondary-600 dark:text-secondary-400">Раздел</span> <span class="text-gray-900 dark:text-white">"Ищу"</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mt-4 rounded-full"></span>
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Здесь покупатели ищут недвижимость. Предложите свой объект подходящему запросу
        </p>
      </div>

      <!-- Фильтры -->
      <UCard class="mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <USelect
            v-model="filters.type"
            :items="typeItems"
            placeholder="Тип недвижимости"
            class="w-full"
          />
          <UInput
            v-model.number="filters.budgetMin"
            type="number"
            placeholder="Бюджет от, ₽"
            min="0"
            class="w-full"
            @input="handleNumberInput('budgetMin', $event)"
          />
          <UInput
            v-model.number="filters.budgetMax"
            type="number"
            placeholder="Бюджет до, ₽"
            min="0"
            class="w-full"
            @input="handleNumberInput('budgetMax', $event)"
          />
          <UButton
            color="primary"
            size="md"
            class="cursor-pointer"
            @click="applyFilters"
          >
            Применить
          </UButton>
        </div>
      </UCard>

      <!-- Загрузка -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <Icon name="heroicons:arrow-path" class="w-8 h-8 animate-spin text-primary-600" />
      </div>

      <!-- Результаты -->
      <div v-else-if="filteredRequests.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <EstateRequestCard
          v-for="request in filteredRequests"
          :key="request.id"
          :request="request"
          @offer="handleOffer"
        />
      </div>

      <!-- Пустое состояние -->
      <UCard v-else class="text-center py-12">
        <Icon name="heroicons:magnifying-glass" class="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Запросы не найдены
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Попробуйте изменить параметры фильтров
        </p>
        <UButton
          color="primary"
          size="md"
          class="cursor-pointer"
          @click="resetFilters"
        >
          Сбросить фильтры
        </UButton>
      </UCard>
    </div>
  </CommonContainer>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { requests } from '~/data/mocks/requests'
import type { Request } from '~/types'

const loading = ref(false)
const filters = ref({
  type: null as string | null,
  budgetMin: null as number | null,
  budgetMax: null as number | null
})

const filteredRequests = computed(() => {
  let result = [...requests]

  // Фильтрация по типу (если есть в запросе)
  // В моках пока нет типа, но можно добавить позже

  // Фильтрация по бюджету
  if (filters.value.budgetMin !== null) {
    result = result.filter(req => {
      const budget = parseFloat(req.budget.replace(/\D/g, ''))
      return budget >= filters.value.budgetMin!
    })
  }

  if (filters.value.budgetMax !== null) {
    result = result.filter(req => {
      const budget = parseFloat(req.budget.replace(/\D/g, ''))
      return budget <= filters.value.budgetMax!
    })
  }

  return result
})

const typeItems = [
  { label: 'Все типы', value: null },
  { label: 'Квартира', value: 'apartment' },
  { label: 'Дом', value: 'house' },
  { label: 'Коммерческая', value: 'commercial' }
]

const handleNumberInput = (field: 'budgetMin' | 'budgetMax', event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value
  let cleanedValue = value.replace(/[^\d]/g, '')
  cleanedValue = cleanedValue.replace(/-/g, '')
  if (field === 'budgetMin') {
    filters.value.budgetMin = cleanedValue ? Number(cleanedValue) : null
  } else {
    filters.value.budgetMax = cleanedValue ? Number(cleanedValue) : null
  }
  target.value = cleanedValue
}

const applyFilters = () => {
  // Фильтры применяются автоматически через computed
}

const resetFilters = () => {
  filters.value = {
    type: null,
    budgetMin: null,
    budgetMax: null
  }
}

const handleOffer = (request: Request) => {
  // В production здесь будет открытие формы или модального окна
  // для предложения объекта под запрос
  navigateTo(`/wanted/${request.id}`)
}

onMounted(() => {
  // Имитация загрузки
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 300)
})

// SEO
useHead({
  title: 'Раздел "Ищу" - Estate | Запросы покупателей недвижимости',
  meta: [
    {
      name: 'description',
      content: 'Покупатели ищут недвижимость. Предложите свой объект подходящему запросу. Большой выбор запросов от реальных покупателей.'
    },
    {
      name: 'keywords',
      content: 'ищу квартиру, ищу дом, запросы покупателей, предложить недвижимость'
    },
    { property: 'og:title', content: 'Раздел "Ищу" - Estate' },
    { property: 'og:description', content: 'Покупатели ищут недвижимость. Предложите свой объект.' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/wanted' }
  ]
})
</script>

