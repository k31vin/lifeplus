import Link from "next/link";
import { Suspense } from "react";
import { BlockFallback, PageIntro, Stars } from "@/components/ui";
import { listReviews } from "@/lib/db/queries";

export const metadata = {
  title: "Testimonials",
  description: "What learners have said about Life Plus courses.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Testimonials"
        title="From our learners"
        lede="Ratings and comments from people who have taken our courses."
      />
      <Suspense fallback={<BlockFallback label="Loading reviews" />}>
        <ReviewList />
      </Suspense>
    </>
  );
}

async function ReviewList() {
  const reviews = await listReviews();
  if (reviews.length === 0) {
    return <p className="mx-auto max-w-6xl px-4 py-12 text-muted sm:px-6">No reviews yet.</p>;
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6">
      {reviews.map((review) => (
        <article key={review.id} className="border border-line bg-white p-6">
          <Stars rating={review.rating} />
          <h2 className="mt-3 font-serif text-2xl">{review.authorName}</h2>
          <p className="text-sm text-muted">{review.publishedLabel}</p>
          {review.body ? (
            <p className="mt-4 max-w-3xl leading-7">{review.body}</p>
          ) : (
            <p className="mt-4 text-muted">Rated five stars.</p>
          )}
          <p className="mt-4 text-sm">
            On{" "}
            <Link href={`/training/${review.courseSlug}`} className="font-semibold underline">
              {review.courseTitle}
            </Link>
          </p>
        </article>
      ))}
    </div>
  );
}
