const DAY = 86400000

export function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function toISO(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function today(): Date {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate())
}

export function addDays(base: Date | string, n: number): string {
  const d = typeof base === 'string' ? parseISO(base) : new Date(base)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export function daysUntil(iso: string): number {
  return Math.round((parseISO(iso).getTime() - today().getTime()) / DAY)
}

export function formatBR(iso: string): string {
  if (!iso) return '-'
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export function isValidISO(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(parseISO(iso).getTime())
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${Math.abs(n) === 1 ? one : many}`
}

export function relativeLabel(days: number): string {
  if (days < 0) return `Venceu há ${plural(-days, 'dia', 'dias')}`
  if (days === 0) return 'Vence hoje'
  if (days === 1) return 'Vence amanhã'
  if (days <= 90) return `Faltam ${days} dias`
  if (days < 730) return `Faltam ${Math.round(days / 30)} meses`
  return `Faltam ${Math.round(days / 365)} anos`
}
