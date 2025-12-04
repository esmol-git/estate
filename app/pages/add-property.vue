<template>
  <CommonContainer>
    <div class="py-8">
      <!-- Заголовок -->
      <div class="mb-8">
        <h1 class="text-3xl lg:text-4xl font-bold mb-2">
          <span class="text-secondary-600 dark:text-secondary-400">Разместить</span> <span class="text-gray-900 dark:text-white">объявление</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mt-4 rounded-full"></span>
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Заполните форму ниже, и мы разместим ваше объявление в каталоге
        </p>
      </div>

      <!-- Форма -->
      <FormsAddPropertyForm @success="handleSuccess" @error="handleError" />
    </div>
  </CommonContainer>
</template>

<script setup lang="ts">
import { useNotification } from '~/composables/useNotification'

const { success, error: showError } = useNotification()

const handleSuccess = () => {
  success('Ваше объявление успешно размещено! Оно появится в каталоге после модерации.', 'Успешно!')
  // В production здесь можно перенаправить на страницу объявления
  // navigateTo(`/property/${propertyId}`)
}

const handleError = (error: any) => {
  showError(
    error?.message || 'Не удалось разместить объявление. Попробуйте позже.',
    'Ошибка'
  )
}

// SEO
useHead({
  title: 'Разместить объявление - Estate | Добавить объект недвижимости',
  meta: [
    {
      name: 'description',
      content: 'Разместите объявление о продаже или аренде недвижимости. Быстрое размещение, широкий охват аудитории.'
    },
    {
      name: 'keywords',
      content: 'разместить объявление, продать квартиру, сдать квартиру, добавить недвижимость'
    },
    { property: 'og:title', content: 'Разместить объявление - Estate' },
    { property: 'og:description', content: 'Разместите объявление о продаже или аренде недвижимости' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/add-property' }
  ]
})
</script>

