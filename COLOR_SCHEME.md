# Цветовая схема проекта Estate

## 🎨 Основные цвета

### Primary (Красный) - #CD2628
**Использование:** Кнопки, призывы к действию (CTA)

Палитра:
- 50: `#fdf4f4`
- 100: `#f8dedf`
- 200: `#f0bebf`
- 300: `#e69394`
- 400: `#dc6769`
- 500: `#CD2628` ⭐ Основной цвет
- 600: `#b92224`
- 700: `#a41e20`
- 800: `#901b1c`
- 900: `#7b1718`

### Secondary (Синий) - #0961A0
**Использование:** Заголовки, ссылки, иконки, фоны, акценты

Палитра:
- 50: `#f3f7fa`
- 100: `#dae7f1`
- 200: `#b5d0e3`
- 300: `#84b0d0`
- 400: `#5390bd`
- 500: `#0961A0` ⭐ Основной цвет
- 600: `#085790`
- 700: `#074e80`
- 800: `#064470`
- 900: `#053a60`

## 📋 Правила использования

### ✅ Кнопки (Primary - Красный)
```vue
<UButton color="primary">Кнопка</UButton>
```
- Основные кнопки действий
- Призывы к действию (CTA)
- Важные действия

### ✅ Остальные элементы (Secondary - Синий)
```vue
<!-- Иконки -->
<Icon name="heroicons:home" class="text-secondary-600" />

<!-- Заголовки -->
<h1 class="text-secondary-700">Заголовок</h1>

<!-- Фоны -->
<div class="bg-secondary-600">...</div>

<!-- Ссылки -->
<a class="text-secondary-600 hover:text-secondary-700">Ссылка</a>
```

## 🔧 Где настроены цвета

1. **Tailwind Config:** `tailwind.config.ts`
   - Определяет палитры для `primary` и `secondary`

2. **TypeScript константы:** `app/types/colors.ts`
   - Централизованные константы цветов

3. **CSS переменные:** `app/assets/css/main.css`
   - CSS переменные для использования в стилях

## 🎯 Примеры использования

### Кнопки
```vue
<!-- Красная кнопка (primary) -->
<UButton color="primary">Купить</UButton>
<UButton color="primary" variant="outline">Подробнее</UButton>
```

### Иконки и акценты
```vue
<!-- Синие иконки (secondary) -->
<Icon name="heroicons:phone" class="text-secondary-600" />
<Icon name="heroicons:map-pin" class="text-secondary-500" />
```

### Фоны
```vue
<!-- Синий фон (secondary) -->
<div class="bg-secondary-600">...</div>
<div class="bg-gradient-to-r from-secondary-600 to-secondary-800">...</div>
```

### Текст
```vue
<!-- Синий текст (secondary) -->
<h2 class="text-secondary-700">Заголовок</h2>
<p class="text-secondary-600">Описание</p>
```

## 📝 Важно

- **Кнопки** всегда используют `primary` (красный)
- **Остальные элементы** используют `secondary` (синий)
- Не смешивайте цвета - следуйте правилам
- Для темной темы цвета автоматически адаптируются

---

**Цветовая схема настроена и готова к использованию!** 🎨




