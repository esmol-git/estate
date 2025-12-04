<template>
  <CommonContainer>
    <div class="space-y-6 py-6">
      <!-- Заголовок -->
      <div>
        <h1 class="text-3xl lg:text-4xl font-bold mb-2">
          <span class="text-secondary-600 dark:text-secondary-400">Каталог</span> <span class="text-gray-900 dark:text-white">недвижимости</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mt-4 rounded-full"></span>
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Найдено объектов: {{ totalCount }}
        </p>
      </div>

      <!-- Фильтры -->
      <EstatePropertyFilters 
        :filters="propertiesStore.filters"
        @apply="handleApplyFilters"
        @reset="handleResetFilters"
      />

      <!-- Сортировка и вид -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <!-- Сортировка -->
        <div class="flex items-center gap-2">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
            Сортировка:
          </label>
          <USelect
            v-model="sortOption"
            :items="sortOptions"
            class="min-w-[200px]"
            @update:model-value="handleSortChange"
          />
        </div>

        <!-- Переключение вида -->
        <div class="flex items-center gap-2">
          <UButton
            :color="viewMode === 'grid' ? 'primary' : 'gray'"
            :variant="viewMode === 'grid' ? 'solid' : 'ghost'"
            size="sm"
            class="cursor-pointer"
            @click="viewMode = 'grid'"
          >
            <Icon name="heroicons:squares-2x2" class="w-5 h-5" />
          </UButton>
          <UButton
            :color="viewMode === 'list' ? 'primary' : 'gray'"
            :variant="viewMode === 'list' ? 'solid' : 'ghost'"
            size="sm"
            class="cursor-pointer"
            @click="viewMode = 'list'"
          >
            <Icon name="heroicons:list-bullet" class="w-5 h-5" />
          </UButton>
        </div>
      </div>

      <!-- Загрузка -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="text-center">
          <Icon name="heroicons:arrow-path" class="w-8 h-8 animate-spin mx-auto mb-2 text-primary-600" />
          <p class="text-gray-600 dark:text-gray-400">Загрузка объектов...</p>
        </div>
      </div>

      <!-- Ошибка -->
      <UAlert
        v-else-if="error"
        color="red"
        title="Ошибка"
        :description="error"
        icon="heroicons:exclamation-triangle"
      />

      <!-- Результаты -->
      <div v-else-if="paginatedProperties.length > 0">
        <!-- Сетка объектов -->
        <div
          v-if="viewMode === 'grid'"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <EstatePropertyCard
            v-for="property in paginatedProperties"
            :key="property.id"
            :property="property"
            @view="handleViewProperty"
            @favorite="handleToggleFavorite"
          />
        </div>

        <!-- Список объектов -->
        <div
          v-else
          class="space-y-4"
        >
          <EstatePropertyCard
            v-for="property in paginatedProperties"
            :key="property.id"
            :property="property"
            @view="handleViewProperty"
            @favorite="handleToggleFavorite"
          />
        </div>

        <!-- Пагинация -->
        <div v-if="totalPages > 1" class="flex justify-center items-center gap-2 mt-8">
          <UButton
            color="gray"
            variant="ghost"
            size="md"
            class="cursor-pointer"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
          >
            <Icon name="heroicons:chevron-left" class="w-5 h-5" />
            Назад
          </UButton>

          <div class="flex gap-1">
            <UButton
              v-for="page in visiblePages"
              :key="page"
              :color="page === currentPage ? 'primary' : 'gray'"
              :variant="page === currentPage ? 'solid' : 'ghost'"
              size="md"
              class="cursor-pointer"
              @click="goToPage(page)"
            >
              {{ page }}
            </UButton>
          </div>

          <UButton
            color="gray"
            variant="ghost"
            size="md"
            class="cursor-pointer"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
          >
            Вперед
            <Icon name="heroicons:chevron-right" class="w-5 h-5" />
          </UButton>
        </div>
      </div>

      <!-- Пустое состояние -->
      <UCard v-else class="text-center py-12">
        <Icon name="heroicons:home" class="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Объекты не найдены
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Попробуйте изменить параметры фильтров
        </p>
        <UButton
          color="primary"
          size="md"
          class="cursor-pointer"
          @click="handleResetFilters"
        >
          Сбросить фильтры
        </UButton>
      </UCard>
    </div>
  </CommonContainer>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePropertiesStore } from '~/stores/properties'
import type { PropertyFilters, SortOption, PropertyType } from '~/types'

const route = useRoute()
const router = useRouter()
const propertiesStore = usePropertiesStore()
const loading = computed(() => propertiesStore.loading)
const error = computed(() => propertiesStore.error)
const paginatedProperties = computed(() => propertiesStore.paginatedProperties)
const totalCount = computed(() => propertiesStore.totalCount)
const totalPages = computed(() => propertiesStore.totalPages)
const currentPage = computed(() => propertiesStore.currentPage)

const viewMode = ref<'grid' | 'list'>('grid')
const sortOption = ref<SortOption>('date-desc')

const sortOptions = [
  { label: 'По дате (новые)', value: 'date-desc' },
  { label: 'По дате (старые)', value: 'date-asc' },
  { label: 'По цене (дешевле)', value: 'price-asc' },
  { label: 'По цене (дороже)', value: 'price-desc' },
  { label: 'По площади (меньше)', value: 'area-asc' },
  { label: 'По площади (больше)', value: 'area-desc' }
]

// Вычисляем видимые страницы для пагинации
const visiblePages = computed(() => {
  const pages: number[] = []
  const total = totalPages.value
  const current = currentPage.value
  const maxVisible = 5

  if (total <= maxVisible) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 3) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i)
      }
    } else if (current >= total - 2) {
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      for (let i = current - 2; i <= current + 2; i++) {
        pages.push(i)
      }
    }
  }

  return pages
})

// Функция для чтения параметров из URL и применения к фильтрам
const applyFiltersFromQuery = () => {
  const query = route.query
  const filters: Partial<PropertyFilters> = {}

  // Тип недвижимости
  if (query.type && typeof query.type === 'string') {
    const validTypes: PropertyType[] = ['apartment', 'house', 'commercial', 'land', 'room', 'studio', 'cottage', 'townhouse']
    if (validTypes.includes(query.type as PropertyType)) {
      filters.type = query.type as PropertyType
    }
  }

  // Цена от
  if (query.priceMin && typeof query.priceMin === 'string') {
    const priceMin = Number(query.priceMin)
    if (!isNaN(priceMin) && priceMin >= 0) {
      filters.priceMin = priceMin
    }
  }

  // Цена до
  if (query.priceMax && typeof query.priceMax === 'string') {
    const priceMax = Number(query.priceMax)
    if (!isNaN(priceMax) && priceMax >= 0) {
      filters.priceMax = priceMax
    }
  }

  // Площадь от
  if (query.areaMin && typeof query.areaMin === 'string') {
    const areaMin = Number(query.areaMin)
    if (!isNaN(areaMin) && areaMin >= 0) {
      filters.areaMin = areaMin
    }
  }

  // Площадь до
  if (query.areaMax && typeof query.areaMax === 'string') {
    const areaMax = Number(query.areaMax)
    if (!isNaN(areaMax) && areaMax >= 0) {
      filters.areaMax = areaMax
    }
  }

  // Комнаты
  if (query.rooms && typeof query.rooms === 'string') {
    const rooms = Number(query.rooms)
    if (!isNaN(rooms) && rooms >= 0) {
      filters.rooms = rooms
    }
  }

  // Город
  if (query.city && typeof query.city === 'string') {
    filters.city = query.city
  }

  // Район
  if (query.district && typeof query.district === 'string') {
    filters.district = query.district
  }

  // Сортировка
  if (query.sort && typeof query.sort === 'string') {
    const validSorts: SortOption[] = ['date-desc', 'date-asc', 'price-asc', 'price-desc', 'area-asc', 'area-desc']
    if (validSorts.includes(query.sort as SortOption)) {
      sortOption.value = query.sort as SortOption
      propertiesStore.setSort(query.sort as SortOption)
    }
  }

  // Страница
  if (query.page && typeof query.page === 'string') {
    const page = Number(query.page)
    if (!isNaN(page) && page >= 1) {
      propertiesStore.setPage(page)
    }
  }

  // Применяем фильтры если они есть
  if (Object.keys(filters).length > 0) {
    propertiesStore.setFilters(filters)
  }
}

// Функция для обновления URL при изменении фильтров
const updateURLFromFilters = () => {
  const query: Record<string, string> = {}
  const filters = propertiesStore.filters

  // Добавляем в URL только те фильтры, которые установлены (не null)
  if (filters.type) {
    query.type = filters.type
  }
  if (filters.priceMin !== null && filters.priceMin !== undefined) {
    query.priceMin = filters.priceMin.toString()
  }
  if (filters.priceMax !== null && filters.priceMax !== undefined) {
    query.priceMax = filters.priceMax.toString()
  }
  if (filters.areaMin !== null && filters.areaMin !== undefined) {
    query.areaMin = filters.areaMin.toString()
  }
  if (filters.areaMax !== null && filters.areaMax !== undefined) {
    query.areaMax = filters.areaMax.toString()
  }
  if (filters.rooms !== null && filters.rooms !== undefined) {
    query.rooms = filters.rooms.toString()
  }
  if (filters.city) {
    query.city = filters.city
  }
  if (filters.district) {
    query.district = filters.district
  }
  if (propertiesStore.sort !== 'date-desc') {
    query.sort = propertiesStore.sort
  }
  if (propertiesStore.currentPage > 1) {
    query.page = propertiesStore.currentPage.toString()
  }

  // Обновляем URL без перезагрузки страницы
  // Если query пустой, очищаем URL от параметров
  router.replace({ path: route.path, query: Object.keys(query).length > 0 ? query : {} })
}

// Загрузка данных при монтировании
onMounted(async () => {
  // Применяем фильтры из URL перед загрузкой
  applyFiltersFromQuery()
  await propertiesStore.fetchProperties()
})

// Следим за изменениями фильтров и обновляем URL
watch(() => propertiesStore.filters, () => {
  updateURLFromFilters()
}, { deep: true })

// Следим за изменениями сортировки и обновляем URL
watch(() => propertiesStore.sort, () => {
  updateURLFromFilters()
})

// Следим за изменениями страницы и обновляем URL
watch(() => propertiesStore.currentPage, () => {
  updateURLFromFilters()
})

// Следим за изменениями query параметров в URL
watch(() => route.query, () => {
  applyFiltersFromQuery()
}, { deep: true })

// Обработчики фильтров
const handleApplyFilters = (appliedFilters: Partial<PropertyFilters>) => {
  propertiesStore.setFilters(appliedFilters)
  // URL обновится автоматически через watch
}

const handleResetFilters = () => {
  propertiesStore.resetFilters()
  // Обновляем URL, убирая все параметры фильтров
  router.replace({ path: route.path, query: {} })
}

// Обработчик сортировки
const handleSortChange = (newSort: SortOption) => {
  sortOption.value = newSort
  propertiesStore.setSort(newSort)
  // URL обновится автоматически через watch
}

// Обработчик пагинации
const goToPage = (page: number) => {
  propertiesStore.setPage(page)
  // Прокрутка вверх при смене страницы
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Обработчики действий с объектами
const handleViewProperty = (property: any) => {
  // Навигация происходит в компоненте PropertyCard
}

const handleToggleFavorite = (property: any) => {
  // В production здесь будет логика добавления/удаления из избранного
  // Можно использовать отдельный store для избранного
}

// SEO
useHead({
  title: 'Каталог недвижимости | Квартиры, дома, коммерческая недвижимость - Estate',
  meta: [
    { 
      name: 'description', 
      content: 'Каталог объектов недвижимости: квартиры, дома, коммерческая недвижимость. Большой выбор объектов с фото и описаниями.' 
    },
    { 
      name: 'keywords', 
      content: 'каталог недвижимости, квартиры, дома, коммерческая недвижимость, купить квартиру, продать квартиру' 
    },
    { property: 'og:title', content: 'Каталог недвижимости - Estate' },
    { property: 'og:description', content: 'Каталог объектов недвижимости с большим выбором квартир, домов и коммерческой недвижимости' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/catalog' }
  ]
})
</script>

