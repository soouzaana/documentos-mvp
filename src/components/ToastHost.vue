<script setup lang="ts">
import { CircleCheck, Info, CircleAlert, X } from 'lucide-vue-next'
import { toasts, dismissToast } from '@/store/toast'
const icons = { success: CircleCheck, info: Info, error: CircleAlert }
const tones = { success: 'text-ok-600', info: 'text-plum-600', error: 'text-danger-600' }
</script>

<template>
  <div class="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-[360px] max-w-[calc(100vw-2.5rem)] flex-col gap-3" aria-live="polite">
    <div v-for="t in toasts" :key="t.id" class="pointer-events-auto flex animate-pop gap-3 rounded-2xl border border-line bg-white p-4 shadow-xl">
      <component :is="icons[t.tone]" :size="22" class="mt-0.5 shrink-0" :class="tones[t.tone]" />
      <div class="flex-1">
        <p class="text-sm font-bold text-ink">{{ t.title }}</p>
        <p v-if="t.message" class="mt-0.5 text-[13px] leading-snug text-ink-soft">{{ t.message }}</p>
      </div>
      <button class="self-start rounded-md p-1 text-ink-muted hover:bg-surface" aria-label="Fechar aviso" @click="dismissToast(t.id)"><X :size="16" /></button>
    </div>
  </div>
</template>
