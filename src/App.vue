<script setup lang="ts">
import { ref } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import AppHeader from '@/components/AppHeader.vue'
import ToastHost from '@/components/ToastHost.vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="min-h-screen">
    <AppSidebar :open="menuOpen" @close="menuOpen = false" />
    <div class="lg:pl-[272px]">
      <AppHeader @menu="menuOpen = true" />
      <main class="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-8">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
    <ToastHost />
  </div>
</template>
