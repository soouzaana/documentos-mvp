import { computed, reactive, watch } from 'vue'
import type { DocFields, DocumentItem } from '@/types'
import { buildSeed } from '@/data/seed'
import { categoryOf } from '@/data/docTypes'
import { buildAlerts } from '@/utils/alerts'
import { statusOf } from '@/utils/status'
import { uid } from '@/utils/format'

const KEY = 'previdoc:documents:v1'

function load(): DocumentItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as DocumentItem[]
    }
  } catch {
    /* ignora dados corrompidos */
  }
  return buildSeed()
}

const state = reactive<{ documents: DocumentItem[]; highlightId: string | null }>({
  documents: load(),
  highlightId: null,
})

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state.documents))
  } catch {
    /* armazenamento indisponível */
  }
}
watch(() => state.documents, persist, { deep: true })
persist()

export const documents = computed(() => [...state.documents].sort((a, b) => a.dueDate.localeCompare(b.dueDate)))

export const stats = computed(() => {
  let regular = 0
  let warning = 0
  let expired = 0
  for (const d of state.documents) {
    const s = statusOf(d.dueDate)
    if (s === 'regular') regular++
    else if (s === 'warning') warning++
    else expired++
  }
  return { total: state.documents.length, regular, warning, expired }
})

export const alerts = computed(() => buildAlerts(state.documents))
export const highlightId = computed(() => state.highlightId)

export interface NewDocumentInput extends DocFields {
  fileName: string
  fileType: string
  fileSize: number
  thumbnail?: string
}

let highlightTimer: ReturnType<typeof setTimeout> | undefined

export function addDocument(input: NewDocumentInput): DocumentItem {
  const doc: DocumentItem = { ...input, id: uid(), category: categoryOf(input.type), createdAt: new Date().toISOString() }
  state.documents.push(doc)
  state.highlightId = doc.id
  clearTimeout(highlightTimer)
  highlightTimer = setTimeout(() => (state.highlightId = null), 7000)
  return doc
}

export function updateDocument(id: string, fields: DocFields) {
  const doc = state.documents.find((d) => d.id === id)
  if (!doc) return
  Object.assign(doc, fields, { category: categoryOf(fields.type) })
}

export function removeDocument(id: string) {
  state.documents = state.documents.filter((d) => d.id !== id)
}

export function resetDemo() {
  state.documents = buildSeed()
  state.highlightId = null
}
