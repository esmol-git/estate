<template>
  <ClientOnly>
    <Teleport to="body">
      <div class="fixed top-4 right-4 z-[9999] space-y-2">
        <TransitionGroup name="toast" tag="div">
          <UAlert
            v-for="toast in toasts"
            :key="toast.id"
            :color="getToastColor(toast.type)"
            :title="toast.title"
            :description="toast.description"
            :icon="getToastIcon(toast.type)"
            class="min-w-[300px] max-w-md shadow-lg cursor-pointer"
            closable
            @close="removeToast(toast.id)"
          />
        </TransitionGroup>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
import { useNotification } from '~/composables/useNotification'

const { toasts, removeToast } = useNotification()

const getToastColor = (type?: string) => {
  switch (type) {
    case 'success':
      return 'green'
    case 'error':
      return 'red'
    case 'warning':
      return 'yellow'
    case 'info':
      return 'blue'
    default:
      return 'gray'
  }
}

const getToastIcon = (type?: string) => {
  switch (type) {
    case 'success':
      return 'heroicons:check-circle'
    case 'error':
      return 'heroicons:x-circle'
    case 'warning':
      return 'heroicons:exclamation-triangle'
    case 'info':
      return 'heroicons:information-circle'
    default:
      return 'heroicons:bell'
  }
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.toast-enter-to,
.toast-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>

