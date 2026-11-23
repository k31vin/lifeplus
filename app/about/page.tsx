import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { clientColumns, experts, profileNarrative } from "@/lib/content/profile";
import { company } from "@/lib/content/site";

export const metadata = {
  title: "About",
  description:
    "Life Plus Limited company profile: vision, mission, values, approach, team, and named clients.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Company profile"
        title="Life Plus Limited"
        lede="A brochure page drawn from the May 2023 company profile and the public website. Vision, mission, and values are the published wording."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        <section className="max-w-3xl space-y-4 text-lg leading-8">
          <p>{company.summary}</p>
          <p>{profileNarrative.focus}</p>
          <p>{profileNarrative.challenges}</p>
          <p>{profileNarrative.solutions}</p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="bg-cream p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Vision</h2>
            <p className="mt-3 font-serif text-3xl leading-snug">{company.vision}</p>
          </article>
          <article className="border border-line bg-white p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Mission</h2>
            <p className="mt-3 font-serif text-3xl leading-snug">{company.mission}</p>
          </article>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Values</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {company.values.map((value) => (
              <li key={value} className="border border-ink px-4 py-2 font-serif text-xl">
                {value}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            These five words are published on the website. The profile does not add definitions.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Value proposition</h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-7">
            {profileNarrative.valueProposition.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-3xl">How the work is approached</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {profileNarrative.approach.map((item, index) => (
              <article key={item.title} className="border border-line bg-white p-5">
                <p className="font-serif text-2xl text-red">{index + 1}</p>
                <h3 className="mt-2 font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">The team named in the profile</h2>
          <div className="mt-4 max-w-3xl space-y-3 leading-7">
            {profileNarrative.team.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 divide-y divide-line border border-line bg-white">
            {experts.map((expert) => (
              <li key={expert.name} className="grid gap-1 px-4 py-3 sm:grid-cols-[16rem_1fr]">
                <span className="font-semibold">{expert.name}</span>
                <span className="text-muted">{expert.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Clients named in May 2023</h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted">
            The profile says Life Plus has worked with financial-services clients including UAP Old
            Mutual, Prudential Life Assurance, and AON Minet Consulting Limited, and with organisations
            including General Electric E.A., Spectre East Africa, Air Kenya, Kenya Medical Association,
            and Sunbird Business Service. It presents the sample below, grouped as first aid, occupational
            health and safety, and fire safety, and says a high retention rate is testament to the quality
            of the work.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {clientColumns.map((column) => (
              <div key={column.title} className="border border-line bg-white p-5">
                <h3 className="font-serif text-2xl">{column.title}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6">
                  {column.names.map((name) => (
                    <li key={`${column.title}-${name}`}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-primary">
            See the services
          </Link>
          <Link href="/quotation" className="btn btn-ink">
            Request a quotation
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact the office
          </Link>
        </section>
      </div>
    </>
  );
}
