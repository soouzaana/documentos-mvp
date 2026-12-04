export type DocStatus = 'regular' | 'warning' | 'expired'

export interface DocFields {
  name: string
  type: string
  issuer: string
  issueDate: string // ISO yyyy-mm-dd
  dueDate: string // ISO yyyy-mm-dd
}

export interface DocumentItem extends DocFields {
  id: string
  category: string
  fileName: string
  fileType: string
  fileSize: number
  thumbnail?: string
  createdAt: string
}

export interface SelectedFile {
  name: string
  size: number
  type: string
  previewUrl?: string
  previewKind: 'image' | 'pdf' | 'none'
  demoKey?: string
  file?: File
}

export interface Extraction {
  fields: DocFields
  confidence: Record<keyof DocFields, number>
}

export type Urgency = 'critical' | 'high' | 'medium'

export interface AlertItem {
  id: string
  docId: string
  docName: string
  docType: string
  message: string
  alertDate: string
  dueDate: string
  daysLeft: number
  urgency: Urgency
}
