import Link from "next/link";
import { Suspense } from "react";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listEvents } from "@/lib/db/queries";

export const metadata = {
  title: "Events",
  description: "Upcoming Life Plus training dates. Ask the office if you need a course at your workplace.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Events"
        title="Training dates"
        lede="Open dates are listed here. Tell us the course and the dates that suit you, and we can also bring the training to your site."
      />
      <Suspense fallback={<BlockFallback label="Loading dates" />}>
        <EventList />
      </Suspense>
    </>
  );
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  });
}

async function EventList() {
  const rows = await listEvents();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {rows.length === 0 ? (
        <div className="max-w-3xl space-y-4 text-lg leading-8">
          <p>No dated session is listed yet.</p>
          <p>
            Advanced Cardiac Life Support runs once every month and takes three full days. Ask us for
            the next date.
          </p>
          <p>Most courses can be held at your workplace. Send the dates and location with your registration.</p>
        </div>
      ) : (
        <ul className="grid gap-4">
          {rows.map((event) => (
            <li key={event.id} className="border border-line bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-red">
                {formatDate(event.eventDate)}
              </p>
              <h2 className="mt-2 font-serif text-3xl">{event.title}</h2>
              {event.location ? <p className="mt-2 text-muted">{event.location}</p> : null}
              {event.details ? <p className="mt-3 max-w-3xl leading-7">{event.details}</p> : null}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/training/advanced-cardiac-life-support-acls" className="btn btn-ghost">
          ACLS course
        </Link>
        <Link href="/register" className="btn btn-primary">
          Register for a course
        </Link>
        <Link href="/events/manage" className="btn btn-ink">
          Update dates
        </Link>
      </div>
    </div>
  );
}
