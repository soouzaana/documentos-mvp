<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { CircleCheck, LoaderCircle, Sparkles } from 'lucide-vue-next'
import type { DocFields, Extraction, SelectedFile } from '@/types'
import { formatBR } from '@/utils/dates'
import DocPreview from './DocPreview.vue'

const props = defineProps<{ selected: SelectedFile; extraction: Extraction }>()
const emit = defineEmits<{ (e: 'done'): void }>()

const steps: { label: string; done: string; reveal: (keyof DocFields)[] }[] = [
  { label: 'Analisando documento...', done: 'Documento analisado', reveal: [] },
  { label: 'Identificando tipo documental...', done: 'Tipo documental identificado', reveal: ['type'] },
  { label: 'Extraindo informações...', done: 'Informações extraídas', reveal: ['name', 'issueDate'] },
  { label: 'Identificando órgão emissor...', done: 'Órgão emissor identificado', reveal: ['issuer'] },
  { label: 'Localizando data de vencimento...', done: 'Data de vencimento localizada', reveal: ['dueDate'] },
]

const current = ref(0)
const finished = ref(false)
const revealed = ref<Set<keyof DocFields>>(new Set())
const timers: ReturnType<typeof setTimeout>[] = []

onMounted(() => {
  steps.forEach((s, i) => {
    timers.push(
      setTimeout(() => {
        s.reveal.forEach((k) => revealed.value.add(k))
        revealed.value = new Set(revealed.value)
        current.value = i + 1
        if (i === steps.length - 1) {
          finished.value = true
          timers.push(setTimeout(() => emit('done'), 1100))
        }
      }, 1050 * (i + 1)),
    )
  })
})
onBeforeUnmount(() => timers.forEach(clearTimeout))

const progress = computed(() => Math.round((current.value / steps.length) * 100))

const rows = computed(() => [
  { k: 'type' as const, label: 'Tipo', value: props.extraction.fields.type },
  { k: 'name' as const, label: 'Documento', value: props.extraction.fields.name },
  { k: 'issuer' as const, label: 'Órgão emissor', value: props.extraction.fields.issuer },
  { k: 'issueDate' as const, label: 'Data de emissão', value: formatBR(props.extraction.fields.issueDate) },
  { k: 'dueDate' as const, label: 'Data de vencimento', value: formatBR(props.extraction.fields.dueDate) },
])

const boxes = [
  { show: 'issuer' as const, style: { top: '7.5%', left: '10%', width: '80%', height: '10%' } },
  { show: 'name' as const, style: { top: '20%', left: '10%', width: '80%', height: '17%' } },
  { show: 'issueDate' as const, style: { top: '61%', left: '10%', width: '70%', height: '5%' } },
  { show: 'dueDate' as const, style: { top: '66.5%', left: '10%', width: '70%', height: '5%' } },
]
</script>

<template>
  <div class="card overflow-hidden">
    <div class="grid md:grid-cols-[340px_1fr]">
      <div class="border-b border-line bg-surface p-5 md:border-b-0 md:border-r">
        <div class="relative mx-auto h-[420px] max-w-[320px] overflow-hidden rounded-xl border border-line bg-white">
          <DocPreview :preview-url="selected.previewUrl" :kind="selected.previewKind" :name="selected.name" />
          <template v-if="selected.demoKey">
            <div v-for="b in boxes" :key="b.show" class="pointer-events-none absolute rounded-md border-2 border-brand-500 bg-brand-500/10 transition-opacity duration-300" :class="revealed.has(b.show) ? 'opacity-100' : 'opacity-0'" :style="b.style" />
          </template>
          <div v-if="!finished" class="pointer-events-none absolute inset-x-0 animate-scan">
            <div class="h-10 -translate-y-full bg-gradient-to-t from-brand-500/25 to-transparent" />
            <div class="h-0.5 bg-brand-500 shadow-[0_0_14px_3px_rgba(242,106,27,.55)]" />
          </div>
        </div>
      </div>

      <div class="flex flex-col p-6 sm:p-8">
        <div class="flex items-center gap-3">
          <div class="grid size-10 place-items-center rounded-xl bg-plum-700 text-white"><Sparkles :size="20" /></div>
          <div>
            <h2 class="text-lg font-extrabold text-plum-900">{{ finished ? 'Leitura concluída' : 'Leitura inteligente em andamento' }}</h2>
            <p class="text-sm text-ink-muted truncate max-w-[360px]">{{ selected.name }}</p>
          </div>
        </div>

        <div class="mt-5 h-2 overflow-hidden rounded-full bg-plum-50" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
          <div class="h-full rounded-full bg-brand-500 transition-all duration-700" :style="{ width: progress + '%' }" />
        </div>

        <ol class="mt-6 space-y-3">
          <li v-for="(s, i) in steps" :key="s.label" class="flex items-center gap-3 text-sm transition" :class="i > current ? 'opacity-40' : ''">
            <CircleCheck v-if="i < current" :size="20" class="text-ok-600" />
            <LoaderCircle v-else-if="i === current" :size="20" class="animate-spin text-brand-500" />
            <span v-else class="size-5 rounded-full border-2 border-line" />
            <span :class="i < current ? 'font-semibold text-ink' : i === current ? 'font-semibold text-plum-700' : 'text-ink-muted'">{{ i < current ? s.done : s.label }}</span>
          </li>
        </ol>

        <div class="mt-7 rounded-2xl border border-line bg-surface/60 p-4">
          <p class="mb-3 text-sm font-bold text-plum-900">Dados identificados</p>
          <dl class="space-y-2.5">
            <div v-for="r in rows" :key="r.k" class="grid grid-cols-[130px_1fr] items-center gap-3 text-sm">
              <dt class="text-ink-muted">{{ r.label }}</dt>
              <dd v-if="revealed.has(r.k)" class="animate-pop font-semibold text-ink">{{ r.value }}</dd>
              <dd v-else class="h-4 animate-shimmer rounded bg-[linear-gradient(90deg,#ECE9F3_25%,#F7F5FB_50%,#ECE9F3_75%)] bg-[length:200%_100%]" />
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>
