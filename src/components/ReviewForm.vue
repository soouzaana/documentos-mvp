<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ShieldCheck, Save, Trash2, Sparkles } from 'lucide-vue-next'
import type { DocFields, Extraction, SelectedFile } from '@/types'
import { daysUntil, isValidISO, relativeLabel } from '@/utils/dates'
import { STATUS_META, statusOf } from '@/utils/status'
import DocumentFields from './DocumentFields.vue'
import DocPreview from './DocPreview.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{ selected: SelectedFile; extraction: Extraction; saving: boolean }>()
const emit = defineEmits<{ (e: 'save', f: DocFields): void; (e: 'discard'): void }>()

const original: DocFields = { ...props.extraction.fields }
const form = reactive<DocFields>({ ...props.extraction.fields })
const confirmed = ref(false)

const error = computed(() => {
  if (!form.name.trim() || !form.issuer.trim()) return 'Preencha o nome do documento e o órgão emissor.'
  if (!isValidISO(form.issueDate) || !isValidISO(form.dueDate)) return 'Informe datas válidas de emissão e vencimento.'
  if (form.dueDate <= form.issueDate) return 'A data de vencimento deve ser posterior à data de emissão.'
  return ''
})
const validDue = computed(() => isValidISO(form.dueDate))
const status = computed(() => statusOf(form.dueDate))
const canSave = computed(() => confirmed.value && !error.value && !props.saving)

function save() {
  if (!canSave.value) return
  emit('save', { ...form, name: form.name.trim(), issuer: form.issuer.trim() })
}
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[340px_1fr]">
    <div class="card self-start p-4">
      <div class="h-[420px]"><DocPreview :preview-url="selected.previewUrl" :kind="selected.previewKind" :name="selected.name" /></div>
      <p class="mt-3 truncate text-[13px] font-semibold text-ink-soft" :title="selected.name">{{ selected.name }}</p>
    </div>

    <div class="card p-6 sm:p-8">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="text-xl font-extrabold text-plum-900">Confira os dados lidos</h2>
          <p class="mt-1 text-sm text-ink-muted">A leitura é automática, mas nada é salvo sem a sua confirmação.</p>
        </div>
        <span class="inline-flex items-center gap-1.5 rounded-full bg-ok-50 px-3 py-1 text-xs font-semibold text-ok-700"><Sparkles :size="14" />Leitura concluída</span>
      </div>

      <div class="mt-6"><DocumentFields :form="form" :confidence="extraction.confidence" :original="original" /></div>

      <div v-if="validDue" class="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 transition" :class="STATUS_META[status].soft">
        <div class="flex items-center gap-3">
          <StatusBadge :status="status" />
        </div>
        <p class="text-sm font-semibold" :class="STATUS_META[status].text">{{ relativeLabel(daysUntil(form.dueDate)) }} para o vencimento</p>
      </div>

      <p v-if="error" class="mt-4 rounded-xl bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700" role="alert">{{ error }}</p>

      <label class="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4 transition hover:border-plum-300" :class="confirmed ? 'border-plum-400 bg-plum-50/60' : ''">
        <input v-model="confirmed" type="checkbox" class="mt-0.5 size-5 shrink-0 accent-[#F26A1B]" />
        <span class="text-sm leading-relaxed text-ink-soft"><span class="flex items-center gap-1.5 font-bold text-plum-900"><ShieldCheck :size="16" />Conferi as informações</span>Confirmo que o nome, o órgão emissor e as datas estão corretos, em especial a data de vencimento.</span>
      </label>

      <div class="mt-6 flex flex-wrap gap-3">
        <button class="btn-primary" :disabled="!canSave" @click="save"><Save :size="17" />{{ saving ? 'Salvando...' : 'Salvar documento' }}</button>
        <button class="btn-secondary" :disabled="saving" @click="emit('discard')"><Trash2 :size="16" />Descartar</button>
      </div>
    </div>
  </div>
</template>
