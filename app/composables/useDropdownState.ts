/**
 * Глобальное состояние для управления выпадающими меню
 * Гарантирует, что открыто только одно меню одновременно
 */
import { ref } from 'vue'

export const globalOpenDropdownId = ref<string | null>(null)




