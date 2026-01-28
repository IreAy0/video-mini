<script setup lang="ts">
defineProps<{ message: string }>()
</script>


<template>
  <p class="text-gray-500">{{ message }}</p>
</template>