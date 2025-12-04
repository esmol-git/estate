<template>
  <section class="py-8">
    <h2 class="text-2xl lg:text-3xl font-bold mb-6 text-gray-900 dark:text-white">
      Похожие объекты
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <EstatePropertyCard
        v-for="property in properties"
        :key="property.id"
        :property="property"
        @view="handleViewProperty"
        @favorite="handleToggleFavorite"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Property } from '~/types'

interface Props {
  properties: Property[]
  currentPropertyId: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  view: [property: Property]
  favorite: [property: Property]
}>()

const handleViewProperty = (property: Property) => {
  emit('view', property)
  navigateTo(`/property/${property.id}`)
}

const handleToggleFavorite = (property: Property) => {
  emit('favorite', property)
}
</script>




