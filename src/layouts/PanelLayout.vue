<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  LayoutDashboard,
  Trophy,
  CalendarDays,
  Users,
  UserCheck,
  ShieldAlert,
  Settings,
  Menu,
  X,
  Search,
  Bell,
} from 'lucide-vue-next'

const route = useRoute()
const sidebarOpen = ref(true)

const navItems = [
  { icon: LayoutDashboard, label: 'Inicio', to: '/' },
  { icon: Trophy, label: 'Torneos', to: '/torneos' },
  { icon: CalendarDays, label: 'Calendario', to: '/calendario' },
  { icon: Users, label: 'Equipos', to: '/equipos' },
  { icon: UserCheck, label: 'Jugadores', to: '/jugadores' },
  { icon: ShieldAlert, label: 'Disciplina', to: '/disciplina' },
]
</script>

<template>
  <div class="flex h-screen overflow-hidden" style="background: #0B0F15;">
    <!-- Sidebar -->
    <aside
      class="flex flex-col transition-all duration-300 shrink-0"
      :class="sidebarOpen ? 'w-56' : 'w-0 -ml-56 md:w-14 md:ml-0'"
      style="background: #0E1319; border-right: 1px solid #1C2535;"
    >
      <!-- Logo -->
      <div class="h-14 flex items-center gap-2.5 px-4 shrink-0" style="border-bottom: 1px solid #1C2535;">
        <div class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style="background: var(--color-blue);">
          <span class="text-white font-display font-bold text-xs">C</span>
        </div>
        <div v-if="sidebarOpen" class="flex flex-col min-w-0">
          <span class="font-display font-extrabold text-sm tracking-[0.15em] uppercase leading-none text-white">CANCHA</span>
          <span class="text-[8px] uppercase tracking-[0.15em] text-white/20 font-medium mt-0.5">Gestión de torneos</span>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        <span
          v-if="sidebarOpen"
          class="block px-3 py-2 text-[9px] font-bold tracking-[0.15em] uppercase text-white/15"
        >
          Organización
        </span>

        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="route.path === item.to ? 'nav-item-active' : ''"
        >
          <component :is="item.icon" :size="17" :stroke-width="1.75" />
          <span v-if="sidebarOpen">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- Sidebar footer -->
      <div v-if="sidebarOpen" class="p-3" style="border-top: 1px solid #1C2535;">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--color-orange);">
            <span class="text-white text-[11px] font-bold">JV</span>
          </div>
          <div class="min-w-0">
            <p class="text-xs font-semibold truncate text-white/80">Juan Valencia</p>
            <p class="text-[10px] text-white/20 truncate">Organizador</p>
          </div>
          <button class="ml-auto w-7 h-7 flex items-center justify-center rounded-md text-white/15 hover:text-white/40 hover:bg-white/3 transition-colors">
            <Settings :size="14" :stroke-width="1.75" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main content -->
    <div class="flex-1 flex flex-col min-w-0" style="background: #0F1319;">

      <!-- Top bar -->
      <header class="h-12 flex items-center gap-3 px-5 shrink-0 relative z-30" style="border-bottom: 1px solid #1C2535;">
        <button
          class="md:hidden text-white/30 hover:text-white/60 transition-colors"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Menu v-if="!sidebarOpen" :size="18" />
          <X v-else :size="18" />
        </button>

        <button
          class="hidden md:flex w-7 h-7 items-center justify-center rounded-md text-white/20 hover:text-white/50 hover:bg-white/3 transition-colors"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Menu :size="16" :stroke-width="1.75" />
        </button>

        <!-- Breadcrumb -->
        <div class="flex items-center gap-1.5 text-xs">
          <span class="text-white/20">Copa del Llano 2027</span>
          <span class="text-white/8">/</span>
          <span class="font-medium text-white/60">{{ route.name === 'dashboard' ? 'Inicio' : (route.meta?.title ?? '') }}</span>
        </div>

        <div class="ml-auto flex items-center gap-1.5">
          <button class="w-8 h-8 flex items-center justify-center rounded-lg text-white/20 hover:text-white/50 hover:bg-white/3 transition-all">
            <Search :size="15" :stroke-width="1.75" />
          </button>

          <button class="relative w-8 h-8 flex items-center justify-center rounded-lg text-white/20 hover:text-white/50 hover:bg-white/3 transition-all">
            <Bell :size="15" :stroke-width="1.75" />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style="background: var(--color-orange);" />
          </button>

          <div class="w-px h-5 mx-1 hidden lg:block" style="background: #1C2535;" />

          <!-- Surface switcher -->
          <div class="hidden lg:flex items-center gap-0.5 rounded-lg p-0.5" style="background: #141A24; border: 1px solid #1C2535;">
            <RouterLink
              to="/"
              class="px-3 py-1 rounded-md text-[11px] font-semibold transition-all"
              :class="!route.path.startsWith('/arbitro') && !route.path.startsWith('/publico')
                ? 'bg-blue text-white'
                : 'text-white/25 hover:text-white/50'"
            >
              Panel
            </RouterLink>
            <RouterLink
              to="/arbitro"
              class="px-3 py-1 rounded-md text-[11px] font-semibold transition-all"
              :class="route.path.startsWith('/arbitro')
                ? 'bg-white/8 text-white'
                : 'text-white/25 hover:text-white/50'"
            >
              Árbitro
            </RouterLink>
            <RouterLink
              to="/publico"
              class="px-3 py-1 rounded-md text-[11px] font-semibold transition-all"
              :class="route.path.startsWith('/publico')
                ? 'bg-white/8 text-white'
                : 'text-white/25 hover:text-white/50'"
            >
              Público
            </RouterLink>
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto p-5 relative z-1">
        <RouterView />
      </main>
    </div>
  </div>
</template>
