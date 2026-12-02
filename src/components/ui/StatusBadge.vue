<script setup lang="ts">
const props = defineProps<{
  status: 'live' | 'finished' | 'scheduled' | 'postponed' | 'active' | 'draft' | 'registration' | 'suspended'
}>()

const config: Record<string, { label: string; bg: string; color: string; glow?: string }> = {
  live: { label: 'En vivo', bg: 'rgba(196,61,66,0.1)', color: 'var(--color-danger)', glow: '0 0 8px rgba(196,61,66,0.15)' },
  finished: { label: 'Finalizado', bg: 'rgba(174,182,192,0.12)', color: 'var(--color-text-secondary)' },
  scheduled: { label: 'Programado', bg: 'rgba(40,85,217,0.08)', color: 'var(--color-blue)' },
  postponed: { label: 'Aplazado', bg: 'rgba(183,121,31,0.1)', color: 'var(--color-warning)' },
  active: { label: 'En curso', bg: 'rgba(22,132,91,0.08)', color: 'var(--color-success)', glow: '0 0 8px rgba(22,132,91,0.1)' },
  draft: { label: 'Borrador', bg: 'rgba(174,182,192,0.12)', color: 'var(--color-steel)' },
  registration: { label: 'Inscripciones', bg: 'rgba(40,85,217,0.08)', color: 'var(--color-blue)' },
  suspended: { label: 'Suspendido', bg: 'rgba(196,61,66,0.1)', color: 'var(--color-danger)' },
}
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-[0.1em] uppercase"
    :style="{
      background: config[props.status]?.bg,
      color: config[props.status]?.color,
      boxShadow: config[props.status]?.glow ?? 'none',
    }"
  >
    <span
      v-if="props.status === 'live'"
      class="w-1.5 h-1.5 rounded-full animate-pulse"
      style="background: var(--color-danger); box-shadow: 0 0 6px rgba(196,61,66,0.5);"
    />
    {{ config[props.status]?.label }}
  </span>
</template>
