import Link from "next/link";
import { levelLabel } from "@/lib/content/site";
import type { CourseRow } from "@/lib/db/schema";

export function CourseCard({ course }: { course: CourseRow }) {
  return (
    <article className="flex h-full flex-col border border-line bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em]">
        <span className="text-red">{levelLabel(course.level)}</span>
        <span className="text-right">{course.durationLabel}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{course.category}</p>
        <h3 className="mt-2 font-serif text-2xl leading-tight">
          <Link href={`/training/${course.slug}`} className="hover:text-red">
            {course.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{course.shortDescription}</p>
        <div className="mt-5 flex items-end justify-between gap-3">
          <p>
            <span className="block text-xs uppercase tracking-[0.12em] text-muted">Listed price</span>
            <span className="font-serif text-2xl">{course.priceLabel}</span>
          </p>
          <Link
            href={`/training/${course.slug}`}
            className="text-sm font-semibold uppercase tracking-wide text-red"
          >
            Course details
          </Link>
        </div>
      </div>
    </article>
  );
}
