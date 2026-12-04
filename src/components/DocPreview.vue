<script setup lang="ts">
import { FileText } from 'lucide-vue-next'
defineProps<{ previewUrl?: string; kind: 'image' | 'pdf' | 'none'; name: string }>()
</script>

<template>
  <div class="relative h-full w-full overflow-hidden rounded-xl bg-surface">
    <img v-if="kind === 'image' && previewUrl" :src="previewUrl" :alt="`Prévia de ${name}`" class="h-full w-full object-contain" />
    <iframe v-else-if="kind === 'pdf' && previewUrl" :src="previewUrl + '#toolbar=0&navpanes=0'" :title="`Prévia de ${name}`" class="h-full w-full border-0 bg-white" />
    <div v-else class="grid h-full place-items-center p-6 text-center text-ink-muted">
      <div>
        <FileText :size="40" class="mx-auto text-plum-300" />
        <p class="mt-3 text-sm font-semibold text-ink-soft">{{ name }}</p>
        <p class="mt-1 text-xs">Prévia indisponível para este arquivo.</p>
      </div>
    </div>
  </div>
</template>
