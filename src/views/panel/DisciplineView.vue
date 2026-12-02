<script setup lang="ts">
import { players, getTeam } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import { ShieldAlert } from 'lucide-vue-next'

const suspended = players.filter(p => p.status === 'suspended')
const atRisk = players.filter(p => p.status === 'active' && p.yellowCards >= 4)
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <h1 class="font-display text-4xl font-extrabold uppercase tracking-wide text-white">Disciplina</h1>

    <!-- Suspended -->
    <div class="card overflow-hidden">
      <div class="flex items-center gap-2.5 p-4 pb-3 relative z-10">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: rgba(196,61,66,0.15);">
          <ShieldAlert :size="16" class="text-danger-light" />
        </div>
        <h2 class="font-display text-lg font-bold uppercase tracking-wide text-white/90">Suspendidos</h2>
        <span
          class="ml-auto text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-lg"
          style="background: rgba(196,61,66,0.15); color: var(--color-danger-light); box-shadow: 0 0 8px rgba(196,61,66,0.1);"
        >{{ suspended.length }}</span>
      </div>
      <div class="relative z-10">
        <div
          v-for="p in suspended"
          :key="p.id"
          class="flex items-center gap-3 px-4 py-3.5 table-row" style="border-top: 1px solid rgba(255,255,255,0.04);"
        >
          <TeamBadge :name="getTeam(p.teamId)?.name ?? ''" :short-name="getTeam(p.teamId)?.shortName ?? ''" :color="getTeam(p.teamId)?.color ?? '#888'" />
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-white/80">{{ p.name }}</p>
            <p class="text-xs text-white/25">{{ getTeam(p.teamId)?.name }} · #{{ p.number }}</p>
          </div>
          <div class="text-right">
            <p class="text-xs font-bold text-danger-light">1 partido</p>
            <p class="text-xs text-white/25">{{ p.redCards > 0 ? 'Roja directa' : '5 amarillas acumuladas' }}</p>
          </div>
        </div>
        <div v-if="!suspended.length" class="p-8 text-center text-sm text-white/25" style="border-top: 1px solid rgba(255,255,255,0.04);">
          No hay jugadores suspendidos
        </div>
      </div>
    </div>

    <!-- At risk -->
    <div class="card overflow-hidden">
      <div class="flex items-center gap-2.5 p-4 pb-3 relative z-10">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: rgba(183,121,31,0.15);">
          <ShieldAlert :size="16" class="text-warning-light" />
        </div>
        <h2 class="font-display text-lg font-bold uppercase tracking-wide text-white/90">En riesgo</h2>
        <span
          class="ml-auto text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-lg"
          style="background: rgba(183,121,31,0.15); color: var(--color-warning-light); box-shadow: 0 0 8px rgba(183,121,31,0.1);"
        >{{ atRisk.length }}</span>
      </div>
      <div class="relative z-10">
        <div
          v-for="p in atRisk"
          :key="p.id"
          class="flex items-center gap-3 px-4 py-3.5 table-row" style="border-top: 1px solid rgba(255,255,255,0.04);"
        >
          <TeamBadge :name="getTeam(p.teamId)?.name ?? ''" :short-name="getTeam(p.teamId)?.shortName ?? ''" :color="getTeam(p.teamId)?.color ?? '#888'" />
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-white/80">{{ p.name }}</p>
            <p class="text-xs text-white/25">{{ getTeam(p.teamId)?.name }} · #{{ p.number }}</p>
          </div>
          <div class="text-right">
            <p class="text-xs font-bold text-warning-light tabular-nums">{{ p.yellowCards }} amarillas</p>
            <p class="text-xs text-white/25">1 más = suspensión</p>
          </div>
        </div>
        <div v-if="!atRisk.length" class="p-8 text-center text-sm text-white/25" style="border-top: 1px solid rgba(255,255,255,0.04);">
          No hay jugadores en riesgo
        </div>
      </div>
    </div>
  </div>
</template>
