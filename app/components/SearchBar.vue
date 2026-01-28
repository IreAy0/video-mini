<script setup lang="ts">
import { ref } from 'vue'
const emit = defineEmits<{ (e: 'search', value: string): void }>()
const query = ref('')

const onInput = () => {
  emit('search', query.value.trim())
}
</script>


<template>
  <div class="flex gap-2 mb-6">
    <input v-model="query" type="text" placeholder="Search videos" class="flex-1 border rounded px-3 py-2"
      @input="onInput" />
  </div>
</template>