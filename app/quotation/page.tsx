import { Suspense } from "react";
import { QuoteForm } from "@/components/forms";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listCourses, listServices } from "@/lib/db/queries";
import { firstParam, type SearchParams } from "@/lib/params";

export const metadata = {
  title: "Request a quotation",
  description: "Ask Life Plus Limited for a quotation for consultancy, training, equipment, or support services.",
};

export default function QuotationPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageIntro
        eyebrow="Quotation"
        title="Request a quotation"
        lede="Use this for consultancy, an environmental audit, disaster preparedness, equipment, emergency support, or a training programme. Training prices that are already published stay on the course pages."
      />
      <Suspense fallback={<BlockFallback label="Loading the quotation form" />}>
        <QuotePanel searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function QuotePanel({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const [services, courses] = await Promise.all([listServices(), listCourses()]);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="border border-line bg-white p-6">
        <QuoteForm
          defaultService={firstParam(params.service)}
          services={[
            ...services.map((service) => ({ value: service.slug, label: service.title })),
            { value: "training-programme", label: "A training programme" },
            { value: "not-sure", label: "Not sure yet" },
          ]}
          courses={courses.map((course) => ({ value: course.slug, label: course.title }))}
        />
      </div>
    </div>
  );
}
