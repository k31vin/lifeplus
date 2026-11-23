import Link from "next/link";
import { PageIntro } from "@/components/ui";

export const metadata = {
  title: "Events",
  description: "Public events from Life Plus Limited. None are listed on the current events page.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Events"
        title="No public events are listed"
        lede="The events page on lifeplus.co.ke does not publish any dated events. This page does not add any."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-3xl space-y-4 text-lg leading-8">
          <p>
            The Advanced Cardiac Life Support course page says that programme is conducted once every
            month and takes three full days. It does not publish the next date.
          </p>
          <p>
            Several course pages say training can be held at a client location. Ask for a date through
            the registration or quotation form.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/training/advanced-cardiac-life-support-acls" className="btn btn-ghost">
            ACLS course
          </Link>
          <Link href="/register" className="btn btn-primary">
            Register for a course
          </Link>
          <Link href="/contact" className="btn btn-ink">
            Contact the office
          </Link>
        </div>
      </div>
    </>
  );
}
