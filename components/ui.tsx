import Image from "next/image";

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="border-b border-line bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        {lede ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p> : null}
      </div>
    </header>
  );
}

export function Stars({ rating }: { rating: number }) {
  const safe = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <p aria-label={`${safe} out of 5`} className="tracking-wider text-red">
      <span aria-hidden="true">
        {"★".repeat(safe)}
        {"☆".repeat(5 - safe)}
      </span>
    </p>
  );
}

export function Accredited() {
  return (
    <section className="border-t border-line bg-white" aria-label="Accredited by">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red">Accredited by</p>
        <div className="mt-5 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-12">
          <div className="bg-ink px-4 py-3">
            <Image
              src="/brand/logo-aha.png"
              alt="American Heart Association Authorized Training Site"
              width={379}
              height={94}
              className="h-10 w-auto"
            />
          </div>
          <Image
            src="/brand/logo-doshs.png"
            alt="Directorate of Occupational Safety and Health Services"
            width={609}
            height={72}
            className="h-12 w-auto max-w-full bg-white"
          />
          <Image
            src="/brand/logo-nita.png"
            alt="National Industrial Training Authority"
            width={232}
            height={94}
            className="h-14 w-auto"
          />
        </div>
      </div>
    </section>
  );
}

export function BlockFallback({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-busy="true">
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="h-44 animate-pulse bg-stone" />
        <div className="h-44 animate-pulse bg-stone" />
      </div>
    </div>
  );
}
