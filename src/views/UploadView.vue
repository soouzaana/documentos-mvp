<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CircleCheck, FileText, LoaderCircle } from 'lucide-vue-next'
import type { DocFields, Extraction, SelectedFile } from '@/types'
import { DEMO_DOCS, demoPreview } from '@/data/demoDocuments'
import { addDocument } from '@/store/documents'
import { pushToast } from '@/store/toast'
import { formatSize } from '@/utils/format'
import { fromDemo, fromFile, makeThumbnail, release } from '@/utils/files'
import { resolveExtraction } from '@/utils/extract'
import UploadDropzone from '@/components/UploadDropzone.vue'
import AiProcessing from '@/components/AiProcessing.vue'
import ReviewForm from '@/components/ReviewForm.vue'

type Stage = 'select' | 'uploading' | 'processing' | 'review'

const router = useRouter()
const stage = ref<Stage>('select')
const selected = ref<SelectedFile | null>(null)
const extraction = ref<Extraction | null>(null)
const error = ref('')
const progress = ref(0)
const saving = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const stepper = [
  { key: 'select', label: 'Enviar arquivo' },
  { key: 'processing', label: 'Leitura com IA' },
  { key: 'review', label: 'Revisar e salvar' },
]
function stepIndex(): number {
  return stage.value === 'select' || stage.value === 'uploading' ? 0 : stage.value === 'processing' ? 1 : 2
}

function setSelected(s: SelectedFile) {
  release(selected.value)
  selected.value = s
}
function pickFile(f: File) {
  const res = fromFile(f)
  if ('error' in res) {
    error.value = res.error
    return
  }
  error.value = ''
  setSelected(res.selected)
}
function pickDemo(i: number) {
  error.value = ''
  setSelected(fromDemo(DEMO_DOCS[i]))
}
function clear() {
  release(selected.value)
  selected.value = null
  error.value = ''
}

function submit() {
  if (!selected.value) return
  extraction.value = resolveExtraction(selected.value)
  progress.value = 0
  stage.value = 'uploading'
  timer = setInterval(() => {
    progress.value = Math.min(100, progress.value + 9 + Math.random() * 12)
    if (progress.value >= 100) {
      clearInterval(timer)
      setTimeout(() => (stage.value = 'processing'), 350)
    }
  }, 120)
}

function discard() {
  clear()
  extraction.value = null
  stage.value = 'select'
}

async function save(fields: DocFields) {
  if (!selected.value) return
  saving.value = true
  const s = selected.value
  const thumbnail = await makeThumbnail(s.file)
  addDocument({ ...fields, fileName: s.name, fileType: s.type, fileSize: s.size, thumbnail: thumbnail ?? (s.demoKey ? s.previewUrl : undefined) })
  pushToast({ tone: 'success', title: 'Documento salvo com sucesso', message: `${fields.name} já aparece no dashboard e nos indicadores.` })
  release(s)
  router.push({ name: 'dashboard' })
}

onBeforeUnmount(() => {
  clearInterval(timer)
  release(selected.value)
})
</script>

<template>
  <div>
    <h1 class="page-title">Enviar documento</h1>
    <p class="mt-1.5 text-sm text-ink-muted">Envie o arquivo e a plataforma lê as informações para você.</p>

    <ol class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Etapas">
      <template v-for="(s, i) in stepper" :key="s.key">
        <li class="flex items-center gap-2.5">
          <span class="grid size-7 place-items-center rounded-full text-[13px] font-bold transition" :class="i < stepIndex() ? 'bg-ok-500 text-white' : i === stepIndex() ? 'bg-brand-500 text-white' : 'bg-plum-50 text-ink-muted'">
            <CircleCheck v-if="i < stepIndex()" :size="16" /><template v-else>{{ i + 1 }}</template>
          </span>
          <span class="text-sm font-semibold" :class="i <= stepIndex() ? 'text-plum-900' : 'text-ink-muted'">{{ s.label }}</span>
        </li>
        <li v-if="i < stepper.length - 1" class="hidden h-px w-10 bg-line sm:block" aria-hidden="true" />
      </template>
    </ol>

    <div class="mt-6">
      <template v-if="stage === 'select'">
        <UploadDropzone :selected="selected" :error="error" @file="pickFile" @clear="clear" @submit="submit" />

        <section class="mt-8">
          <h2 class="text-base font-extrabold text-plum-900">Documentos de demonstração</h2>
          <p class="mt-1 text-sm text-ink-muted">Sem arquivo à mão? Escolha um dos exemplos abaixo para ver o fluxo completo.</p>
          <div class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <button v-for="(d, i) in DEMO_DOCS" :key="d.key" class="card group overflow-hidden text-left transition hover:-translate-y-0.5 hover:border-plum-300" :class="selected?.demoKey === d.key ? '!border-brand-500 ring-4 ring-brand-100' : ''" @click="pickDemo(i)">
              <div class="aspect-[4/3] overflow-hidden border-b border-line bg-surface"><img :src="demoPreview(d)" :alt="`Exemplo de ${d.type}`" class="h-full w-full object-cover object-top" /></div>
              <div class="p-4">
                <p class="flex items-center gap-2 text-sm font-bold text-ink"><FileText :size="16" class="shrink-0 text-plum-600" />{{ d.type }}</p>
                <p class="mt-1 truncate text-xs text-ink-muted">{{ d.fileName }}</p>
                <p class="text-xs text-ink-muted">{{ formatSize(d.size) }}</p>
                <p class="mt-3 text-[13px] font-semibold text-brand-600">{{ selected?.demoKey === d.key ? 'Selecionado' : 'Usar este documento' }}</p>
              </div>
            </button>
          </div>
        </section>
      </template>

      <div v-else-if="stage === 'uploading' && selected" class="card mx-auto max-w-xl animate-pop p-8 text-center">
        <LoaderCircle :size="34" class="mx-auto animate-spin text-brand-500" />
        <p class="mt-4 text-lg font-bold text-plum-900">Enviando arquivo...</p>
        <p class="mt-1 truncate text-sm text-ink-muted">{{ selected.name }}</p>
        <div class="mt-6 h-2.5 overflow-hidden rounded-full bg-plum-50" role="progressbar" :aria-valuenow="Math.round(progress)" aria-valuemin="0" aria-valuemax="100">
          <div class="h-full rounded-full bg-brand-500 transition-all duration-150" :style="{ width: progress + '%' }" />
        </div>
        <p class="mt-2 text-xs font-semibold text-ink-soft tabular-nums">{{ Math.round(progress) }}%</p>
      </div>

      <AiProcessing v-else-if="stage === 'processing' && selected && extraction" :selected="selected" :extraction="extraction" @done="stage = 'review'" />

      <ReviewForm v-else-if="stage === 'review' && selected && extraction" :selected="selected" :extraction="extraction" :saving="saving" @save="save" @discard="discard" />
    </div>
  </div>
</template>
