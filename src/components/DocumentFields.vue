<script setup lang="ts">
import { computed } from 'vue'
import { Sparkles, Pencil } from 'lucide-vue-next'
import type { DocFields } from '@/types'
import { DOC_TYPES } from '@/data/docTypes'

const props = defineProps<{
  form: DocFields
  confidence?: Record<keyof DocFields, number>
  original?: DocFields
}>()

const typeOptions = computed(() => (DOC_TYPES.some((t) => t.label === props.form.type) ? DOC_TYPES.map((t) => t.label) : [props.form.type, ...DOC_TYPES.map((t) => t.label)]))

function edited(k: keyof DocFields): boolean {
  return !!props.original && props.original[k] !== props.form[k]
}
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <div v-for="f in ([
      { k: 'name', label: 'Nome do documento', full: true },
      { k: 'type', label: 'Tipo', full: false },
      { k: 'issuer', label: 'Órgão emissor', full: false },
      { k: 'issueDate', label: 'Data de emissão', full: false },
      { k: 'dueDate', label: 'Data de vencimento', full: false },
    ] as const)" :key="f.k" :class="f.full ? 'sm:col-span-2' : ''">
      <label class="field-label" :for="`f-${f.k}`">
        <span>{{ f.label }}</span>
        <span v-if="confidence && edited(f.k)" class="inline-flex items-center gap-1 rounded-full bg-plum-50 px-2 py-0.5 text-[11px] font-semibold text-plum-700"><Pencil :size="11" />Editado</span>
        <span v-else-if="confidence" class="inline-flex items-center gap-1 rounded-full bg-ok-50 px-2 py-0.5 text-[11px] font-semibold text-ok-700"><Sparkles :size="11" />Leitura {{ confidence[f.k] }}%</span>
      </label>
      <select v-if="f.k === 'type'" :id="`f-${f.k}`" v-model="form.type" class="input">
        <option v-for="o in typeOptions" :key="o" :value="o">{{ o }}</option>
      </select>
      <input
        v-else
        :id="`f-${f.k}`"
        v-model="form[f.k]"
        :type="f.k === 'issueDate' || f.k === 'dueDate' ? 'date' : 'text'"
        class="input"
        :class="f.k === 'dueDate' ? '!border-brand-300 !bg-brand-50/50 font-semibold' : ''"
        :autocomplete="'off'"
      />
    </div>
  </div>
</template>
