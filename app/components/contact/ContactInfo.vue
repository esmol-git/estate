<template>
  <UCard>
    <template #header>
      <h1 class="text-4xl font-bold">
        <span class="text-secondary-600 dark:text-secondary-400">{{ title.split(' ')[0] }}</span>
        <span v-if="title.split(' ').length > 1" class="text-gray-900 dark:text-white">
          {{ ' ' + title.split(' ').slice(1).join(' ') }}
        </span>
        <span class="block w-24 h-1 bg-secondary-600 dark:bg-secondary-400 mt-4 rounded-full"></span>
      </h1>
    </template>
    
    <div class="space-y-4">
      <div 
        v-for="(contact, index) in contacts" 
        :key="index"
        class="flex items-center gap-3"
      >
        <Icon 
          :name="contact.icon" 
          class="w-6 h-6 text-secondary-600 dark:text-secondary-400" 
        />
        <div>
          <p class="font-semibold">{{ contact.label }}</p>
          <p class="text-gray-600 dark:text-gray-400">{{ contact.value }}</p>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
interface Contact {
  label: string
  value: string
  icon: string
}

interface Props {
  title?: string
  contacts?: Contact[]
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Контакты',
  contacts: () => [
    {
      label: 'Телефон',
      value: '+7 (999) 123-45-67',
      icon: 'heroicons:phone'
    },
    {
      label: 'Email',
      value: 'info@estate.ru',
      icon: 'heroicons:envelope'
    },
    {
      label: 'Адрес',
      value: 'г. Москва, ул. Примерная, д. 1',
      icon: 'heroicons:map-pin'
    }
  ]
})
</script>

