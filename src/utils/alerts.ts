import type { AlertItem, DocumentItem, Urgency } from '@/types'
import { typeInfo } from '@/data/docTypes'
import { addDays, daysUntil, plural, today, toISO } from './dates'
import { WARNING_DAYS } from './status'
import { shortName } from './format'

export const THRESHOLDS = [60, 30, 15, 7]

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function messageFor(doc: DocumentItem, days: number): string {
  const name = shortName(doc.name)
  const poss = typeInfo(doc.type).possessive
  if (days < 0) return `O documento ${name} está vencido. Regularize sua situação.`
  if (days === 0) return `${cap(poss)} ${name} vence hoje.`
  if (days === 1) return `${cap(poss)} ${name} vence amanhã.`
  if (days <= 30) return `${cap(poss)} ${name} vence em ${plural(days, 'dia', 'dias')}.`
  return `O vencimento do ${poss} ${name} está próximo. Providencie a renovação.`
}

export function buildAlerts(docs: DocumentItem[]): AlertItem[] {
  const list: AlertItem[] = []
  for (const doc of docs) {
    const days = daysUntil(doc.dueDate)
    if (days > WARNING_DAYS) continue
    let alertDate: string
    let urgency: Urgency
    if (days < 0) {
      alertDate = addDays(doc.dueDate, 1)
      urgency = 'critical'
    } else {
      const t = THRESHOLDS.slice().reverse().find((x) => x >= days) ?? WARNING_DAYS
      alertDate = addDays(doc.dueDate, -t)
      urgency = days <= 15 ? 'high' : 'medium'
    }
    list.push({
      id: `alert-${doc.id}`,
      docId: doc.id,
      docName: doc.name,
      docType: doc.type,
      message: messageFor(doc, days),
      alertDate,
      dueDate: doc.dueDate,
      daysLeft: days,
      urgency,
    })
  }
  return list.sort((a, b) => a.daysLeft - b.daysLeft)
}

export const URGENCY_META: Record<Urgency, { label: string; text: string; soft: string; solid: string }> = {
  critical: { label: 'Crítica', text: 'text-danger-700', soft: 'bg-danger-50', solid: 'bg-danger-500' },
  high: { label: 'Alta', text: 'text-brand-700', soft: 'bg-brand-50', solid: 'bg-brand-500' },
  medium: { label: 'Média', text: 'text-warn-700', soft: 'bg-warn-50', solid: 'bg-warn-400' },
}

export function scheduleFor(dueISO: string): { days: number; date: string; sent: boolean }[] {
  const todayISO = toISO(today())
  return THRESHOLDS.map((days) => {
    const date = addDays(dueISO, -days)
    return { days, date, sent: date <= todayISO }
  })
}
