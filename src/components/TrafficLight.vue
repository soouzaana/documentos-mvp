<script setup lang="ts">
import type { DocStatus } from '@/types'
defineProps<{ status: DocStatus; size?: 'sm' | 'md' }>()
</script>

<template>
  <span class="inline-flex items-center gap-1 rounded-full bg-plum-900 px-1.5 py-1" role="img" :aria-label="status">
    <i class="rounded-full transition" :class="[size === 'md' ? 'size-3' : 'size-2', status === 'expired' ? 'bg-danger-500 shadow-[0_0_0_3px_rgba(224,56,58,.28)]' : 'bg-white/20']" />
    <i class="rounded-full transition" :class="[size === 'md' ? 'size-3' : 'size-2', status === 'warning' ? 'bg-warn-400 shadow-[0_0_0_3px_rgba(247,194,27,.3)]' : 'bg-white/20']" />
    <i class="rounded-full transition" :class="[size === 'md' ? 'size-3' : 'size-2', status === 'regular' ? 'bg-ok-500 shadow-[0_0_0_3px_rgba(31,160,90,.32)]' : 'bg-white/20']" />
  </span>
</template>
