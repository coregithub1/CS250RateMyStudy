import {MAX_REVIEWS_PER_USER, getUserReviewCount, hasUserReachedReviewLimit, addUsernames} from './limit-review';
import { test, expect } from 'vitest';

test('Review limit functions', () => {
  const reviews = [
    { user_id: 'user1' },
    { user_id: 'user2' },
    { user_id: 'user1' },
  ];

  expect(hasUserReachedReviewLimit(reviews, 'user1')).toBe(true);
  expect(hasUserReachedReviewLimit(reviews, 'user2')).toBe(false);
});
