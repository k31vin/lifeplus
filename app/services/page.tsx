import Link from "next/link";
import { Suspense } from "react";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listServices } from "@/lib/db/queries";

export const metadata = {
  title: "Services",
  description:
    "Occupational health and safety consultancy, environmental audits, disaster preparedness, emergency response training, medical equipment, and emergency support services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Health, safety, training, and equipment"
        lede="Training is what the public website shows in detail. These pages also set out the wider services named in the company profile. Nothing here adds a service, a price, or a result that those sources do not state."
      />
      <Suspense fallback={<BlockFallback label="Loading services" />}>
        <ServiceList />
      </Suspense>
    </>
  );
}

async function ServiceList() {
  const rows = await listServices();
  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2">
      {rows.map((service, index) => (
        <article key={service.slug} className="border border-line bg-white p-6">
          <p className="font-serif text-3xl text-red">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="mt-3 font-serif text-3xl">
            <Link href={`/services/${service.slug}`} className="hover:text-red">
              {service.title}
            </Link>
          </h2>
          <p className="mt-3 leading-7 text-muted">{service.summary}</p>
          <Link href={`/services/${service.slug}`} className="mt-5 inline-block text-sm font-semibold uppercase tracking-wide text-red">
            Read this service
          </Link>
        </article>
      ))}
    </div>
  );
}
