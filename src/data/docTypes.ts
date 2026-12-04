export interface DocTypeInfo {
  label: string
  category: string
  possessive: 'seu' | 'sua'
}

export const DOC_TYPES: DocTypeInfo[] = [
  { label: 'Alvará', category: 'Licenças e alvarás', possessive: 'seu' },
  { label: 'Licença Ambiental', category: 'Meio ambiente', possessive: 'sua' },
  { label: 'PGR', category: 'Saúde e segurança', possessive: 'seu' },
  { label: 'PCMSO', category: 'Saúde e segurança', possessive: 'seu' },
  { label: 'LTCAT', category: 'Saúde e segurança', possessive: 'seu' },
  { label: 'AVCB', category: 'Segurança contra incêndio', possessive: 'seu' },
  { label: 'Licença Sanitária', category: 'Vigilância sanitária', possessive: 'sua' },
  { label: 'Outro', category: 'Outros', possessive: 'seu' },
]

export function typeInfo(label: string): DocTypeInfo {
  return DOC_TYPES.find((t) => t.label === label) ?? DOC_TYPES[DOC_TYPES.length - 1]
}

export function categoryOf(label: string): string {
  return typeInfo(label).category
}
