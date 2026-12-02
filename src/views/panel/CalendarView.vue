<script setup lang="ts">
import { matches, getTeam } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { CalendarDays, List, MapPin } from 'lucide-vue-next'
import { ref } from 'vue'

const viewMode = ref<'list' | 'calendar'>('list')
const matchdays = [5, 6, 7]
const selectedDay = ref(5)

function matchesForDay(day: number) {
  return matches
    .filter(m => m.matchday === day)
    .map(m => ({ ...m, home: getTeam(m.homeTeamId)!, away: getTeam(m.awayTeamId)! }))
}
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 class="font-display text-4xl font-extrabold uppercase tracking-wide text-white">Calendario</h1>
      <div class="flex items-center gap-1 rounded-xl p-1" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);">
        <button
          v-for="mode in [{ val: 'list', icon: List, label: 'Lista' }, { val: 'calendar', icon: CalendarDays, label: 'Calendario' }]"
          :key="mode.val"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all"
          :class="viewMode === mode.val ? 'text-white' : 'text-white/30 hover:text-white/60'"
          :style="viewMode === mode.val ? 'background: linear-gradient(135deg, var(--color-blue), #3D6BE8); box-shadow: 0 2px 8px rgba(40,85,217,0.3);' : ''"
          @click="viewMode = mode.val as 'list' | 'calendar'"
        >
          <component :is="mode.icon" :size="14" />
          {{ mode.label }}
        </button>
      </div>
    </div>

    <!-- Matchday tabs -->
    <div class="flex gap-2">
      <button
        v-for="day in matchdays"
        :key="day"
        class="px-5 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-[0.97]"
        :class="selectedDay === day
          ? 'bg-blue text-white'
          : 'text-white/30 hover:text-white/60'"
        :style="selectedDay !== day
          ? 'background: #141A24; border: 1px solid #1C2535;'
          : undefined"
        @click="selectedDay = day"
      >
        Jornada {{ day }}
      </button>
    </div>

    <!-- Match list -->
    <div class="space-y-2">
      <div
        v-for="match in matchesForDay(selectedDay)"
        :key="match.id"
        class="card card-hover p-4 cursor-pointer"
      >
        <div class="flex items-center gap-4 relative z-10">
          <div class="flex items-center gap-2.5 flex-1 min-w-0 justify-end text-right">
            <span class="text-sm font-medium truncate hidden sm:block text-white/70">{{ match.home.name }}</span>
            <span class="text-sm font-medium truncate sm:hidden text-white/70">{{ match.home.shortName }}</span>
            <TeamBadge :name="match.home.name" :short-name="match.home.shortName" :color="match.home.color" size="md" />
          </div>

          <div class="flex flex-col items-center px-3 shrink-0">
            <template v-if="match.status === 'finished' || match.status === 'live'">
              <div class="flex items-baseline gap-1.5">
                <span class="font-display text-2xl font-extrabold tabular-nums text-white">{{ match.homeScore }}</span>
                <span class="text-white/15">—</span>
                <span class="font-display text-2xl font-extrabold tabular-nums text-white">{{ match.awayScore }}</span>
              </div>
              <StatusBadge :status="match.status" />
            </template>
            <template v-else>
              <span class="text-sm font-bold tabular-nums text-white/60">{{ match.time }}</span>
              <span class="text-xs text-white/25">{{ match.date.slice(5) }}</span>
            </template>
          </div>

          <div class="flex items-center gap-2.5 flex-1 min-w-0">
            <TeamBadge :name="match.away.name" :short-name="match.away.shortName" :color="match.away.color" size="md" />
            <span class="text-sm font-medium truncate hidden sm:block text-white/70">{{ match.away.name }}</span>
            <span class="text-sm font-medium truncate sm:hidden text-white/70">{{ match.away.shortName }}</span>
          </div>

          <div class="hidden sm:flex items-center gap-1.5 text-xs text-white/25 shrink-0 pl-2">
            <MapPin :size="12" />
            <span>{{ match.venue }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
