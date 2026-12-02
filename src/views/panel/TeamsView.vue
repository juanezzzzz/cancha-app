<script setup lang="ts">
import { teams } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import { Search } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 class="font-display text-4xl font-extrabold uppercase tracking-wide text-white">Equipos</h1>
      <div class="flex-1 max-w-xs relative">
        <Search :size="16" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
        <input type="text" placeholder="Buscar equipo..." class="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue/30 transition-all" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);" />
      </div>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <div
        v-for="team in teams"
        :key="team.id"
        class="card card-hover p-5 cursor-pointer group"
      >
        <div class="flex items-center gap-3 mb-4 relative z-10">
          <TeamBadge :name="team.name" :short-name="team.shortName" :color="team.color" size="lg" />
          <div class="min-w-0">
            <p class="font-semibold truncate text-white/80 group-hover:text-blue-light transition-colors">{{ team.name }}</p>
            <p class="text-[11px] text-white/25">{{ team.shortName }}</p>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-3 text-center relative z-10">
          <div>
            <p class="font-display text-2xl font-extrabold tabular-nums text-white">{{ team.points }}</p>
            <p class="text-[9px] uppercase tracking-[0.15em] text-white/20 font-bold">Puntos</p>
          </div>
          <div>
            <p class="font-display text-2xl font-extrabold tabular-nums text-white/60">{{ team.goalsFor }}</p>
            <p class="text-[9px] uppercase tracking-[0.15em] text-white/20 font-bold">Goles</p>
          </div>
          <div>
            <p class="font-display text-2xl font-extrabold tabular-nums" :class="(team.goalsFor - team.goalsAgainst) > 0 ? 'text-success-light' : (team.goalsFor - team.goalsAgainst) < 0 ? 'text-danger-light' : 'text-white/20'">
              {{ (team.goalsFor - team.goalsAgainst) > 0 ? '+' : '' }}{{ team.goalsFor - team.goalsAgainst }}
            </p>
            <p class="text-[9px] uppercase tracking-[0.15em] text-white/20 font-bold">Dif. Gol</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
