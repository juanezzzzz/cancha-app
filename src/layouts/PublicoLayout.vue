<script setup lang="ts">
import { Trophy, Menu, X } from 'lucide-vue-next'
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="min-h-screen" style="background: #F3F0E9; color: var(--color-navy);">

    <!-- Header -->
    <header class="sticky top-0 z-40" style="background: rgba(243,240,233,0.95); border-bottom: 1px solid rgba(25,31,40,0.06);">
      <div class="max-w-5xl mx-auto flex items-center justify-between h-14 px-4">
        <RouterLink to="/publico" class="flex items-center gap-2.5 group">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: var(--color-navy);">
            <Trophy :size="14" class="text-orange" />
          </div>
          <div class="flex flex-col">
            <span class="font-display font-extrabold text-sm uppercase tracking-[0.15em] leading-none">CANCHA</span>
            <span class="text-[8px] uppercase tracking-[0.15em] text-text-muted font-semibold leading-none mt-0.5">Copa del Llano 2027</span>
          </div>
        </RouterLink>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-0.5">
          <RouterLink
            to="/publico"
            class="px-3 py-1.5 rounded-md text-sm font-semibold transition-all hover:bg-navy/5"
            style="color: var(--color-navy)"
          >
            Inicio
          </RouterLink>
          <span class="px-3 py-1.5 rounded-md text-sm font-medium text-text-muted hover:text-navy hover:bg-navy/5 transition-all cursor-pointer">
            Calendario
          </span>
          <span class="px-3 py-1.5 rounded-md text-sm font-medium text-text-muted hover:text-navy hover:bg-navy/5 transition-all cursor-pointer">
            Equipos
          </span>
          <span class="px-3 py-1.5 rounded-md text-sm font-medium text-text-muted hover:text-navy hover:bg-navy/5 transition-all cursor-pointer">
            Goleadores
          </span>
        </nav>

        <!-- Mobile menu toggle -->
        <button
          class="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy/5 transition-all active:scale-95"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>

      <!-- Mobile nav -->
      <div v-if="menuOpen" class="md:hidden px-4 py-3 space-y-1" style="border-top: 1px solid rgba(25,31,40,0.04);">
        <RouterLink
          to="/publico"
          class="block px-3 py-2 rounded-md text-sm font-semibold hover:bg-navy/5 transition-colors"
          @click="menuOpen = false"
        >
          Inicio
        </RouterLink>
        <span class="block px-3 py-2 rounded-md text-sm font-medium text-text-muted cursor-pointer">Calendario</span>
        <span class="block px-3 py-2 rounded-md text-sm font-medium text-text-muted cursor-pointer">Equipos</span>
        <span class="block px-3 py-2 rounded-md text-sm font-medium text-text-muted cursor-pointer">Goleadores</span>
      </div>
    </header>

    <!-- Page content -->
    <main>
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="mt-12 py-6 px-4" style="border-top: 1px solid rgba(25,31,40,0.06);">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded flex items-center justify-center" style="background: var(--color-navy);">
            <Trophy :size="10" class="text-orange" />
          </div>
          <span class="font-display font-bold text-xs uppercase tracking-[0.12em]">CANCHA</span>
        </div>
        <p class="text-[10px] text-text-muted font-medium">Plataforma de gestión de torneos · Yopal, Casanare</p>
      </div>
    </footer>
  </div>
</template>
