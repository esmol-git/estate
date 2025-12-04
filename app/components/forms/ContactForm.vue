<template>
  <UCard>
    <template #header>
      <h2 class="text-2xl font-semibold">{{ title }}</h2>
    </template>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <UInput 
          v-model="form.name" 
          placeholder="Ваше имя" 
          required 
          :error="v$.name.$error ? v$.name.$errors[0]?.$message : undefined"
        />
        <p v-if="v$.name.$error" class="text-red-500 text-xs mt-1">
          {{ v$.name.$errors[0]?.$message }}
        </p>
      </div>
      
      <div>
        <UInput 
          v-model="form.email" 
          type="email" 
          placeholder="Email" 
          required 
          :error="v$.email.$error ? v$.email.$errors[0]?.$message : undefined"
        />
        <p v-if="v$.email.$error" class="text-red-500 text-xs mt-1">
          {{ v$.email.$errors[0]?.$message }}
        </p>
      </div>
      
      <div>
        <UTextarea 
          v-model="form.message" 
          placeholder="Сообщение" 
          required 
          :error="v$.message.$error ? v$.message.$errors[0]?.$message : undefined"
        />
        <p v-if="v$.message.$error" class="text-red-500 text-xs mt-1">
          {{ v$.message.$errors[0]?.$message }}
        </p>
      </div>
      
      <UButton 
        type="submit" 
        color="primary" 
        size="md"
        block
        class="cursor-pointer"
        :loading="isLoading"
        :disabled="isLoading"
      >
        {{ isLoading ? 'Отправка...' : submitText }}
      </UButton>
    </form>
  </UCard>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { required, minLength, email } from '@vuelidate/validators'
import { useNotification } from '~/composables/useNotification'

interface Props {
  title?: string
  submitText?: string
  formType?: string
  showValidation?: boolean
  propertyId?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Свяжитесь с нами',
  submitText: 'Отправить',
  formType: 'contact',
  showValidation: false
})

const emit = defineEmits<{
  submit: [data: { name: string; email: string; message: string; type: string }]
  success: []
  error: [error: any]
}>()

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const isLoading = ref(false)

// Правила валидации Vuelidate
const rules = computed(() => ({
  name: {
    required,
    minLength: minLength(2)
  },
  email: {
    required,
    email
  },
  message: {
    required,
    minLength: minLength(10)
  }
}))

// Инициализация Vuelidate
const v$ = useVuelidate(rules, form)

// Toast уведомления
const { success, error: showError } = useNotification()

const handleSubmit = async () => {
  // Валидация формы
  const isFormValid = await v$.value.$validate()
  if (!isFormValid) {
    return
  }

  try {
    isLoading.value = true

    const response = await $fetch('/api/send-email', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        message: form.message,
        type: props.formType,
        propertyId: props.propertyId
      }
    })

    emit('submit', {
      name: form.name,
      email: form.email,
      message: form.message,
      type: props.formType
    })

    emit('success')

    // Показать уведомление об успехе
    success('Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'Успешно!')

    // Очистить форму
    form.name = ''
    form.email = ''
    form.message = ''
    v$.value.$reset()
  } catch (err: any) {
    emit('error', err)
    
    // Показать ошибку
    showError(
      err.data?.message || err.message || 'Не удалось отправить сообщение. Попробуйте позже.',
      'Ошибка отправки'
    )
  } finally {
    isLoading.value = false
  }
}
</script>

