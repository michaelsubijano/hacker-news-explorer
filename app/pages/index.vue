<template>
  <div>
    <header class="page-header">
      <h1>Top Hacker News Stories</h1>
      <p>Displaying 10 random stories from the top posts.</p>
      
      <div v-if="!pending && stories" class="sort-controls">
        <span class="sort-label">Sort by:</span>
        <button @click="setSort('score')" :class="{ active: sortKey === 'score' }" aria-label="Sort by score">
          Score {{ sortKey === 'score' ? (sortOrder === 'asc' ? '▲' : '▼') : '' }}
        </button>
        <button @click="setSort('authorKarma')" :class="{ active: sortKey === 'authorKarma' }" aria-label="Sort by author karma">
          Author Karma {{ sortKey === 'authorKarma' ? (sortOrder === 'asc' ? '▲' : '▼') : '' }}
        </button>
      </div>
    </header>

    <div v-if="pending" class="loading-state">
      <p>Loading stories...</p>
    </div>
    <div v-else-if="error" class="error-state">
      <h2>Something went wrong</h2>
      <p>We couldn't load the stories. Please try again later.</p>
      <pre>{{ error.message }}</pre>
    </div>
    <div v-else-if="sortedStories.length" class="stories-grid">
      <article v-for="story in sortedStories" :key="story.id" class="story-card">
        <NuxtLink :to="`/story/${story.id}`" class="card-link" :aria-label="`Read more about ${story.title}`">
          <div class="card-image-placeholder">
            <img src="https://placehold.co/600x400/2d3748/ffffff?text=HN" alt="Static placeholder image" />
          </div>
          <div class="card-content">
            <h2 class="card-title">{{ story.title }}</h2>
            <div class="card-meta">
                <span>Score: <strong>{{ story.score }}</strong></span>
                <span>By: {{ story.by }} (Karma: {{ story.authorKarma }})</span>
            </div>
            <time class="card-timestamp" :datetime="new Date(story.time * 1000).toISOString()">
              {{ formatDate(story.time) }}
            </time>
          </div>
        </NuxtLink>
      </article>
    </div>
     <div v-else class="empty-state">
      <p>No stories found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { StoryWithKarma } from '~~/types/story';
// import type { PostDetails } from '@/data/posts'

// Use the composable to get the data fetching function
const { fetchRandomTopStories } = useHackerNews();

// State for sorting
const sortKey = ref<'score' | 'authorKarma'>('score');
const sortOrder = ref<'asc' | 'desc'>('asc');

// Fetch data using useAsyncData for SSR-friendly data fetching
const { data: stories, pending, error } = await useAsyncData<StoryWithKarma[]>(
  'topStories',
  () => fetchRandomTopStories(10),
  { lazy: true } // Use lazy: true to avoid blocking navigation on client-side
);

// Computed property to sort stories without mutating the original data
const sortedStories = computed(() => {
  if (!stories.value) return [];
  // Create a new array to avoid sorting the original one
  const storiesCopy = [...stories.value];
  return storiesCopy.sort((a, b) => {
    const aValue = a[sortKey.value];
    const bValue = b[sortKey.value];
    
    return sortOrder.value === 'asc' ? aValue - bValue : bValue - aValue;
  });
});

// Function to handle sort button clicks
const setSort = (key: 'score' | 'authorKarma') => {
  if (sortKey.value === key) {
    // If clicking the same key, toggle the order
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
  } else {
    // If clicking a new key, set it and default to ascending order
    sortKey.value = key;
    sortOrder.value = 'asc';
  }
};

// Utility function to format timestamps
const formatDate = (timestamp: number) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};
</script>

<style lang="scss" scoped>
.page-header {
  text-align: center;
  margin-bottom: var(--spacing-lg);

  h1 {
    margin-bottom: var(--spacing-xs);
  }
  p {
    color: var(--text-color-secondary);
    max-width: 500px;
    margin: 0 auto;
  }
}

.sort-controls {
  margin-top: var(--spacing-md);
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  .sort-label {
    color: var(--text-color-secondary);
  }

  button {
    background-color: var(--bg-color-secondary);
    color: var(--text-color-primary);
    border: 1px solid var(--border-color);
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;
    font-size: 0.9rem;
    
    &.active {
      background-color: var(--primary-color);
      color: #fff;
      border-color: var(--primary-color);
    }

    &:hover:not(.active) {
      background-color: #e9ecef;
    }
  }
}

.stories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-md);
}

.story-card {
  background-color: var(--bg-color-secondary);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 12px rgba(0,0,0,0.1);
  }

  .card-link {
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .card-image-placeholder img {
    width: 100%;
    height: auto;
    display: block;
    background-color: #2d3748;
  }
  
  .card-content {
    padding: var(--spacing-md);
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .card-title {
    font-size: 1.1rem;
    line-height: 1.4;
    font-weight: 600;
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-color-primary);
    
    /* Clamp title to 2 lines */
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;  
    overflow: hidden;
  }

  .card-meta {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing-xs) / 2);
    margin-bottom: var(--spacing-md);
    
    strong {
      color: var(--primary-color);
      font-weight: 600;
    }
  }

  .card-timestamp {
    font-size: 0.8rem;
    color: var(--text-color-secondary);
    margin-top: auto; /* Pushes the timestamp to the bottom */
  }
}

.loading-state, .error-state, .empty-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
  color: var(--text-color-secondary);
}
</style>

