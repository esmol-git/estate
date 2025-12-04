/**
 * Pinia store для работы с объектами недвижимости
 * В production здесь будут API вызовы вместо моков
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockProperties } from '~/data/mocks/properties'
import type { Property, PropertyFilters, SortOption, PropertyListOptions } from '~/types'

export const usePropertiesStore = defineStore('properties', () => {
  // Состояние
  const properties = ref<Property[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const filters = ref<PropertyFilters>({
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
  const sort = ref<SortOption>('date-desc')
  const currentPage = ref(1)
  const itemsPerPage = ref(12)

  // Getters
  const filteredProperties = computed(() => {
    let result = [...properties.value]

    // Применяем фильтры
    if (filters.value.type) {
      result = result.filter(p => p.type === filters.value.type)
    }

    if (filters.value.priceMin !== null) {
      result = result.filter(p => p.price >= filters.value.priceMin!)
    }

    if (filters.value.priceMax !== null) {
      result = result.filter(p => p.price <= filters.value.priceMax!)
    }

    if (filters.value.areaMin !== null) {
      result = result.filter(p => p.area >= filters.value.areaMin!)
    }

    if (filters.value.areaMax !== null) {
      result = result.filter(p => p.area <= filters.value.areaMax!)
    }

    if (filters.value.rooms !== null) {
      result = result.filter(p => p.rooms === filters.value.rooms)
    }

    if (filters.value.city) {
      result = result.filter(p => 
        p.city.toLowerCase().includes(filters.value.city!.toLowerCase())
      )
    }

    if (filters.value.district) {
      result = result.filter(p => 
        p.district?.toLowerCase().includes(filters.value.district!.toLowerCase())
      )
    }

    if (filters.value.status) {
      result = result.filter(p => p.status === filters.value.status)
    }

    // Применяем сортировку
    switch (sort.value) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'area-asc':
        result.sort((a, b) => a.area - b.area)
        break
      case 'area-desc':
        result.sort((a, b) => b.area - a.area)
        break
      case 'date-asc':
        result.sort((a, b) => {
          const dateA = new Date(a.createdAt).getTime()
          const dateB = new Date(b.createdAt).getTime()
          return dateA - dateB
        })
        break
      case 'date-desc':
      default:
        result.sort((a, b) => {
          const dateA = new Date(a.createdAt).getTime()
          const dateB = new Date(b.createdAt).getTime()
          return dateB - dateA
        })
        break
    }

    return result
  })

  const paginatedProperties = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return filteredProperties.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredProperties.value.length / itemsPerPage.value)
  })

  const totalCount = computed(() => {
    return filteredProperties.value.length
  })

  // Actions
  /**
   * Загрузка всех объектов недвижимости
   * В production здесь будет API вызов
   */
  const fetchProperties = async (options?: PropertyListOptions) => {
    loading.value = true
    error.value = null

    try {
      // Имитация задержки API
      await new Promise(resolve => setTimeout(resolve, 300))

      // В production здесь будет:
      // const response = await $fetch('/api/properties', { query: options })
      // properties.value = response.data

      // Пока используем моки
      properties.value = [...mockProperties]

      // Применяем опции если переданы
      if (options?.filters) {
        setFilters(options.filters)
      }
      if (options?.sort) {
        setSort(options.sort)
      }
      if (options?.page) {
        setPage(options.page)
      }
      if (options?.limit) {
        setItemsPerPage(options.limit)
      }
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки объектов недвижимости'
      console.error('Error fetching properties:', err)
    } finally {
      loading.value = false
    }
  }

  /**
   * Получение объекта по ID
   * В production здесь будет API вызов
   */
  const getPropertyById = async (id: string): Promise<Property | null> => {
    loading.value = true
    error.value = null

    try {
      // Имитация задержки API
      await new Promise(resolve => setTimeout(resolve, 200))

      // В production здесь будет:
      // const response = await $fetch(`/api/properties/${id}`)
      // return response.data

      // Пока используем моки
      const property = mockProperties.find(p => p.id === id)
      return property || null
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки объекта'
      console.error('Error fetching property:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Установка фильтров
   */
  const setFilters = (newFilters: Partial<PropertyFilters>) => {
    // Обновляем фильтры, явно обрабатывая null значения для сброса
    Object.keys(newFilters).forEach(key => {
      const filterKey = key as keyof PropertyFilters
      const value = newFilters[filterKey]
      
      // Явно устанавливаем null для сброса фильтра
      // Это важно для строковых полей (type, city, district, status)
      if (value === null || value === undefined || value === '') {
        filters.value[filterKey] = null
      } else {
        filters.value[filterKey] = value as any
      }
    })
    
    currentPage.value = 1 // Сбрасываем на первую страницу при изменении фильтров
  }

  /**
   * Сброс фильтров
   */
  const resetFilters = () => {
    filters.value = {
      type: null,
      priceMin: null,
      priceMax: null,
      areaMin: null,
      areaMax: null,
      rooms: null,
      city: null,
      district: null,
      status: null
    }
    currentPage.value = 1
  }

  /**
   * Установка сортировки
   */
  const setSort = (newSort: SortOption) => {
    sort.value = newSort
  }

  /**
   * Установка текущей страницы
   */
  const setPage = (page: number) => {
    currentPage.value = page
  }

  /**
   * Установка количества элементов на странице
   */
  const setItemsPerPage = (limit: number) => {
    itemsPerPage.value = limit
    currentPage.value = 1
  }

  /**
   * Получение похожих объектов (по типу и цене)
   */
  const getSimilarProperties = (property: Property, limit: number = 4): Property[] => {
    return properties.value
      .filter(p => 
        p.id !== property.id && 
        p.type === property.type &&
        p.status === 'active'
      )
      .sort((a, b) => {
        // Сортируем по близости цены
        const diffA = Math.abs(a.price - property.price)
        const diffB = Math.abs(b.price - property.price)
        return diffA - diffB
      })
      .slice(0, limit)
  }

  return {
    // State
    properties,
    loading,
    error,
    filters,
    sort,
    currentPage,
    itemsPerPage,
    
    // Getters
    filteredProperties,
    paginatedProperties,
    totalPages,
    totalCount,
    
    // Actions
    fetchProperties,
    getPropertyById,
    setFilters,
    resetFilters,
    setSort,
    setPage,
    setItemsPerPage,
    getSimilarProperties
  }
})

