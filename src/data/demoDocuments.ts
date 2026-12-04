import type { DocFields, Extraction } from '@/types'
import { addDays, today } from '@/utils/dates'
import { buildPreviewSvg } from '@/utils/docPreview'

export interface DemoDoc {
  key: string
  fileName: string
  size: number
  name: string
  type: string
  issuer: string
  issueOffset: number
  dueOffset: number
  confidence: Extraction['confidence']
}

export const DEMO_DOCS: DemoDoc[] = [
  {
    key: 'alvara',
    fileName: 'alvara-funcionamento-zona-sul.pdf',
    size: 482_000,
    name: 'Alvará de Funcionamento — Unidade Zona Sul',
    type: 'Alvará',
    issuer: 'Prefeitura Municipal de Porto Velho',
    issueOffset: -20,
    dueOffset: 345,
    confidence: { name: 99, type: 99, issuer: 97, issueDate: 96, dueDate: 98 },
  },
  {
    key: 'licenca',
    fileName: 'licenca-ambiental-renovacao.pdf',
    size: 1_320_000,
    name: 'Licença Ambiental de Operação — Renovação',
    type: 'Licença Ambiental',
    issuer: 'SEDAM — Secretaria de Desenvolvimento Ambiental de Rondônia',
    issueOffset: -10,
    dueOffset: 1450,
    confidence: { name: 98, type: 99, issuer: 95, issueDate: 94, dueDate: 97 },
  },
  {
    key: 'pgr',
    fileName: 'pgr-2027-oliveira-santos.pdf',
    size: 2_150_000,
    name: 'PGR — Programa de Gerenciamento de Riscos',
    type: 'PGR',
    issuer: 'Engenharia de Segurança do Trabalho (NR-1)',
    issueOffset: -5,
    dueOffset: 360,
    confidence: { name: 99, type: 99, issuer: 92, issueDate: 95, dueDate: 96 },
  },
  {
    key: 'pcmso',
    fileName: 'pcmso-vigente.pdf',
    size: 910_000,
    name: 'PCMSO — Programa de Controle Médico de Saúde Ocupacional',
    type: 'PCMSO',
    issuer: 'Medicina do Trabalho (NR-7)',
    issueOffset: -3,
    dueOffset: 362,
    confidence: { name: 99, type: 99, issuer: 93, issueDate: 97, dueDate: 98 },
  },
]

export function demoFields(d: DemoDoc): DocFields {
  const t = today()
  return {
    name: d.name,
    type: d.type,
    issuer: d.issuer,
    issueDate: addDays(t, d.issueOffset),
    dueDate: addDays(t, d.dueOffset),
  }
}

export function demoExtraction(d: DemoDoc): Extraction {
  return { fields: demoFields(d), confidence: { ...d.confidence } }
}

export function demoPreview(d: DemoDoc): string {
  return buildPreviewSvg(demoFields(d))
}

export function findDemo(key: string): DemoDoc | undefined {
  return DEMO_DOCS.find((d) => d.key === key)
}
