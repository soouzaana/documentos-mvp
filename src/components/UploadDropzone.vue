<script setup lang="ts">
import { ref } from 'vue'
import { UploadCloud, FileText, Image as ImageIcon, X, ScanLine, TriangleAlert } from 'lucide-vue-next'
import type { SelectedFile } from '@/types'
import { formatSize } from '@/utils/format'
import DocPreview from './DocPreview.vue'

defineProps<{ selected: SelectedFile | null; error: string }>()
const emit = defineEmits<{ (e: 'file', f: File): void; (e: 'clear'): void; (e: 'submit'): void }>()

const dragging = ref(false)
const input = ref<HTMLInputElement | null>(null)

function onDrop(e: DragEvent) {
  dragging.value = false
  const f = e.dataTransfer?.files?.[0]
  if (f) emit('file', f)
}
function onPick(e: Event) {
  const el = e.target as HTMLInputElement
  const f = el.files?.[0]
  if (f) emit('file', f)
  el.value = ''
}
</script>

<template>
  <div>
    <input ref="input" type="file" class="hidden" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" @change="onPick" />

    <div v-if="!selected"
      class="card flex cursor-pointer flex-col items-center border-2 border-dashed px-6 py-14 text-center transition"
      :class="dragging ? 'border-brand-400 bg-brand-50' : 'border-plum-200 hover:border-plum-400 hover:bg-plum-50/40'"
      role="button" tabindex="0" aria-label="Área para enviar documento"
      @click="input?.click()" @keydown.enter.prevent="input?.click()" @keydown.space.prevent="input?.click()"
      @dragover.prevent="dragging = true" @dragleave.prevent="dragging = false" @drop.prevent="onDrop">
      <div class="grid size-16 place-items-center rounded-2xl transition" :class="dragging ? 'bg-brand-500 text-white' : 'bg-plum-50 text-plum-600'"><UploadCloud :size="30" /></div>
      <p class="mt-5 text-lg font-bold text-plum-900">{{ dragging ? 'Solte o arquivo para enviar' : 'Arraste o documento até aqui' }}</p>
      <p class="mt-1 text-sm text-ink-muted">ou escolha um arquivo do seu computador</p>
      <button type="button" class="btn-primary mt-6" @click.stop="input?.click()">Selecionar arquivo</button>
      <p class="mt-4 text-xs text-ink-muted">Formatos aceitos: PDF, JPG e PNG, até 15 MB</p>
    </div>

    <div v-else class="card animate-pop overflow-hidden">
      <div class="grid gap-0 md:grid-cols-[300px_1fr]">
        <div class="h-[360px] border-b border-line bg-surface p-4 md:border-b-0 md:border-r">
          <DocPreview :preview-url="selected.previewUrl" :kind="selected.previewKind" :name="selected.name" />
        </div>
        <div class="flex flex-col p-6">
          <p class="text-sm font-semibold text-ok-700">Arquivo selecionado</p>
          <div class="mt-3 flex items-center gap-3">
            <div class="grid size-11 place-items-center rounded-xl bg-plum-50 text-plum-600">
              <FileText v-if="selected.previewKind !== 'image' || selected.demoKey" :size="22" /><ImageIcon v-else :size="22" />
            </div>
            <div class="min-w-0">
              <p class="truncate text-base font-bold text-ink" :title="selected.name">{{ selected.name }}</p>
              <p class="text-sm text-ink-muted">{{ formatSize(selected.size) }} · {{ selected.type === 'application/pdf' ? 'PDF' : selected.type.replace('image/', '').toUpperCase() }}</p>
            </div>
          </div>
          <p class="mt-5 text-sm leading-relaxed text-ink-soft">A plataforma vai ler o documento, identificar o tipo, o órgão emissor e as datas. Você confere tudo antes de salvar.</p>
          <div class="mt-auto flex flex-wrap gap-3 pt-6">
            <button class="btn-primary" @click="emit('submit')"><ScanLine :size="18" />Enviar para análise</button>
            <button class="btn-secondary" @click="emit('clear')"><X :size="16" />Trocar arquivo</button>
          </div>
        </div>
      </div>
    </div>

    <p v-if="error" class="mt-3 flex items-center gap-2 rounded-xl bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700" role="alert"><TriangleAlert :size="18" class="shrink-0" />{{ error }}</p>
  </div>
</template>
