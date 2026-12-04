<script setup lang="ts">
import { computed } from 'vue'
import type { DocumentItem } from '@/types'
import { daysUntil } from '@/utils/dates'
import { statusOf } from '@/utils/status'

const props = defineProps<{ docs: DocumentItem[] }>()
const emit = defineEmits<{ (e: 'view', doc: DocumentItem): void }>()

const MIN = -30
const MAX = 365
const pct = (d: number) => ((Math.max(MIN, Math.min(MAX, d)) - MIN) / (MAX - MIN)) * 100
const todayPct = pct(0)
const warnPct = pct(60)
const ticks = [
  { label: 'Hoje', at: pct(0) },
  { label: '60 dias', at: pct(60) },
  { label: '6 meses', at: pct(180) },
  { label: '12 meses', at: pct(365) },
]
const dot = { regular: 'bg-ok-500', warning: 'bg-warn-400', expired: 'bg-danger-500' }
const line = { regular: 'bg-ok-500/60', warning: 'bg-warn-500/70', expired: 'bg-danger-500/60' }

const items = computed(() =>
  props.docs
    .map((doc) => ({ doc, days: daysUntil(doc.dueDate), status: statusOf(doc.dueDate) }))
    .sort((a, b) => a.days - b.days)
    .map((it, i) => {
      const left = pct(it.days)
      return { ...it, left, height: 26 + (i % 4) * 40, shift: left < 12 ? 8 : left > 88 ? 92 : 50 }
    }),
)
</script>

<template>
  <div class="overflow-x-auto">
    <div class="relative mx-1 h-[260px] min-w-[760px]">
      <div class="absolute inset-y-0 left-0 rounded-l-xl bg-danger-50/70" :style="{ width: todayPct + '%' }" />
      <div class="absolute inset-y-0 bg-warn-50/80" :style="{ left: todayPct + '%', width: warnPct - todayPct + '%' }" />
      <div class="absolute inset-y-0 right-0 rounded-r-xl bg-ok-50/60" :style="{ left: warnPct + '%' }" />

      <div class="absolute inset-x-0 bottom-9 h-px bg-line" />
      <div v-for="t in ticks" :key="t.label" class="absolute bottom-0 h-9" :style="{ left: t.at + '%' }">
        <span class="absolute bottom-9 h-2 w-px bg-ink-muted/50" />
        <span class="absolute bottom-1.5 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-ink-muted" :class="{ '!translate-x-0': t.at === 0, '!-translate-x-full': t.at === 100 }">{{ t.label }}</span>
      </div>

      <button
        v-for="it in items"
        :key="it.doc.id"
        class="group absolute w-px focus:outline-none"
        :class="line[it.status]"
        :style="{ left: it.left + '%', bottom: '36px', height: it.height + 'px' }"
        :aria-label="`${it.doc.name}, vence em ${it.doc.dueDate}`"
        @click="emit('view', it.doc)"
      >
        <span class="absolute -bottom-[5px] -left-[4px] size-2.5 rounded-full ring-2 ring-white" :class="dot[it.status]" />
        <span
          class="absolute bottom-full left-0 mb-1 flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-bold text-ink shadow-sm transition group-hover:border-plum-300 group-focus-visible:ring-2 group-focus-visible:ring-plum-400"
          :style="{ transform: `translateX(-${it.shift}%)` }"
        >
          <i class="size-2 rounded-full" :class="dot[it.status]" />
          {{ it.doc.type }}
          <span class="font-medium text-ink-muted">{{ it.days < 0 ? `${it.days} d` : `+${it.days} d` }}</span>
        </span>
      </button>
    </div>
  </div>
</template>
