<script setup lang="ts">
import { computed, ref } from 'vue'
import { UploadCloud } from 'lucide-vue-next'
import type { DocumentItem } from '@/types'
import { documents, highlightId, stats } from '@/store/documents'
import { useCountUp } from '@/composables'
import StatCard from '@/components/StatCard.vue'
import DocumentTable from '@/components/DocumentTable.vue'
import DocumentModal from '@/components/DocumentModal.vue'
import ExpiryTimeline from '@/components/ExpiryTimeline.vue'

const selected = ref<DocumentItem | null>(null)
const total = useCountUp(() => stats.value.total)
const dateLabel = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

const pct = computed(() => {
  const t = stats.value.total || 1
  return { regular: (stats.value.regular / t) * 100, warning: (stats.value.warning / t) * 100, expired: (stats.value.expired / t) * 100 }
})
const rows = computed(() => documents.value.slice().sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 8))
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="page-title">Olá, Roberto. Veja como estão seus documentos.</h1>
        <p class="mt-1.5 text-sm text-ink-muted">Situação documental em {{ dateLabel }}</p>
      </div>
      <router-link to="/enviar" class="btn-primary"><UploadCloud :size="18" />Enviar documento</router-link>
    </div>

    <section class="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicadores">
      <div class="card relative overflow-hidden !border-plum-900 bg-plum-900 p-5 text-white">
        <p class="text-sm font-semibold text-plum-200">Documentos cadastrados</p>
        <p class="mt-4 text-[40px] font-extrabold leading-none tracking-tight tabular-nums">{{ total }}</p>
        <div class="mt-4 flex h-2 overflow-hidden rounded-full bg-white/10" role="img" aria-label="Proporção por situação">
          <span class="bg-ok-500 transition-all duration-700" :style="{ width: pct.regular + '%' }" />
          <span class="bg-warn-400 transition-all duration-700" :style="{ width: pct.warning + '%' }" />
          <span class="bg-danger-500 transition-all duration-700" :style="{ width: pct.expired + '%' }" />
        </div>
        <p class="mt-3 text-[13px] text-plum-200">Todos os documentos obrigatórios monitorados</p>
      </div>
      <StatCard label="Documentos regulares" :value="stats.regular" status="regular" hint="Vencimento distante, a mais de 60 dias" />
      <StatCard label="Próximos do vencimento" :value="stats.warning" status="warning" hint="Vencem nos próximos 60 dias" />
      <StatCard label="Documentos vencidos" :value="stats.expired" status="expired" hint="Exigem regularização imediata" />
    </section>

    <section class="card mt-6 p-6">
      <h2 class="text-base font-extrabold text-plum-900">Régua de vencimentos</h2>
      <p class="mb-5 mt-1 text-sm text-ink-muted">Cada marca é um documento posicionado pela data de vencimento. Clique para ver os detalhes.</p>
      <ExpiryTimeline :docs="documents" @view="selected = $event" />
    </section>

    <section class="card mt-6 overflow-hidden">
      <div class="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 class="text-base font-extrabold text-plum-900">Documentos monitorados</h2>
          <p class="mt-0.5 text-sm text-ink-muted">Ordenados pelo vencimento mais próximo</p>
        </div>
        <router-link to="/documentos" class="btn-secondary btn-sm">Ver todos</router-link>
      </div>
      <DocumentTable :docs="rows" :highlight-id="highlightId" @view="selected = $event" />
    </section>

    <DocumentModal v-if="selected" :key="selected.id" :doc="selected" @close="selected = null" />
  </div>
</template>
