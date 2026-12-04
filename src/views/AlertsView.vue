<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { BellRing, CircleCheck, Mail, MessageCircle, Play, Send, Smartphone, CalendarClock } from 'lucide-vue-next'
import { alerts } from '@/store/documents'
import { URGENCY_META } from '@/utils/alerts'
import { formatBR, relativeLabel } from '@/utils/dates'
import type { Urgency } from '@/types'

const selectedId = ref<string | null>(null)
const filter = ref<'all' | Urgency>('all')
const sent = ref(false)
const run = ref(0)
let timer: ReturnType<typeof setTimeout> | undefined

const counts = computed(() => ({
  critical: alerts.value.filter((a) => a.urgency === 'critical').length,
  high: alerts.value.filter((a) => a.urgency === 'high').length,
  medium: alerts.value.filter((a) => a.urgency === 'medium').length,
}))
const list = computed(() => alerts.value.filter((a) => filter.value === 'all' || a.urgency === filter.value))
const current = computed(() => alerts.value.find((a) => a.id === selectedId.value) ?? list.value[0] ?? null)

function play() {
  sent.value = false
  run.value++
  clearTimeout(timer)
  timer = setTimeout(() => (sent.value = true), 1500)
}
function pick(id: string) {
  selectedId.value = id
  play()
}
watch(() => current.value?.id, () => play(), { immediate: true })
onBeforeUnmount(() => clearTimeout(timer))

const summary = [
  { key: 'critical' as const, label: 'Críticos' },
  { key: 'high' as const, label: 'Altos' },
  { key: 'medium' as const, label: 'Médios' },
]
const nowTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
</script>

<template>
  <div>
    <h1 class="page-title">Alertas</h1>
    <p class="mt-1.5 text-sm text-ink-muted">Avisos antecipados enviados por WhatsApp e e-mail antes de cada vencimento.</p>

    <div class="mt-6 grid gap-3 sm:grid-cols-4">
      <button class="card p-4 text-left transition" :class="filter === 'all' ? '!border-plum-500 ring-4 ring-plum-100' : 'hover:border-plum-300'" @click="filter = 'all'">
        <p class="text-sm font-semibold text-ink-soft">Alertas ativos</p>
        <p class="mt-1 text-3xl font-extrabold text-plum-900 tabular-nums">{{ alerts.length }}</p>
      </button>
      <button v-for="s in summary" :key="s.key" class="card p-4 text-left transition" :class="filter === s.key ? '!border-plum-500 ring-4 ring-plum-100' : 'hover:border-plum-300'" @click="filter = filter === s.key ? 'all' : s.key">
        <p class="flex items-center gap-2 text-sm font-semibold text-ink-soft"><i class="size-2.5 rounded-full" :class="URGENCY_META[s.key].solid" />{{ s.label }}</p>
        <p class="mt-1 text-3xl font-extrabold text-plum-900 tabular-nums">{{ counts[s.key] }}</p>
      </button>
    </div>

    <div v-if="!alerts.length" class="card mt-6 grid place-items-center px-6 py-16 text-center">
      <CircleCheck :size="38" class="text-ok-600" />
      <p class="mt-3 text-base font-bold text-ink">Nenhum alerta ativo</p>
      <p class="mt-1 text-sm text-ink-muted">Todos os documentos estão regulares. Avisaremos quando algum se aproximar do vencimento.</p>
    </div>

    <div v-else class="mt-6 grid gap-6 xl:grid-cols-[1fr_520px]">
      <ul class="space-y-3">
        <li v-for="a in list" :key="a.id">
          <button class="card w-full p-5 text-left transition" :class="current?.id === a.id ? '!border-brand-400 ring-4 ring-brand-100' : 'hover:border-plum-300'" @click="pick(a.id)">
            <div class="flex items-start justify-between gap-3">
              <p class="text-[13px] font-semibold text-ink-muted">{{ a.docName }}</p>
              <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold" :class="[URGENCY_META[a.urgency].soft, URGENCY_META[a.urgency].text]"><i class="size-2 rounded-full" :class="URGENCY_META[a.urgency].solid" />Urgência {{ URGENCY_META[a.urgency].label.toLowerCase() }}</span>
            </div>
            <p class="mt-2 text-[15px] font-bold leading-snug text-plum-900">{{ a.message }}</p>
            <div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-ink-soft">
              <span class="flex items-center gap-1.5"><CalendarClock :size="15" class="text-ink-muted" />Alerta de {{ formatBR(a.alertDate) }}</span>
              <span class="font-semibold" :class="URGENCY_META[a.urgency].text">{{ relativeLabel(a.daysLeft) }}</span>
              <span class="flex items-center gap-3 text-ink-muted"><span class="flex items-center gap-1"><MessageCircle :size="14" />WhatsApp</span><span class="flex items-center gap-1"><Mail :size="14" />E-mail</span></span>
            </div>
          </button>
        </li>
      </ul>

      <aside v-if="current" class="card self-start p-5 xl:sticky xl:top-24">
        <div class="flex items-center justify-between gap-3">
          <div>
            <h2 class="flex items-center gap-2 text-base font-extrabold text-plum-900"><BellRing :size="18" class="text-brand-500" />Como o cliente recebe</h2>
            <p class="mt-0.5 text-[13px] text-ink-muted">Simulação do envio para {{ current.docType }}</p>
          </div>
          <button class="btn-secondary btn-sm" @click="play"><Play :size="14" />Reenviar</button>
        </div>

        <div class="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          <div class="mx-auto w-full max-w-[250px]">
            <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink-soft"><Smartphone :size="14" />WhatsApp</p>
            <div class="overflow-hidden rounded-[22px] border-[5px] border-plum-900 bg-[#ECE5DD]">
              <div class="flex items-center gap-2 bg-[#1F7A6B] px-3 py-2.5 text-white">
                <div class="grid size-7 place-items-center rounded-full bg-white/20"><BellRing :size="14" /></div>
                <div class="leading-tight"><p class="text-[13px] font-bold">Previdoc</p><p class="text-[10px] text-white/80">conta comercial</p></div>
              </div>
              <div class="h-[250px] space-y-2 p-3">
                <p class="mx-auto w-fit rounded-md bg-white/70 px-2 py-0.5 text-[10px] text-ink-soft">Hoje</p>
                <div v-if="!sent" :key="'t' + run" class="w-fit rounded-xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm"><span class="flex gap-1"><i v-for="n in 3" :key="n" class="size-1.5 animate-blink rounded-full bg-ink-muted" :style="{ animationDelay: n * 0.18 + 's' }" /></span></div>
                <div v-else :key="'m' + run" class="max-w-[92%] animate-bubble rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[12px] leading-snug text-ink shadow-sm">
                  <p class="font-bold text-[#1F7A6B]">Previdoc</p>
                  <p class="mt-1">Olá, Roberto! {{ current.message }}</p>
                  <p class="mt-1.5 text-ink-muted">Vencimento: {{ formatBR(current.dueDate) }}</p>
                  <p class="mt-1.5 rounded-md bg-[#E7F5F2] px-2 py-1.5 text-center font-semibold text-[#1F7A6B]">Ver documento</p>
                  <p class="mt-1 text-right text-[10px] text-ink-muted">{{ nowTime }}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink-soft"><Mail :size="14" />E-mail</p>
            <div class="overflow-hidden rounded-2xl border border-line bg-white">
              <div class="border-b border-line bg-surface px-4 py-3 text-xs leading-relaxed text-ink-soft">
                <p><span class="font-semibold text-ink">De:</span> Previdoc Alertas</p>
                <p><span class="font-semibold text-ink">Para:</span> roberto@oliveirasantos.com.br</p>
              </div>
              <div class="h-[250px] p-4">
                <div v-if="!sent" :key="'s' + run" class="flex h-full flex-col items-center justify-center text-ink-muted"><Send :size="22" class="animate-pulse text-brand-500" /><p class="mt-2 text-xs font-semibold">Enviando e-mail...</p></div>
                <div v-else :key="'e' + run" class="animate-bubble">
                  <p class="text-sm font-extrabold leading-snug text-plum-900">{{ current.message }}</p>
                  <p class="mt-3 text-[12.5px] leading-relaxed text-ink-soft">Olá, Roberto. Identificamos um ponto de atenção em <b>{{ current.docName }}</b>, com vencimento em {{ formatBR(current.dueDate) }}. Agir agora evita multas e problemas de regularidade para a Oliveira &amp; Santos.</p>
                  <p class="mt-4 inline-block rounded-lg bg-brand-500 px-4 py-2 text-xs font-bold text-white">Abrir documento</p>
                  <p class="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-ok-700"><CircleCheck :size="13" />Entregue às {{ nowTime }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
