import { Suspense } from "react";
import { RegistrationForm } from "@/components/forms";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listCourses } from "@/lib/db/queries";
import { firstParam, type SearchParams } from "@/lib/params";

export const metadata = {
  title: "Course registration",
  description: "Request a place on a published Life Plus course. Payment is not taken on this form.",
};

export default function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageIntro
        eyebrow="Training"
        title="Course registration"
        lede="Choose a published course and tell us who is coming. This saves a registration request. It does not take payment or create a login."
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
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="border border-line bg-white p-6">
        <RegistrationForm
          defaultCourse={firstParam(params.course)}
          courses={courses.map((course) => ({ value: course.slug, label: course.title }))}
        />
      </div>
    </div>
  );
}
