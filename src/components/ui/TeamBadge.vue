<script setup lang="ts">
defineProps<{
  name: string
  shortName: string
  color: string
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div
    class="inline-flex items-center justify-center rounded-xl font-display font-bold text-white select-none shrink-0 relative overflow-hidden"
    :class="{
      'w-8 h-8 text-[11px] rounded-lg': size === 'sm' || !size,
      'w-10 h-10 text-sm': size === 'md',
      'w-14 h-14 text-lg rounded-2xl': size === 'lg',
    }"
    :style="{
      background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 75%, #000))`,
      boxShadow: `0 2px 6px color-mix(in srgb, ${color} 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.15)`,
    }"
    :title="name"
  >
    <span class="relative z-10">{{ shortName }}</span>
  </div>
</template>
