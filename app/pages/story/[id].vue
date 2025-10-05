<template>
  <div>
    <div class="back-link-container">
      <NuxtLink to="/" class="back-link">&larr; Back to Stories</NuxtLink>
    </div>

    <div v-if="pending" class="loading-state">
      <p>Loading story details...</p>
    </div>
    <div v-else-if="error" class="error-state">
       <h2>Story not found</h2>
      <p>We couldn't load the story details. It might have been deleted or the ID is incorrect.</p>
    </div>
    <article v-else-if="story" class="story-detail">
      <div class="story-image-placeholder">
        <img src="https://placehold.co/1200x600/2d3748/ffffff?text=Hacker+News" alt="Static placeholder image" />
      </div>

      <header class="story-header">
        <h1 class="story-title">
          <a :href="story.url" target="_blank" rel="noopener noreferrer">{{ story.title }}</a>
        </h1>
        <div class="story-meta">
          <span>Score: <strong>{{ story.score }}</strong></span>
          <span class="meta-divider">|</span>
          <span>By: {{ story.by }} (Karma: <strong>{{ story.authorKarma }}</strong>)</span>
          <span class="meta-divider">|</span>
          <time :datetime="new Date(story.time * 1000).toISOString()">
            Posted on {{ formatDate(story.time) }}
          </time>
        </div>
      </header>
    </article>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import type { StoryWithKarma } from '~~/types/story';

const route = useRoute();
const storyId = Number(route.params.id);

const { fetchStoryDetails } = useHackerNews();

const { data: story, pending, error } = await useAsyncData<StoryWithKarma>(
  `story-${storyId}`,
  () => fetchStoryDetails(storyId)
);

const formatDate = (timestamp: number) => {
  return new Date(timestamp * 1000).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short'
  });
};

// Set the page title based on the story title
useHead({
  title: () => story.value?.title || 'Story Details',
});
</script>

<style lang="scss" scoped>
.back-link-container {
  margin-bottom: var(--spacing-lg);
}

.back-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  
  &:hover {
    text-decoration: underline;
  }
}

.story-detail {
  background-color: var(--bg-color-secondary);
  border-radius: var(--border-radius);
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  overflow: hidden;
}

.story-image-placeholder img {
  width: 100%;
  display: block;
}

.story-header {
  padding: var(--spacing-lg) var(--spacing-xl);
}

.story-title {
  font-size: 2.5rem;
  line-height: 1.2;
  margin: 0 0 var(--spacing-md) 0;

  a {
    color: inherit;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      color: var(--primary-color);
    }
  }
}

.story-meta {
  color: var(--text-color-secondary);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  font-size: 0.9rem;

  strong {
    font-weight: 600;
    color: var(--text-color-primary);
  }
  
  .meta-divider {
    color: var(--border-color);
  }
}

.loading-state, .error-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
  color: var(--text-color-secondary);
}

// Responsive adjustments
@media (max-width: 768px) {
  .story-header {
    padding: var(--spacing-md) var(--spacing-lg);
  }

  .story-title {
    font-size: 1.75rem;
  }
}
</style>