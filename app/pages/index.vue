<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <CommonHeroSection
      title="Ваш надежный партнер в сфере недвижимости"
      description="Продажа, покупка, аренда недвижимости. Профессиональные услуги с гарантией результата"
      button-text="Разместить объявление"
      button-to="/add-property"
      secondary-button-text="Каталог объектов"
      secondary-button-to="/catalog"
    />

    <!-- Advantages Section -->
    <CommonAdvantagesSection
      title="НАШИ ПРЕИМУЩЕСТВА"
      :advantages="advantages"
    />

    <!-- How We Work Section -->
    <CommonHowWeWorkSection
      title="КАК МЫ РАБОТАЕМ"
      :steps="howWeWorkSteps"
    />

    <!-- Info Blocks Section -->
    <section class="bg-white dark:bg-gray-900 py-16 lg:py-20">
      <CommonContainer>
        <CommonInfoBlock :blocks="infoBlocks" />
      </CommonContainer>
    </section>

    <!-- Comparison Block Section - Lazy loaded -->
    <LazyCommonComparisonBlock
      calculation-text="Расчет на примере квартиры стоимостью 2 150 000 руб."
      left-column-title="С нами через Агентство"
      right-column-title="Самостоятельная продажа"
      :rows="comparisonRows"
      total-left="2 058 600 руб. через 1 день/3 мес."
      total-right="1 910 900 руб. через 180/365 дней"
    />

    <!-- FAQ Section - Lazy loaded -->
    <LazyCommonFAQSection
      title="ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ"
      :faq-items="faqItems"
    />

    <!-- Banks Section - Lazy loaded -->
    <LazyCommonBanksSection
      title="БАНКИ"
      :banks="banks"
    />

    <!-- Demand Evaluation Form Section - Lazy loaded -->
    <LazyFormsDemandEvaluationForm />

    <!-- Requests Slider Section - Lazy loaded -->
    <LazyCommonRequestsSliderSection
      title="ПОПУЛЯРНЫЕ ЗАПРОСЫ"
      :requests="requests"
    />

    <!-- Articles Section - Lazy loaded -->
    <LazyCommonArticlesSection
      :articles="articles"
    />
  </div>
</template>

<script setup lang="ts">
// Импортируем данные из моков
import { advantages } from '~/data/mocks/advantages'
import { howWeWorkSteps } from '~/data/mocks/workSteps'
import { banks } from '~/data/mocks/banks'
import { articles } from '~/data/mocks/articles'
import { requests } from '~/data/mocks/requests'
import { infoBlocks } from '~/data/mocks/infoBlocks'
import { comparisonRows } from '~/data/mocks/comparison'
import { faqItems } from '~/data/mocks/faq'

// SEO оптимизация
useHead({
  title: 'Estate - Сайт недвижимости | Продажа и покупка недвижимости',
  meta: [
    { 
      name: 'description', 
      content: 'Профессиональные услуги по продаже недвижимости. Быстрая оценка, безопасные сделки, опыт работы 20 лет. Продайте свою квартиру выгодно!' 
    },
    { 
      name: 'keywords', 
      content: 'недвижимость, продажа квартир, покупка недвижимости, оценка квартиры, агентство недвижимости' 
    },
    { property: 'og:title', content: 'Estate - Сайт недвижимости' },
    { property: 'og:description', content: 'Профессиональные услуги по продаже недвижимости' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name: 'Estate',
        description: 'Профессиональные услуги по продаже недвижимости',
        url: 'https://estate.ru',
        telephone: '+7 (999) 123-45-67',
        email: 'info@estate.ru',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'RU'
        }
      }),
      key: 'schema-org-realestate'
    }
  ]
})
</script>
