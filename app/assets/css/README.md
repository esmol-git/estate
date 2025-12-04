# Система цветов Estate

## 🎨 Централизованное управление цветами

Все цвета проекта определены в одном месте для легкого изменения темы.

## 📁 Файлы конфигурации:

1. **`tailwind.config.ts`** - конфигурация Tailwind CSS с кастомными цветами
2. **`app/assets/css/main.css`** - CSS переменные для использования в стилях
3. **`app/types/colors.ts`** - TypeScript константы для использования в коде

## 🎯 Использование цветов:

### В Tailwind классах:

```vue
<!-- Основные цвета -->
<div class="bg-primary-600 text-primary-50">...</div>
<div class="text-primary-600">...</div>

<!-- Семантические цвета -->
<div class="bg-success text-white">...</div>
<div class="bg-danger text-white">...</div>
<div class="bg-warning text-white">...</div>

<!-- Фоновые цвета -->
<div class="bg-background-secondary">...</div>
<div class="bg-background-dark">...</div>

<!-- Текстовые цвета -->
<p class="text-text-primary">...</p>
<p class="text-text-secondary">...</p>
<p class="text-text-light">...</p>
<p class="text-text-inverse">...</p>
```

### В CSS переменных:

```css
.my-element {
  background-color: var(--color-primary);
  color: var(--color-text-primary);
}
```

### В TypeScript:

```typescript
import { Colors } from '@/types/colors'

const primaryColor = Colors.primary[600]
```

## 🔄 Изменение цветовой схемы:

Чтобы изменить цвета во всем проекте, обновите:

1. **Tailwind конфиг** (`tailwind.config.ts`) - для классов Tailwind
2. **CSS переменные** (`app/assets/css/main.css`) - для CSS стилей
3. **TypeScript константы** (`app/types/colors.ts`) - для использования в коде

После изменения перезапустите dev-сервер.

## 📋 Доступные цвета:

- **Primary** (50-900) - основной цвет бренда
- **Secondary** (50-900) - вторичные цвета
- **Success** - зеленый для успешных действий
- **Danger** - красный для ошибок/опасности
- **Warning** - желтый для предупреждений
- **Background** - фоновые цвета
- **Text** - цвета текста




