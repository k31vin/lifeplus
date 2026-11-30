"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/content/site";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="relative ml-auto lg:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center bg-ink text-white"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      {open ? (
        <nav
          id="mobile-menu"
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
      ) : null}
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 5h14M3 10h14M3 15h14" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
