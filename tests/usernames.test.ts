import {MAX_REVIEWS_PER_USER, getUserReviewCount, hasUserReachedReviewLimit, addUsernames} from './limit-review';
import { describe, it, expect } from 'vitest';

describe('Review usernames', () => {
    it('should add usernames to reviews based on profiles', () => {
        const reviews = [
            { id: 1, user_id: 'user1', comment: 'Great spot!' },
        ];
        const profiles = [
            { user_id: 'user1', username: 'Hi' },
        ];

        const result = addUsernames(reviews, profiles);
        expect(result[0].profiles.username).toBe('Hi');
    });
});