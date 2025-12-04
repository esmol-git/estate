/**
 * Общие типы для проекта Estate
 */

// Типы для преимуществ
export interface Advantage {
  title: string
  description: string
}

// Типы для шагов работы
export interface WorkStep {
  title: string
  description: string
}

// Типы для банков
export interface Bank {
  name: string
  image: string
}

// Типы для статей
export interface Article {
  title: string
  excerpt: string
  image: string
  date: string | Date
  link?: string
}

// Типы для запросов
export interface Request {
  id: string | number
  title: string
  hashtag: string
  description: string
  budget: string
  isNew?: boolean
}

// Типы для FAQ
export interface FAQItem {
  label: string
  content: string
}

// Типы для информационных блоков
export interface InfoBlock {
  title?: string
  p?: string
  ul?: string[]
  ol?: string[]
}

// Типы для блока сравнения
export interface ComparisonRow {
  label: string
  icon?: string
  leftValue: string
  rightValue: string
}

// Типы для объектов недвижимости
export type PropertyType = 
  | 'apartment' 
  | 'house' 
  | 'commercial' 
  | 'land' 
  | 'room' 
  | 'studio' 
  | 'cottage' 
  | 'townhouse'

export type PropertyStatus = 'active' | 'sold' | 'reserved' | 'archived'

export interface Property {
  id: string
  type: PropertyType
  status: PropertyStatus
  title: string
  description: string
  price: number
  address: string
  city: string
  district?: string
  rooms: number | null // null для студий и коммерции
  area: number // общая площадь в м²
  livingArea?: number // жилая площадь в м²
  kitchenArea?: number // площадь кухни в м²
  floor?: number // этаж
  totalFloors?: number // всего этажей в доме
  year?: number // год постройки
  images: string[] // массив URL изображений
  features?: string[] // особенности (балкон, лоджия, парковка и т.д.)
  coordinates?: {
    lat: number
    lng: number
  }
  createdAt: string | Date
  updatedAt: string | Date
  views?: number // количество просмотров
  isFavorite?: boolean // в избранном (для клиента)
}

// Типы для фильтров недвижимости
export interface PropertyFilters {
  type: PropertyType | null
  priceMin: number | null
  priceMax: number | null
  areaMin: number | null
  areaMax: number | null
  rooms: number | null
  city: string | null
  district: string | null
  status: PropertyStatus | null
}

// Типы для сортировки
export type SortOption = 
  | 'price-asc' 
  | 'price-desc' 
  | 'date-desc' 
  | 'date-asc' 
  | 'area-desc' 
  | 'area-asc'

export interface PropertyListOptions {
  filters?: Partial<PropertyFilters>
  sort?: SortOption
  page?: number
  limit?: number
}

