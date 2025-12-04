/**
 * Composable для работы с placeholder изображениями
 */
import { ref } from 'vue'

// Путь к placeholder изображению
export const PLACEHOLDER_IMAGE = '/images/placeholder.svg'

/**
 * Проверяет, является ли путь placeholder изображением
 */
export const isPlaceholder = (src: string | null | undefined): boolean => {
  if (!src) return true
  return src === PLACEHOLDER_IMAGE || src.includes('placeholder')
}

/**
 * Возвращает placeholder, если изображение отсутствует или невалидно
 */
export const getImageSrc = (src: string | null | undefined): string => {
  if (!src || src.trim() === '') {
    return PLACEHOLDER_IMAGE
  }
  return src
}

/**
 * Composable для обработки ошибок загрузки изображений
 */
export const useImagePlaceholder = () => {
  const imageError = ref(false)

  const handleImageError = (event: Event) => {
    const target = event.target as HTMLImageElement
    if (target.src !== PLACEHOLDER_IMAGE) {
      imageError.value = true
      target.src = PLACEHOLDER_IMAGE
    }
  }

  const resetError = () => {
    imageError.value = false
  }

  return {
    imageError,
    handleImageError,
    resetError,
    placeholder: PLACEHOLDER_IMAGE
  }
}

