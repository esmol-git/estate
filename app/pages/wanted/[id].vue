<template>
  <div v-if="loading" class="flex justify-center items-center min-h-screen">
    <Icon name="heroicons:arrow-path" class="w-8 h-8 animate-spin text-primary-600" />
  </div>

  <div v-else-if="!request" class="container mx-auto px-4 py-12">
    <UAlert
      color="red"
      title="Ошибка"
      description="Запрос не найден"
      icon="heroicons:exclamation-triangle"
    />
    <UButton
      to="/wanted"
      color="primary"
      size="md"
      class="cursor-pointer mt-4"
    >
      Вернуться к списку запросов
    </UButton>
  </div>

  <div v-else class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <CommonContainer>
      <!-- Хлебные крошки -->
      <nav class="py-4 text-sm text-gray-600 dark:text-gray-400">
        <div class="flex items-center gap-2">
          <NuxtLink to="/" class="hover:text-primary-600 dark:hover:text-primary-400">
            Главная
          </NuxtLink>
          <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          <NuxtLink to="/wanted" class="hover:text-primary-600 dark:hover:text-primary-400">
            Ищу
          </NuxtLink>
          <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          <span class="text-gray-900 dark:text-white">{{ request.title }}</span>
        </div>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6">
        <!-- Основная информация -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Заголовок и описание -->
          <UCard>
            <div class="flex items-start justify-between mb-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <UBadge
                    v-if="request.isNew"
                    color="red"
                    variant="solid"
                    size="sm"
                  >
                    Новый
                  </UBadge>
                  <UBadge
                    color="primary"
                    variant="soft"
                    size="sm"
                  >
                    {{ request.hashtag }}
                  </UBadge>
                </div>
                <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  {{ request.title }}
                </h1>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Описание запроса
                </h3>
                <p class="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {{ request.description }}
                </p>
              </div>

              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Бюджет
                </h3>
                <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {{ request.budget }}
                </p>
              </div>
            </div>
          </UCard>

          <!-- Форма предложения -->
          <UCard>
            <template #header>
              <h2 class="text-xl font-semibold">Предложить объект</h2>
            </template>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              У вас есть подходящий объект? Заполните форму, и мы свяжемся с покупателем
            </p>
            <FormsContactForm
              form-type="wanted-offer"
              :property-id="request.id.toString()"
            />
          </UCard>
        </div>

        <!-- Боковая панель -->
        <div class="lg:col-span-1">
          <div class="space-y-6 sticky top-4">
            <!-- Кнопка действия -->
            <UCard>
              <UButton
                color="primary"
                size="lg"
                block
                class="cursor-pointer mb-4"
                @click="scrollToForm"
              >
                Предложить объект
              </UButton>
              <UButton
                to="/wanted"
                color="gray"
                variant="ghost"
                size="md"
                block
                class="cursor-pointer"
              >
                <Icon name="heroicons:arrow-left" class="w-5 h-5 mr-2" />
                Вернуться к списку
              </UButton>
            </UCard>

            <!-- Информация -->
            <UCard>
              <template #header>
                <h3 class="text-lg font-semibold">Полезная информация</h3>
              </template>
              <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>✓ Быстрый отклик увеличивает шансы</li>
                <li>✓ Укажите точные характеристики объекта</li>
                <li>✓ Приложите фотографии</li>
                <li>✓ Будьте готовы к общению с покупателем</li>
              </ul>
            </UCard>
          </div>
        </div>
      </div>
    </CommonContainer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { requests } from '~/data/mocks/requests'
import type { Request } from '~/types'

const route = useRoute()
const loading = ref(true)
const request = ref<Request | null>(null)

const requestId = computed(() => route.params.id as string)

onMounted(() => {
  loading.value = true
  // Имитация загрузки
  setTimeout(() => {
    const found = requests.find(r => r.id.toString() === requestId.value)
    request.value = found || null
    loading.value = false
  }, 300)
})

const scrollToForm = () => {
  if (import.meta.client) {
    const form = document.querySelector('form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

// SEO
useHead(() => {
  if (!request.value) return {}

  return {
    title: `${request.value.title} - Estate`,
    meta: [
      {
        name: 'description',
        content: request.value.description || `Запрос на покупку недвижимости: ${request.value.title}. Бюджет: ${request.value.budget}`
      },
      {
        name: 'keywords',
        content: `ищу недвижимость, запрос покупателя, ${request.value.hashtag}`
      },
      { property: 'og:title', content: request.value.title },
      { property: 'og:description', content: request.value.description || '' },
      { property: 'og:type', content: 'website' }
    ],
    link: [
      { rel: 'canonical', href: `https://estate.ru/wanted/${request.value.id}` }
    ]
  }
})
</script>




