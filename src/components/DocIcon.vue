<script setup lang="ts">
import { computed } from 'vue'
import { Store, Leaf, ShieldAlert, Stethoscope, HardHat, Flame, ClipboardCheck, FileText } from 'lucide-vue-next'

const props = defineProps<{ type: string; size?: number }>()
const map = { 'Alvará': Store, 'Licença Ambiental': Leaf, PGR: ShieldAlert, PCMSO: Stethoscope, LTCAT: HardHat, AVCB: Flame, 'Licença Sanitária': ClipboardCheck } as Record<string, unknown>
const icon = computed(() => (map[props.type] ?? FileText) as typeof FileText)
</script>

<template>
  <span class="grid shrink-0 place-items-center rounded-xl bg-plum-50 text-plum-600" :class="(size ?? 20) > 20 ? 'size-11' : 'size-9'">
    <component :is="icon" :size="size ?? 18" />
  </span>
</template>
