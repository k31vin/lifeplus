import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CourseCard } from "@/components/course-card";
import { BlockFallback } from "@/components/ui";
import { company, namedClients, whyChooseUs } from "@/lib/content/site";
import { listCourses, listServices } from "@/lib/db/queries";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/brand/globe.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/40" />
        <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 py-16 sm:min-h-[38rem] sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 inline-block h-2 w-2 bg-red align-middle" aria-hidden="true" />
            Established {company.established} · Nairobi
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl">
            {company.legalName}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{company.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/training" className="btn btn-primary">
              Browse training
            </Link>
            <Link href="/quotation" className="btn btn-light">
              Request a quotation
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 grid max-w-6xl gap-3 px-4 sm:-mt-10 sm:grid-cols-3 sm:px-6">
        <article className="border border-line bg-white p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Hours</h2>
          <p className="mt-2 font-serif text-2xl">{company.hours}</p>
        </article>
        <article className="border border-line bg-white p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Office</h2>
          <p className="mt-2 leading-6">
            {company.address.join(", ")}
          </p>
        </article>
        <article className="border border-line bg-white p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Call</h2>
          <a className="mt-2 block font-serif text-2xl hover:text-red" href={`tel:${company.phoneTel}`}>
            {company.phoneDisplay}
          </a>
        </article>
      </section>

      <Suspense fallback={<BlockFallback label="Loading services and courses" />}>
        <HomeCatalogue />
      </Suspense>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto]">
          <div>
            <Image
              src="/brand/mark-training.png"
              alt=""
              width={379}
              height={94}
              className="h-8 w-auto"
            />
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">{company.skillsHeading}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">{company.skillsCopy}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red">
              For our training programmes call
            </p>
            <a className="mt-2 block font-serif text-4xl hover:text-red" href={`tel:${company.phoneTel}`}>
              {company.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="border-l-4 border-red bg-cream p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Vision</h2>
          <p className="mt-3 font-serif text-3xl leading-snug">{company.vision}</p>
        </div>
        <div className="border-l-4 border-ink bg-white p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Mission</h2>
          <p className="mt-3 font-serif text-3xl leading-snug">{company.mission}</p>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Our core values</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-5">
            {company.values.map((value, index) => (
              <li key={value} className="border border-line p-4">
                <span className="font-serif text-2xl text-red">{index + 1}</span>
                <p className="mt-2 font-serif text-xl">{value}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-serif text-4xl">Why choose us</h2>
          <p className="mt-4 text-lg leading-8 text-muted">{whyChooseUs.intro}</p>
          <ul className="mt-6 space-y-3">
            {whyChooseUs.points.map((point) => (
              <li key={point} className="border-b border-line pb-3">
                {point}
              </li>
            ))}
          </ul>
        </div>
        <Image
          src="/brand/photo-trainers.png"
          alt="Two Life Plus trainers wearing blue hard hats, one with rolled plans and one with a clipboard."
          width={780}
          height={723}
          className="h-auto w-full max-w-md justify-self-center"
        />
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-serif text-3xl">Named in the company profile</h2>
          <p className="mt-3 max-w-3xl text-muted">
            The May 2023 company profile names work with financial-services and other organisations,
            including the names below, and says a high retention rate is part of the record. The full
            sample is on the about page.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {namedClients.map((name) => (
              <li key={name} className="border border-line bg-white px-3 py-2 text-sm">
                {name}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-ink mt-8">
            Read the company profile
          </Link>
        </div>
      </section>
    </>
  );
}

async function HomeCatalogue() {
  const [serviceRows, courseRows] = await Promise.all([listServices(), listCourses()]);
  const featured = courseRows.filter((course) =>
    ["occupational-health-safety", "advanced-cardiac-life-support-acls"].includes(course.slug),
  );
  const rest = courseRows.filter((course) => !featured.includes(course));

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Image src="/brand/mark-heart-cross.png" alt="" width={64} height={64} className="h-12 w-12" />
            <h2 className="mt-3 font-serif text-4xl">What we do</h2>
            <p className="mt-3 max-w-2xl text-muted">
              The public site leads with training. The company profile also names consultancy, environmental
              audit, disaster preparedness, medical equipment, and emergency support services.
            </p>
          </div>
          <Link href="/services" className="btn btn-ghost">
            All services
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {serviceRows.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="border border-line border-l-4 border-l-red bg-white p-6 hover:bg-cream"
            >
              <h3 className="font-serif text-2xl">{service.title}</h3>
              <p className="mt-3 leading-7 text-muted">{service.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
<div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-4xl">Find your course</h2>
                <p className="mt-3 max-w-2xl text-muted">
                  Levels on the public list are Beginner, Intermediate, and Advance. Categories are Medical
                  Programs, Health & Safety Programs, Rescue Services, and General.
                </p>
              </div>
            </div>
            <form action="/training" className="mt-6 grid gap-3 border border-line bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <label className="field">
                <span>Search</span>
                <input name="q" placeholder="What are you looking for" />
              </label>
              <button className="btn btn-primary" type="submit">
                Search course
              </button>
            </form>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {featured.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
          {rest.length > 0 ? (
            <ul className="mt-6 divide-y divide-line border border-line bg-white">
              {rest.map((course) => (
                <li key={course.slug}>
                  <Link href={`/training/${course.slug}`} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 hover:bg-cream">
                    <span className="font-semibold">{course.title}</span>
                    <span className="text-sm text-muted">
                      {course.durationLabel} · {course.priceLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </>
  );
}
