import Image from "next/image";
import Link from "next/link";
import { company, mainNav } from "@/lib/content/site";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 text-sm sm:px-6">
          <a className="hover:text-red" href={`tel:${company.phoneTel}`}>
            {company.phoneDisplay}
          </a>
          <a className="hover:text-red" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <span className="text-white/80">{company.hours}</span>
          <Link className="font-semibold hover:text-red sm:ml-auto" href="/register">
            Register for a course
          </Link>
        </div>
        <div className="h-1 bg-red" />
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/logo-lifeplus.png"
            alt="Life Plus Limited. Health and Safety Partners."
            width={914}
            height={563}
            priority
            className="h-14 w-auto sm:h-16"
          />
        </Link>
        <nav className="ml-auto hidden items-center gap-5 lg:flex" aria-label="Primary">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold hover:text-red">
              {item.label}
            </Link>
          ))}
          <Link href="/quotation" className="btn btn-primary">
            Request a quotation
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
