import { ContactForm } from "@/components/forms";
import { PageIntro } from "@/components/ui";
import { company } from "@/lib/content/site";

export const metadata = {
  title: "Contact",
  description: "Contact Life Plus Limited in Lavington, Nairobi.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Contact us"
        lede="Call, email, or send a message. The office is in Lavington, Monday to Friday, 8:00–17:00."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="border border-line bg-cream p-6">
          <h2 className="font-serif text-2xl">Office</h2>
          <address className="mt-4 space-y-1 not-italic leading-7">
            {company.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block pt-2">{company.poBox}</span>
          </address>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="font-semibold uppercase tracking-[0.12em] text-red">Hours</dt>
              <dd>{company.hours}</dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.12em] text-red">Phone</dt>
              <dd>
                <a className="hover:text-red" href={`tel:${company.phoneTel}`}>
                  {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.12em] text-red">Hotline</dt>
              <dd>
                <a className="hover:text-red" href={`tel:${company.hotlineTel}`}>
                  {company.hotlineDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.12em] text-red">Email</dt>
              <dd>
                <a className="hover:text-red" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </dd>
            </div>
          </dl>
          <a className="mt-6 inline-block text-sm font-semibold underline" href={company.mapsHref} target="_blank" rel="noopener noreferrer">
            Search the address on a map
          </a>
        </aside>
        <div className="border border-line bg-white p-6">
          <h2 className="font-serif text-2xl">Send an enquiry</h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
