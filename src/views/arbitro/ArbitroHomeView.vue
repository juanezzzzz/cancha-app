<script setup lang="ts">
import { matches, getTeam } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import { Clock, MapPin, ChevronRight, Calendar, Zap } from 'lucide-vue-next'

const assignedMatches = matches.slice(0, 4).map(m => ({
  ...m,
  home: getTeam(m.homeTeamId)!,
  away: getTeam(m.awayTeamId)!,
}))
</script>

<template>
  <div class="max-w-lg mx-auto px-4 pt-6 space-y-5">
    <!-- Greeting -->
    <div>
      <p class="text-xs text-white/25 font-medium">Bienvenido de nuevo</p>
      <h1 class="font-display text-2xl font-extrabold uppercase tracking-wide mt-1 text-white">Central Arbitral</h1>
    </div>

    <!-- Today's stats -->
    <div class="grid grid-cols-2 gap-3">
      <div class="card p-4">
        <Calendar :size="14" class="text-blue mb-2" />
        <p class="text-2xl font-display font-extrabold tabular-nums text-white">4</p>
        <p class="text-[10px] text-white/20 uppercase tracking-[0.12em] font-semibold mt-0.5">Asignados</p>
      </div>
      <div class="card p-4">
        <div class="flex items-center gap-1.5 mb-2">
          <Zap :size="14" class="text-danger" />
          <span class="w-2 h-2 rounded-full bg-danger animate-pulse" />
        </div>
        <p class="text-2xl font-display font-extrabold tabular-nums text-white">1</p>
        <p class="text-[10px] text-white/20 uppercase tracking-[0.12em] font-semibold mt-0.5">En vivo</p>
      </div>
    </div>

    <!-- Match list -->
    <div>
      <h2 class="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/15 mb-3">Partidos asignados</h2>
      <div class="space-y-2">
        <RouterLink
          v-for="match in assignedMatches"
          :key="match.id"
          :to="{ name: 'arbitro-match', params: { id: match.id } }"
          class="block card card-hover p-4 transition-all active:scale-[0.98]"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2 text-[11px]">
              <Calendar :size="11" class="text-white/15" />
              <span class="text-white/25 font-medium">J{{ match.matchday }} · {{ match.date.slice(5) }}</span>
            </div>
            <span
              v-if="match.status === 'live'"
              class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase"
              style="background: rgba(239,68,68,0.1); color: var(--color-danger-light);"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" />
              En vivo
            </span>
            <span v-else-if="match.status === 'finished'" class="text-[10px] font-semibold uppercase text-white/15 tracking-wider">Finalizado</span>
            <span v-else class="text-[10px] font-semibold uppercase tracking-wider text-blue">Programado</span>
          </div>

          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2 flex-1 min-w-0">
              <TeamBadge :name="match.home.name" :short-name="match.home.shortName" :color="match.home.color" />
              <span class="text-xs font-medium truncate text-white/70">{{ match.home.shortName }}</span>
            </div>

            <div class="flex flex-col items-center px-2 shrink-0">
              <template v-if="match.status === 'finished' || match.status === 'live'">
                <div class="flex items-baseline gap-2">
                  <span class="font-display text-xl font-extrabold tabular-nums text-white">{{ match.homeScore }}</span>
                  <span class="text-white/10 text-xs">—</span>
                  <span class="font-display text-xl font-extrabold tabular-nums text-white">{{ match.awayScore }}</span>
                </div>
              </template>
              <template v-else>
                <span class="text-xs font-semibold tabular-nums text-white/40">{{ match.time }}</span>
              </template>
            </div>

            <div class="flex items-center gap-2 flex-1 min-w-0 justify-end">
              <span class="text-xs font-medium truncate text-white/70">{{ match.away.shortName }}</span>
              <TeamBadge :name="match.away.name" :short-name="match.away.shortName" :color="match.away.color" />
            </div>

            <ChevronRight :size="14" class="text-white/8 shrink-0" />
          </div>

          <div class="flex items-center gap-1.5 mt-3 text-[10px] text-white/12" style="border-top: 1px solid #1C2535; padding-top: 0.6rem;">
            <MapPin :size="10" />
            <span>{{ match.venue }}</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
