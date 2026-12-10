import Image from "next/image";

const fakeReviews = [
  {
    rating: 5,
    comment:
      "This study spot is quiet, comfortable, and perfect for getting work done.",
  },
  {
    rating: 4,
    comment:
      "Good environment, but it can get a little busy in the afternoon.",
  },
  {
    rating: 5,
    comment:
      "I really liked the atmosphere and would definitely come back.",
  },
];

export default function ProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const username = decodeURIComponent(params.slug);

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
          <p className="count">{fakeReviews.length} reviews posted</p>
        </div>
      </section>

      <section className="profile-reviews panel">
        <p className="eyebrow">REVIEWS</p>
        <h2>Reviews by @{username}</h2>

        <ul className="reviews">
          {fakeReviews.map((review, index) => (
            <li key={index} className="profile-review">
              <div className="rating-number">
                Rating: {review.rating}/5
              </div>

              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}