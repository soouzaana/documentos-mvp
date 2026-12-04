import type { DocStatus } from '@/types'
import { daysUntil } from './dates'

export const WARNING_DAYS = 60

export function statusOf(dueISO: string): DocStatus {
  const d = daysUntil(dueISO)
  if (d < 0) return 'expired'
  if (d <= WARNING_DAYS) return 'warning'
  return 'regular'
}

export const STATUS_META: Record<DocStatus, { label: string; text: string; soft: string; solid: string }> = {
  regular: { label: 'Regular', text: 'text-ok-700', soft: 'bg-ok-50', solid: 'bg-ok-500' },
  warning: { label: 'Vence em breve', text: 'text-warn-700', soft: 'bg-warn-50', solid: 'bg-warn-400' },
  expired: { label: 'Vencido', text: 'text-danger-700', soft: 'bg-danger-50', solid: 'bg-danger-500' },
}
