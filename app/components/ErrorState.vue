<script setup lang="ts">
defineProps<{ message: string }>()
</script>


<template>
  <p class="text-red-600 font-medium">{{ message }}</p>
</template>