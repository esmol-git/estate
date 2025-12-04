<template>
  <div class="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors">
    <!-- Header -->
    <header
      :class="{
        'header-scrolled': isScrolled,
        'header-compact': isScrolled,
        'header-visible': isHeaderVisible
      }"
      class="sticky top-0 z-[60] bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-all duration-300 ease-out shadow-sm will-change-transform"
    >
      <!-- Верхний уровень header -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-100 max-h-20"
        enter-to-class="opacity-100 max-h-20"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="opacity-100 max-h-20"
        leave-to-class="opacity-0 max-h-0 overflow-hidden"
      >
        <div
          v-if="!isScrolled"
          class="bg-secondary-600 dark:bg-secondary-800 text-white py-2 hidden lg:block"
        >
          <div class="container mx-auto px-4">
            <div class="flex items-center justify-between text-sm">
              <div class="flex items-center gap-6">
                <a href="tel:+79991234567" class="flex items-center gap-2 hover:text-secondary-200 transition-colors">
                  <Icon name="heroicons:phone" class="w-4 h-4" />
                  <span>+7 (999) 123-45-67</span>
                </a>
                <a href="mailto:info@estate.ru" class="flex items-center gap-2 hover:text-secondary-200 transition-colors">
                  <Icon name="heroicons:envelope" class="w-4 h-4" />
                  <span>info@estate.ru</span>
                </a>
              </div>
              <div class="flex items-center gap-4">
                <NuxtLink to="/wanted" class="hover:text-secondary-200 transition-colors">
                  Раздел "Ищу"
                </NuxtLink>
                <NuxtLink to="/evaluate" class="hover:text-secondary-200 transition-colors">
                  Оценить квартиру
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Основной уровень header -->
      <div class="container mx-auto px-4">
        <div
          class="flex items-center justify-between header-content"
          :class="{ 'header-content-compact': isScrolled }"
        >
          <!-- Логотип -->
          <div class="flex items-center gap-2 header-logo-container">
            <NuxtLink to="/" class="flex items-center gap-2 transition-transform duration-300 hover:scale-105">
              <div class="header-logo-wrapper">
                <NuxtImg
                  src="/images/main/logo.png"
                  alt="Estate"
                  width="150"
                  height="40"
                  loading="eager"
                  preload
                  format="webp"
                  class="header-logo-image"
                  placeholder="/images/placeholder.svg"
                />
              </div>
            </NuxtLink>
          </div>

          <!-- Мобильное меню кнопка -->
          <div class="lg:hidden">
            <UButton
              icon="heroicons:bars-3"
              color="neutral"
              variant="ghost"
              size="md"
              class="cursor-pointer"
              @click="isMobileMenuOpen = true"
            />
          </div>

          <!-- Десктопное меню -->
          <nav class="hidden lg:flex items-center gap-1">
            <UButton
              to="/"
              :variant="route.path === '/' ? 'solid' : 'ghost'"
              :color="route.path === '/' ? 'primary' : 'neutral'"
              size="md"
              class="cursor-pointer"
            >
              Главная
            </UButton>
            
            <!-- Каталог с выпадающим меню -->
            <CommonHeaderDropdown
              label="Каталог"
              :items="catalogItems"
            />
            
            <!-- Услуги с выпадающим меню -->
            <CommonHeaderDropdown
              label="Услуги"
              :items="servicesItems"
            />
            
            <UButton
              to="/wanted"
              :variant="route.path.startsWith('/wanted') ? 'solid' : 'ghost'"
              :color="route.path.startsWith('/wanted') ? 'primary' : 'neutral'"
              size="md"
              class="cursor-pointer"
            >
              Ищу
            </UButton>
            
            <UButton
              to="/about"
              :variant="route.path === '/about' ? 'solid' : 'ghost'"
              :color="route.path === '/about' ? 'primary' : 'neutral'"
              size="md"
              class="cursor-pointer"
            >
              О нас
            </UButton>
            
            <UButton
              to="/contacts"
              :variant="route.path === '/contacts' ? 'solid' : 'ghost'"
              :color="route.path === '/contacts' ? 'primary' : 'neutral'"
              size="md"
              class="cursor-pointer"
            >
              Контакты
            </UButton>
          </nav>

          <!-- Правые кнопки -->
          <div class="flex items-center gap-2 sm:gap-3">
            <UColorModeButton />
            <UButton 
              to="/add-property"
              color="primary" 
              size="md"
              class="cursor-pointer hidden sm:inline-flex header-add-button"
              :class="{ 'header-add-button-compact': isScrolled }"
            >
              <Icon name="heroicons:plus" class="w-4 h-4 mr-1" />
              <span class="header-add-button-text-full">Разместить объявление</span>
              <span class="header-add-button-text-short">Разместить</span>
            </UButton>
            <UButton 
              to="/add-property"
              color="primary" 
              size="sm" 
              class="cursor-pointer sm:hidden"
              icon="heroicons:plus"
            />
          </div>
        </div>
      </div>
    </header>

    <!-- Drawer с NavigationMenu -->
    <UDrawer 
      :model-value="isMobileMenuOpen"
      @update:model-value="isMobileMenuOpen = $event"
      side="right"
    >
      <template #title>
        Меню навигации
      </template>
      
      <template #description>
        Основное меню сайта с разделами и услугами
      </template>
      
      <template #header>
        <div class="flex items-center justify-between w-full">
          <h2 class="text-lg font-bold">Меню</h2>
          <UButton
            icon="heroicons:x-mark"
            color="neutral"
            variant="ghost"
            size="sm"
            @click="isMobileMenuOpen = false"
            aria-label="Закрыть меню"
          />
        </div>
      </template>
      
      <div class="flex flex-col h-full">
        <div class="flex-1 overflow-y-auto p-4" @click="handleMenuLinkClick">
          <UNavigationMenu
            :items="mobileMenuItems"
            orientation="vertical"
          />
        </div>
        
        <div class="p-4 border-t">
          <UButton
            to="/add-property"
            color="primary"
            size="md"
            block
            @click="isMobileMenuOpen = false"
          >
            Разместить объявление
          </UButton>
        </div>
      </div>
    </UDrawer>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4">Estate</h3>
            <p class="text-gray-400">Ваш надежный партнер в сфере недвижимости</p>
          </div>
          <div>
            <h3 class="text-xl font-bold mb-4">Навигация</h3>
            <ul class="space-y-2 text-gray-400">
              <li>
                <UButton to="/" variant="link" color="neutral" size="md" class="cursor-pointer text-white hover:text-white">Главная</UButton>
              </li>
              <li>
                <UButton to="/catalog" variant="link" color="neutral" size="md" class="cursor-pointer text-white hover:text-white">Каталог</UButton>
              </li>
              <li>
                <UButton to="/about" variant="link" color="neutral" size="md" class="cursor-pointer text-white hover:text-white">О нас</UButton>
              </li>
              <li>
                <UButton to="/contacts" variant="link" color="neutral" size="md" class="cursor-pointer text-white hover:text-white">Контакты</UButton>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="text-xl font-bold mb-4">Контакты</h3>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center gap-2">
                <Icon name="heroicons:phone" class="w-5 h-5" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li class="flex items-center gap-2">
                <Icon name="heroicons:envelope" class="w-5 h-5" />
                <span>info@estate.ru</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="text-center text-gray-400 pt-8 mt-8 border-t border-gray-800">
          <p>&copy; 2024 Estate. Все права защищены.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useWindowScroll, useThrottleFn } from '@vueuse/core'

const route = useRoute()

// Отслеживание скролла для изменения стиля header
const { y } = useWindowScroll()
const isScrolledRaw = ref(false)

// Используем throttle для плавности - увеличиваем интервал для уменьшения дергания
const updateScrolled = useThrottleFn(() => {
  isScrolledRaw.value = y.value > 50
}, 50) // Обновляем каждые 50ms для плавности без дергания

const isScrolled = computed(() => isScrolledRaw.value)

// Подписываемся на изменения скролла
watch(y, () => {
  updateScrolled()
}, { immediate: true })

// Анимация появления header
const isHeaderVisible = ref(false)

// Состояние мобильного меню - обязательно false по умолчанию
const isMobileMenuOpen = ref(false)

onMounted(() => {
  isHeaderVisible.value = true
  // Убеждаемся, что меню закрыто при монтировании
  isMobileMenuOpen.value = false
})

// Закрываем меню при навигации
watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})

// Закрываем меню при клике на ссылку
const handleMenuLinkClick = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  const link = target.closest('a[href]')
  if (link) {
    setTimeout(() => {
      isMobileMenuOpen.value = false
    }, 100)
  }
}

// Категории для выпадающего меню "Каталог"
const catalogItems = [
  {
    label: 'Все объекты',
    to: '/catalog',
    icon: 'heroicons:home',
    description: 'Весь каталог недвижимости'
  },
  {
    label: 'Квартиры',
    to: '/catalog?type=apartment',
    icon: 'heroicons:building-office-2',
    description: 'Квартиры в продажу'
  },
  {
    label: 'Дома и коттеджи',
    to: '/catalog?type=house',
    icon: 'heroicons:home-modern',
    description: 'Дома, коттеджи, таунхаусы'
  },
  {
    label: 'Коммерческая',
    to: '/catalog?type=commercial',
    icon: 'heroicons:briefcase',
    description: 'Офисы, магазины, склады'
  },
  {
    label: 'Земля',
    to: '/catalog?type=land',
    icon: 'heroicons:map',
    description: 'Земельные участки'
  }
]

// Услуги для выпадающего меню
const servicesItems = [
  {
    label: 'Продать недвижимость',
    to: '/services/sell',
    icon: 'heroicons:arrow-trending-up',
    description: 'Помощь в продаже'
  },
  {
    label: 'Срочный выкуп',
    to: '/services/quick-sale',
    icon: 'heroicons:bolt',
    description: 'Быстрая продажа'
  },
  {
    label: 'Купить недвижимость',
    to: '/services/buy',
    icon: 'heroicons:shopping-cart',
    description: 'Подбор объектов'
  },
  {
    label: 'Обмен недвижимости',
    to: '/services/exchange',
    icon: 'heroicons:arrow-path',
    description: 'Обмен квартиры на дом'
  },
  {
    label: 'Ипотека',
    to: '/services/mortgage',
    icon: 'heroicons:document-text',
    description: 'Одобрение ипотеки'
  },
  {
    label: 'Аренда',
    to: '/services/rent',
    icon: 'heroicons:key',
    description: 'Сдать или снять'
  },
  {
    label: 'Проверка недвижимости',
    to: '/services/check',
    icon: 'heroicons:shield-check',
    description: 'Юридическая проверка'
  },
  {
    label: 'Ремонт',
    to: '/services/repair',
    icon: 'heroicons:wrench-screwdriver',
    description: 'Ремонт квартир'
  },
  {
    label: 'Страхование',
    to: '/services/insurance',
    icon: 'heroicons:shield-exclamation',
    description: 'Страхование недвижимости'
  },
  {
    label: 'Оценка',
    to: '/services/valuation',
    icon: 'heroicons:calculator',
    description: 'Оценка стоимости'
  }
]

// Структура данных для мобильного NavigationMenu
// Формат: NavigationMenuItem[][] - массив групп, каждая группа - массив элементов
const mobileMenuItems = computed(() => {
  return [
    // Группа 1: Главная
    [
      {
        label: 'Главная',
        to: '/',
        icon: 'heroicons:home'
      }
    ],
    // Группа 2: Каталог с подменю
    [
      {
        label: 'Каталог',
        icon: 'heroicons:building-office-2',
        children: catalogItems.map(item => ({
          label: item.label,
          to: item.to,
          icon: item.icon
        }))
      }
    ],
    // Группа 3: Услуги с подменю
    [
      {
        label: 'Услуги',
        icon: 'heroicons:briefcase',
        children: servicesItems.map(item => ({
          label: item.label,
          to: item.to,
          icon: item.icon
        }))
      }
    ],
    // Группа 4: Ищу
    [
      {
        label: 'Ищу',
        to: '/wanted',
        icon: 'heroicons:magnifying-glass'
      }
    ],
    // Группа 5: О нас
    [
      {
        label: 'О нас',
        to: '/about',
        icon: 'heroicons:information-circle'
      }
    ],
    // Группа 6: Контакты
    [
      {
        label: 'Контакты',
        to: '/contacts',
        icon: 'heroicons:phone'
      }
    ]
  ]
})
</script>
