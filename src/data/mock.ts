export interface Team {
  id: string
  name: string
  shortName: string
  color: string
  logo?: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  points: number
  form: ('W' | 'D' | 'L')[]
}

export interface Player {
  id: string
  name: string
  number: number
  position: string
  teamId: string
  goals: number
  assists: number
  yellowCards: number
  redCards: number
  status: 'active' | 'suspended' | 'injured'
}

export interface Match {
  id: string
  homeTeamId: string
  awayTeamId: string
  homeScore: number | null
  awayScore: number | null
  date: string
  time: string
  venue: string
  matchday: number
  status: 'scheduled' | 'live' | 'finished' | 'postponed'
  minute?: number
  events?: MatchEvent[]
}

export interface MatchEvent {
  id: string
  type: 'goal' | 'yellow' | 'red' | 'substitution' | 'penalty' | 'injury'
  minute: number
  playerId: string
  teamId: string
  assistPlayerId?: string
}

export interface Tournament {
  id: string
  name: string
  season: string
  municipality: string
  category: string
  format: string
  modality: string
  status: 'draft' | 'registration' | 'active' | 'finished'
  teams: number
  totalMatchdays: number
  currentMatchday: number
  startDate: string
  endDate: string
}

export const tournament: Tournament = {
  id: 't1',
  name: 'Copa del Llano',
  season: '2027',
  municipality: 'Yopal, Casanare',
  category: 'Masculina Libre',
  format: 'Liga — Todos contra todos',
  modality: 'Fútbol 11',
  status: 'active',
  teams: 8,
  totalMatchdays: 7,
  currentMatchday: 5,
  startDate: '2027-03-15',
  endDate: '2027-05-24',
}

export const teams: Team[] = [
  { id: 'ay', name: 'Atlético Yopal', shortName: 'AY', color: '#D4232E', played: 5, won: 4, drawn: 1, lost: 0, goalsFor: 14, goalsAgainst: 4, points: 13, form: ['W', 'W', 'D', 'W', 'W'] },
  { id: 'dl', name: 'Deportivo Llano', shortName: 'DL', color: '#1D4ED8', played: 5, won: 4, drawn: 0, lost: 1, goalsFor: 11, goalsAgainst: 5, points: 12, form: ['W', 'L', 'W', 'W', 'W'] },
  { id: 'rc', name: 'Real Casanare', shortName: 'RC', color: '#7C3AED', played: 5, won: 3, drawn: 1, lost: 1, goalsFor: 9, goalsAgainst: 6, points: 10, form: ['W', 'W', 'L', 'D', 'W'] },
  { id: 'un', name: 'Unión del Norte', shortName: 'UN', color: '#059669', played: 5, won: 2, drawn: 2, lost: 1, goalsFor: 8, goalsAgainst: 7, points: 8, form: ['D', 'W', 'W', 'D', 'L'] },
  { id: 'lc', name: 'Los Centauros', shortName: 'LC', color: '#CA8A04', played: 5, won: 2, drawn: 1, lost: 2, goalsFor: 7, goalsAgainst: 8, points: 7, form: ['L', 'W', 'D', 'L', 'W'] },
  { id: 'fc', name: 'FC La Campiña', shortName: 'FC', color: '#16A34A', played: 5, won: 1, drawn: 2, lost: 2, goalsFor: 6, goalsAgainst: 8, points: 5, form: ['D', 'L', 'W', 'L', 'D'] },
  { id: 'gf', name: 'Guerreros FC', shortName: 'GF', color: '#DC2626', played: 5, won: 1, drawn: 1, lost: 3, goalsFor: 5, goalsAgainst: 10, points: 4, form: ['L', 'L', 'D', 'W', 'L'] },
  { id: 'el', name: 'Estrella Llanera', shortName: 'EL', color: '#F59E0B', played: 5, won: 0, drawn: 2, lost: 3, goalsFor: 4, goalsAgainst: 16, points: 2, form: ['L', 'D', 'L', 'L', 'D'] },
]

export const players: Player[] = [
  { id: 'p1', name: 'Carlos Rodríguez', number: 9, position: 'Delantero', teamId: 'ay', goals: 6, assists: 2, yellowCards: 1, redCards: 0, status: 'active' },
  { id: 'p2', name: 'Juan Martínez', number: 10, position: 'Mediocampista', teamId: 'dl', goals: 5, assists: 4, yellowCards: 0, redCards: 0, status: 'active' },
  { id: 'p3', name: 'Andrés López', number: 7, position: 'Delantero', teamId: 'rc', goals: 4, assists: 1, yellowCards: 2, redCards: 0, status: 'active' },
  { id: 'p4', name: 'Miguel Hernández', number: 11, position: 'Delantero', teamId: 'ay', goals: 4, assists: 3, yellowCards: 0, redCards: 0, status: 'active' },
  { id: 'p5', name: 'David Pérez', number: 8, position: 'Mediocampista', teamId: 'un', goals: 3, assists: 2, yellowCards: 3, redCards: 0, status: 'active' },
  { id: 'p6', name: 'Santiago Moreno', number: 9, position: 'Delantero', teamId: 'dl', goals: 3, assists: 1, yellowCards: 1, redCards: 0, status: 'active' },
  { id: 'p7', name: 'Felipe Torres', number: 5, position: 'Defensa', teamId: 'lc', goals: 2, assists: 0, yellowCards: 4, redCards: 1, status: 'suspended' },
  { id: 'p8', name: 'Camilo Vargas', number: 1, position: 'Portero', teamId: 'ay', goals: 0, assists: 0, yellowCards: 0, redCards: 0, status: 'active' },
  { id: 'p9', name: 'Óscar Rincón', number: 6, position: 'Mediocampista', teamId: 'rc', goals: 2, assists: 3, yellowCards: 1, redCards: 0, status: 'active' },
  { id: 'p10', name: 'Luis Parra', number: 3, position: 'Defensa', teamId: 'gf', goals: 1, assists: 0, yellowCards: 5, redCards: 0, status: 'suspended' },
]

export const matches: Match[] = [
  // Jornada 5 (actual)
  { id: 'm1', homeTeamId: 'ay', awayTeamId: 'dl', homeScore: 2, awayScore: 1, date: '2027-04-26', time: '15:00', venue: 'Cancha La Campiña', matchday: 5, status: 'finished' },
  { id: 'm2', homeTeamId: 'rc', awayTeamId: 'un', homeScore: 1, awayScore: 1, date: '2027-04-26', time: '17:00', venue: 'Cancha Municipal', matchday: 5, status: 'finished' },
  { id: 'm3', homeTeamId: 'lc', awayTeamId: 'gf', homeScore: 3, awayScore: 0, date: '2027-04-27', time: '15:00', venue: 'Estadio El Llano', matchday: 5, status: 'finished' },
  { id: 'm4', homeTeamId: 'fc', awayTeamId: 'el', homeScore: 2, awayScore: 1, date: '2027-04-27', time: '17:00', venue: 'Cancha La Campiña', matchday: 5, status: 'live', minute: 67 },

  // Jornada 6 (próxima)
  { id: 'm5', homeTeamId: 'dl', awayTeamId: 'rc', homeScore: null, awayScore: null, date: '2027-05-03', time: '15:00', venue: 'Cancha Municipal', matchday: 6, status: 'scheduled' },
  { id: 'm6', homeTeamId: 'un', awayTeamId: 'ay', homeScore: null, awayScore: null, date: '2027-05-03', time: '17:00', venue: 'Estadio El Llano', matchday: 6, status: 'scheduled' },
  { id: 'm7', homeTeamId: 'gf', awayTeamId: 'fc', homeScore: null, awayScore: null, date: '2027-05-04', time: '15:00', venue: 'Cancha La Campiña', matchday: 6, status: 'scheduled' },
  { id: 'm8', homeTeamId: 'el', awayTeamId: 'lc', homeScore: null, awayScore: null, date: '2027-05-04', time: '17:00', venue: 'Cancha Municipal', matchday: 6, status: 'scheduled' },

  // Jornada 7 (última)
  { id: 'm9', homeTeamId: 'ay', awayTeamId: 'rc', homeScore: null, awayScore: null, date: '2027-05-10', time: '15:00', venue: 'Cancha Municipal', matchday: 7, status: 'scheduled' },
  { id: 'm10', homeTeamId: 'dl', awayTeamId: 'lc', homeScore: null, awayScore: null, date: '2027-05-10', time: '17:00', venue: 'Estadio El Llano', matchday: 7, status: 'scheduled' },
  { id: 'm11', homeTeamId: 'fc', awayTeamId: 'un', homeScore: null, awayScore: null, date: '2027-05-11', time: '15:00', venue: 'Cancha La Campiña', matchday: 7, status: 'scheduled' },
  { id: 'm12', homeTeamId: 'gf', awayTeamId: 'el', homeScore: null, awayScore: null, date: '2027-05-11', time: '17:00', venue: 'Cancha Municipal', matchday: 7, status: 'scheduled' },
]

export function getTeam(id: string): Team | undefined {
  return teams.find(t => t.id === id)
}

export function getTopScorers(limit = 5): (Player & { teamName: string })[] {
  return players
    .sort((a, b) => b.goals - a.goals)
    .slice(0, limit)
    .map(p => ({ ...p, teamName: getTeam(p.teamId)?.name ?? '' }))
}

export function getMatchesByDay(matchday: number): (Match & { homeTeam: Team; awayTeam: Team })[] {
  return matches
    .filter(m => m.matchday === matchday)
    .map(m => ({
      ...m,
      homeTeam: getTeam(m.homeTeamId)!,
      awayTeam: getTeam(m.awayTeamId)!,
    }))
}

export function getLiveMatches() {
  return matches
    .filter(m => m.status === 'live')
    .map(m => ({
      ...m,
      homeTeam: getTeam(m.homeTeamId)!,
      awayTeam: getTeam(m.awayTeamId)!,
    }))
}

export function getUpcomingMatches() {
  return matches
    .filter(m => m.status === 'scheduled')
    .slice(0, 4)
    .map(m => ({
      ...m,
      homeTeam: getTeam(m.homeTeamId)!,
      awayTeam: getTeam(m.awayTeamId)!,
    }))
}
