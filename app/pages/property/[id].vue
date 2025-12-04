<template>
  <div v-if="loading" class="flex justify-center items-center min-h-screen">
    <div class="text-center">
      <Icon name="heroicons:arrow-path" class="w-8 h-8 animate-spin mx-auto mb-2 text-primary-600" />
      <p class="text-gray-600 dark:text-gray-400">Загрузка объекта...</p>
    </div>
  </div>

  <div v-else-if="error" class="container mx-auto px-4 py-12">
    <UAlert
      color="red"
      title="Ошибка"
      :description="error"
      icon="heroicons:exclamation-triangle"
    />
    <UButton
      to="/catalog"
      color="primary"
      size="md"
      class="cursor-pointer mt-4"
    >
      Вернуться в каталог
    </UButton>
  </div>

  <div v-else-if="property" class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <CommonContainer>
      <!-- Хлебные крошки -->
      <nav class="py-4 text-sm text-gray-600 dark:text-gray-400">
        <div class="flex items-center gap-2">
          <NuxtLink to="/" class="hover:text-primary-600 dark:hover:text-primary-400">
            Главная
          </NuxtLink>
          <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          <NuxtLink to="/catalog" class="hover:text-primary-600 dark:hover:text-primary-400">
            Каталог
          </NuxtLink>
          <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          <span class="text-gray-900 dark:text-white">{{ property.title }}</span>
        </div>
      </nav>

      <!-- Основная информация -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <!-- Левая колонка - Галерея и описание -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Галерея -->
          <EstatePropertyGallery :images="property.images" :title="property.title" />

          <!-- Описание -->
          <UCard>
            <template #header>
              <h2 class="text-2xl font-bold">Описание</h2>
            </template>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed">
              {{ property.description }}
            </p>
          </UCard>

          <!-- Характеристики -->
          <EstatePropertyDetails :property="property" />
        </div>

        <!-- Правая колонка - Цена и контакты -->
        <div class="space-y-6">
          <!-- Карточка с ценой и действиями -->
          <UCard>
            <div class="space-y-4">
              <!-- Цена -->
              <div>
                <div class="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {{ formatPrice(property.price) }}
                </div>
                <div class="flex items-center gap-2">
                  <UBadge
                    :color="getStatusColor(property.status)"
                    variant="solid"
                    size="sm"
                  >
                    {{ getStatusText(property.status) }}
                  </UBadge>
                  <UBadge
                    color="primary"
                    variant="solid"
                    size="sm"
                  >
                    {{ getTypeText(property.type) }}
                  </UBadge>
                </div>
              </div>

              <!-- Кнопки действий -->
              <div class="space-y-2">
                <UButton
                  color="primary"
                  size="lg"
                  block
                  class="cursor-pointer"
                  @click="handleCall"
                >
                  <Icon name="heroicons:phone" class="w-5 h-5 mr-2" />
                  Позвонить
                </UButton>
                <UButton
                  color="gray"
                  variant="outline"
                  size="lg"
                  block
                  class="cursor-pointer"
                  @click="handleWrite"
                >
                  <Icon name="heroicons:envelope" class="w-5 h-5 mr-2" />
                  Написать
                </UButton>
                <UButton
                  :color="isFavorite ? 'red' : 'gray'"
                  variant="ghost"
                  size="lg"
                  block
                  class="cursor-pointer"
                  @click="handleToggleFavorite"
                >
                  <Icon
                    :name="isFavorite ? 'heroicons:heart-solid' : 'heroicons:heart'"
                    class="w-5 h-5 mr-2"
                  />
                  {{ isFavorite ? 'В избранном' : 'В избранное' }}
                </UButton>
              </div>
            </div>
          </UCard>

          <!-- Форма обратной связи -->
          <UCard>
            <template #header>
              <h3 class="text-xl font-semibold">Связаться с нами</h3>
            </template>
            <FormsContactForm
              form-type="property"
              :property-id="property.id"
            />
          </UCard>
        </div>
      </div>

      <!-- Похожие объекты -->
      <EstateSimilarProperties
        v-if="similarProperties.length > 0"
        :properties="similarProperties"
        :current-property-id="property.id"
      />
    </CommonContainer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePropertiesStore } from '~/stores/properties'
import type { Property } from '~/types'

const route = useRoute()
const propertiesStore = usePropertiesStore()

const property = ref<Property | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const isFavorite = ref(false)

const propertyId = computed(() => route.params.id as string)

// Загрузка объекта
onMounted(async () => {
  loading.value = true
  error.value = null

  try {
    const loadedProperty = await propertiesStore.getPropertyById(propertyId.value)
    
    if (loadedProperty) {
      property.value = loadedProperty
      // В production здесь будет проверка избранного из store
      // isFavorite.value = favoritesStore.isFavorite(propertyId.value)
    } else {
      error.value = 'Объект не найден'
    }
  } catch (err: any) {
    error.value = err.message || 'Ошибка загрузки объекта'
  } finally {
    loading.value = false
  }
})

// Похожие объекты
const similarProperties = computed(() => {
  if (!property.value) return []
  return propertiesStore.getSimilarProperties(property.value, 4)
})

// Форматирование цены
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

// Вспомогательные функции
const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'green'
    case 'reserved': return 'yellow'
    case 'sold': return 'gray'
    case 'archived': return 'gray'
    default: return 'gray'
  }
}

const getStatusText = (status: string): string => {
  switch (status) {
    case 'active': return 'Активно'
    case 'reserved': return 'Забронировано'
    case 'sold': return 'Продано'
    case 'archived': return 'Архив'
    default: return status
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

// Обработчики действий
const handleCall = () => {
  // В production здесь будет логика звонка
  window.location.href = 'tel:+79991234567'
}

const handleWrite = () => {
  // В production здесь будет открытие формы или переход на страницу контактов
  navigateTo('/contacts')
}

const handleToggleFavorite = () => {
  // В production здесь будет логика добавления/удаления из избранного
  isFavorite.value = !isFavorite.value
  // favoritesStore.toggleFavorite(propertyId.value)
}

// SEO
useHead(() => {
  if (!property.value) return {}

  return {
    title: `${property.value.title} - Estate`,
    meta: [
      {
        name: 'description',
        content: property.value.description || `Объект недвижимости: ${property.value.title}. ${formatPrice(property.value.price)}`
      },
      {
        name: 'keywords',
        content: `недвижимость, ${getTypeText(property.value.type)}, ${property.value.city}, купить недвижимость`
      },
      { property: 'og:title', content: property.value.title },
      { property: 'og:description', content: property.value.description || '' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: property.value.images[0] || '' }
    ],
    link: [
      { rel: 'canonical', href: `https://estate.ru/property/${property.value.id}` }
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: property.value.title,
          description: property.value.description,
          image: property.value.images,
          offers: {
            '@type': 'Offer',
            price: property.value.price,
            priceCurrency: 'RUB',
            availability: property.value.status === 'active' 
              ? 'https://schema.org/InStock' 
              : 'https://schema.org/OutOfStock'
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: property.value.address,
            addressLocality: property.value.city,
            addressCountry: 'RU'
          }
        })
      }
    ]
  }
})
</script>




