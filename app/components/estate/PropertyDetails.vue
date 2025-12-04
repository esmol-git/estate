<template>
  <UCard>
    <template #header>
      <h2 class="text-2xl font-bold">Характеристики</h2>
    </template>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Основные характеристики -->
      <div
        v-for="(detail, index) in details"
        :key="index"
        class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
      >
        <Icon
          :name="detail.icon"
          class="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0"
        />
        <div class="flex-1">
          <div class="text-sm text-gray-600 dark:text-gray-400">
            {{ detail.label }}
          </div>
          <div class="text-lg font-semibold text-gray-900 dark:text-white">
            {{ detail.value }}
          </div>
        </div>
      </div>
    </div>

    <!-- Особенности -->
    <div v-if="property.features && property.features.length > 0" class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Особенности
      </h3>
      <div class="flex flex-wrap gap-2">
        <UBadge
          v-for="(feature, index) in property.features"
          :key="index"
          color="primary"
          variant="soft"
          size="md"
        >
          <Icon name="heroicons:check-circle" class="w-4 h-4 mr-1" />
          {{ feature }}
        </UBadge>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Property } from '~/types'

interface Props {
  property: Property
}

const props = defineProps<Props>()

const details = computed(() => {
  const items: Array<{ label: string; value: string; icon: string }> = []

  // Тип недвижимости
  const typeText: Record<string, string> = {
    apartment: 'Квартира',
    house: 'Дом',
    cottage: 'Коттедж',
    townhouse: 'Таунхаус',
    studio: 'Студия',
    room: 'Комната',
    commercial: 'Коммерческая',
    land: 'Земля'
  }
  items.push({
    label: 'Тип',
    value: typeText[props.property.type] || props.property.type,
    icon: 'heroicons:home'
  })

  // Комнаты
  if (props.property.rooms !== null) {
    const roomsText = props.property.rooms === 0 
      ? 'Студия' 
      : `${props.property.rooms} ${getRoomsText(props.property.rooms)}`
    items.push({
      label: 'Комнат',
      value: roomsText,
      icon: 'heroicons:squares-2x2'
    })
  }

  // Площадь
  items.push({
    label: 'Общая площадь',
    value: `${props.property.area} м²`,
    icon: 'heroicons:square-3-stack-3d'
  })

  // Жилая площадь
  if (props.property.livingArea) {
    items.push({
      label: 'Жилая площадь',
      value: `${props.property.livingArea} м²`,
      icon: 'heroicons:home-modern'
    })
  }

  // Площадь кухни
  if (props.property.kitchenArea) {
    items.push({
      label: 'Площадь кухни',
      value: `${props.property.kitchenArea} м²`,
      icon: 'heroicons:building-office'
    })
  }

  // Этаж
  if (props.property.floor) {
    const floorText = props.property.totalFloors
      ? `${props.property.floor} из ${props.property.totalFloors}`
      : `${props.property.floor} этаж`
    items.push({
      label: 'Этаж',
      value: floorText,
      icon: 'heroicons:building-office-2'
    })
  }

  // Год постройки
  if (props.property.year) {
    items.push({
      label: 'Год постройки',
      value: String(props.property.year),
      icon: 'heroicons:calendar'
    })
  }

  // Адрес
  items.push({
    label: 'Адрес',
    value: props.property.address,
    icon: 'heroicons:map-pin'
  })

  // Город
  items.push({
    label: 'Город',
    value: props.property.city,
    icon: 'heroicons:globe-alt'
  })

  // Район
  if (props.property.district) {
    items.push({
      label: 'Район',
      value: props.property.district,
      icon: 'heroicons:map'
    })
  }

  return items
})

const getRoomsText = (rooms: number): string => {
  if (rooms === 1) return 'комната'
  if (rooms >= 2 && rooms <= 4) return 'комнаты'
  return 'комнат'
}
</script>




