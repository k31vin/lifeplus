"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { mainNav } from "@/lib/content/site";

export function MobileNav() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  return (
    <details ref={detailsRef} className="relative ml-auto lg:hidden">
      <summary className="menu-summary btn btn-ink">Menu</summary>
      <nav
        className="absolute right-0 z-50 mt-2 w-64 border border-line bg-paper p-3 shadow-lg"
        aria-label="Mobile"
      >
        <ul className="grid gap-1">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block px-3 py-2 font-semibold hover:bg-cream">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/register" className="block px-3 py-2 font-semibold hover:bg-cream">
              Register
            </Link>
          </li>
          <li className="pt-2">
            <Link href="/quotation" className="btn btn-primary w-full">
              Request a quotation
            </Link>
          </li>
        </ul>
      </nav>
    </details>
  );
}
