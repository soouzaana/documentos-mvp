# Previdoc - Plataforma Inteligente para Gestão de Documentos Obrigatórios

Protótipo funcional (MVP) para apresentação acadêmica. "Avisamos antes da multa chegar."

Stack: Vue 3, TypeScript, Vite, Tailwind CSS e Lucide Vue Next. Sem backend, sem API Key e sem serviços pagos.

## Como executar

Requisito: Node.js 18 ou superior.

```bash
npm install
npm run dev        # modo desenvolvimento (http://localhost:5173)
```

Para gerar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

## Roteiro de demonstração

1. **Dashboard**: indicadores, semáforo, régua de vencimentos e lista de documentos.
2. **Enviar documento**: arraste um PDF/JPG/PNG ou escolha um dos 4 documentos de demonstração.
3. **Leitura com IA (simulada)**: animação com as etapas de análise e dados identificados.
4. **Confirmação**: edite os dados (inclusive o vencimento) e marque a confirmação para liberar o salvamento.
5. **Dashboard atualizado**: o novo documento entra na lista e os indicadores são recalculados.
6. **Alertas**: avisos por urgência e simulação de envio por WhatsApp e e-mail.

## Observações

- A leitura por IA/OCR é simulada: os dados vêm de documentos de demonstração previamente definidos. Para arquivos próprios, o tipo é inferido pelo nome do arquivo (alvara, licenca, pgr, pcmso); sem correspondência, usa um exemplo coerente.
- Os dados ficam no `localStorage` do navegador. Em Documentos, o botão "Restaurar demonstração" volta ao estado inicial.
- As datas dos dados fictícios são relativas ao dia atual, então a demonstração sempre mostra verde, amarelo e vermelho.
- Situação: vencido (data passada), vence em breve (até 60 dias) e regular (mais de 60 dias).

## Estrutura

```
src/
  components/  componentes reutilizáveis (sidebar, tabela, modal, upload, IA, revisão)
  views/       Dashboard, Documentos, Enviar documento, Alertas
  store/       estado dos documentos (localStorage) e avisos
  data/        tipos de documento, dados fictícios e documentos de demonstração
  utils/       datas, status, alertas, extração simulada
```
