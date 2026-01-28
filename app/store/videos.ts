import { defineStore } from "pinia";
import { ref } from "vue";

export interface Video {
  videoId: string;
  title: string;
  author: string;
  videoThumbnails: { url: string }[];
}

export const useVideosStore = defineStore("videos", () => {
  const videos = ref<Video[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const YOUTUBE_API_KEY = useRuntimeConfig().public.youtubeApiKey ?? "";

  let debounceTimeout: ReturnType<typeof setTimeout> | null = null;

  const keywords = [
    "music",
    "news",
    "sports",
    "funny",
    "trending",
    "technology",
    "gaming",
    "travel",
  ];

  const fetchVideos = async (query: string) => {
    loading.value = true;
    error.value = null;
    videos.value = [];
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query)}&maxResults=20&key=${YOUTUBE_API_KEY}`;
      const response = await fetch(url);
      const data = await response.json();
      if (Array.isArray(data.items)) {
        videos.value = data.items.map((item: any) => ({
          videoId: item.id.videoId,
          title: item.snippet.title,
          author: item.snippet.channelTitle,
          videoThumbnails: [
            {
              url:
                item.snippet.thumbnails?.high?.url ||
                item.snippet.thumbnails?.default?.url,
            },
          ],
        }));
      } else {
        error.value = "No videos found.";
      }
    } catch {
      error.value = "Failed to fetch videos. Please try again.";
    } finally {
      loading.value = false;
    }
  };

  const searchVideos = (query: string) => {
    if (debounceTimeout) clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
      if (!query) {
        await fetchRandomVideos();
      } else {
        await fetchVideos(query);
      }
    }, 1000);
  };

  const fetchRandomVideos = async () => {
    const randomKeyword =
      keywords[Math.floor(Math.random() * keywords.length)] ?? "";
    await fetchVideos(randomKeyword);
  };

  return { videos, loading, error, searchVideos, fetchRandomVideos };
});
