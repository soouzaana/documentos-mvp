import type { DocumentItem } from '@/types'
import { addDays, today } from '@/utils/dates'
import { buildPreviewSvg } from '@/utils/docPreview'
import { categoryOf } from './docTypes'

interface SeedRow {
  name: string
  type: string
  issuer: string
  issueOffset: number
  dueOffset: number
  file: string
  size: number
}

const ROWS: SeedRow[] = [
  { name: 'Alvará de Funcionamento — Matriz', type: 'Alvará', issuer: 'Prefeitura Municipal de Porto Velho', issueOffset: -335, dueOffset: 30, file: 'alvara-funcionamento-matriz.pdf', size: 640_000 },
  { name: 'Licença Ambiental de Operação', type: 'Licença Ambiental', issuer: 'SEDAM — Secretaria de Desenvolvimento Ambiental de Rondônia', issueOffset: -1445, dueOffset: 15, file: 'licenca-ambiental-operacao.pdf', size: 1_480_000 },
  { name: 'PGR — Programa de Gerenciamento de Riscos', type: 'PGR', issuer: 'Engenharia de Segurança do Trabalho (NR-1)', issueOffset: -341, dueOffset: 24, file: 'pgr-2026.pdf', size: 2_300_000 },
  { name: 'PCMSO — Programa de Controle Médico de Saúde Ocupacional', type: 'PCMSO', issuer: 'Medicina do Trabalho (NR-7)', issueOffset: -377, dueOffset: -12, file: 'pcmso-2025.pdf', size: 980_000 },
  { name: 'Licença Sanitária', type: 'Licença Sanitária', issuer: 'Vigilância Sanitária Municipal', issueOffset: -175, dueOffset: 190, file: 'licenca-sanitaria.pdf', size: 520_000 },
  { name: 'AVCB — Auto de Vistoria do Corpo de Bombeiros', type: 'AVCB', issuer: 'Corpo de Bombeiros Militar de Rondônia', issueOffset: -81, dueOffset: 284, file: 'avcb-matriz.pdf', size: 760_000 },
  { name: 'LTCAT — Laudo Técnico das Condições do Ambiente de Trabalho', type: 'LTCAT', issuer: 'Engenharia de Segurança do Trabalho', issueOffset: -320, dueOffset: 410, file: 'ltcat-2026.pdf', size: 1_050_000 },
]

export function buildSeed(): DocumentItem[] {
  const t = today()
  return ROWS.map((r, i) => {
    const issueDate = addDays(t, r.issueOffset)
    const dueDate = addDays(t, r.dueOffset)
    return {
      id: `seed-${i + 1}`,
      name: r.name,
      type: r.type,
      category: categoryOf(r.type),
      issuer: r.issuer,
      issueDate,
      dueDate,
      fileName: r.file,
      fileType: 'application/pdf',
      fileSize: r.size,
      thumbnail: buildPreviewSvg({ name: r.name, issuer: r.issuer, issueDate, dueDate }),
      createdAt: new Date().toISOString(),
    }
  })
}
