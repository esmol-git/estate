<template>
  <div class="container mx-auto px-4 py-12">
    <UCard>
      <template #header>
        <h1 class="text-4xl font-bold">
          <span class="text-secondary-600 dark:text-secondary-400">О</span> <span class="text-gray-900 dark:text-white">компании</span>
          <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mt-4 rounded-full"></span>
        </h1>
      </template>
      
      <div class="space-y-6">
        <UAccordion :items="aboutItems" />
        
        <div class="mt-8">
          <h2 class="text-2xl font-semibold mb-4">Наша команда</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <UCard v-for="i in 3" :key="i">
              <template #header>
                <h3 class="font-semibold">Сотрудник {{ i }}</h3>
              </template>
              <p class="text-gray-600 dark:text-gray-400">Описание сотрудника</p>
            </UCard>
          </div>
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
const aboutItems = [
  {
    label: 'О нас',
    content: 'Estate - ведущая компания в сфере недвижимости с многолетним опытом работы.'
  },
  {
    label: 'Наша миссия',
    content: 'Помогать людям находить идеальное жилье и коммерческие помещения.'
  },
  {
    label: 'Наши ценности',
    content: 'Честность, профессионализм и индивидуальный подход к каждому клиенту.'
  },
]

useHead({
  title: 'О компании Estate | Опыт работы 20 лет в сфере недвижимости',
  meta: [
    { 
      name: 'description', 
      content: 'Estate - ведущая компания в сфере недвижимости с 20-летним опытом работы. Узнайте больше о нашей команде, миссии и ценностях.' 
    },
    { 
      name: 'keywords', 
      content: 'о компании, агентство недвижимости, история компании, команда специалистов' 
    },
    { property: 'og:title', content: 'О компании Estate' },
    { property: 'og:description', content: 'Estate - ведущая компания в сфере недвижимости с 20-летним опытом работы' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/about' }
  ]
})
</script>

