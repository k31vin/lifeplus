import Link from "next/link";
import { Suspense } from "react";
import { BlockFallback, PageIntro, Stars } from "@/components/ui";
import { listReviews } from "@/lib/db/queries";

export const metadata = {
  title: "Testimonials",
  description: "Reviews published on Life Plus course pages. The public testimonials page has no quotations.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Testimonials"
        title="What is actually published"
        lede="The testimonials page on the current site has no quotations. The only public comments are the reviews attached to course pages. Both are shown here, including the critical one."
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
    return <p className="mx-auto max-w-6xl px-4 py-12 text-muted sm:px-6">No reviews are stored.</p>;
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
            <p className="mt-4 text-muted">A five-star rating was published without a written comment.</p>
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
