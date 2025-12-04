<template>
  <UCard>
    <template #header>
      <h2 class="text-2xl font-semibold">{{ title }}</h2>
    </template>
    
    <div class="space-y-4">
      <!-- Первая строка фильтров -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Тип недвижимости
          </label>
          <USelect 
            v-model="localFilters.type" 
            :items="propertyTypeItems" 
            placeholder="Все типы"
            class="w-full"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Цена от, ₽
          </label>
          <UInput 
            v-model.number="localFilters.priceMin" 
            type="number" 
            placeholder="Минимальная цена"
            min="0"
            class="w-full"
            @input="handleNumberInput('priceMin', $event)"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Цена до, ₽
          </label>
          <UInput 
            v-model.number="localFilters.priceMax" 
            type="number" 
            placeholder="Максимальная цена"
            min="0"
            class="w-full"
            @input="handleNumberInput('priceMax', $event)"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Комнат
          </label>
          <USelect 
            v-model="localFilters.rooms" 
            :items="roomsItems" 
            placeholder="Любое"
            class="w-full"
          />
        </div>
      </div>

      <!-- Вторая строка фильтров -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Площадь от, м²
          </label>
          <UInput 
            v-model.number="localFilters.areaMin" 
            type="number" 
            placeholder="Минимальная площадь"
            min="0"
            step="0.01"
            class="w-full"
            @input="handleNumberInput('areaMin', $event)"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Площадь до, м²
          </label>
          <UInput 
            v-model.number="localFilters.areaMax" 
            type="number" 
            placeholder="Максимальная площадь"
            min="0"
            step="0.01"
            class="w-full"
            @input="handleNumberInput('areaMax', $event)"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Город
          </label>
          <UInput 
            v-model="localFilters.city" 
            placeholder="Введите город"
            class="w-full"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Район
          </label>
          <UInput 
            v-model="localFilters.district" 
            placeholder="Введите район"
            class="w-full"
          />
        </div>
      </div>
      
      <!-- Кнопки действий -->
      <div class="flex flex-wrap gap-2 pt-2">
        <UButton 
          color="primary" 
          size="md" 
          class="cursor-pointer" 
          @click="handleApply"
        >
          Применить фильтры
        </UButton>
        <UButton 
          color="gray" 
          variant="ghost" 
          size="md" 
          class="cursor-pointer" 
          @click="handleReset"
        >
          Сбросить
        </UButton>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue'
import type { PropertyFilters, PropertyType } from '~/types'

interface Props {
  title?: string
  filters?: Partial<PropertyFilters>
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Фильтры поиска',
  filters: () => ({
    type: null,
    priceMin: null,
    priceMax: null,
    areaMin: null,
    areaMax: null,
    rooms: null,
    city: null,
    district: null,
    status: null
  })
})

const emit = defineEmits<{
  apply: [filters: Partial<PropertyFilters>]
  reset: []
}>()

const localFilters = reactive<Partial<PropertyFilters>>({ ...props.filters })

watch(() => props.filters, (newFilters) => {
  Object.assign(localFilters, newFilters)
}, { deep: true, immediate: true })

const propertyTypeItems = computed(() => [
  { label: 'Все типы', value: null },
  { label: 'Квартира', value: 'apartment' },
  { label: 'Дом', value: 'house' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Таунхаус', value: 'townhouse' },
  { label: 'Студия', value: 'studio' },
  { label: 'Комната', value: 'room' },
  { label: 'Коммерческая', value: 'commercial' },
  { label: 'Земля', value: 'land' }
])

const roomsItems = computed(() => [
  { label: 'Любое', value: null },
  { label: 'Студия', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5+', value: 5 }
])

// Обработка ввода чисел - запрет отрицательных значений
const handleNumberInput = (field: 'priceMin' | 'priceMax' | 'areaMin' | 'areaMax', event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value

  // Удаляем все нечисловые символы кроме точки
  let cleanedValue = value.replace(/[^\d.]/g, '')

  // Удаляем минус
  cleanedValue = cleanedValue.replace(/-/g, '')

  // Если значение начинается с точки, добавляем 0
  if (cleanedValue.startsWith('.')) {
    cleanedValue = '0' + cleanedValue
  }

  // Обновляем значение
  if (field === 'priceMin') {
    localFilters.priceMin = cleanedValue ? Number(cleanedValue) : null
  } else if (field === 'priceMax') {
    localFilters.priceMax = cleanedValue ? Number(cleanedValue) : null
  } else if (field === 'areaMin') {
    localFilters.areaMin = cleanedValue ? Number(cleanedValue) : null
  } else if (field === 'areaMax') {
    localFilters.areaMax = cleanedValue ? Number(cleanedValue) : null
  }

  // Обновляем значение в input
  target.value = cleanedValue
}

const handleApply = () => {
  // Явно устанавливаем null для сброса фильтров
  // Важно: если значение null, undefined или пустая строка, устанавливаем null
  const filtersToApply: Partial<PropertyFilters> = {
    type: (localFilters.type === null || localFilters.type === undefined || localFilters.type === '') ? null : localFilters.type,
    priceMin: (localFilters.priceMin === null || localFilters.priceMin === undefined) ? null : localFilters.priceMin,
    priceMax: (localFilters.priceMax === null || localFilters.priceMax === undefined) ? null : localFilters.priceMax,
    areaMin: (localFilters.areaMin === null || localFilters.areaMin === undefined) ? null : localFilters.areaMin,
    areaMax: (localFilters.areaMax === null || localFilters.areaMax === undefined) ? null : localFilters.areaMax,
    rooms: (localFilters.rooms === null || localFilters.rooms === undefined) ? null : localFilters.rooms,
    city: (localFilters.city === null || localFilters.city === undefined || localFilters.city === '') ? null : localFilters.city,
    district: (localFilters.district === null || localFilters.district === undefined || localFilters.district === '') ? null : localFilters.district,
    status: (localFilters.status === null || localFilters.status === undefined || localFilters.status === '') ? null : localFilters.status
  }
  emit('apply', filtersToApply)
}

const handleReset = () => {
  localFilters.type = null
  localFilters.priceMin = null
  localFilters.priceMax = null
  localFilters.areaMin = null
  localFilters.areaMax = null
  localFilters.rooms = null
  localFilters.city = null
  localFilters.district = null
  localFilters.status = null
  emit('reset')
}
</script>

