<script setup lang="ts">
import type { DocStatus } from '@/types'
import { STATUS_META } from '@/utils/status'
import TrafficLight from './TrafficLight.vue'
defineProps<{ status: DocStatus }>()
</script>

<template>
  <span class="inline-flex items-center gap-2 whitespace-nowrap">
    <TrafficLight :status="status" />
    <span class="text-[13px] font-semibold" :class="STATUS_META[status].text">{{ STATUS_META[status].label }}</span>
  </span>
</template>
