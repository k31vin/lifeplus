import { Suspense } from "react";
import { addEvent, loginEventsAdmin, logoutEventsAdmin, removeEvent, saveEvent } from "@/app/actions/events";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listEvents } from "@/lib/db/queries";
import { splitEvents } from "@/lib/event-dates";
import { eventsAdminConfigured, isEventsAdmin } from "@/lib/events-admin";
import type { EventRow } from "@/lib/db/schema";

export const metadata = {
  title: "Update training dates",
  robots: { index: false, follow: false },
};

export default function ManageEventsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Events"
        title="Update training dates"
        lede="Add a date, change it, or remove it. A date that has passed leaves the upcoming list and shows under past events."
      />
      <Suspense fallback={<BlockFallback label="Loading the date editor" />}>
        <ManageEvents />
      </Suspense>
    </>
  );
}

async function ManageEvents() {
  const configured = eventsAdminConfigured();
  const allowed = await isEventsAdmin();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {!configured ? (
        <p className="leading-7">
          Set ADMIN_SECRET on the server, then open this page again and sign in with that password.
        </p>
      ) : allowed ? (
        <Editor />
      ) : (
        <form action={loginEventsAdmin} className="grid max-w-sm gap-4 border border-line bg-white p-6">
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="btn btn-primary justify-self-start" type="submit">
            Sign in
          </button>
        </form>
      )}
    </div>
  );
}

function EventForm({ event }: { event: EventRow }) {
  const past = splitEvents([event]).past.length > 0;
  return (
    <div className="border border-line bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">
        {past ? "Past" : "Upcoming"}
      </p>
      <form action={saveEvent} className="mt-4 grid gap-4">
        <input type="hidden" name="id" value={event.id} />
        <label className="field">
          <span>Title</span>
          <input name="title" required defaultValue={event.title} />
        </label>
        <label className="field">
          <span>Date</span>
          <input name="eventDate" type="date" required defaultValue={event.eventDate} />
        </label>
        <label className="field">
          <span>Location</span>
          <input name="location" defaultValue={event.location ?? ""} />
        </label>
        <label className="field">
          <span>Details</span>
          <textarea name="details" rows={4} defaultValue={event.details ?? ""} />
        </label>
        <button className="btn btn-primary justify-self-start" type="submit">
          Save changes
        </button>
      </form>
      <form action={removeEvent} className="mt-3">
        <input type="hidden" name="id" value={event.id} />
        <button className="text-sm font-semibold text-red" type="submit">
          Remove
        </button>
      </form>
    </div>
  );
}

async function Editor() {
  const { upcoming, past } = splitEvents(await listEvents());
  const rows = [...upcoming, ...past];
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">This browser stays signed in for 30 minutes after the last change.</p>
        <form action={logoutEventsAdmin}>
          <button className="btn btn-ink" type="submit">
            Sign out
          </button>
        </form>
      </div>
      <form action={addEvent} className="grid gap-4 border border-line bg-white p-6">
        <label className="field">
          <span>Title</span>
          <input name="title" required placeholder="ACLS, Nairobi" />
        </label>
        <label className="field">
          <span>Date</span>
          <input name="eventDate" type="date" required />
        </label>
        <label className="field">
          <span>Location</span>
          <input name="location" placeholder="Lavington, or the client site" />
        </label>
        <label className="field">
          <span>Details</span>
          <textarea name="details" rows={4} />
        </label>
        <button className="btn btn-primary justify-self-start" type="submit">
          Add this date
        </button>
      </form>
      <section className="space-y-4">
        <h2 className="font-serif text-3xl">Saved dates</h2>
        {rows.length === 0 ? <p className="text-muted">No dates yet.</p> : null}
        {rows.map((event) => (
          <EventForm key={event.id} event={event} />
        ))}
      </section>
    </div>
  );
}
