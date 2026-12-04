<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { X, Pencil, Trash2, CircleCheck, Clock, Save } from 'lucide-vue-next'
import type { DocFields, DocumentItem } from '@/types'
import { daysUntil, formatBR, isValidISO, relativeLabel } from '@/utils/dates'
import { STATUS_META, statusOf } from '@/utils/status'
import { scheduleFor } from '@/utils/alerts'
import { formatSize } from '@/utils/format'
import { removeDocument, updateDocument } from '@/store/documents'
import { pushToast } from '@/store/toast'
import { buildPreviewSvg } from '@/utils/docPreview'
import DocumentFields from './DocumentFields.vue'
import StatusBadge from './StatusBadge.vue'
import DocIcon from './DocIcon.vue'

const props = defineProps<{ doc: DocumentItem }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const editing = ref(false)
const confirmDelete = ref(false)
const form = reactive<DocFields>({ name: '', type: '', issuer: '', issueDate: '', dueDate: '' })

function startEdit() {
  const { name, type, issuer, issueDate, dueDate } = props.doc
  Object.assign(form, { name, type, issuer, issueDate, dueDate })
  editing.value = true
}

const error = computed(() => {
  if (!form.name.trim() || !form.issuer.trim()) return 'Preencha o nome do documento e o órgão emissor.'
  if (!isValidISO(form.issueDate) || !isValidISO(form.dueDate)) return 'Informe datas válidas de emissão e vencimento.'
  if (form.dueDate <= form.issueDate) return 'A data de vencimento deve ser posterior à data de emissão.'
  return ''
})

function save() {
  if (error.value) return
  updateDocument(props.doc.id, { ...form, name: form.name.trim(), issuer: form.issuer.trim() })
  pushToast({ tone: 'success', title: 'Documento atualizado', message: 'A situação e os alertas foram recalculados.' })
  editing.value = false
}

function remove() {
  removeDocument(props.doc.id)
  pushToast({ tone: 'info', title: 'Documento excluído', message: props.doc.name })
  emit('close')
}

const status = computed(() => statusOf(props.doc.dueDate))
const days = computed(() => daysUntil(props.doc.dueDate))
const schedule = computed(() => scheduleFor(props.doc.dueDate))
const preview = computed(() => props.doc.thumbnail ?? buildPreviewSvg(props.doc))

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}
onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50 grid place-items-center bg-plum-900/50 p-4" @click.self="emit('close')">
      <div class="max-h-[92vh] w-full max-w-[880px] animate-pop overflow-y-auto rounded-3xl bg-white shadow-2xl" role="dialog" aria-modal="true" :aria-label="doc.name">
        <div class="flex items-start justify-between gap-4 border-b border-line p-6">
          <div class="flex items-center gap-3.5">
            <DocIcon :type="doc.type" :size="22" />
            <div>
              <h2 class="text-lg font-extrabold leading-tight text-plum-900">{{ editing ? 'Editar documento' : doc.name }}</h2>
              <p class="mt-0.5 text-sm text-ink-muted">{{ doc.category }}</p>
            </div>
          </div>
          <button class="rounded-lg p-2 text-ink-muted hover:bg-surface" aria-label="Fechar" @click="emit('close')"><X :size="20" /></button>
        </div>

        <div class="grid gap-6 p-6 md:grid-cols-[260px_1fr]">
          <div>
            <div class="aspect-[3/4] overflow-hidden rounded-xl border border-line bg-surface">
              <img :src="preview" :alt="`Prévia de ${doc.fileName}`" class="h-full w-full object-contain" />
            </div>
            <p class="mt-3 truncate text-[13px] font-semibold text-ink-soft" :title="doc.fileName">{{ doc.fileName }}</p>
            <p class="text-xs text-ink-muted">{{ formatSize(doc.fileSize) }}</p>
          </div>

          <div v-if="!editing">
            <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4" :class="STATUS_META[status].soft">
              <StatusBadge :status="status" />
              <p class="text-sm font-bold" :class="STATUS_META[status].text">{{ relativeLabel(days) }}</p>
            </div>

            <dl class="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <div><dt class="text-xs font-semibold text-ink-muted">Tipo</dt><dd class="mt-0.5 text-sm font-semibold text-ink">{{ doc.type }}</dd></div>
              <div><dt class="text-xs font-semibold text-ink-muted">Órgão emissor</dt><dd class="mt-0.5 text-sm font-semibold text-ink">{{ doc.issuer }}</dd></div>
              <div><dt class="text-xs font-semibold text-ink-muted">Data de emissão</dt><dd class="mt-0.5 text-sm font-semibold text-ink tabular-nums">{{ formatBR(doc.issueDate) }}</dd></div>
              <div><dt class="text-xs font-semibold text-ink-muted">Data de vencimento</dt><dd class="mt-0.5 text-sm font-semibold text-ink tabular-nums">{{ formatBR(doc.dueDate) }}</dd></div>
            </dl>

            <h3 class="mt-6 text-sm font-bold text-plum-900">Agenda de avisos</h3>
            <ul class="mt-2 divide-y divide-line rounded-xl border border-line">
              <li v-for="s in schedule" :key="s.days" class="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                <span class="flex items-center gap-2 text-ink-soft">
                  <CircleCheck v-if="s.sent" :size="16" class="text-ok-600" /><Clock v-else :size="16" class="text-ink-muted" />
                  Aviso {{ s.days }} dias antes
                </span>
                <span class="text-[13px] font-semibold tabular-nums" :class="s.sent ? 'text-ok-700' : 'text-ink-muted'">{{ s.sent ? 'Enviado em' : 'Agendado para' }} {{ formatBR(s.date) }}</span>
              </li>
            </ul>

            <div class="mt-6 flex flex-wrap gap-3">
              <button class="btn-primary" @click="startEdit"><Pencil :size="16" />Editar dados</button>
              <button v-if="!confirmDelete" class="btn-secondary" @click="confirmDelete = true"><Trash2 :size="16" />Excluir</button>
              <template v-else>
                <button class="btn-danger" @click="remove"><Trash2 :size="16" />Confirmar exclusão</button>
                <button class="btn-secondary" @click="confirmDelete = false">Cancelar</button>
              </template>
            </div>
          </div>

          <div v-else>
            <DocumentFields :form="form" />
            <p v-if="error" class="mt-4 rounded-xl bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700">{{ error }}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <button class="btn-primary" :disabled="!!error" @click="save"><Save :size="16" />Salvar alterações</button>
              <button class="btn-secondary" @click="editing = false">Cancelar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
