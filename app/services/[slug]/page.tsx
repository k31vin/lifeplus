import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlockFallback, PageIntro } from "@/components/ui";
import { serviceBySlug, services } from "@/lib/content/services";
import { getService, listCourses } from "@/lib/db/queries";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return { title: "Service" };
  return { title: service.title, description: service.summary };
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<BlockFallback label="Loading this service" />}>
      <ServiceBody params={params} />
    </Suspense>
  );
}

async function ServiceBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  const courses = await listCourses();
  const related = service.relatedCourseSlugs
    .map((courseSlug) => courses.find((course) => course.slug === courseSlug))
    .filter((course) => course !== undefined);

  return (
    <>
      <PageIntro eyebrow="Services" title={service.title} lede={service.summary} />
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-5 text-lg leading-8">
          {service.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2 className="pt-4 font-serif text-3xl">What this covers</h2>
          <ul className="list-disc space-y-2 pl-5">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <aside className="h-fit border border-line bg-cream p-6">
          <h2 className="font-serif text-2xl">Ask for a quotation</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Course fees are on the course pages. For consultancy, equipment, and support, we quote the brief.
          </p>
          <Link href={`/quotation?service=${service.slug}`} className="btn btn-primary mt-5">
            Request a quotation
          </Link>
          {related.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">
                Related courses
              </h3>
              <ul className="mt-3 space-y-2">
                {related.map((course) => (
                  <li key={course.slug}>
                    <Link href={`/training/${course.slug}`} className="font-semibold hover:text-red">
                      {course.title}
                    </Link>
                    <p className="text-sm text-muted">
                      {course.durationLabel} · {course.priceLabel}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </article>
    </>
  );
}
