<template>
  <div class="relative" ref="containerRef">
    <UButton
      :variant="isActive ? 'solid' : 'ghost'"
      :color="isActive ? 'primary' : 'neutral'"
      size="md"
      class="cursor-pointer"
      @click.stop="toggleDropdown"
    >
      {{ label }}
      <Icon
        name="heroicons:chevron-down"
        class="w-4 h-4 ml-1 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </UButton>

    <!-- Выпадающее меню -->
    <ClientOnly>
      <Teleport to="body">
        <Transition
          enter-active-class="transition ease-out duration-200"
          enter-from-class="opacity-0 translate-y-1 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition ease-in duration-150"
          leave-from-class="opacity-100 translate-y-0 scale-100"
          leave-to-class="opacity-0 translate-y-1 scale-95"
        >
          <div
            v-if="isOpen"
            ref="dropdownRef"
            class="fixed w-64 bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-[9999] py-2"
            :style="dropdownStyle"
            @click.stop
          >
          <NuxtLink
            v-for="item in items"
            :key="item.to || item.label"
            :to="item.to"
            class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            @click="closeDropdown"
          >
            <Icon
              v-if="item.icon"
              :name="item.icon"
              class="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0"
            />
            <div class="flex-1">
              <div class="font-medium">{{ item.label }}</div>
              <div
                v-if="item.description"
                class="text-xs text-gray-500 dark:text-gray-400 mt-0.5"
              >
                {{ item.description }}
              </div>
            </div>
            <Icon
              v-if="item.to"
              name="heroicons:chevron-right"
              class="w-4 h-4 text-gray-400 flex-shrink-0"
            />
          </NuxtLink>
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { globalOpenDropdownId } from '~/composables/useDropdownState'

interface DropdownItem {
  label: string
  to?: string
  icon?: string
  description?: string
}

interface Props {
  label: string
  items: DropdownItem[]
}

const props = defineProps<Props>()

const route = useRoute()
const dropdownRef = ref<HTMLElement | null>(null)
const containerRef = ref<HTMLElement | null>(null)
const dropdownStyle = ref({ top: '0px', left: '0px' })

const dropdownId = `dropdown-${props.label}`

const isOpen = computed(() => globalOpenDropdownId.value === dropdownId)

const isActive = computed(() => {
  return props.items.some(item => item.to && route.path.startsWith(item.to))
})

const updateDropdownPosition = () => {
  if (!containerRef.value || !isOpen.value) return
  
  nextTick(() => {
    if (!containerRef.value) return
    
    const containerRect = containerRef.value.getBoundingClientRect()
    dropdownStyle.value = {
      top: `${containerRect.bottom + 8}px`,
      left: `${containerRect.left}px`
    }
  })
}

const toggleDropdown = () => {
  if (isOpen.value) {
    globalOpenDropdownId.value = null
  } else {
    // Закрываем все другие меню перед открытием текущего
    globalOpenDropdownId.value = dropdownId
    updateDropdownPosition()
  }
}

const closeDropdown = () => {
  if (globalOpenDropdownId.value === dropdownId) {
    globalOpenDropdownId.value = null
  }
}

// Закрываем при клике вне компонента
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (globalOpenDropdownId.value && 
      containerRef.value && 
      !containerRef.value.contains(target) &&
      dropdownRef.value &&
      !dropdownRef.value.contains(target)) {
    // Закрываем все меню
    globalOpenDropdownId.value = null
  }
}

// Обновляем позицию при изменении размера окна и прокрутке
const handleResize = () => {
  if (isOpen.value) {
    updateDropdownPosition()
  }
}

const handleScroll = () => {
  if (isOpen.value) {
    updateDropdownPosition()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleScroll, true)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleScroll, true)
})

watch(isOpen, (newValue) => {
  if (newValue) {
    updateDropdownPosition()
  }
})
</script>
