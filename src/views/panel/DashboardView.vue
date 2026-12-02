<script setup lang="ts">
import { tournament, teams, getLiveMatches, getUpcomingMatches, getTopScorers } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import StreakIndicator from '@/components/ui/StreakIndicator.vue'
import {
  Calendar,
  AlertTriangle,
  MapPin,
  ChevronRight,
  Users,
  Activity,
} from 'lucide-vue-next'

const liveMatches = getLiveMatches()
const upcomingMatches = getUpcomingMatches()
const topScorers = getTopScorers(5)
const standings = [...teams].sort((a, b) => b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst))
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-5">

    <!-- HEADER — editorial, no card wrapper -->
    <div class="pb-4" style="border-bottom: 1px solid #1C2535;">
      <div class="flex items-center gap-3 mb-2">
        <StatusBadge :status="tournament.status" />
        <span class="text-[10px] text-white/15 font-semibold uppercase tracking-[0.12em]">Jornada {{ tournament.currentMatchday }} de {{ tournament.totalMatchdays }}</span>
      </div>
      <h1 class="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide leading-none text-white">
        Copa del Llano
        <span class="text-orange">2027</span>
      </h1>
      <p class="text-white/20 text-xs mt-2">
        {{ tournament.municipality }}, Casanare · {{ tournament.category }} · {{ tournament.modality }}
      </p>

      <!-- Inline metrics -->
      <div class="flex items-center gap-6 mt-5">
        <div class="flex items-center gap-2">
          <Users :size="13" class="text-white/15" />
          <span class="font-display text-xl font-bold text-white tabular-nums">{{ tournament.teams }}</span>
          <span class="text-[10px] text-white/20 uppercase tracking-wider font-medium">equipos</span>
        </div>
        <div class="w-px h-5" style="background: #1C2535;" />
        <div class="flex items-center gap-2">
          <Calendar :size="13" class="text-white/15" />
          <span class="font-display text-xl font-bold text-white tabular-nums">{{ tournament.currentMatchday }}<span class="text-white/15 text-sm">/{{ tournament.totalMatchdays }}</span></span>
          <span class="text-[10px] text-white/20 uppercase tracking-wider font-medium">jornada</span>
        </div>
        <div class="w-px h-5" style="background: #1C2535;" />
        <div class="flex items-center gap-2">
          <Activity :size="13" class="text-white/15" />
          <span class="font-display text-xl font-bold text-white tabular-nums">16<span class="text-white/15 text-sm">/28</span></span>
          <span class="text-[10px] text-white/20 uppercase tracking-wider font-medium">partidos</span>
        </div>
        <div class="w-px h-5 hidden sm:block" style="background: #1C2535;" />
        <div class="hidden sm:flex items-center gap-2">
          <AlertTriangle :size="13" class="text-warning/40" />
          <span class="font-display text-xl font-bold text-warning tabular-nums">2</span>
          <span class="text-[10px] text-white/20 uppercase tracking-wider font-medium">suspendidos</span>
        </div>
      </div>
    </div>

    <!-- LIVE MATCH — left accent, clean -->
    <div
      v-if="liveMatches.length"
      v-for="match in liveMatches"
      :key="match.id"
      class="rounded-lg p-6 sm:p-8"
      style="background: #141A24; border: 1px solid #1C2535;"
    >
      <div class="flex items-center gap-3 mb-6">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider" style="background: rgba(239,68,68,0.1); color: var(--color-danger-light);">
          <span class="w-2 h-2 rounded-full bg-danger animate-pulse" />
          En vivo
        </span>
        <span class="text-[10px] text-white/12 uppercase tracking-wider font-semibold ml-auto">Jornada {{ match.matchday }}</span>
      </div>

      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3 flex-1 justify-end text-right">
          <p class="font-semibold text-white/80 text-sm hidden sm:block">{{ match.homeTeam.name }}</p>
          <TeamBadge :name="match.homeTeam.name" :short-name="match.homeTeam.shortName" :color="match.homeTeam.color" size="lg" />
        </div>

        <div class="flex flex-col items-center gap-1 px-6 sm:px-10">
          <div class="flex items-baseline gap-4">
            <span class="score-display text-6xl sm:text-7xl">{{ match.homeScore ?? 0 }}</span>
            <span class="text-white/8 text-xl font-display font-bold">—</span>
            <span class="score-display text-6xl sm:text-7xl">{{ match.awayScore ?? 0 }}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
            <span class="text-xs font-bold text-orange tabular-nums">{{ match.minute }}'</span>
          </div>
        </div>

        <div class="flex items-center gap-3 flex-1">
          <TeamBadge :name="match.awayTeam.name" :short-name="match.awayTeam.shortName" :color="match.awayTeam.color" size="lg" />
          <p class="font-semibold text-white/80 text-sm hidden sm:block">{{ match.awayTeam.name }}</p>
        </div>
      </div>

      <div class="flex items-center justify-center gap-1.5 mt-6 pt-4 text-[11px] text-white/12" style="border-top: 1px solid #1C2535;">
        <MapPin :size="11" />
        <span>{{ match.venue }}</span>
      </div>
    </div>

    <!-- MAIN GRID -->
    <div class="grid lg:grid-cols-3 gap-5">
      <div class="lg:col-span-2 space-y-5">

        <!-- Upcoming matches -->
        <div class="card">
          <div class="flex items-center justify-between px-4 py-3" style="border-bottom: 1px solid #1C2535;">
            <h2 class="section-title text-white/60">Próximos partidos</h2>
            <button class="btn btn-ghost text-[11px] px-2.5 py-1">
              Ver todo <ChevronRight :size="13" />
            </button>
          </div>
          <div>
            <div
              v-for="match in upcomingMatches"
              :key="match.id"
              class="flex items-center px-4 py-3 table-row cursor-pointer" style="border-bottom: 1px solid rgba(28,37,53,0.5);"
            >
              <div class="flex items-center gap-2 flex-1 min-w-0">
                <TeamBadge :name="match.homeTeam.name" :short-name="match.homeTeam.shortName" :color="match.homeTeam.color" />
                <span class="text-xs font-medium truncate text-white/60">{{ match.homeTeam.shortName }}</span>
              </div>
              <div class="flex flex-col items-center px-3 shrink-0">
                <span class="text-[9px] text-white/12 uppercase tracking-wider font-semibold">J{{ match.matchday }}</span>
                <span class="text-[10px] font-semibold text-white/8">vs</span>
              </div>
              <div class="flex items-center gap-2 flex-1 min-w-0 justify-end">
                <span class="text-xs font-medium truncate text-white/60">{{ match.awayTeam.shortName }}</span>
                <TeamBadge :name="match.awayTeam.name" :short-name="match.awayTeam.shortName" :color="match.awayTeam.color" />
              </div>
              <div class="flex flex-col items-end pl-4 shrink-0 min-w-[70px]">
                <span class="text-[11px] font-semibold tabular-nums text-white/40">{{ match.time }}</span>
                <span class="text-[10px] text-white/12">{{ match.date.slice(5) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Standings -->
        <div class="card">
          <div class="flex items-center justify-between px-4 py-3" style="border-bottom: 1px solid #1C2535;">
            <h2 class="section-title text-white/60">Tabla de posiciones</h2>
            <StatusBadge status="active" />
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr style="border-bottom: 1px solid #1C2535;">
                  <th class="text-left text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-4 w-8">#</th>
                  <th class="text-left text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2">Equipo</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-8">PJ</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-8">G</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-8">E</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-8">P</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-8">DG</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 w-10">PTS</th>
                  <th class="text-center text-[9px] font-semibold tracking-[0.1em] uppercase text-white/15 py-2 px-2 hidden md:table-cell">Racha</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(team, index) in standings"
                  :key="team.id"
                  class="table-row" style="border-bottom: 1px solid rgba(28,37,53,0.5);"
                >
                  <td class="py-2.5 px-4">
                    <span
                      class="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                      :class="index < 4 ? 'text-blue' : 'text-white/12'"
                      :style="index < 4 ? 'background: rgba(59,125,255,0.1);' : ''"
                    >{{ index + 1 }}</span>
                  </td>
                  <td class="py-2.5 px-2">
                    <div class="flex items-center gap-2">
                      <TeamBadge :name="team.name" :short-name="team.shortName" :color="team.color" />
                      <span class="font-medium text-xs text-white/70">{{ team.name }}</span>
                    </div>
                  </td>
                  <td class="py-2.5 px-2 text-center tabular-nums text-white/20">{{ team.played }}</td>
                  <td class="py-2.5 px-2 text-center tabular-nums text-white/20">{{ team.won }}</td>
                  <td class="py-2.5 px-2 text-center tabular-nums text-white/20">{{ team.drawn }}</td>
                  <td class="py-2.5 px-2 text-center tabular-nums text-white/20">{{ team.lost }}</td>
                  <td class="py-2.5 px-2 text-center tabular-nums font-medium" :class="(team.goalsFor - team.goalsAgainst) > 0 ? 'text-success' : (team.goalsFor - team.goalsAgainst) < 0 ? 'text-danger' : 'text-white/15'">
                    {{ (team.goalsFor - team.goalsAgainst) > 0 ? '+' : '' }}{{ team.goalsFor - team.goalsAgainst }}
                  </td>
                  <td class="py-2.5 px-2 text-center">
                    <span class="font-display text-base font-bold tabular-nums text-white">{{ team.points }}</span>
                  </td>
                  <td class="py-2.5 px-2 hidden md:table-cell">
                    <div class="flex justify-center">
                      <StreakIndicator :results="team.form" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- RIGHT COLUMN -->
      <div class="space-y-5">
        <!-- Top scorers -->
        <div class="card">
          <div class="px-4 py-3" style="border-bottom: 1px solid #1C2535;">
            <h2 class="section-title text-white/60">Goleadores</h2>
          </div>
          <div>
            <div
              v-for="(scorer, index) in topScorers"
              :key="scorer.id"
              class="flex items-center gap-2.5 px-4 py-2.5 table-row" style="border-bottom: 1px solid rgba(28,37,53,0.5);"
            >
              <span
                class="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold shrink-0"
                :class="index === 0 ? 'text-orange' : 'text-white/15'"
                :style="index === 0 ? 'background: rgba(255,122,48,0.12);' : ''"
              >
                {{ index + 1 }}
              </span>
              <div class="min-w-0 flex-1">
                <p class="text-xs font-medium truncate text-white/70">{{ scorer.name }}</p>
                <p class="text-[10px] text-white/15 truncate">{{ scorer.teamName }}</p>
              </div>
              <span class="font-display text-lg font-bold tabular-nums" :class="index === 0 ? 'text-orange' : 'text-white/40'">{{ scorer.goals }}</span>
            </div>
          </div>
        </div>

        <!-- Alerts -->
        <div class="card">
          <div class="px-4 py-3" style="border-bottom: 1px solid #1C2535;">
            <h2 class="section-title text-white/60">Alertas</h2>
          </div>
          <div class="p-3 space-y-1.5">
            <div class="flex items-start gap-2.5 px-3 py-2.5 rounded-md" style="background: rgba(239,68,68,0.04);">
              <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-danger" />
              <div>
                <p class="text-xs font-medium text-white/70">Felipe Torres suspendido</p>
                <p class="text-[10px] text-white/15 mt-0.5">Los Centauros · 1 partido · Roja directa</p>
              </div>
            </div>
            <div class="flex items-start gap-2.5 px-3 py-2.5 rounded-md" style="background: rgba(239,68,68,0.04);">
              <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-danger" />
              <div>
                <p class="text-xs font-medium text-white/70">Luis Parra suspendido</p>
                <p class="text-[10px] text-white/15 mt-0.5">Guerreros FC · 1 partido · 5 amarillas</p>
              </div>
            </div>
            <div class="flex items-start gap-2.5 px-3 py-2.5 rounded-md" style="background: rgba(59,125,255,0.04);">
              <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-blue" />
              <div>
                <p class="text-xs font-medium text-white/70">Jornada 6 sin horarios</p>
                <p class="text-[10px] text-white/15 mt-0.5">3 de mayo · 4 partidos por programar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
