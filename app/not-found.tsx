import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red">404</p>
      <h1 className="mt-3 font-serif text-5xl">That page is not published</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        The address does not match a page, service, or course on this site.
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
