import type { SelectedFile } from '@/types'
import type { DemoDoc } from '@/data/demoDocuments'
import { demoPreview } from '@/data/demoDocuments'

const MAX_SIZE = 15 * 1024 * 1024

export function fromFile(file: File): { selected: SelectedFile } | { error: string } {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  const isPdf = file.type === 'application/pdf' || ext === 'pdf'
  const isImg = ['image/jpeg', 'image/png'].includes(file.type) || ['jpg', 'jpeg', 'png'].includes(ext)
  if (!isPdf && !isImg) return { error: 'Formato não aceito. Envie um arquivo PDF, JPG ou PNG.' }
  if (file.size > MAX_SIZE) return { error: 'O arquivo tem mais de 15 MB. Envie uma versão menor.' }
  if (file.size === 0) return { error: 'O arquivo está vazio. Escolha outro arquivo.' }
  return {
    selected: {
      name: file.name,
      size: file.size,
      type: isPdf ? 'application/pdf' : file.type || 'image/jpeg',
      previewUrl: URL.createObjectURL(file),
      previewKind: isPdf ? 'pdf' : 'image',
      file,
    },
  }
}

export function fromDemo(d: DemoDoc): SelectedFile {
  return { name: d.fileName, size: d.size, type: 'application/pdf', previewUrl: demoPreview(d), previewKind: 'image', demoKey: d.key }
}

export function release(s: SelectedFile | null) {
  if (s?.previewUrl?.startsWith('blob:')) URL.revokeObjectURL(s.previewUrl)
}

export async function makeThumbnail(file?: File): Promise<string | undefined> {
  if (!file || !file.type.startsWith('image/')) return undefined
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, 420 / bmp.width)
    const c = document.createElement('canvas')
    c.width = Math.round(bmp.width * scale)
    c.height = Math.round(bmp.height * scale)
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
    return c.toDataURL('image/jpeg', 0.72)
  } catch {
    return undefined
  }
}
