<script setup lang="ts">
import type { Video } from '../store/videos'
defineProps<{ video: Video }>()
</script>


<template>
  <div class="border rounded-lg overflow-hidden shadow-sm">
    <img :src="video.videoThumbnails[0]?.url" alt="Video thumbnail" class="w-full h-40 object-cover" />
    <div class="p-3">
      <h3 class="font-semibold text-sm line-clamp-2">
        {{ video.title }}
      </h3>
      <p class="text-xs text-gray-600 mt-1">
        {{ video.author }}
      </p>
    </div>
  </div>
</template>