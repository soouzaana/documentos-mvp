import type { Extraction, SelectedFile } from '@/types'
import { DEMO_DOCS, demoExtraction, findDemo } from '@/data/demoDocuments'

function normalize(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

const RULES: [RegExp, string][] = [
  [/alvar/, 'alvara'],
  [/ambient|sedam/, 'licenca'],
  [/pgr|risco/, 'pgr'],
  [/pcmso|medic|saude/, 'pcmso'],
]

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

/** Simula a leitura por IA: devolve sempre dados coerentes e previamente definidos. */
export function resolveExtraction(sel: SelectedFile): Extraction {
  if (sel.demoKey) {
    const d = findDemo(sel.demoKey)
    if (d) return demoExtraction(d)
  }
  const n = normalize(sel.name)
  const hit = RULES.find(([re]) => re.test(n))
  const demo = (hit && findDemo(hit[1])) || DEMO_DOCS[hash(n) % DEMO_DOCS.length]
  return demoExtraction(demo)
}
