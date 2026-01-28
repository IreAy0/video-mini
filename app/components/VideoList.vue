<script setup lang="ts">
import type { Video } from '../store/videos'
defineProps<{ videos: Video[] }>()
</script>


<template>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <VideoCard v-for="video in videos" :key="video.videoId" :video="video" />
  </div>
</template>