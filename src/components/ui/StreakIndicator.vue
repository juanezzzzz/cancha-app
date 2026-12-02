<script setup lang="ts">
defineProps<{
  results: ('W' | 'D' | 'L')[]
}>()

const colorMap: Record<string, string> = {
  W: 'linear-gradient(135deg, #16845B, #22C07A)',
  D: 'linear-gradient(135deg, #B7791F, #D69E2E)',
  L: 'linear-gradient(135deg, #C43D42, #E05A5F)',
}
const labelMap = { W: 'V', D: 'E', L: 'D' }
</script>

<template>
  <div class="flex gap-1">
    <span
      v-for="(result, i) in results"
      :key="i"
      class="w-5 h-5 rounded-md text-[9px] font-bold text-white flex items-center justify-center"
      :style="{ background: colorMap[result], boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }"
      :title="result === 'W' ? 'Victoria' : result === 'D' ? 'Empate' : 'Derrota'"
    >
      {{ labelMap[result] }}
    </span>
  </div>
</template>
