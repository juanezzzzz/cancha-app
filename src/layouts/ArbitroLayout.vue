<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Wifi, WifiOff, ArrowLeft } from 'lucide-vue-next'
import { ref } from 'vue'

const route = useRoute()
const isOnline = ref(true)
</script>

<template>
  <div class="min-h-screen text-text-inverse" style="background: #0B0F15;">
    <!-- Top bar -->
    <header class="h-12 flex items-center gap-3 px-4" style="background: #0E1319; border-bottom: 1px solid #1C2535;">
      <RouterLink
        v-if="route.name !== 'arbitro-home'"
        to="/arbitro"
        class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-all active:scale-95"
      >
        <ArrowLeft :size="17" />
      </RouterLink>
      <div class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style="background: var(--color-orange);">
        <span class="text-white font-display font-bold text-xs">C</span>
      </div>
      <span class="font-display font-bold text-sm tracking-[0.15em] uppercase">CANCHA</span>
      <span class="text-[9px] uppercase tracking-[0.15em] text-white/20 font-semibold">Árbitro</span>

      <div class="ml-auto flex items-center gap-2">
        <span
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider"
          :class="isOnline ? 'text-success' : 'text-warning'"
          :style="isOnline
            ? 'background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.12);'
            : 'background: rgba(234,179,8,0.08); border: 1px solid rgba(234,179,8,0.12);'"
        >
          <Wifi v-if="isOnline" :size="12" />
          <WifiOff v-else :size="12" />
          {{ isOnline ? 'Conectado' : 'Sin conexión' }}
        </span>
      </div>
    </header>

    <!-- Page content -->
    <main class="pb-6" style="background: #0F1319;">
      <RouterView />
    </main>
  </div>
</template>
