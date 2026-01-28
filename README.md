# YouTube Mini

This is a minimal YouTube video search app built with Nuxt 4, Pinia, and Tailwind CSS. It allows users to search for YouTube videos and displays them in a clean, user-friendly interface.

## Why Nuxt 4?

Nuxt 4 offers a modern, fast, and developer-friendly framework for building Vue apps. It handles routing, server-side rendering, and configuration out of the box, making it easy to focus on features.

## State Management: Pinia

Pinia is the official state management library for Vue. It’s simple, type-safe, and works perfectly with Nuxt. I use it to manage video data, loading states, and errors.

## Styling: Tailwind CSS

Tailwind CSS lets us style quickly with utility classes. It keeps the code clean and avoids the need for custom CSS for most UI elements. The main stylesheet is at `app/assets/css/main.css`.

## API Integration

I use the YouTube Data API v3 to fetch videos. The API key is stored securely using Nuxt’s runtime config, so it’s not exposed in the codebase. You’ll need to get your own API key from Google Cloud Console (see below).

## Debounced Search  

To avoid spamming the API, the search function is debounced (400ms). If the search bar is cleared, the app fetches random videos to keep the UI lively and engaging.

## Components

- **SearchBar.vue**: Handles user input for searching videos.
- **VideoList.vue & VideoCard.vue**: Display the list of videos and individual video details.
- **LoadingState.vue, ErrorState.vue, EmptyState.vue**: Show feedback to users during loading, errors, or when no results are found.

## Error Handling

All API calls are wrapped in try/catch blocks. If something goes wrong, a friendly error message is shown instead of a broken UI.

## How to Get a YouTube API Key

1. Go to https://console.cloud.google.com/
2. Create/select a project.
3. Enable "YouTube Data API v3" in the API Library.
4. Go to "Credentials" and create an API key.
5. Add your API key to your environment (see below).

## How to Use Your API Key

Set your API key in your environment before running the app:

On Windows (PoIrShell):

```
$env:YOUTUBE_API_KEY="your_api_key_here"
```

Or add it to your `.env` file if you use one.

## Decisions Recap

- **Minimal UI**: Focused on clarity and usability, not flashy design.
- **Debounced Search**: Prevents excessive API calls and improves UX.
- **Random Videos on Empty Search**: Keeps the app interesting even with no query.
- **Error/Loading States**: Always inform the user what’s happening.
- **TypeScript**: Used for type safety and better developer experience.

