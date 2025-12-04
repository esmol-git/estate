<template>
  <section class="relative py-16 lg:py-20 overflow-hidden">
    <!-- Фоновое изображение с размытием -->
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-linear-to-b from-gray-900/90 via-gray-800/85 to-gray-900/90"></div>
      <!-- Можно добавить реальное изображение позже -->
      <div class="absolute inset-0 bg-linear-to-br from-gray-800 via-gray-700 to-gray-900 opacity-50"></div>
    </div>

    <!-- Контент -->
    <div class="relative z-10 container mx-auto px-4">
      <!-- Заголовок -->
      <div class="text-center mb-8">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          <span class="text-white">ОЦЕНИТЕ</span> <span class="text-secondary-300">СПРОС</span>
          <br class="hidden sm:block" />
          <span class="text-white">НА ВАШУ КВАРТИРУ</span>
          <span class="block w-24 h-1 bg-secondary-300 mx-auto mt-4 rounded-full"></span>
        </h2>
        <Icon name="heroicons:chevron-double-down" class="w-8 h-8 text-white mx-auto animate-bounce" />
      </div>

      <!-- Форма -->
      <UCard class="max-w-5xl mx-auto" :ui="{ body: 'p-4 sm:p-6 lg:p-8' }">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Первая строка полей - 3 колонки -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <!-- Тип -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Тип
              </label>
              <USelect
                v-model="formData.type"
                :items="typeOptions"
                placeholder="Все"
                class="w-full"
              />
            </div>

            <!-- Комнат -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Комнат
              </label>
              <UInput
                v-model="formData.rooms"
                type="number"
                placeholder="Количество"
                min="0"
                class="w-full"
                @input="handleNumberInput('rooms', $event)"
              />
            </div>

            <!-- Площадь -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Площадь
              </label>
              <UInput
                v-model="formData.area"
                type="number"
                placeholder="м²"
                min="0"
                step="0.01"
                class="w-full"
                @input="handleNumberInput('area', $event)"
              />
            </div>
          </div>

          <!-- Вторая строка - 3 колонки -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <!-- Цена -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Цена
              </label>
              <UInput
                v-model="formData.price"
                type="number"
                placeholder="₽"
                min="0"
                class="w-full"
                :error="v$.price.$error ? v$.price.$errors[0]?.$message : undefined"
                @input="handleNumberInput('price', $event)"
              />
              <p v-if="v$.price.$error" class="text-red-500 text-xs mt-1">
                {{ v$.price.$errors[0]?.$message }}
              </p>
            </div>

            <!-- Адрес -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Адрес
              </label>
              <UInput
                v-model="formData.address"
                placeholder="Введите адрес"
                class="w-full"
                :error="v$.address.$error ? v$.address.$errors[0]?.$message : undefined"
              />
              <p v-if="v$.address.$error" class="text-red-500 text-xs mt-1">
                {{ v$.address.$errors[0]?.$message }}
              </p>
            </div>

            <!-- Телефон -->
            <div class="w-full">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Телефон
              </label>
              <UInput
                v-model="formData.phone"
                type="tel"
                placeholder="+7 (___) ___-__-__"
                class="w-full"
                :error="v$.phone.$error ? v$.phone.$errors[0]?.$message : undefined"
                @input="handlePhoneInput"
                @focus="handlePhoneFocus"
              />
                    <p v-if="!v$.phone.$error" class="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Убедитесь, что телефон работает, чтобы мы смогли вам дозвониться
                    </p>
                    <p v-if="v$.phone.$error" class="text-red-500 text-xs mt-1">
                      {{ v$.phone.$errors[0]?.$message }}
                    </p>
                  </div>
          </div>

          <!-- Третья строка - Загрузка файлов во всю ширину -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Фотографии
            </label>
            <UFileUpload
              v-model="formData.files"
              multiple
              accept="image/*"
              class="w-full min-h-10"
            />
          </div>

          <!-- Кнопка отправки и согласие -->
          <div class="flex flex-col items-end gap-3">
            <UButton
              type="submit"
              color="primary"
              size="lg"
              class="cursor-pointer font-semibold px-8"
              :loading="isSubmitting"
            >
              Получить оценку онлайн
            </UButton>
            <p class="text-xs text-gray-500 dark:text-gray-400 text-right">
              Нажимая "отправить заявку" вы даете согласие на обработку персональных данных
            </p>
          </div>
        </form>
      </UCard>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { required, minLength, helpers } from '@vuelidate/validators'
import { useNotification } from '~/composables/useNotification'

const emit = defineEmits<{
  (e: 'success'): void
  (e: 'error', error: any): void
}>()

// Валидация телефона (формат +7 (XXX) XXX-XX-XX)
const phoneValidator = helpers.regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)

const rules = computed(() => ({
  phone: {
    required: helpers.withMessage('Телефон обязателен для заполнения', required),
    phoneValidator: helpers.withMessage('Введите корректный номер телефона в формате +7 (XXX) XXX-XX-XX', phoneValidator)
  },
  address: {
    required: helpers.withMessage('Адрес обязателен для заполнения', required),
    minLength: helpers.withMessage('Адрес должен содержать минимум 5 символов', minLength(5))
  },
  price: {
    required: helpers.withMessage('Цена обязательна для заполнения', required)
  }
}))

interface FormData {
  type: string | undefined
  rooms: string
  area: string
  price: string
  address: string
  phone: string
  files: File[] | null
}

const formData = ref<FormData>({
  type: undefined,
  rooms: '',
  area: '',
  price: '',
  address: '',
  phone: '',
  files: null
})

const typeOptions = [
  'Все',
  'Квартира',
  'Новостройка',
  'Вторичное жилье',
  'Дом',
  'Коттедж',
  'Таунхаус',
  'Комната',
  'Студия',
  'Апартаменты',
  'Пентхаус',
  'Коммерческая недвижимость'
]

const isSubmitting = ref(false)

// Инициализация Vuelidate
const v$ = useVuelidate(rules, formData)

// Toast уведомления
const { success, error: showError } = useNotification()

// Обработка ввода чисел - запрет отрицательных значений
const handleNumberInput = (field: 'rooms' | 'area' | 'price', event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value
  
  // Удаляем все нечисловые символы кроме точки для площади и цены
  let cleanedValue = value.replace(/[^\d.]/g, '')
  
  // Удаляем точку для количества комнат
  if (field === 'rooms') {
    cleanedValue = cleanedValue.replace(/\./g, '')
  }
  
  // Удаляем минус и другие недопустимые символы
  cleanedValue = cleanedValue.replace(/-/g, '')
  
  // Если значение начинается с точки, добавляем 0
  if (cleanedValue.startsWith('.')) {
    cleanedValue = '0' + cleanedValue
  }
  
  // Обновляем значение
  if (field === 'rooms') {
    formData.value.rooms = cleanedValue
  } else if (field === 'area') {
    formData.value.area = cleanedValue
  } else {
    formData.value.price = cleanedValue
  }
  
  // Обновляем значение в input
  target.value = cleanedValue
}

// Обработка ввода телефона с маской
const handlePhoneInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value = target.value.replace(/\D/g, '') // Удаляем все нецифровые символы
  
  // Если начинается не с 7, добавляем 7
  if (value.length > 0 && value[0] !== '7') {
    value = '7' + value.replace(/^7/, '')
  }
  
  // Ограничиваем длину (7 + 10 цифр)
  if (value.length > 11) {
    value = value.substring(0, 11)
  }
  
  // Форматируем номер
  let formatted = '+7'
  if (value.length > 1) {
    const code = value.substring(1, 4)
    const first = value.substring(4, 7)
    const second = value.substring(7, 9)
    const third = value.substring(9, 11)
    
    if (code) {
      formatted += ` (${code}`
      if (first) {
        formatted += `) ${first}`
        if (second) {
          formatted += `-${second}`
          if (third) {
            formatted += `-${third}`
          }
        }
      } else {
        formatted += ')'
      }
    }
  }
  
  formData.value.phone = formatted
  target.value = formatted
}

// Обработка фокуса на поле телефона
const handlePhoneFocus = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (!target.value || target.value === '+7') {
    target.value = '+7'
    formData.value.phone = '+7'
  }
}

const handleSubmit = async () => {
  // Валидация формы
  const isFormValid = await v$.value.$validate()
  if (!isFormValid) {
    return
  }

  isSubmitting.value = true

  // Подготовка данных для отправки
  const submitData = {
    type: formData.value.type,
    rooms: formData.value.rooms,
    area: formData.value.area,
    price: formData.value.price,
    address: formData.value.address,
    phone: formData.value.phone,
    files: formData.value.files
      ? formData.value.files.map(file => ({
          name: file.name,
          size: file.size,
          type: file.type
        }))
      : []
  }

  // В production можно отправлять на сервер
  // console.log('Данные формы:', submitData)
  // console.log('Файлы:', formData.value.files || [])

  try {
    // Имитация задержки (в production здесь будет реальный API запрос)
    await new Promise(resolve => setTimeout(resolve, 1000))

    // В production здесь будет реальная отправка на сервер
    // const response = await $fetch('/api/evaluate-demand', {
    //   method: 'POST',
    //   body: submitData
    // })

    // Показываем успешное сообщение
    success('Ваша заявка принята. Мы свяжемся с вами в ближайшее время.', 'Спасибо!')
    emit('success')

    // Очищаем форму после успешной отправки
    formData.value = {
      type: undefined,
      rooms: '',
      area: '',
      price: '',
      address: '',
      phone: '',
      files: null
    }
    v$.value.$reset()
  } catch (err: any) {
    // Обработка ошибок
    showError(
      err.data?.message || err.message || 'Не удалось отправить заявку. Попробуйте позже.',
      'Ошибка отправки'
    )
    emit('error', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Уменьшаем размер изображений в UFileUpload до 48x48 */
:deep([data-slot="file"]) {
  width: 64px !important;
  height: 64px !important;
  min-width: 64px !important;
  min-height: 64px !important;
  max-width: 64px !important;
  max-height: 64px !important;
}

:deep([data-slot="file"] img),
:deep([data-slot="image"]) {
  width: 64px !important;
  height: 64px !important;
  min-width: 64px !important;
  min-height: 64px !important;
  max-width: 64px !important;
  max-height: 64px !important;
  object-fit: cover;
}

/* Уменьшаем размер контейнера с файлами */
:deep([data-slot="files"]) {
  gap: 0.5rem;
}
</style>64