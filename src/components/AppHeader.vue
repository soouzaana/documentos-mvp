<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Menu, Bell, Building2 } from 'lucide-vue-next'
import { alerts } from '@/store/documents'
import { URGENCY_META } from '@/utils/alerts'

const emit = defineEmits<{ (e: 'menu'): void }>()
const open = ref(false)
const root = ref<HTMLElement | null>(null)

function onDoc(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('click', onDoc))
onBeforeUnmount(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <header class="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white/85 px-4 backdrop-blur sm:px-8">
    <div class="flex items-center gap-3">
      <button class="rounded-lg p-2 text-ink-soft hover:bg-surface lg:hidden" aria-label="Abrir menu" @click="emit('menu')"><Menu :size="22" /></button>
      <div class="grid size-9 place-items-center rounded-xl bg-plum-50 text-plum-600"><Building2 :size="19" /></div>
      <div class="leading-tight">
        <p class="text-sm font-bold text-ink">Oliveira &amp; Santos Comércio Ltda.</p>
        <p class="text-xs text-ink-muted">30 funcionários</p>
      </div>
    </div>

    <div class="flex items-center gap-2 sm:gap-4">
      <div ref="root" class="relative">
        <button class="relative rounded-xl p-2.5 text-ink-soft transition hover:bg-surface" aria-label="Notificações" :aria-expanded="open" @click="open = !open">
          <Bell :size="21" />
          <span v-if="alerts.length" class="absolute right-1 top-1 grid min-w-[18px] place-items-center rounded-full bg-danger-500 px-1 text-[10px] font-bold leading-[18px] text-white">{{ alerts.length }}</span>
        </button>
        <div v-if="open" class="absolute right-0 top-12 w-[340px] max-w-[calc(100vw-2rem)] animate-pop rounded-2xl border border-line bg-white p-2 shadow-xl">
          <p class="px-3 py-2 text-sm font-bold text-plum-900">Notificações</p>
          <p v-if="!alerts.length" class="px-3 pb-3 text-sm text-ink-muted">Nenhum alerta ativo. Todos os documentos estão regulares.</p>
          <router-link v-for="a in alerts.slice(0, 4)" :key="a.id" to="/alertas" class="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-surface" @click="open = false">
            <span class="mt-1.5 size-2.5 shrink-0 rounded-full" :class="URGENCY_META[a.urgency].solid" />
            <span class="text-[13px] leading-snug text-ink-soft">{{ a.message }}</span>
          </router-link>
          <router-link v-if="alerts.length" to="/alertas" class="mt-1 block rounded-xl px-3 py-2.5 text-center text-[13px] font-semibold text-plum-700 hover:bg-plum-50" @click="open = false">Ver central de alertas</router-link>
        </div>
      </div>

      <div class="flex items-center gap-3 border-l border-line pl-3 sm:pl-4">
        <div class="grid size-9 place-items-center rounded-full bg-plum-700 text-sm font-bold text-white">RO</div>
        <div class="hidden leading-tight sm:block">
          <p class="text-sm font-bold text-ink">Roberto Oliveira</p>
          <p class="text-xs text-ink-muted">Sócio-administrador</p>
        </div>
      </div>
    </div>
  </header>
</template>
