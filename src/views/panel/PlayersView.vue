<script setup lang="ts">
import { players, getTeam } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { Search } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 class="font-display text-4xl font-extrabold uppercase tracking-wide text-white">Jugadores</h1>
      <div class="flex-1 max-w-xs relative">
        <Search :size="16" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
        <input type="text" placeholder="Buscar jugador..." class="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue/30 transition-all" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);" />
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm relative z-10">
          <thead>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
              <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">Jugador</th>
              <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden sm:table-cell">Equipo</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">#</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden md:table-cell">Pos.</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">Goles</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4 hidden md:table-cell">Asist.</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">TA</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">TR</th>
              <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-white/20 py-3 px-4">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="player in players"
              :key="player.id"
              class="table-row" style="border-bottom: 1px solid rgba(255,255,255,0.03);"
            >
              <td class="py-3.5 px-4">
                <p class="font-semibold text-white/80">{{ player.name }}</p>
              </td>
              <td class="py-3.5 px-4 hidden sm:table-cell">
                <div class="flex items-center gap-2">
                  <TeamBadge
                    :name="getTeam(player.teamId)?.name ?? ''"
                    :short-name="getTeam(player.teamId)?.shortName ?? ''"
                    :color="getTeam(player.teamId)?.color ?? '#888'"
                    size="sm"
                  />
                  <span class="text-white/25 text-xs">{{ getTeam(player.teamId)?.shortName }}</span>
                </div>
              </td>
              <td class="py-3.5 px-4 text-center tabular-nums font-semibold text-white/60">{{ player.number }}</td>
              <td class="py-3.5 px-4 text-center text-white/25 text-xs hidden md:table-cell">{{ player.position }}</td>
              <td class="py-3.5 px-4 text-center tabular-nums font-bold" :class="player.goals > 0 ? 'text-blue-light' : 'text-white/30'">{{ player.goals }}</td>
              <td class="py-3.5 px-4 text-center tabular-nums text-white/30 hidden md:table-cell">{{ player.assists }}</td>
              <td class="py-3.5 px-4 text-center tabular-nums" :class="player.yellowCards >= 4 ? 'text-warning-light font-bold' : 'text-white/30'">{{ player.yellowCards }}</td>
              <td class="py-3.5 px-4 text-center tabular-nums" :class="player.redCards > 0 ? 'text-danger-light font-bold' : 'text-white/30'">{{ player.redCards }}</td>
              <td class="py-3.5 px-4 text-center">
                <StatusBadge :status="player.status === 'active' ? 'active' : 'suspended'" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
