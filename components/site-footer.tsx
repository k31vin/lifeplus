import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content/services";
import { company, mainNav, socialLinks } from "@/lib/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Image
            src="/brand/logo-lifeplus.png"
            alt=""
            width={914}
            height={563}
            className="h-auto w-40 bg-white p-2"
          />
          <p className="mt-4 text-sm leading-6 text-white/75">
            {company.legalName}. Emergency preparedness, response, and safety management training.
            Established {company.established}.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Visit</h2>
          <address className="mt-3 text-sm leading-6 not-italic text-white/80">
            {company.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-2 block">{company.poBox}</span>
            <span className="mt-2 block">{company.hours}</span>
            <a className="mt-2 block hover:text-white" href={`tel:${company.phoneTel}`}>
              {company.phoneDisplay}
            </a>
            <a className="block hover:text-white" href={`tel:${company.hotlineTel}`}>
              Hotline {company.hotlineDisplay}
            </a>
            <a className="block hover:text-white" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            <a className="mt-2 inline-block underline" href={company.mapsHref} target="_blank" rel="noopener noreferrer">
              Map search
            </a>
          </address>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link className="text-white/80 hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="text-white/80 hover:text-white" href="/quotation">
                Request a quotation
              </Link>
            </li>
            <li>
              <Link className="text-white/80 hover:text-white" href="/register">
                Course registration
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Services</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="text-white/80 hover:text-white" href={`/services/${service.slug}`}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-sm text-white/70 sm:px-6">
          <p>© {company.legalName}</p>
          <ul className="flex flex-wrap gap-x-4">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a className="hover:text-white" href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
