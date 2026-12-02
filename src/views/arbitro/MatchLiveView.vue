<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { matches, getTeam } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import { Target, Square, XCircle, ArrowLeftRight, Heart, CircleDot, Check, Save } from 'lucide-vue-next'

const route = useRoute()
const match = matches.find(m => m.id === route.params.id)
const home = match ? getTeam(match.homeTeamId) : undefined
const away = match ? getTeam(match.awayTeamId) : undefined

const homeScore = ref(match?.homeScore ?? 0)
const awayScore = ref(match?.awayScore ?? 0)
const minute = ref(match?.minute ?? 0)
const isRunning = ref(match?.status === 'live')

const eventTypes = [
  { key: 'goal', label: 'Gol', icon: Target, bg: 'rgba(22,132,91,0.12)', color: 'var(--color-success-light)' },
  { key: 'yellow', label: 'Amarilla', icon: Square, bg: 'rgba(183,121,31,0.12)', color: 'var(--color-warning-light)' },
  { key: 'red', label: 'Roja', icon: XCircle, bg: 'rgba(196,61,66,0.12)', color: 'var(--color-danger-light)' },
  { key: 'substitution', label: 'Cambio', icon: ArrowLeftRight, bg: 'rgba(40,85,217,0.12)', color: 'var(--color-blue-light)' },
  { key: 'injury', label: 'Lesión', icon: Heart, bg: 'rgba(244,119,56,0.12)', color: 'var(--color-orange-light)' },
  { key: 'penalty', label: 'Penalti', icon: CircleDot, bg: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)' },
]

const timeline = ref([
  { minute: 12, type: 'goal', team: 'home', player: 'C. Rodríguez', detail: 'Asistencia: M. Hernández' },
  { minute: 34, type: 'yellow', team: 'away', player: 'D. Pérez', detail: 'Falta táctica' },
  { minute: 52, type: 'goal', team: 'away', player: 'J. Martínez', detail: 'Tiro libre' },
  { minute: 67, type: 'goal', team: 'home', player: 'M. Hernández', detail: 'Contraataque' },
])
</script>

<template>
  <div v-if="home && away" class="max-w-lg mx-auto px-4 pt-4 space-y-5">
    <!-- Match header -->
    <div class="text-center">
      <p class="text-[9px] uppercase tracking-[0.25em] text-white/30 font-bold">Copa del Llano · Jornada {{ match?.matchday }}</p>
    </div>

    <!-- Scoreboard -->
    <div class="card-dark rounded-2xl p-6 relative overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full opacity-[0.06] pointer-events-none" style="background: radial-gradient(circle, var(--color-blue), transparent 70%)" />

      <div class="flex items-center justify-between gap-4 relative z-10">
        <div class="flex flex-col items-center gap-2 flex-1">
          <TeamBadge :name="home.name" :short-name="home.shortName" :color="home.color" size="lg" />
          <span class="text-xs font-bold text-center uppercase tracking-wider">{{ home.shortName }}</span>
        </div>

        <div class="flex flex-col items-center gap-1">
          <div class="flex items-baseline gap-4">
            <span class="score-display text-7xl">{{ homeScore }}</span>
            <span class="text-white/15 text-2xl font-display">—</span>
            <span class="score-display text-7xl">{{ awayScore }}</span>
          </div>
          <div class="flex items-center gap-2 mt-2">
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider"
              :style="isRunning
                ? 'background: rgba(196,61,66,0.15); color: var(--color-danger-light); box-shadow: 0 0 10px rgba(196,61,66,0.15);'
                : 'background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.4);'"
            >
              <span v-if="isRunning" class="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" />
              {{ isRunning ? minute + "'" : 'Finalizado' }}
            </span>
          </div>
          <p class="text-[9px] text-white/20 uppercase tracking-[0.2em] mt-1 font-bold">Segundo tiempo</p>
        </div>

        <div class="flex flex-col items-center gap-2 flex-1">
          <TeamBadge :name="away.name" :short-name="away.shortName" :color="away.color" size="lg" />
          <span class="text-xs font-bold text-center uppercase tracking-wider">{{ away.shortName }}</span>
        </div>
      </div>
    </div>

    <!-- Event buttons -->
    <div>
      <h3 class="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-3">Registrar evento</h3>
      <div class="grid grid-cols-3 gap-2">
        <button
          v-for="evt in eventTypes"
          :key="evt.key"
          class="card-dark card-dark-hover flex flex-col items-center gap-2 p-3.5 active:scale-95 transition-all"
        >
          <div
            class="w-11 h-11 rounded-xl flex items-center justify-center"
            :style="{ background: evt.bg, color: evt.color }"
          >
            <component :is="evt.icon" :size="20" />
          </div>
          <span class="text-[11px] font-bold">{{ evt.label }}</span>
        </button>
      </div>
    </div>

    <!-- Timeline -->
    <div>
      <h3 class="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-3">Cronología</h3>
      <div class="space-y-1.5">
        <div
          v-for="(evt, i) in timeline"
          :key="i"
          class="flex items-start gap-3 p-3 rounded-xl transition-colors"
          :class="evt.team === 'home' ? '' : 'flex-row-reverse text-right'"
          style="background: rgba(31, 38, 51, 0.6); border: 1px solid rgba(255,255,255,0.04);"
        >
          <span class="text-xs font-bold tabular-nums text-orange shrink-0 w-8" :class="evt.team === 'away' ? 'text-right' : ''">{{ evt.minute }}'</span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold">{{ evt.player }}</p>
            <p class="text-[11px] text-white/30 mt-0.5">{{ evt.detail }}</p>
          </div>
          <span
            class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            :style="{
              background: evt.type === 'goal' ? 'rgba(22,132,91,0.15)' : evt.type === 'yellow' ? 'rgba(183,121,31,0.15)' : 'rgba(196,61,66,0.15)',
              color: evt.type === 'goal' ? 'var(--color-success-light)' : evt.type === 'yellow' ? 'var(--color-warning-light)' : 'var(--color-danger-light)',
            }"
          >
            <Target v-if="evt.type === 'goal'" :size="14" />
            <Square v-if="evt.type === 'yellow'" :size="14" />
            <XCircle v-if="evt.type === 'red'" :size="14" />
          </span>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex gap-3 pb-6">
      <button class="btn btn-ghost flex-1 py-3.5 text-white border-white/10 hover:bg-white/8 hover:border-white/15">
        <Save :size="18" />
        Guardar
      </button>
      <button class="btn btn-danger flex-1 py-3.5">
        <Check :size="18" />
        Finalizar
      </button>
    </div>
  </div>
</template>
