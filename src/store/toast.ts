import { ref } from 'vue'

export interface Toast {
  id: number
  title: string
  message?: string
  tone: 'success' | 'info' | 'error'
}

export const toasts = ref<Toast[]>([])
let seq = 0

export function pushToast(t: Omit<Toast, 'id'>, ms = 5200) {
  const id = ++seq
  toasts.value.push({ ...t, id })
  setTimeout(() => dismissToast(id), ms)
}

export function dismissToast(id: number) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}
