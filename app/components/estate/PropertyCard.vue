<template>
  <UCard
    class="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 cursor-pointer"
    :ui="{ body: { padding: 'p-0' } }"
    @click="handleClick"
  >
    <!-- Изображение -->
    <div class="relative w-full h-48 overflow-hidden rounded-t-lg bg-gray-200 dark:bg-gray-700">
      <NuxtImg
        :src="getImageSrc(property.images?.[0])"
        :alt="property.title"
        class="w-full h-full object-cover"
        loading="lazy"
        width="400"
        height="300"
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        format="webp"
        @error="(event: any) => handleImageError(event as Event)"
      />
      
      <!-- Бейдж статуса -->
      <div class="absolute top-2 right-2">
        <UBadge
          :color="getStatusColor(property.status)"
          variant="solid"
          size="sm"
        >
          {{ getStatusText(property.status) }}
        </UBadge>
      </div>

      <!-- Бейдж типа -->
      <div class="absolute top-2 left-2">
        <UBadge
          color="primary"
          variant="solid"
          size="sm"
        >
          {{ getTypeText(property.type) }}
        </UBadge>
      </div>

      <!-- Количество изображений -->
      <div
        v-if="property.images.length > 1"
        class="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded"
      >
        <Icon name="heroicons:photo" class="w-4 h-4 inline mr-1" />
        {{ property.images.length }}
      </div>
    </div>

    <!-- Контент -->
    <div class="flex flex-col flex-1 p-4">
      <!-- Цена -->
      <div class="mb-2">
        <span class="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {{ formatPrice(property.price) }}
        </span>
      </div>

      <!-- Заголовок -->
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
        {{ property.title }}
      </h3>

      <!-- Адрес -->
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-1">
        <Icon name="heroicons:map-pin" class="w-4 h-4 inline mr-1" />
        {{ property.address }}
      </p>

      <!-- Характеристики -->
      <div class="flex flex-wrap gap-3 mb-3 text-sm text-gray-600 dark:text-gray-400">
        <span v-if="property.rooms !== null" class="flex items-center gap-1">
          <Icon name="heroicons:home" class="w-4 h-4" />
          {{ property.rooms }} {{ getRoomsText(property.rooms) }}
        </span>
        <span class="flex items-center gap-1">
          <Icon name="heroicons:square-3-stack-3d" class="w-4 h-4" />
          {{ property.area }} м²
        </span>
        <span v-if="property.floor" class="flex items-center gap-1">
          <Icon name="heroicons:building-office-2" class="w-4 h-4" />
          {{ property.floor }}{{ property.totalFloors ? `/${property.totalFloors}` : '' }} этаж
        </span>
      </div>

      <!-- Особенности -->
      <div
        v-if="property.features && property.features.length > 0"
        class="flex flex-wrap gap-1 mb-3"
      >
        <UBadge
          v-for="(feature, index) in property.features.slice(0, 3)"
          :key="index"
          color="gray"
          variant="soft"
          size="xs"
        >
          {{ feature }}
        </UBadge>
        <UBadge
          v-if="property.features.length > 3"
          color="gray"
          variant="soft"
          size="xs"
        >
          +{{ property.features.length - 3 }}
        </UBadge>
      </div>

      <!-- Кнопки действий -->
      <div class="flex gap-2 mt-auto pt-3 border-t border-gray-200 dark:border-gray-700">
        <UButton
          color="primary"
          variant="solid"
          size="sm"
          block
          class="cursor-pointer"
          @click.stop="handleView"
        >
          Подробнее
        </UButton>
        <UButton
          :color="property.isFavorite ? 'red' : 'gray'"
          variant="ghost"
          size="sm"
          class="cursor-pointer"
          @click.stop="handleToggleFavorite"
        >
          <Icon
            :name="property.isFavorite ? 'heroicons:heart-solid' : 'heroicons:heart'"
            class="w-5 h-5"
          />
        </UButton>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Property } from '~/types'
import { getImageSrc, useImagePlaceholder } from '~/composables/useImagePlaceholder'

const { handleImageError } = useImagePlaceholder()

interface Props {
  property: Property
}

const props = defineProps<Props>()

const emit = defineEmits<{
  view: [property: Property]
  favorite: [property: Property]
  click: [property: Property]
}>()

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'green'
    case 'reserved':
      return 'yellow'
    case 'sold':
      return 'gray'
    case 'archived':
      return 'gray'
    default:
      return 'gray'
  }
}

const getStatusText = (status: string): string => {
  switch (status) {
    case 'active':
      return 'Активно'
    case 'reserved':
      return 'Забронировано'
    case 'sold':
      return 'Продано'
    case 'archived':
      return 'Архив'
    default:
      return status
  }
}

const getTypeText = (type: string): string => {
  const types: Record<string, string> = {
    apartment: 'Квартира',
    house: 'Дом',
    cottage: 'Коттедж',
    townhouse: 'Таунхаус',
    studio: 'Студия',
    room: 'Комната',
    commercial: 'Коммерческая',
    land: 'Земля'
  }
  return types[type] || type
}

const getRoomsText = (rooms: number): string => {
  if (rooms === 1) return 'комната'
  if (rooms >= 2 && rooms <= 4) return 'комнаты'
  return 'комнат'
}

const handleClick = () => {
  emit('click', props.property)
  if (import.meta.client) {
    navigateTo(`/property/${props.property.id}`)
  }
}

const handleView = () => {
  emit('view', props.property)
  if (import.meta.client) {
    navigateTo(`/property/${props.property.id}`)
  }
}

const handleToggleFavorite = () => {
  emit('favorite', props.property)
  // В production здесь будет логика добавления/удаления из избранного
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

