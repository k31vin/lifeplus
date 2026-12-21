import { Suspense } from "react";
import { RegistrationForm } from "@/components/forms";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listCourses } from "@/lib/db/queries";
import { firstParam, type SearchParams } from "@/lib/params";

export const metadata = {
  title: "Course registration",
  description: "Request a place on a Life Plus course. We confirm the booking with you.",
};

export default function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageIntro
        eyebrow="Training"
        title="Course registration"
        lede="Choose a course and tell us who is coming. We confirm the place with you. Payment is arranged with the office."
      />
      <Suspense fallback={<BlockFallback label="Loading courses" />}>
        <RegisterPanel searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function RegisterPanel({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const courses = await listCourses();
  const course = firstParam(params.course);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="border border-line bg-white p-6">
        <RegistrationForm
          key={course || "choose"}
          defaultCourse={course}
          courses={courses.map((item) => ({ value: item.slug, label: item.title }))}
        />
      </div>
    </div>
  );
}
