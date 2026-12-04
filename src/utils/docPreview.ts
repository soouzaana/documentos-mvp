import { formatBR } from './dates'

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function wrap(text: string, max: number, maxLines: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let cur = ''
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      lines.push(cur)
      cur = w
    } else {
      cur = (cur + ' ' + w).trim()
    }
  }
  if (cur) lines.push(cur)
  return lines.slice(0, maxLines)
}

export interface PreviewInput {
  name: string
  issuer: string
  issueDate: string
  dueDate: string
}

/** Gera uma imagem SVG que representa visualmente o documento (usada nos documentos de demonstração). */
export function buildPreviewSvg(f: PreviewInput): string {
  const issuer = wrap(f.issuer, 34, 2)
  const title = wrap(f.name.split(' — ')[0], 22, 3)
  const issuerSvg = issuer
    .map((l, i) => `<text x="210" y="${58 + i * 18}" text-anchor="middle" font-size="13" font-weight="700" fill="#3b3748">${esc(l)}</text>`)
    .join('')
  const titleSvg = title
    .map((l, i) => `<text x="210" y="${142 + i * 30}" text-anchor="middle" font-size="24" font-weight="800" fill="#231249">${esc(l)}</text>`)
    .join('')
  const lines = [0, 1, 2, 3, 4, 5]
    .map((i) => `<rect x="48" y="${236 + i * 17}" width="${i % 3 === 2 ? 190 : 324}" height="6" rx="3" fill="#e4e1ec"/>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 560" font-family="Arial, Helvetica, sans-serif">
<rect width="420" height="560" fill="#ffffff"/>
<rect x="14" y="14" width="392" height="532" rx="6" fill="none" stroke="#d9d5e4" stroke-width="2"/>
<rect x="22" y="22" width="376" height="516" rx="3" fill="none" stroke="#efecf5" stroke-width="1"/>
${issuerSvg}
<rect x="150" y="100" width="120" height="3" rx="1.5" fill="#F26A1B"/>
${titleSvg}
${lines}
<text x="48" y="362" font-size="15" fill="#4a4656">Data de emissão: <tspan font-weight="700">${esc(formatBR(f.issueDate))}</tspan></text>
<text x="48" y="388" font-size="15" fill="#4a4656">Válido até: <tspan font-weight="700">${esc(formatBR(f.dueDate))}</tspan></text>
<line x1="48" y1="488" x2="200" y2="488" stroke="#9a96a8" stroke-width="1"/>
<text x="48" y="505" font-size="10" fill="#9a96a8">Autoridade emissora</text>
<circle cx="326" cy="470" r="34" fill="none" stroke="#6C43D3" stroke-opacity=".55" stroke-width="2"/>
<circle cx="326" cy="470" r="26" fill="none" stroke="#6C43D3" stroke-opacity=".35" stroke-width="1"/>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
