/**
 * Composable для показа toast уведомлений
 * Использует простой подход с событиями для показа уведомлений
 * Переименован в useNotification, чтобы избежать конфликта с useToast из Nuxt UI
 */
import { ref } from 'vue'

export interface ToastOptions {
  title?: string
  description?: string
  type?: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

const toasts = ref<Array<ToastOptions & { id: string }>>([])

export const useNotification = () => {
  const showToast = (options: ToastOptions) => {
    const id = Date.now().toString()
    const toast = {
      ...options,
      id,
      duration: options.duration || 3000
    }

    toasts.value.push(toast)

    // Автоматически удаляем toast через указанное время
    if (toast.duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, toast.duration)
    }

    return id
  }

  const removeToast = (id: string) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  const success = (message: string, title?: string) => {
    return showToast({
      title: title || 'Успешно',
      description: message,
      type: 'success'
    })
  }

  const error = (message: string, title?: string) => {
    return showToast({
      title: title || 'Ошибка',
      description: message,
      type: 'error'
    })
  }

  const warning = (message: string, title?: string) => {
    return showToast({
      title: title || 'Предупреждение',
      description: message,
      type: 'warning'
    })
  }

  const info = (message: string, title?: string) => {
    return showToast({
      title: title || 'Информация',
      description: message,
      type: 'info'
    })
  }

  return {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    warning,
    info
  }
}

