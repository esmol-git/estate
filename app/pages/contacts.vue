<template>
  <CommonContainer>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ContactContactInfo title="Контакты" />
      <FormsContactForm @success="handleSuccess" @error="handleError" />
    </div>
  </CommonContainer>
</template>

<script setup lang="ts">
const handleSuccess = () => {
  // Можно добавить дополнительную логику при успешной отправке
  // Например, показать уведомление или перенаправить на другую страницу
}

const handleError = (error: any) => {
  // Можно добавить дополнительную логику при ошибке
  // Например, показать уведомление об ошибке
  // console.error('Ошибка отправки формы:', error)
}

useHead({
  title: 'Контакты Estate | Свяжитесь с нами для консультации по недвижимости',
  meta: [
    { 
      name: 'description', 
      content: 'Контактная информация Estate. Свяжитесь с нами для консультации по продаже, покупке или оценке недвижимости. Офисы в каждом районе города.' 
    },
    { 
      name: 'keywords', 
      content: 'контакты, связаться, телефон, адрес, офис, консультация по недвижимости' 
    },
    { property: 'og:title', content: 'Контакты Estate' },
    { property: 'og:description', content: 'Свяжитесь с нами для консультации по недвижимости' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://estate.ru/contacts' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        mainEntity: {
          '@type': 'Organization',
          name: 'Estate',
          telephone: '+7 (999) 123-45-67',
          email: 'info@estate.ru',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'RU'
          }
        }
      }),
      key: 'schema-org-contact'
    }
  ]
})
</script>

