<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, UploadCloud, RotateCcw } from 'lucide-vue-next'
import type { DocStatus, DocumentItem } from '@/types'
import { documents, highlightId, resetDemo, stats } from '@/store/documents'
import { statusOf } from '@/utils/status'
import { pushToast } from '@/store/toast'
import DocumentTable from '@/components/DocumentTable.vue'
import DocumentModal from '@/components/DocumentModal.vue'

const query = ref('')
const filter = ref<'all' | DocStatus>('all')
const selected = ref<DocumentItem | null>(null)

const filters = computed(() => [
  { key: 'all' as const, label: 'Todos', n: stats.value.total },
  { key: 'regular' as const, label: 'Regulares', n: stats.value.regular },
  { key: 'warning' as const, label: 'Próximos do vencimento', n: stats.value.warning },
  { key: 'expired' as const, label: 'Vencidos', n: stats.value.expired },
])

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return documents.value.filter((d) => {
    if (filter.value !== 'all' && statusOf(d.dueDate) !== filter.value) return false
    if (!q) return true
    return [d.name, d.type, d.issuer, d.category].some((v) => v.toLowerCase().includes(q))
  })
})

function reset() {
  if (!window.confirm('Restaurar os dados de demonstração? Os documentos atuais serão substituídos.')) return
  resetDemo()
  pushToast({ tone: 'info', title: 'Dados de demonstração restaurados' })
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="page-title">Documentos</h1>
        <p class="mt-1.5 text-sm text-ink-muted">Todos os documentos obrigatórios da empresa em um só lugar.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <button class="btn-secondary" @click="reset"><RotateCcw :size="16" />Restaurar demonstração</button>
        <router-link to="/enviar" class="btn-primary"><UploadCloud :size="18" />Enviar documento</router-link>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-center gap-3">
      <div class="relative min-w-[260px] flex-1 sm:max-w-sm">
        <Search :size="18" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
        <input v-model="query" type="search" placeholder="Buscar por nome, tipo ou órgão" class="input !pl-10" aria-label="Buscar documentos" />
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="f in filters" :key="f.key"
          class="rounded-full border px-3.5 py-2 text-[13px] font-semibold transition"
          :class="filter === f.key ? 'border-plum-700 bg-plum-700 text-white' : 'border-line bg-white text-ink-soft hover:border-plum-300'"
          @click="filter = f.key"
        >{{ f.label }} <span class="ml-1 opacity-70">{{ f.n }}</span></button>
      </div>
    </div>

    <section class="card mt-5 overflow-hidden">
      <DocumentTable :docs="list" :highlight-id="highlightId" @view="selected = $event" />
    </section>

    <DocumentModal v-if="selected" :key="selected.id" :doc="selected" @close="selected = null" />
  </div>
</template>
