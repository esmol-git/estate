/**
 * Унифицированный composable для анимаций при скролле
 * Использует Intersection Observer API для отслеживания видимости элементов
 */
import { onMounted, nextTick, ref, type Ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export interface ScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean // Если true, анимация сработает только один раз
}

const defaultOptions: ScrollAnimationOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -30px 0px',
  once: true
}

/**
 * Инициализирует анимацию при скролле для одного элемента
 */
export const useScrollAnimation = (
  elementRef: Ref<HTMLElement | null>,
  options: ScrollAnimationOptions = {}
) => {
  const opts = { ...defaultOptions, ...options }
  const isIntersecting = ref(false)

  // Используем useIntersectionObserver на верхнем уровне
  const { stop } = useIntersectionObserver(
    elementRef,
    (entries) => {
      const entry = entries[0]
      if (entry?.isIntersecting) {
        isIntersecting.value = true
        elementRef.value?.classList.add('animate-in-view')
        if (opts.once) {
          // Если once=true, прекращаем наблюдение после первого срабатывания
          stop()
        }
      } else if (!opts.once) {
        // Если once=false, убираем класс при выходе из viewport
        isIntersecting.value = false
        elementRef.value?.classList.remove('animate-in-view')
      }
    },
    {
      threshold: opts.threshold,
      rootMargin: opts.rootMargin
    }
  )

  return {
    isIntersecting,
    stop
  }
}

/**
 * Инициализирует анимации для всех элементов с классом .scroll-animate
 * Использует нативный Intersection Observer API для работы с множественными элементами
 */
export const useScrollAnimations = (options: ScrollAnimationOptions = {}) => {
  const opts = { ...defaultOptions, ...options }

  onMounted(async () => {
    if (!import.meta.client) return

    await nextTick()

    const elements = document.querySelectorAll('.scroll-animate')
    
    if (elements.length === 0) return

    // Используем нативный Intersection Observer API
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in-view')
            if (opts.once) {
              // Если once=true, прекращаем наблюдение после первого срабатывания
              observer.unobserve(entry.target)
            }
          } else if (!opts.once) {
            // Если once=false, убираем класс при выходе из viewport
            entry.target.classList.remove('animate-in-view')
          }
        })
      },
      {
        threshold: opts.threshold,
        rootMargin: opts.rootMargin
      }
    )

    // Наблюдаем за всеми элементами
    elements.forEach((el) => {
      observer.observe(el)
    })
  })
}
