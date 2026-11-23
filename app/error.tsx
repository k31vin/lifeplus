"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl">This page could not be loaded</h1>
      <p className="mt-4 leading-7 text-muted">
        If this is a catalogue or form page, Postgres needs to be running and the database needs to be
        seeded. You can also call +254 768 823 257 or email info@lifeplus.co.ke.
      </p>
      <button className="btn btn-primary mt-6" type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
