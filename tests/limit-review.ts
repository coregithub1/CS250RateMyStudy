export const MAX_REVIEWS_PER_USER = 2;

export function getUserReviewCount(reviews : { user_id: string }[], userId: string) {
  return reviews.filter(review => review.user_id === userId).length;
}

export function hasUserReachedReviewLimit(reviews : { user_id: string }[], userId: string) {
  return getUserReviewCount(reviews, userId) >= MAX_REVIEWS_PER_USER;
}

export function addUsernames(reviews : { user_id: string }[], profiles : { user_id: string, username: string }[]) {
    const usernameMap = new Map(profiles.map(profile => [profile.user_id, profile.username]));
    return reviews.map(review => ({...review, profiles: { username: usernameMap.get(review.user_id) || 'Unknown' } }));
}