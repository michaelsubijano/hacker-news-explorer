import type { Story, User, StoryWithKarma } from '~~/types/story';

export const useHackerNews = () => {
  const HN_BASE_URL = 'https://hacker-news.firebaseio.com/v0';

  /**
   * Fetches the full details for a single story by its ID.
   * @param id The ID of the story to fetch.
   * @returns A promise that resolves to the story object.
   */
  const fetchStory = async (id: number): Promise<Story> => {
    return await $fetch<Story>(`${HN_BASE_URL}/item/${id}.json`);
  };

  /**
   * Fetches the full details for a single user by their ID.
   * @param id The ID of the user.
   * @returns A promise that resolves to the user object.
   */
  const fetchUser = async (id: string): Promise<User> => {
    return await $fetch<User>(`${HN_BASE_URL}/user/${id}.json`);
  };

  /**
   * Fetches the details for a story and enriches it with the author's karma score.
   * @param id The ID of the story.
   * @returns A promise that resolves to the story object including author's karma.
   */
  const fetchStoryDetails = async (id: number): Promise<StoryWithKarma> => {
    const story = await fetchStory(id);
    if (!story || !story.by) {
      throw new Error('Story or story author not found.');
    }
    const user = await fetchUser(story.by);
    return {
      ...story,
      authorKarma: user.karma,
    };
  };

  /**
   * Fetches a specified number of random stories from the top stories list.
   * @param count The number of random stories to fetch.
   * @returns A promise that resolves to an array of stories with author karma.
   */
  const fetchRandomTopStories = async (count: number): Promise<StoryWithKarma[]> => {
    // 1. Get the list of top story IDs
    const topStoryIds = await $fetch<number[]>(`${HN_BASE_URL}/topstories.json`);

    // 2. Shuffle the array and pick the first `count` IDs
    const shuffledIds = topStoryIds.sort(() => 0.5 - Math.random());
    const randomIds = shuffledIds.slice(0, count);

    // 3. Fetch full details for each of the selected stories in parallel
    const storyPromises = randomIds.map(id => fetchStoryDetails(id));
    
    return await Promise.all(storyPromises);
  };

  return {
    fetchStory,
    fetchUser,
    fetchStoryDetails,
    fetchRandomTopStories,
  };
};