<template>
  <div :class="containerClass">
    <div
      v-for="(block, index) in blocks"
      :key="index"
      class="bg-white dark:bg-gray-900 shadow-md hover:shadow-lg transition-shadow duration-300 rounded-lg"
      :class="[
        'p-6 lg:p-8',
        index < blocks.length - 1 ? 'mb-8 pb-8' : '',
        scrollAnimation ? 'scroll-animate scroll-fade-up' : ''
      ]"
    >
      <!-- Заголовок -->
      <h3
        v-if="block.title"
        class="text-2xl lg:text-3xl font-bold mb-4"
      >
        <span class="text-secondary-600 dark:text-secondary-400">{{ block.title.split(' ')[0] }}</span>
        <span v-if="block.title.split(' ').length > 1" class="text-gray-900 dark:text-white">
          {{ ' ' + block.title.split(' ').slice(1).join(' ') }}
        </span>
        <span class="block w-20 h-1 bg-secondary-600 dark:bg-secondary-400 mt-3 rounded-full"></span>
      </h3>

      <!-- Текст параграфа -->
      <p
        v-if="block.p"
        class="text-base lg:text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed"
      >
        {{ block.p }}
      </p>

      <!-- Маркированный список -->
      <ul
        v-if="block.ul && block.ul.length > 0"
        class="space-y-2 mb-4 list-disc list-inside text-base lg:text-lg text-gray-700 dark:text-gray-300"
      >
        <li
          v-for="(item, itemIndex) in block.ul"
          :key="itemIndex"
          class="leading-relaxed"
        >
          {{ item }}
        </li>
      </ul>

      <!-- Нумерованный список -->
      <ol
        v-if="block.ol && block.ol.length > 0"
        class="space-y-2 mb-4 list-decimal list-inside text-base lg:text-lg text-gray-700 dark:text-gray-300"
      >
        <li
          v-for="(item, itemIndex) in block.ol"
          :key="itemIndex"
          class="leading-relaxed"
        >
          {{ item }}
        </li>
      </ol>
    </div>

    <!-- Слот для дополнительного контента -->
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { InfoBlock } from '~/types'

interface Props {
  blocks: InfoBlock[]
  scrollAnimation?: boolean
  containerClass?: string
}

withDefaults(defineProps<Props>(), {
  blocks: () => [],
  scrollAnimation: true,
  containerClass: ''
})
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>

