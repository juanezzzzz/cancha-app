<script setup lang="ts">
import { tournament, teams, matches, getTeam, getTopScorers, getLiveMatches, getUpcomingMatches } from '@/data/mock'
import TeamBadge from '@/components/ui/TeamBadge.vue'
import StreakIndicator from '@/components/ui/StreakIndicator.vue'
import { MapPin, Clock, Trophy, TrendingUp, Flame, ChevronRight } from 'lucide-vue-next'

const liveMatches = getLiveMatches()
const upcoming = getUpcomingMatches().slice(0, 3)
const topScorers = getTopScorers().slice(0, 5)
const sortedTeams = [...teams].sort((a, b) => {
  if (b.points !== a.points) return b.points - a.points
  const gdA = a.goalsFor - a.goalsAgainst
  const gdB = b.goalsFor - b.goalsAgainst
  if (gdB !== gdA) return gdB - gdA
  return b.goalsFor - a.goalsFor
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4">
    <!-- Hero -->
    <section class="pt-10 pb-8 sm:pt-16 sm:pb-12">
      <div class="max-w-2xl">
        <div class="flex items-center gap-2 mb-4">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em]" style="background: rgba(25,31,40,0.06); backdrop-filter: blur(4px); color: rgba(25,31,40,0.5);">
            <Trophy :size="12" />
            Torneo activo
          </span>
          <span class="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Jornada {{ tournament.currentMatchday }} de {{ tournament.totalMatchdays }}</span>
        </div>
        <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9] text-text-primary">
          {{ tournament.name }}
        </h1>
        <p class="text-text-secondary text-sm mt-4 leading-relaxed max-w-lg">
          {{ tournament.teams }} equipos compiten por el título del fútbol aficionado en Yopal, Casanare. Modalidad todos contra todos.
        </p>
      </div>
    </section>

    <!-- Live match highlight -->
    <section v-if="liveMatches.length" class="mb-10">
      <div
        v-for="match in liveMatches"
        :key="match.id"
        class="rounded-lg overflow-hidden p-8 sm:p-10"
        style="background: #141A24; border: 1px solid #1C2535;"
      >

        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-6">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider live-ring" style="background: rgba(196,61,66,0.15); color: var(--color-danger-light);">
              <span class="w-2 h-2 rounded-full bg-danger animate-pulse" style="box-shadow: 0 0 8px rgba(196,61,66,0.6);" />
              En vivo · {{ match.minute }}'
            </span>
            <span class="text-white/25 text-[10px] uppercase tracking-wider font-bold">Jornada {{ match.matchday }}</span>
          </div>

          <div class="flex items-center justify-center gap-6 sm:gap-10">
            <div class="flex flex-col items-center gap-3 flex-1">
              <TeamBadge :name="getTeam(match.homeTeamId)!.name" :short-name="getTeam(match.homeTeamId)!.shortName" :color="getTeam(match.homeTeamId)!.color" size="lg" />
              <span class="font-display text-sm font-bold uppercase text-center text-white/80">{{ getTeam(match.homeTeamId)!.name }}</span>
            </div>

            <div class="flex items-baseline gap-4">
              <span class="score-display text-7xl sm:text-8xl" style="text-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 60px rgba(40,85,217,0.15);">{{ match.homeScore }}</span>
              <span class="text-white/15 text-2xl font-display font-bold">—</span>
              <span class="score-display text-7xl sm:text-8xl" style="text-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 60px rgba(40,85,217,0.15);">{{ match.awayScore }}</span>
            </div>

            <div class="flex flex-col items-center gap-3 flex-1">
              <TeamBadge :name="getTeam(match.awayTeamId)!.name" :short-name="getTeam(match.awayTeamId)!.shortName" :color="getTeam(match.awayTeamId)!.color" size="lg" />
              <span class="font-display text-sm font-bold uppercase text-center text-white/80">{{ getTeam(match.awayTeamId)!.name }}</span>
            </div>
          </div>

          <div class="flex items-center justify-center gap-2 mt-6 text-xs text-white/25" style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem;">
            <MapPin :size="12" />
            <span>{{ match.venue }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Two-column content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
      <!-- Main column -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Standings -->
        <section>
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: linear-gradient(135deg, rgba(22,132,91,0.1), rgba(22,132,91,0.04));">
              <TrendingUp :size="15" class="text-success" />
            </div>
            <h2 class="font-display text-xl font-bold uppercase tracking-wide text-text-primary">Tabla de posiciones</h2>
          </div>
          <div class="card-light overflow-hidden">
            <table class="w-full text-sm">
              <thead>
                <tr style="border-bottom: 1px solid rgba(25,31,40,0.08);">
                  <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 w-8">#</th>
                  <th class="text-left text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4">Equipo</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden sm:table-cell">PJ</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden sm:table-cell">PG</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden sm:table-cell">PE</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden sm:table-cell">PP</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden md:table-cell">GF</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden md:table-cell">DG</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4">Pts</th>
                  <th class="text-center text-[9px] font-bold tracking-[0.15em] uppercase text-text-muted py-3 px-4 hidden sm:table-cell">Forma</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(team, index) in sortedTeams"
                  :key="team.id"
                  class="table-row-light" style="border-bottom: 1px solid rgba(25,31,40,0.05);"
                >
                  <td class="py-3 px-4">
                    <span
                      class="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
                      :style="index < 4 ? 'background: linear-gradient(135deg, rgba(40,85,217,0.1), rgba(40,85,217,0.05)); color: var(--color-blue);' : 'color: var(--color-text-muted);'"
                    >{{ index + 1 }}</span>
                  </td>
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2.5">
                      <TeamBadge :name="team.name" :short-name="team.shortName" :color="team.color" size="sm" />
                      <span class="font-semibold text-sm text-text-primary">{{ team.name }}</span>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-center tabular-nums text-text-muted hidden sm:table-cell">{{ team.played }}</td>
                  <td class="py-3 px-4 text-center tabular-nums text-text-muted hidden sm:table-cell">{{ team.won }}</td>
                  <td class="py-3 px-4 text-center tabular-nums text-text-muted hidden sm:table-cell">{{ team.drawn }}</td>
                  <td class="py-3 px-4 text-center tabular-nums text-text-muted hidden sm:table-cell">{{ team.lost }}</td>
                  <td class="py-3 px-4 text-center tabular-nums text-text-muted hidden md:table-cell">{{ team.goalsFor }}</td>
                  <td class="py-3 px-4 text-center tabular-nums hidden md:table-cell" :class="team.goalsFor - team.goalsAgainst > 0 ? 'text-success font-semibold' : team.goalsFor - team.goalsAgainst < 0 ? 'text-danger' : 'text-text-muted'">
                    {{ team.goalsFor - team.goalsAgainst > 0 ? '+' : '' }}{{ team.goalsFor - team.goalsAgainst }}
                  </td>
                  <td class="py-3 px-4 text-center">
                    <span class="font-display text-lg font-bold tabular-nums text-text-primary">{{ team.points }}</span>
                  </td>
                  <td class="py-3 px-4 hidden sm:table-cell">
                    <div class="flex justify-center">
                      <StreakIndicator :results="team.form" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Upcoming matches -->
        <section>
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: linear-gradient(135deg, rgba(40,85,217,0.1), rgba(40,85,217,0.04));">
              <Clock :size="15" class="text-blue" />
            </div>
            <h2 class="font-display text-xl font-bold uppercase tracking-wide text-text-primary">Próximos partidos</h2>
          </div>
          <div class="space-y-3">
            <div
              v-for="match in upcoming"
              :key="match.id"
              class="card-light card-light-hover p-5 cursor-pointer"
            >
              <div>
                <div class="flex items-center gap-2 mb-3 text-xs text-text-muted">
                  <Clock :size="12" />
                  <span class="font-semibold">Jornada {{ match.matchday }} · {{ match.date }}</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-2.5 flex-1 min-w-0">
                    <TeamBadge :name="getTeam(match.homeTeamId)!.name" :short-name="getTeam(match.homeTeamId)!.shortName" :color="getTeam(match.homeTeamId)!.color" />
                    <span class="text-sm font-semibold truncate text-text-primary">{{ getTeam(match.homeTeamId)!.name }}</span>
                  </div>
                  <span class="font-display font-bold text-sm text-text-muted px-2">vs</span>
                  <div class="flex items-center gap-2.5 flex-1 min-w-0 justify-end">
                    <span class="text-sm font-semibold truncate text-text-primary">{{ getTeam(match.awayTeamId)!.name }}</span>
                    <TeamBadge :name="getTeam(match.awayTeamId)!.name" :short-name="getTeam(match.awayTeamId)!.shortName" :color="getTeam(match.awayTeamId)!.color" />
                  </div>
                </div>
                <div class="flex items-center justify-between mt-3 pt-3 text-xs text-text-muted" style="border-top: 1px solid rgba(25,31,40,0.06);">
                  <div class="flex items-center gap-1.5">
                    <MapPin :size="11" />
                    <span>{{ match.venue }}</span>
                  </div>
                  <span class="font-bold tabular-nums">{{ match.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Sidebar -->
      <div class="space-y-8">
        <!-- Top scorers -->
        <section>
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: linear-gradient(135deg, rgba(244,119,56,0.12), rgba(244,119,56,0.04));">
              <Flame :size="15" class="text-orange" />
            </div>
            <h2 class="font-display text-xl font-bold uppercase tracking-wide text-text-primary">Goleadores</h2>
          </div>
          <div class="card-light overflow-hidden">
            <div>
              <div
                v-for="(scorer, index) in topScorers"
                :key="scorer.id"
                class="flex items-center gap-3 p-4 table-row-light" style="border-bottom: 1px solid rgba(25,31,40,0.05);"
              >
                <span
                  class="w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0"
                  :class="index > 0 ? 'text-text-muted' : 'text-white'"
                  :style="index === 0
                    ? 'background: linear-gradient(135deg, #F47738, #FF9A5C); box-shadow: 0 4px 12px rgba(244,119,56,0.35);'
                    : index === 1
                      ? 'background: linear-gradient(135deg, rgba(174,182,192,0.15), rgba(174,182,192,0.08));'
                      : index === 2
                        ? 'background: linear-gradient(135deg, rgba(183,121,31,0.12), rgba(183,121,31,0.05));'
                        : 'background: rgba(25,31,40,0.03);'"
                >
                  {{ index + 1 }}
                </span>
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-semibold truncate text-text-primary">{{ scorer.name }}</p>
                  <p class="text-xs text-text-muted truncate">{{ getTeam(scorer.teamId)?.name }}</p>
                </div>
                <div class="text-right shrink-0">
                  <span class="font-display text-xl font-bold tabular-nums" :class="index === 0 ? 'text-orange' : 'text-text-primary'">{{ scorer.goals }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Tournament info -->
        <section>
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: linear-gradient(135deg, rgba(40,85,217,0.1), rgba(40,85,217,0.04));">
              <Trophy :size="15" class="text-blue" />
            </div>
            <h2 class="font-display text-xl font-bold uppercase tracking-wide text-text-primary">Info</h2>
          </div>
          <div class="card-light p-5">
            <div class="space-y-3.5">
              <div class="flex justify-between text-sm">
                <span class="text-text-muted font-medium">Modalidad</span>
                <span class="font-semibold text-text-primary">Todos contra todos</span>
              </div>
              <div class="divider-gradient-light" />
              <div class="flex justify-between text-sm">
                <span class="text-text-muted font-medium">Equipos</span>
                <span class="font-semibold text-text-primary">{{ tournament.teams }}</span>
              </div>
              <div class="divider-gradient-light" />
              <div class="flex justify-between text-sm">
                <span class="text-text-muted font-medium">Jornadas</span>
                <span class="font-semibold text-text-primary">{{ tournament.totalMatchdays }}</span>
              </div>
              <div class="divider-gradient-light" />
              <div class="flex justify-between text-sm">
                <span class="text-text-muted font-medium">Superficie</span>
                <span class="font-semibold text-text-primary">Sintética</span>
              </div>
              <div class="divider-gradient-light" />
              <div class="flex justify-between text-sm">
                <span class="text-text-muted font-medium">Sede</span>
                <span class="font-semibold text-text-primary">Yopal, Casanare</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
