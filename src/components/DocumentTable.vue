<script setup lang="ts">
import { Eye, FileX } from 'lucide-vue-next'
import type { DocumentItem } from '@/types'
import { daysUntil, formatBR, relativeLabel } from '@/utils/dates'
import { STATUS_META, statusOf } from '@/utils/status'
import { shortName } from '@/utils/format'
import DocIcon from './DocIcon.vue'
import StatusBadge from './StatusBadge.vue'

defineProps<{ docs: DocumentItem[]; highlightId?: string | null }>()
const emit = defineEmits<{ (e: 'view', doc: DocumentItem): void }>()
</script>

<template>
  <div v-if="!docs.length" class="grid place-items-center px-6 py-14 text-center">
    <FileX :size="36" class="text-plum-300" />
    <p class="mt-3 text-sm font-bold text-ink">Nenhum documento encontrado</p>
    <p class="mt-1 text-sm text-ink-muted">Envie um documento para começar a monitorar seus vencimentos.</p>
  </div>

  <template v-else>
    <div class="hidden overflow-x-auto md:block">
      <table class="w-full min-w-[860px] text-left text-sm">
        <thead>
          <tr class="border-b border-line text-[13px] text-ink-muted">
            <th class="px-5 py-3 font-semibold">Documento</th>
            <th class="px-3 py-3 font-semibold">Categoria</th>
            <th class="px-3 py-3 font-semibold">Órgão emissor</th>
            <th class="px-3 py-3 font-semibold">Vencimento</th>
            <th class="px-3 py-3 font-semibold">Situação</th>
            <th class="px-5 py-3 text-right font-semibold">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="d in docs" :key="d.id" class="border-b border-line/70 last:border-0 hover:bg-plum-50/40" :class="{ 'animate-flash': d.id === highlightId }">
            <td class="px-5 py-3.5">
              <div class="flex items-center gap-3">
                <DocIcon :type="d.type" />
                <div class="min-w-0">
                  <p class="max-w-[260px] truncate font-bold text-ink" :title="d.name">{{ shortName(d.name) }}</p>
                  <p v-if="d.name.includes(' — ')" class="max-w-[260px] truncate text-xs text-ink-muted">{{ d.name.split(' — ').slice(1).join(' — ') }}</p>
                </div>
              </div>
            </td>
            <td class="px-3 py-3.5 text-ink-soft">{{ d.category }}</td>
            <td class="max-w-[220px] px-3 py-3.5 text-ink-soft"><span class="line-clamp-2">{{ d.issuer }}</span></td>
            <td class="px-3 py-3.5">
              <p class="font-semibold text-ink tabular-nums">{{ formatBR(d.dueDate) }}</p>
              <p class="text-xs font-medium" :class="STATUS_META[statusOf(d.dueDate)].text">{{ relativeLabel(daysUntil(d.dueDate)) }}</p>
            </td>
            <td class="px-3 py-3.5"><StatusBadge :status="statusOf(d.dueDate)" /></td>
            <td class="px-5 py-3.5 text-right">
              <button class="btn-secondary btn-sm" @click="emit('view', d)"><Eye :size="15" />Ver detalhes</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <ul class="divide-y divide-line md:hidden">
      <li v-for="d in docs" :key="d.id" class="p-4" :class="{ 'animate-flash': d.id === highlightId }">
        <div class="flex items-start gap-3">
          <DocIcon :type="d.type" />
          <div class="min-w-0 flex-1">
            <p class="font-bold text-ink">{{ shortName(d.name) }}</p>
            <p class="text-xs text-ink-muted">{{ d.issuer }}</p>
            <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
              <StatusBadge :status="statusOf(d.dueDate)" />
              <span class="text-xs font-semibold text-ink-soft">{{ formatBR(d.dueDate) }}</span>
            </div>
            <button class="btn-secondary btn-sm mt-3 w-full" @click="emit('view', d)"><Eye :size="15" />Ver detalhes</button>
          </div>
        </div>
      </li>
    </ul>
  </template>
</template>
