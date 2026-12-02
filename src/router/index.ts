import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/PanelLayout.vue'),
      children: [
        { path: '', name: 'dashboard', component: () => import('@/views/panel/DashboardView.vue') },
        { path: 'torneos', name: 'tournaments', component: () => import('@/views/panel/TournamentsView.vue') },
        { path: 'calendario', name: 'calendar', component: () => import('@/views/panel/CalendarView.vue') },
        { path: 'equipos', name: 'teams', component: () => import('@/views/panel/TeamsView.vue') },
        { path: 'jugadores', name: 'players', component: () => import('@/views/panel/PlayersView.vue') },
        { path: 'disciplina', name: 'discipline', component: () => import('@/views/panel/DisciplineView.vue') },
      ],
    },
    {
      path: '/arbitro',
      component: () => import('@/layouts/ArbitroLayout.vue'),
      children: [
        { path: '', name: 'arbitro-home', component: () => import('@/views/arbitro/ArbitroHomeView.vue') },
        { path: 'partido/:id', name: 'arbitro-match', component: () => import('@/views/arbitro/MatchLiveView.vue') },
      ],
    },
    {
      path: '/publico',
      component: () => import('@/layouts/PublicoLayout.vue'),
      children: [
        { path: '', name: 'public-home', component: () => import('@/views/publico/PublicHomeView.vue') },
      ],
    },
  ],
})

export default router
