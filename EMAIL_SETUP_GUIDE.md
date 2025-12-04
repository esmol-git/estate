# Полная инструкция по настройке отправки email

## 📋 Содержание

1. [Как работает система](#как-работает-система)
2. [Настройка Resend](#настройка-resend)
3. [Настройка DNS записей](#настройка-dns-записей)
4. [Настройка .env файла](#настройка-env-файла)
5. [Использование в формах](#использование-в-формах)
6. [Множественные формы](#множественные-формы)
7. [Решение проблем](#решение-проблем)

---

## 🎯 Как работает система

### Архитектура

В Nuxt.js бэкенд встроен через **Server API Routes**. Файлы в `app/server/api/` автоматически становятся API endpoints.

```
Форма на странице (клиент)
    ↓
POST запрос на /api/send-email
    ↓
app/server/api/send-email.post.ts (сервер)
    ↓
app/server/utils/email.ts (утилиты)
    ↓
Resend API (отправка email)
    ↓
Почтовый ящик получателя
```

### Структура файлов

```
app/
  server/
    api/
      send-email.post.ts    # API endpoint для всех форм
    utils/
      email.ts              # Утилиты для отправки email
  pages/
    contacts.vue            # Пример формы
```

---

## 🔧 Настройка Resend

### Шаг 1: Регистрация

1. Зайдите на https://resend.com
2. Зарегистрируйтесь или войдите
3. Перейдите в раздел "Domains"

### Шаг 2: Добавление домена

1. Нажмите "Add Domain"
2. Введите ваш домен (например: `esmolakov.ru`)
3. Выберите регион: **Ireland (eu-west-1)** (для России/Европы)
4. Нажмите "Add Domain"

### Шаг 3: Получение API ключа

1. Перейдите в "API Keys"
2. Создайте новый ключ
3. Скопируйте ключ (начинается с `re_`)

---

## 🌐 Настройка DNS записей

### Обязательные записи

После добавления домена в Resend, вам нужно добавить DNS записи в панели управления вашим доменом.

#### 1. DKIM (Domain Verification)

```
Тип: TXT
Имя (Хост): resend._domainkey
Значение: (скопируйте из Resend - длинная строка с p=)
TTL: 600 (или Auto)
```

**Важно:** Имя должно быть `resend._domainkey`, а не `resend._domainkey.esmolakov.ru` (система добавит домен автоматически).

#### 2. SPF (Enable Sending)

```
Тип: TXT
Имя (Хост): send
Значение: (скопируйте из Resend - начинается с v=spf1 include:amazonses.com)
TTL: 600 (или Auto)
```

**Важно:** Имя должно быть `send`, а не `send.esmolakov.ru`.

#### 3. MX для отправки (если требуется)

```
Тип: MX
Имя (Хост): send
Значение: (скопируйте из Resend - feedback-smtp.eu-west-1.amazonses.com)
Приоритет: 10
TTL: 600 (или Auto)
```

#### 4. DMARC (опционально, но рекомендуется)

```
Тип: TXT
Имя (Хост): _dmarc
Значение: v=DMARC1; p=none;
TTL: 600 (или Auto)
```

### Важные моменты

- ✅ Имена записей должны быть без домена (система добавит автоматически)
- ✅ Значения должны точно совпадать с Resend
- ✅ Не должно быть конфликтующих записей для одного поддомена
- ⏰ После добавления подождите 10-30 минут для распространения DNS

### Проверка DNS записей

1. **MXToolbox:** https://mxtoolbox.com/spf.aspx
   - Введите: `send.esmolakov.ru`
   - Должна показаться SPF запись

2. **DNS Checker:** https://dnschecker.org/
   - Выберите тип: TXT
   - Введите: `send.esmolakov.ru`

3. **Через командную строку:**
   ```bash
   nslookup -type=TXT send.esmolakov.ru
   nslookup -type=TXT resend._domainkey.esmolakov.ru
   ```

### Верификация в Resend

1. После добавления всех записей вернитесь в Resend
2. Нажмите "I've added the records"
3. Подождите 10-30 минут
4. Обновите страницу
5. Статусы должны измениться на "Verified" ✅

---

## ⚙️ Настройка .env файла

Создайте файл `.env` в корне проекта:

```env
# Email Configuration
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxxx
EMAIL_FROM=noreply@esmolakov.ru
EMAIL_TO=esmolakov65@gmail.com
```

### Параметры:

- **EMAIL_PROVIDER**: `resend` (или `smtp` для альтернативы)
- **RESEND_API_KEY**: Ваш API ключ из Resend (начинается с `re_`)
- **EMAIL_FROM**: Email адрес с вашего домена (после верификации)
- **EMAIL_TO**: Адрес, куда будут приходить заявки

### Важно:

- Для тестирования можно использовать `onboarding@resend.dev`
- После верификации домена используйте адрес с вашего домена: `noreply@esmolakov.ru`
- Не коммитьте `.env` в git (добавьте в `.gitignore`)

---

## 📝 Использование в формах

### Пример формы

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <UInput v-model="form.name" placeholder="Имя" required />
    <UInput v-model="form.email" type="email" placeholder="Email" required />
    <UTextarea v-model="form.message" placeholder="Сообщение" required />
    <UButton type="submit" :loading="isLoading">
      {{ isLoading ? 'Отправка...' : 'Отправить' }}
    </UButton>
  </form>
</template>

<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  message: ''
})

const isLoading = ref(false)

const handleSubmit = async () => {
  try {
    isLoading.value = true

    const response = await $fetch('/api/send-email', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        message: form.message,
        type: 'contact' // Тип формы
      }
    })

    // Успех
    alert('Сообщение отправлено!')
    
    // Очистить форму
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (error: any) {
    // Ошибка
    alert('Ошибка: ' + (error.data?.message || error.message))
  } finally {
    isLoading.value = false
  }
}
</script>
```

---

## 🔄 Множественные формы

### Один endpoint для всех форм

Все формы на сайте используют один API endpoint: `/api/send-email`

Различие между формами происходит через поле `type`:

```typescript
// Контактная форма
{
  type: 'contact',
  name: '...',
  email: '...',
  message: '...'
}

// Форма обратного звонка
{
  type: 'callback',
  name: '...',
  phone: '...',
  preferredTime: '...'
}

// Форма размещения объявления
{
  type: 'ad',
  name: '...',
  email: '...',
  propertyType: '...'
}
```

### Преимущества:

- ✅ Один файл вместо множества
- ✅ Единая логика валидации и обработки ошибок
- ✅ Легко расширять - просто добавляете новый `type`
- ✅ Меньше дублирования кода

---

## 🔍 Решение проблем

### Проблема: 404 ошибка для /api/send-email

**Решение:**
1. Убедитесь, что файл `app/server/api/send-email.post.ts` существует
2. Очистите кэш: `rmdir /s /q .nuxt`
3. Перезапустите сервер: `npm run dev`

### Проблема: DNS записи не верифицируются

**Решение:**
1. Проверьте, что имена записей правильные (`send`, `resend._domainkey`, не с доменом)
2. Проверьте значения через онлайн-сервисы (MXToolbox, DNS Checker)
3. Убедитесь, что нет конфликтующих записей
4. Подождите 10-30 минут для распространения DNS

### Проблема: Письма попадают в спам

**Решение:**
1. Настройте свой домен в Resend (не используйте `onboarding@resend.dev`)
2. Добавьте все DNS записи (SPF, DKIM, DMARC)
3. Отправьте несколько тестовых писем и отмечайте их как "Не спам"
4. После настройки домена письма не будут попадать в спам

### Проблема: Ошибка "Missing required SPF records"

**Решение:**
1. Проверьте, что SPF запись добавлена для поддомена `send`
2. Имя должно быть `send`, а не `send.esmolakov.ru`
3. Значение должно точно совпадать с Resend
4. Подождите распространения DNS (10-30 минут)

---

## 📚 Полезные ссылки

- **Resend Dashboard:** https://resend.com/domains
- **Resend API Docs:** https://resend.com/docs
- **MXToolbox SPF Check:** https://mxtoolbox.com/spf.aspx
- **DNS Checker:** https://dnschecker.org/

---

## ✅ Чеклист настройки

- [ ] Зарегистрирован аккаунт в Resend
- [ ] Добавлен домен в Resend
- [ ] Получен API ключ
- [ ] Добавлены DNS записи (DKIM, SPF, MX, DMARC)
- [ ] DNS записи верифицированы в Resend
- [ ] Создан `.env` файл с настройками
- [ ] Обновлен `EMAIL_FROM` на адрес с вашего домена
- [ ] Протестирована отправка письма
- [ ] Письма не попадают в спам

---

**Готово!** Теперь все формы на сайте будут отправлять письма через Resend на ваш email.




