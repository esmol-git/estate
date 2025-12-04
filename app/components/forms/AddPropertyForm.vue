<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Основная форма -->
    <div class="lg:col-span-2">
      <UCard>
        <template #header>
          <h2 class="text-2xl font-semibold">Информация об объекте</h2>
        </template>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Тип недвижимости -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Тип недвижимости <span class="text-red-500">*</span>
            </label>
            <USelect
              v-model="v$.type.$model"
              :items="propertyTypeItems"
              placeholder="Выберите тип"
              class="w-full"
              :error="v$.type.$error"
            />
            <p v-if="v$.type.$error" class="text-red-500 text-sm mt-1">
              {{ v$.type.$errors[0]?.$message }}
            </p>
          </div>

          <!-- Основные характеристики -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- Комнат -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Комнат <span class="text-red-500">*</span>
              </label>
              <USelect
                v-model="v$.rooms.$model"
                :items="roomsItems"
                placeholder="Выберите"
                class="w-full"
                :error="v$.rooms.$error"
              />
              <p v-if="v$.rooms.$error" class="text-red-500 text-sm mt-1">
                {{ v$.rooms.$errors[0]?.$message }}
              </p>
            </div>

            <!-- Площадь -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Общая площадь, м² <span class="text-red-500">*</span>
              </label>
              <UInput
                v-model="v$.area.$model"
                type="number"
                placeholder="0"
                min="0"
                step="0.01"
                class="w-full"
                @input="handleNumberInput('area', $event)"
                :error="v$.area.$error"
              />
              <p v-if="v$.area.$error" class="text-red-500 text-sm mt-1">
                {{ v$.area.$errors[0]?.$message }}
              </p>
            </div>

            <!-- Цена -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Цена, ₽ <span class="text-red-500">*</span>
              </label>
              <UInput
                v-model="v$.price.$model"
                type="number"
                placeholder="0"
                min="0"
                class="w-full"
                @input="handleNumberInput('price', $event)"
                :error="v$.price.$error"
              />
              <p v-if="v$.price.$error" class="text-red-500 text-sm mt-1">
                {{ v$.price.$errors[0]?.$message }}
              </p>
            </div>
          </div>

          <!-- Дополнительные характеристики -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Жилая площадь -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Жилая площадь, м²
              </label>
              <UInput
                v-model="formData.livingArea"
                type="number"
                placeholder="0"
                min="0"
                step="0.01"
                class="w-full"
                @input="handleNumberInput('livingArea', $event)"
              />
            </div>

            <!-- Площадь кухни -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Площадь кухни, м²
              </label>
              <UInput
                v-model="formData.kitchenArea"
                type="number"
                placeholder="0"
                min="0"
                step="0.01"
                class="w-full"
                @input="handleNumberInput('kitchenArea', $event)"
              />
            </div>

            <!-- Этаж -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Этаж
              </label>
              <UInput
                v-model="formData.floor"
                type="number"
                placeholder="0"
                min="0"
                class="w-full"
                @input="handleNumberInput('floor', $event)"
              />
            </div>

            <!-- Всего этажей -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Всего этажей
              </label>
              <UInput
                v-model="formData.totalFloors"
                type="number"
                placeholder="0"
                min="0"
                class="w-full"
                @input="handleNumberInput('totalFloors', $event)"
              />
            </div>

            <!-- Год постройки -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Год постройки
              </label>
              <UInput
                v-model="formData.year"
                type="number"
                placeholder="2024"
                min="1900"
                :max="new Date().getFullYear()"
                class="w-full"
                @input="handleNumberInput('year', $event)"
              />
            </div>
          </div>

          <!-- Адрес -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Адрес <span class="text-red-500">*</span>
            </label>
            <UInput
              v-model="v$.address.$model"
              placeholder="Введите полный адрес"
              class="w-full"
              :error="v$.address.$error"
            />
            <p v-if="v$.address.$error" class="text-red-500 text-sm mt-1">
              {{ v$.address.$errors[0]?.$message }}
            </p>
          </div>

          <!-- Город и район -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Город <span class="text-red-500">*</span>
              </label>
              <UInput
                v-model="v$.city.$model"
                placeholder="Введите город"
                class="w-full"
                :error="v$.city.$error"
              />
              <p v-if="v$.city.$error" class="text-red-500 text-sm mt-1">
                {{ v$.city.$errors[0]?.$message }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Район
              </label>
              <UInput
                v-model="formData.district"
                placeholder="Введите район"
                class="w-full"
              />
            </div>
          </div>

          <!-- Заголовок -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Заголовок объявления <span class="text-red-500">*</span>
            </label>
            <UInput
              v-model="v$.title.$model"
              placeholder="Например: Квартира в новостройке, 2 комнаты"
              class="w-full"
              :error="v$.title.$error"
            />
            <p v-if="v$.title.$error" class="text-red-500 text-sm mt-1">
              {{ v$.title.$errors[0]?.$message }}
            </p>
          </div>

          <!-- Описание -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Описание <span class="text-red-500">*</span>
            </label>
            <UTextarea
              v-model="v$.description.$model"
              placeholder="Опишите объект подробно..."
              :rows="6"
              class="w-full"
              :error="v$.description.$error"
            />
            <p v-if="v$.description.$error" class="text-red-500 text-sm mt-1">
              {{ v$.description.$errors[0]?.$message }}
            </p>
          </div>

          <!-- Фотографии -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Фотографии <span class="text-red-500">*</span>
            </label>
            <UFileUpload
              v-model="v$.images.$model"
              multiple
              accept="image/*"
              class="w-full min-h-10"
            />
            <p v-if="v$.images.$error" class="text-red-500 text-sm mt-1">
              {{ v$.images.$errors[0]?.$message }}
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Загрузите минимум 1 фотографию. Максимум 20 фотографий.
            </p>
          </div>

          <!-- Особенности -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Особенности
            </label>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="feature in availableFeatures"
                :key="feature"
                :color="selectedFeatures.includes(feature) ? 'primary' : 'gray'"
                :variant="selectedFeatures.includes(feature) ? 'solid' : 'soft'"
                class="cursor-pointer"
                @click="toggleFeature(feature)"
              >
                {{ feature }}
              </UBadge>
            </div>
          </div>

          <!-- Контактная информация -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 class="text-lg font-semibold mb-4">Контактная информация</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Имя -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ваше имя <span class="text-red-500">*</span>
                </label>
                <UInput
                  v-model="v$.contactName.$model"
                  placeholder="Введите ваше имя"
                  class="w-full"
                  :error="v$.contactName.$error"
                />
                <p v-if="v$.contactName.$error" class="text-red-500 text-sm mt-1">
                  {{ v$.contactName.$errors[0]?.$message }}
                </p>
              </div>

              <!-- Телефон -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Телефон <span class="text-red-500">*</span>
                </label>
                <UInput
                  v-model="v$.contactPhone.$model"
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  class="w-full"
                  @input="handlePhoneInput"
                  @focus="handlePhoneFocus"
                  :error="v$.contactPhone.$error"
                />
                <p v-if="v$.contactPhone.$error" class="text-red-500 text-sm mt-1">
                  {{ v$.contactPhone.$errors[0]?.$message }}
                </p>
              </div>
            </div>
          </div>

          <!-- Кнопка отправки -->
          <div class="flex flex-col items-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <UButton
              type="submit"
              color="primary"
              size="lg"
              class="cursor-pointer font-semibold px-8"
              :loading="isSubmitting"
            >
              Разместить объявление
            </UButton>
            <p class="text-xs text-gray-500 dark:text-gray-400 text-right">
              Нажимая "Разместить объявление", вы соглашаетесь с условиями размещения
            </p>
          </div>
        </form>
      </UCard>
    </div>

    <!-- Боковая панель с информацией -->
    <div class="lg:col-span-1">
      <div class="space-y-6 sticky top-4">
        <!-- Информация -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">Полезная информация</h3>
          </template>
          <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
            <li class="flex items-start gap-2">
              <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
              <span>Объявление будет проверено модератором в течение 24 часов</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
              <span>Чем больше фотографий, тем выше интерес покупателей</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
              <span>Подробное описание увеличивает количество просмотров</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
              <span>Вы можете редактировать объявление после размещения</span>
            </li>
          </ul>
        </UCard>

        <!-- Помощь -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">Нужна помощь?</h3>
          </template>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Наши специалисты помогут вам разместить объявление
          </p>
          <UButton
            to="/contacts"
            color="primary"
            variant="outline"
            size="md"
            block
            class="cursor-pointer"
          >
            Связаться с нами
          </UButton>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { required, minLength, helpers } from '@vuelidate/validators'
import { useNotification } from '~/composables/useNotification'
import type { PropertyType } from '~/types'

const emit = defineEmits<{
  success: []
  error: [error: any]
}>()

const { success, error: showError } = useNotification()

interface FormData {
  type: PropertyType | undefined
  rooms: number | null
  area: string
  price: string
  livingArea: string
  kitchenArea: string
  floor: string
  totalFloors: string
  year: string
  address: string
  city: string
  district: string
  title: string
  description: string
  images: File[] | null
  contactName: string
  contactPhone: string
  features: string[]
}

const formData = reactive<FormData>({
  type: undefined,
  rooms: null,
  area: '',
  price: '',
  livingArea: '',
  kitchenArea: '',
  floor: '',
  totalFloors: '',
  year: '',
  address: '',
  city: '',
  district: '',
  title: '',
  description: '',
  images: null,
  contactName: '',
  contactPhone: '',
  features: []
})

const selectedFeatures = ref<string[]>([])

const availableFeatures = [
  'Балкон',
  'Лоджия',
  'Парковка',
  'Лифт',
  'Консьерж',
  'Двор',
  'Ремонт',
  'Мебель',
  'Бытовая техника',
  'Интернет',
  'Кондиционер',
  'Охрана'
]

const propertyTypeItems = [
  { label: 'Квартира', value: 'apartment' },
  { label: 'Дом', value: 'house' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Таунхаус', value: 'townhouse' },
  { label: 'Студия', value: 'studio' },
  { label: 'Комната', value: 'room' },
  { label: 'Коммерческая', value: 'commercial' },
  { label: 'Земля', value: 'land' }
]

const roomsItems = [
  { label: 'Студия', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6+', value: 6 }
]

// Custom phone validator
const phoneValidator = (value: string) => {
  return /^(\+7)?\s?\(?\d{3}\)?\s?\d{3}-?\d{2}-?\d{2}$/.test(value)
}

const rules = computed(() => ({
  type: { required: helpers.withMessage('Выберите тип недвижимости', required) },
  rooms: { required: helpers.withMessage('Укажите количество комнат', required) },
  area: { required: helpers.withMessage('Укажите площадь', required) },
  price: { required: helpers.withMessage('Укажите цену', required) },
  address: {
    required: helpers.withMessage('Введите адрес', required),
    minLength: helpers.withMessage('Адрес должен содержать минимум 5 символов', minLength(5))
  },
  city: {
    required: helpers.withMessage('Введите город', required),
    minLength: helpers.withMessage('Город должен содержать минимум 2 символа', minLength(2))
  },
  title: {
    required: helpers.withMessage('Введите заголовок', required),
    minLength: helpers.withMessage('Заголовок должен содержать минимум 10 символов', minLength(10))
  },
  description: {
    required: helpers.withMessage('Введите описание', required),
    minLength: helpers.withMessage('Описание должно содержать минимум 50 символов', minLength(50))
  },
  images: {
    required: helpers.withMessage('Загрузите хотя бы одно изображение', required)
  },
  contactName: {
    required: helpers.withMessage('Введите ваше имя', required),
    minLength: helpers.withMessage('Имя должно содержать минимум 2 символа', minLength(2))
  },
  contactPhone: {
    required: helpers.withMessage('Введите номер телефона', required),
    phoneValidator: helpers.withMessage('Введите корректный номер телефона', phoneValidator)
  }
}))

const v$ = useVuelidate(rules, formData)

const isSubmitting = ref(false)

// Обработка ввода чисел
const handleNumberInput = (field: keyof FormData, event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value
  let cleanedValue = value.replace(/[^\d.]/g, '')
  cleanedValue = cleanedValue.replace(/-/g, '')
  if (cleanedValue.startsWith('.')) {
    cleanedValue = '0' + cleanedValue
  }
  ;(formData[field] as any) = cleanedValue
  target.value = cleanedValue
}

// Обработка ввода телефона
const handlePhoneInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value = target.value.replace(/\D/g, '')
  if (value.length > 0 && value[0] !== '7') {
    value = '7' + value.replace(/^7/, '')
  }
  if (value.length > 11) {
    value = value.substring(0, 11)
  }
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
        } else {
          formatted += ')'
        }
      } else {
        formatted += ')'
      }
    }
  }
  formData.contactPhone = formatted
  target.value = formatted
}

const handlePhoneFocus = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (!target.value || target.value === '+7') {
    target.value = '+7'
    formData.contactPhone = '+7'
  }
}

// Переключение особенностей
const toggleFeature = (feature: string) => {
  const index = selectedFeatures.value.indexOf(feature)
  if (index > -1) {
    selectedFeatures.value.splice(index, 1)
  } else {
    selectedFeatures.value.push(feature)
  }
  formData.features = selectedFeatures.value
}

// Отправка формы
const handleSubmit = async () => {
  v$.value.$touch()
  if (v$.value.$invalid) {
    return
  }

  isSubmitting.value = true

  try {
    // Имитация отправки на сервер
    await new Promise(resolve => setTimeout(resolve, 1500))

    // В production здесь будет:
    // const response = await $fetch('/api/properties', {
    //   method: 'POST',
    //   body: formData
    // })

    success('Объявление успешно размещено!')
    emit('success')

    // Очистка формы
    Object.assign(formData, {
      type: undefined,
      rooms: null,
      area: '',
      price: '',
      livingArea: '',
      kitchenArea: '',
      floor: '',
      totalFloors: '',
      year: '',
      address: '',
      city: '',
      district: '',
      title: '',
      description: '',
      images: null,
      contactName: '',
      contactPhone: '',
      features: []
    })
    selectedFeatures.value = []
    v$.value.$reset()
  } catch (error: any) {
    showError(error?.message || 'Не удалось разместить объявление')
    emit('error', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Уменьшаем размер изображений в UFileUpload */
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

:deep([data-slot="files"]) {
  gap: 0.5rem;
}
</style>

