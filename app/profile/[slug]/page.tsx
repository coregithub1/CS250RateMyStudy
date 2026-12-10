'use client';

import Image from "next/image";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getSupabase } from '../../../lib/supabase';



export default function ProfilePage() {
  const params = useParams();
  const username = decodeURIComponent(params.slug as string);

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      setError('');
      setNotFound(false);
      try {
        const db = getSupabase();

        // (A) username → user_id
        const { data: profile, error: profileError } = await db
          .from('profiles')
          .select('user_id,username')
          .eq('username', username)
          .maybeSingle();
        if (profileError) throw new Error('We could not load this profile. Please try again.');
        if (!profile) {
          setNotFound(true);
          return;
        }

        // (B) user_id → reviews
        const { data: reviewData, error: reviewError } = await db
          .from('reviews')
          .select('id,rating,comment,created_at, study_spots(name)')
          .eq('user_id', profile.user_id)
          .order('created_at', { ascending: false });
        if (reviewError) throw new Error('We could not load the reviews. Please try again.');
        setReviews(reviewData || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, [username]);

  if (loading) return <main className="profile-page"><p role="status">Loading profile…</p></main>;
  if (error) return <main className="profile-page"><p role="alert">{error}</p></main>;
  if (notFound) return <main className="profile-page"><p>User @{username} was not found.</p></main>;

  return (
    <main className="profile-page">
      <section className="profile-header panel">
        <Image
          src="/default-pfp-dark.jpg"
          alt="Profile picture"
          width={100}
          height={100}
          className="profile-picture"
        />

        <div>
          <h1>@{username}</h1>
          <p className="count">{reviews.length} reviews posted</p>
        </div>
      </section>

      <section className="profile-reviews panel">
        <p className="eyebrow">REVIEWS</p>
        <h2>Reviews by @{username}</h2>

        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          <ul className="reviews">
            {reviews.map((review) => (
              <li key={review.id} className="profile-review">
              <h3 className = "text-xl font-bold">
                {review.study_spots.name}
                </h3>
                <div className="rating-number">
                  Rating: {review.rating}/5
                </div>

                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}