import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RegistrationForm } from "@/components/forms";
import { BlockFallback, PageIntro, Stars } from "@/components/ui";
import { courseBySlug, courses } from "@/lib/content/courses";
import { serviceBySlug } from "@/lib/content/services";
import { levelLabel } from "@/lib/content/site";
import { getCourse } from "@/lib/db/queries";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) return { title: "Course" };
  return { title: course.title, description: course.shortDescription };
}

export default function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<BlockFallback label="Loading this course" />}>
      <CourseBody params={params} />
    </Suspense>
  );
}

async function CourseBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getCourse(slug);
  if (!result) notFound();
  const { course, reviews } = result;
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return (
    <>
      <PageIntro eyebrow={course.category} title={course.title} lede={course.shortDescription} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
        <article className="space-y-8">
          <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {[
              ["Level", levelLabel(course.level)],
              ["Duration", course.durationLabel],
              ["Listed price", course.priceLabel],
              ["Category", course.category],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          {course.notes.length > 0 ? (
            <ul className="space-y-2 border border-line bg-cream p-5 text-sm leading-6">
              {course.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}

          {course.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-7">
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {course.quizTitle ? (
            <p className="text-sm leading-6 text-muted">
              A quiz titled {course.quizTitle} is listed
              {course.quizSeconds ? ` at ${course.quizSeconds.toLocaleString("en-KE")} seconds` : ""}. The
              questions are not public. See <Link href="/questions" className="underline">Questions</Link>.
            </p>
          ) : null}

          <section>
            <h2 className="font-serif text-3xl">Reviews published on this course</h2>
            {reviews.length === 0 ? (
              <p className="mt-3 text-muted">No ratings are published for this course.</p>
            ) : (
              <div className="mt-4 space-y-4">
                <Stars rating={average} />
                <p className="text-sm text-muted">
                  {reviews.length} published {reviews.length === 1 ? "rating" : "ratings"}
                </p>
                {reviews.map((review) => (
                  <blockquote key={review.id} className="border border-line bg-white p-4">
                    <Stars rating={review.rating} />
                    <p className="mt-2 font-semibold">{review.authorName}</p>
                    <p className="text-sm text-muted">{review.publishedLabel}</p>
                    {review.body ? (
                      <p className="mt-3 leading-7">{review.body}</p>
                    ) : (
                      <p className="mt-3 text-muted">No written comment was published with this rating.</p>
                    )}
                  </blockquote>
                ))}
              </div>
            )}
          </section>
        </article>

        <aside className="space-y-6">
          <div className="border border-line bg-white p-6">
            <h2 className="font-serif text-2xl">Register for this course</h2>
            <div className="mt-4">
              <RegistrationForm
                courses={[{ value: course.slug, label: course.title }]}
                defaultCourse={course.slug}
                lockedTitle={course.title}
              />
            </div>
          </div>
          {course.relatedServiceSlugs.length > 0 ? (
            <div className="border border-line p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Related services</h2>
              <ul className="mt-3 space-y-2">
                {course.relatedServiceSlugs.map((slug) => {
                  const service = serviceBySlug(slug);
                  if (!service) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className="font-semibold hover:text-red">
                        {service.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </>
  );
}
