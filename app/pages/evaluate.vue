<template>
  <CommonContainer>
    <div class="py-8">
      <!-- Заголовок -->
      <div class="mb-8 text-center">
        <h1 class="text-3xl lg:text-4xl font-bold mb-2">
          <span class="text-secondary-600 dark:text-secondary-400">Оценить</span> <span class="text-gray-900 dark:text-white">квартиру онлайн</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mx-auto mt-4 rounded-full"></span>
        </h1>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Получите профессиональную оценку стоимости вашей недвижимости за несколько минут
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Форма оценки -->
        <div class="lg:col-span-2">
          <FormsDemandEvaluationForm @success="handleSuccess" />
        </div>

        <!-- Боковая панель с информацией -->
        <div class="lg:col-span-1">
          <div class="space-y-6 sticky top-4">
            <!-- Информация об оценке -->
            <UCard>
              <template #header>
                <h3 class="text-lg font-semibold">Как работает оценка?</h3>
              </template>
              <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li class="flex items-start gap-2">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Анализ рынка недвижимости в вашем районе</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Учет характеристик объекта (площадь, этаж, ремонт)</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Сравнение с аналогичными объектами</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Оценка готовится в течение 24 часов</span>
                </li>
              </ul>
            </UCard>

            <!-- Преимущества -->
            <UCard>
              <template #header>
                <h3 class="text-lg font-semibold">Преимущества</h3>
              </template>
              <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>✓ Бесплатная оценка</li>
                <li>✓ Быстрый результат</li>
                <li>✓ Профессиональный подход</li>
                <li>✓ Учет всех факторов</li>
                <li>✓ Консультация специалиста</li>
              </ul>
            </UCard>

            <!-- Контакты -->
            <UCard>
              <template #header>
                <h3 class="text-lg font-semibold">Нужна помощь?</h3>
              </template>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Наши специалисты готовы помочь вам с оценкой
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
    </div>
  </CommonContainer>
</template>

<script setup lang="ts">
import { useNotification } from '~/composables/useNotification'

const { success } = useNotification()

const handleSuccess = () => {
  success('Ваша заявка принята! Мы свяжемся с вами в ближайшее время для уточнения деталей.', 'Спасибо!')
}

// SEO
useHead({
  title: 'Оценить квартиру онлайн - Estate | Бесплатная оценка недвижимости',
  meta: [
    {
      name: 'description',
      content: 'Получите профессиональную оценку стоимости вашей недвижимости онлайн. Бесплатно, быстро, точно. Оценка готовится в течение 24 часов.'
    },
    {
      name: 'keywords',
      content: 'оценить квартиру, оценка недвижимости, стоимость квартиры, онлайн оценка, бесплатная оценка'
    },
    { property: 'og:title', content: 'Оценить квартиру онлайн - Estate' },
    { property: 'og:description', content: 'Получите профессиональную оценку стоимости вашей недвижимости' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/evaluate' }
  ]
})
</script>

