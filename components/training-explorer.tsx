import { CourseCard } from "@/components/course-card";
import { courseCategories, courseLevels } from "@/lib/content/courses";
import { listCourses } from "@/lib/db/queries";
import { firstParam, type SearchParams } from "@/lib/params";

export async function TrainingExplorer({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = firstParam(params.q);
  const level = firstParam(params.level);
  const category = firstParam(params.category);
  const rows = await listCourses({ q, level, category });

  let empty = "No published course matches this search.";
  if (category === "Rescue Services" || category === "General") {
    empty = `${category} is a category on the public course list. No course is published in it.`;
  } else if (level === "intermediate") {
    empty = "Intermediate is a listed level. No published course uses it.";
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <form className="grid gap-4 border border-line bg-white p-4 md:grid-cols-[1fr_1fr_1.4fr_auto] md:items-end" action="/training">
        <label className="field">
          <span>Course level</span>
          <select name="level" defaultValue={level}>
            {courseLevels.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Course category</span>
          <select name="category" defaultValue={category}>
            {courseCategories.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Search</span>
          <input name="q" defaultValue={q} placeholder="What are you looking for" />
        </label>
        <button className="btn btn-primary" type="submit">
          Search course
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        {rows.length === 1 ? "1 published course" : `${rows.length} published courses`}
      </p>

      {rows.length === 0 ? (
        <p className="mt-4 border border-line bg-white p-6">{empty}</p>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rows.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
