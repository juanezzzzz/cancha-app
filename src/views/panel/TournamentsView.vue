<script setup lang="ts">
import { tournament } from '@/data/mock'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { Plus, Search, Filter, ChevronRight } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 class="font-display text-4xl font-extrabold uppercase tracking-wide text-white">Torneos</h1>
      <button class="btn btn-primary">
        <Plus :size="18" />
        Crear torneo
      </button>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-3">
      <div class="flex-1 min-w-[200px] relative">
        <Search :size="16" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
        <input
          type="text"
          placeholder="Buscar torneo..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue/30 transition-all"
          style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);"
        />
      </div>
      <button class="btn btn-ghost">
        <Filter :size="16" />
        Filtros
      </button>
    </div>

    <!-- Tournaments table -->
    <div class="card overflow-hidden">
      <table class="w-full text-sm relative z-10">
        <thead>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
            <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">Torneo</th>
            <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden md:table-cell">Modalidad</th>
            <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden sm:table-cell">Equipos</th>
            <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden sm:table-cell">Jornada</th>
            <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">Estado</th>
            <th class="py-3 px-4 w-10"></th>
          </tr>
        </thead>
        <tbody>
          <tr class="table-row cursor-pointer" style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td class="py-4 px-4">
              <p class="font-semibold text-white/80">{{ tournament.name }} {{ tournament.season }}</p>
              <p class="text-[11px] text-white/25 mt-0.5">{{ tournament.municipality }} · {{ tournament.category }}</p>
            </td>
            <td class="py-4 px-4 text-white/30 hidden md:table-cell">{{ tournament.modality }}</td>
            <td class="py-4 px-4 text-center tabular-nums font-semibold text-white/60 hidden sm:table-cell">{{ tournament.teams }}</td>
            <td class="py-4 px-4 text-center tabular-nums font-semibold text-white/60 hidden sm:table-cell">{{ tournament.currentMatchday }} / {{ tournament.totalMatchdays }}</td>
            <td class="py-4 px-4 text-center"><StatusBadge :status="tournament.status" /></td>
            <td class="py-4 px-4"><ChevronRight :size="16" class="text-white/15" /></td>
          </tr>
          <tr class="table-row cursor-pointer opacity-40" style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td class="py-4 px-4">
              <p class="font-semibold text-white/80">Copa Navidad</p>
              <p class="text-[11px] text-white/25 mt-0.5">Yopal · Femenina · Fútbol 7</p>
            </td>
            <td class="py-4 px-4 text-white/30 hidden md:table-cell">Fútbol 7</td>
            <td class="py-4 px-4 text-center tabular-nums text-white/30 hidden sm:table-cell">—</td>
            <td class="py-4 px-4 text-center tabular-nums text-white/30 hidden sm:table-cell">—</td>
            <td class="py-4 px-4 text-center"><StatusBadge status="draft" /></td>
            <td class="py-4 px-4"><ChevronRight :size="16" class="text-white/15" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
