<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { LayoutDashboard, FolderOpen, UploadCloud, Bell, FileCheck2, X, BellRing } from 'lucide-vue-next'
import { alerts } from '@/store/documents'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const route = useRoute()
watch(() => route.path, () => emit('close'))

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/documentos', label: 'Documentos', icon: FolderOpen },
  { to: '/enviar', label: 'Enviar documento', icon: UploadCloud },
  { to: '/alertas', label: 'Alertas', icon: Bell },
]
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-30 bg-plum-900/40 lg:hidden" @click="emit('close')" />
  <aside
    class="fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-line bg-white px-4 py-5 transition-transform duration-200"
    :class="open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    aria-label="Navegação principal"
  >
    <div class="flex items-center justify-between px-2">
      <div class="flex items-center gap-2.5">
        <div class="grid size-9 place-items-center rounded-xl bg-brand-500 text-white shadow-sm"><FileCheck2 :size="20" /></div>
        <span class="text-[19px] font-extrabold tracking-tight text-plum-900">Previdoc</span>
      </div>
      <button class="rounded-lg p-1.5 text-ink-muted hover:bg-surface lg:hidden" aria-label="Fechar menu" @click="emit('close')"><X :size="20" /></button>
    </div>

    <nav class="mt-8 flex flex-col gap-1">
      <router-link v-for="item in nav" :key="item.to" :to="item.to" custom v-slot="{ href, navigate, isActive, isExactActive }">
        <a
          :href="href"
          class="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition"
          :class="(item.to === '/' ? isExactActive : isActive) ? 'bg-plum-50 text-plum-700' : 'text-ink-soft hover:bg-surface'"
          @click="navigate"
        >
          <component
            :is="item.icon"
            :size="19"
            :class="(item.to === '/' ? isExactActive : isActive) ? 'text-brand-500' : 'text-ink-muted group-hover:text-plum-600'"
          />
          <span class="flex-1">{{ item.label }}</span>
          <span v-if="item.to === '/alertas' && alerts.length" class="grid min-w-[22px] place-items-center rounded-full bg-danger-500 px-1.5 text-[11px] font-bold leading-5 text-white">{{ alerts.length }}</span>
        </a>
      </router-link>
    </nav>

    <div class="mt-auto rounded-2xl bg-plum-900 p-4 text-white">
      <div class="grid size-9 place-items-center rounded-xl bg-white/10 text-brand-300"><BellRing :size="19" /></div>
      <p class="mt-3 text-[15px] font-bold leading-snug">Avisamos antes da multa chegar.</p>
      <p class="mt-1.5 text-xs leading-relaxed text-plum-200">Alertas por WhatsApp e e-mail antes de cada vencimento.</p>
    </div>
  </aside>
</template>
