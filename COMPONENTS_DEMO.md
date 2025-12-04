# Демонстрация компонентов и возможностей

## ✅ Установленные и настроенные модули:

### Основные модули:
- ✅ **@nuxt/ui** - UI компоненты (включает Tailwind CSS и иконки)
- ✅ **@nuxt/image** - оптимизация изображений
- ✅ **@pinia/nuxt** - управление состоянием
- ✅ **@vueuse/motion** - анимации

### Библиотеки:
- ✅ **swiper** - слайдеры
- ✅ **vue-easy-lightbox** - lightbox для галерей
- ✅ **@vuelidate/core** + **@vuelidate/validators** - валидация форм
- ✅ **@vueuse/core** - композаблы
- ✅ **date-fns** - работа с датами
- ✅ **sass** - препроцессор CSS

## 🎨 Демонстрация на главной странице:

### 1. Nuxt UI Компоненты:
- **Кнопки** - различные варианты (default, primary, success, danger, outline, ghost)
- **Поля ввода** - UInput, UTextarea
- **Иконки** - через компонент `<Icon>` (heroicons)
- **Карточки** - UCard компонент
- **Бейджи** - UBadge с разными цветами
- **Уведомления** - UAlert с разными типами

### 2. Валидация форм (Vuelidate):
- Реактивная валидация
- Проверка обязательных полей
- Валидация email
- Отображение ошибок

### 3. Оптимизация изображений (@nuxt/image):
- Компонент `<NuxtImg>` для оптимизированных изображений
- Автоматическая конвертация в WebP
- Lazy loading

### 4. Работа с датами (date-fns):
- Форматирование дат
- Различные форматы вывода

### 5. VueUse Композаблы:
- **useMouse** - отслеживание позиции мыши
- **useCounter** - счетчик с методами increment/decrement

### 6. Анимации (@vueuse/motion):
- **v-motion-slide-top** - появление сверху
- **v-motion-slide-left** - появление слева
- **v-motion-slide-right** - появление справа
- **v-motion-fade** - плавное появление
- **v-motion-pop** - эффект увеличения
- Задержки анимаций через `:delay`

### 7. Pinia Store:
- Создан пример store для счетчика
- Методы: increment, decrement, reset
- Реактивное состояние

## 📁 Структура файлов:

```
app/
  pages/
    index.vue          # Демо-страница со всеми компонентами
  layouts/
    default.vue        # Layout с Header и Footer
  stores/
    counter.ts         # Пример Pinia store
  plugins/
    motion.client.ts   # Плагин для @vueuse/motion
```

## 🚀 Запуск:

```bash
npm run dev
```

Откройте http://localhost:3000 в браузере для просмотра демонстрации.

## 📝 Использование компонентов:

### Nuxt UI:
```vue
<UButton color="primary">Кнопка</UButton>
<UInput v-model="value" placeholder="Введите текст" />
<UCard>Контент карточки</UCard>
<Icon name="heroicons:home" />
```

### Vuelidate:
```vue
<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'

const form = reactive({ email: '' })
const rules = { email: { required, email } }
const v$ = useVuelidate(rules, form)
</script>
```

### Motion:
```vue
<div v-motion-slide-top :delay="100">
  Анимированный элемент
</div>
```

### Pinia:
```vue
<script setup>
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
</script>
```

## ✨ Все готово к разработке!




