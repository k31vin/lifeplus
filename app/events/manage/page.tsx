import { Suspense } from "react";
import { addEvent, loginEventsAdmin, logoutEventsAdmin, removeEvent } from "@/app/actions/events";
import { BlockFallback, PageIntro } from "@/components/ui";
import { listEvents } from "@/lib/db/queries";
import { eventsAdminConfigured, isEventsAdmin } from "@/lib/events-admin";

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
        lede="Add a dated session here and it appears on the events page."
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

async function Editor() {
  const rows = await listEvents();
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">This browser stays signed in for 30 minutes after the last change.</p>
        <form action={logoutEventsAdmin}>
          <button className="text-sm font-semibold text-red" type="submit">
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
      <ul className="divide-y divide-line border border-line bg-white">
        {rows.length === 0 ? <li className="p-4 text-muted">No dates yet.</li> : null}
        {rows.map((event) => (
          <li key={event.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-muted">
                {event.eventDate}
                {event.location ? ` · ${event.location}` : ""}
              </p>
            </div>
            <form action={removeEvent}>
              <input type="hidden" name="id" value={event.id} />
              <button className="text-sm font-semibold text-red" type="submit">
                Remove
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
