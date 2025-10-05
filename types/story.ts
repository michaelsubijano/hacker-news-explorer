// Based on the official Hacker News API documentation

/**
 * Represents a story, comment, job, etc. from the Hacker News API.
 */
export interface Story {
  id: number;
  by: string; // The username of the item's author.
  descendants: number; // In the case of stories or polls, the total comment count.
  kids: number[]; // The ids of the item's comments, in ranked display order.
  score: number; // The story's score, or the votes for a poll option.
  time: number; // Creation date of the item, in Unix Time.
  title: string; // The title of the story, poll or job.
  type: 'story' | 'comment' | 'job' | 'poll';
  url: string; // The URL of the story.
}

/**
 * Represents a user from the Hacker News API.
 */
export interface User {
  id: string; // The user's unique username. Case-sensitive.
  created: number; // Creation date of the user, in Unix Time.
  karma: number; // The user's karma.
  about?: string; // The user's optional self-description. HTML.
  submitted: number[]; // List of the user's submissions, ranked by decreasing submission time.
}

/**
 * An extended Story type that includes the author's karma.
 */
export interface StoryWithKarma extends Story {
  authorKarma: number;
}