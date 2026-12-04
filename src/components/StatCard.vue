<script setup lang="ts">
import type { DocStatus } from '@/types'
import { useCountUp } from '@/composables'
import TrafficLight from './TrafficLight.vue'

const props = defineProps<{ label: string; value: number; hint: string; status: DocStatus }>()
const shown = useCountUp(() => props.value)
const ring: Record<DocStatus, string> = { regular: 'before:bg-ok-500', warning: 'before:bg-warn-400', expired: 'before:bg-danger-500' }
</script>

<template>
  <div class="card relative overflow-hidden p-5 before:absolute before:inset-x-0 before:top-0 before:h-1" :class="ring[status]">
    <div class="flex items-start justify-between gap-3">
      <p class="text-sm font-semibold text-ink-soft">{{ label }}</p>
      <TrafficLight :status="status" />
    </div>
    <p class="mt-4 text-[40px] font-extrabold leading-none tracking-tight text-plum-900 tabular-nums">{{ shown }}</p>
    <p class="mt-3 text-[13px] leading-snug text-ink-muted">{{ hint }}</p>
  </div>
</template>
