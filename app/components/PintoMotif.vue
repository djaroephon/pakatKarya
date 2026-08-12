<template>
  <svg 
    :width="width" 
    :height="height" 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    :class="customClass"
  >
    <!-- Pinto Aceh Arch outer silhouette -->
    <path 
      d="M50 8C28 8 12 24 12 46V88C12 90.2 13.8 92 16 92H84C86.2 92 88 90.2 88 88V46C88 24 72 8 50 8Z" 
      :fill="fillColor"
      :stroke="strokeColor"
      :stroke-width="strokeWidth"
    />
    <!-- Inner Arch Gate -->
    <path 
      d="M50 22C36 22 24 34 24 50V92H76V50C76 34 64 22 50 22Z" 
      :fill="innerFill"
      :stroke="strokeColor"
      :stroke-width="strokeWidth"
    />
    <!-- Central Meutuah Diamond & Checkmark (Fusion of Tradition & Modern Career Success) -->
    <path 
      d="M50 34L64 48L50 62L36 48L50 34Z" 
      :fill="accentColor"
    />
    <!-- Modern Success Checkmark overlay inside diamond -->
    <path 
      d="M44 48L48 52L56 44" 
      stroke="#ffffff" 
      stroke-width="3" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <!-- Decorative Acehnese motif dots -->
    <circle cx="50" cy="74" r="4" :fill="accentColor" />
    <circle cx="38" cy="74" r="2.5" :fill="strokeColor" />
    <circle cx="62" cy="74" r="2.5" :fill="strokeColor" />
    <!-- Flourish top star -->
    <path 
      d="M50 12L52 17L57 17L53 20L54 25L50 22L46 25L47 20L43 17L48 17L50 12Z" 
      :fill="accentColor"
    />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  width?: number | string
  height?: number | string
  fillColor?: string
  innerFill?: string
  strokeColor?: string
  strokeWidth?: number | string
  accentColor?: string
  customClass?: string
}>(), {
  width: 40,
  height: 40,
  fillColor: '#059669', // Emerald 600
  innerFill: '#047857',
  strokeColor: '#fbbf24', // Amber/Gold
  strokeWidth: 1.5,
  accentColor: '#f59e0b', // Gold Meutuah
  customClass: ''
})
</script>
