<script setup lang="ts">
import { useVideosStore } from '../store/videos'
import { onMounted } from 'vue'

const videosStore = useVideosStore()

onMounted(() => {
  videosStore.fetchRandomVideos()
})
</script>


<template>
  <main class="max-w-5xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Mini YouTube</h1>


    <SearchBar @search="videosStore.searchVideos" />


    <LoadingState v-if="videosStore.loading" />
    <ErrorState v-else-if="videosStore.error" :message="videosStore.error" />
    <EmptyState v-else-if="!videosStore.videos.length" message="Enjoy some random videos or search for your favorite!" />
    <VideoList v-else :videos="videosStore.videos" />
  </main>
</template>