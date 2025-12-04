# Структура компонентов проекта

## 📁 Организация компонентов

Проект разделен на логические группы компонентов для лучшей поддержки и развития:

```
app/components/
  ├── common/              # Общие переиспользуемые компоненты
  │   ├── HeroSection.vue  # Hero секция с заголовком и кнопкой
  │   ├── Section.vue      # Обертка для секций с заголовком
  │   └── Container.vue    # Контейнер с отступами
  │
  ├── forms/               # Компоненты форм
  │   └── ContactForm.vue  # Форма контактов с валидацией и отправкой
  │
  ├── estate/              # Компоненты для недвижимости
  │   └── PropertyFilters.vue  # Фильтры поиска недвижимости
  │
  ├── contact/             # Компоненты для контактов
  │   └── ContactInfo.vue  # Блок с контактной информацией
  │
  ├── ui/                  # UI компоненты-обертки
  │   ├── Modal.vue       # Переиспользуемое модальное окно
  │   └── Dropdown.vue    # Переиспользуемое выпадающее меню
  │
  └── ColorModeButton.vue # Кнопка переключения темы (уже был)
```

## 🎯 Использование компонентов

### HeroSection

```vue
<HeroSection
  title="Заголовок"
  description="Описание"
  button-text="Текст кнопки"
  button-to="/path"
/>
```

### Section

```vue
<Section title="Заголовок секции">
  <!-- Контент секции -->
</Section>
```

### Container

```vue
<Container padding="lg">
  <!-- Контент с отступами -->
</Container>
```

**Параметры padding:** `none`, `sm`, `md`, `lg`, `xl`

### ContactForm

```vue
<ContactForm
  title="Свяжитесь с нами"
  submit-text="Отправить"
  form-type="contact"
  show-validation
  @success="handleSuccess"
  @error="handleError"
/>
```

### ContactInfo

```vue
<ContactInfo
  title="Контакты"
  :contacts="[
    { label: 'Телефон', value: '+7...', icon: 'heroicons:phone' }
  ]"
/>
```

### PropertyFilters

```vue
<PropertyFilters
  :filters="filters"
  @apply="handleApply"
  @reset="handleReset"
/>
```

### Modal

```vue
<Modal v-model="isOpen" title="Заголовок">
  <p>Содержимое модального окна</p>
  <template #footer>
    <UButton @click="isOpen = false">Закрыть</UButton>
  </template>
</Modal>
```

### Dropdown

```vue
<Dropdown :items="items">
  <template #trigger="{ open, toggle }">
    <UButton @click="toggle">Меню</UButton>
  </template>
</Dropdown>
```

## ✅ Преимущества новой структуры

1. **Переиспользование:** Компоненты можно использовать на разных страницах
2. **Поддержка:** Легче найти и исправить баги
3. **Читаемость:** Страницы стали короче и понятнее
4. **Масштабируемость:** Легко добавлять новый функционал
5. **Тестирование:** Компоненты можно тестировать отдельно

## 📊 Сравнение до и после

### До рефакторинга

**contacts.vue:** 115 строк
- Вся логика формы встроена в страницу
- Контактная информация дублируется
- Сложно переиспользовать

### После рефакторинга

**contacts.vue:** 15 строк
```vue
<Container padding="lg">
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <ContactInfo />
    <ContactForm @success="handleSuccess" />
  </div>
</Container>
```

## 🔄 Следующие шаги

1. ✅ Созданы основные компоненты
2. ✅ Обновлены страницы contacts и catalog
3. ✅ Частично обновлена страница index
4. ⏳ Создать компоненты для демонстрации (если нужны)
5. ⏳ Создать PropertyCard для каталога
6. ⏳ Добавить больше переиспользуемых компонентов по мере необходимости

## 📝 Рекомендации

- Используйте компоненты из `common/` для базовой структуры
- Используйте компоненты из `forms/` для всех форм на сайте
- Используйте компоненты из `estate/` для функционала недвижимости
- Создавайте новые компоненты в соответствующих папках
- Документируйте пропсы и события компонентов

---

**Проект готов к дальнейшему развитию!** 🚀




