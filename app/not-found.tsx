import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red">404</p>
      <h1 className="mt-3 font-serif text-5xl">We can&apos;t find that page</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Check the address, or go back to training and services.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Home
        </Link>
        <Link href="/training" className="btn btn-ghost">
          Training
        </Link>
      </div>
    </div>
  );
}
