"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { href: "/demos/purespace", label: "Home" },
  { href: "/demos/purespace/about", label: "About" },
  { href: "/demos/purespace/services", label: "Services" },
  { href: "/demos/purespace/industries", label: "Industries Served" },
  { href: "/demos/purespace/contact", label: "Contact" },
];

export function PureSpaceHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/demos/purespace" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-pure-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/demos/purespace" className="inline-flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 bg-pure-navy text-pure-teal flex items-center justify-center rounded-sm shrink-0">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="leading-none">
            <span className="block text-lg font-bold tracking-tight text-pure-navy">
              PureSpace
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-pure-teal mt-0.5">
              Facilities
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="PureSpace navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-pure-teal font-semibold"
                  : "text-pure-slate hover:text-pure-navy"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-pure-navy text-white text-sm font-semibold hover:bg-pure-teal transition-colors"
          >
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-pure-navy cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close PureSpace menu" : "Open PureSpace menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden bg-white border-t border-pure-border px-4 py-6"
          aria-label="PureSpace mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-2 text-base font-medium border-b border-pure-grey ${
                    isActive(link.href) ? "text-pure-teal font-semibold" : "text-pure-navy"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-5 w-full block text-center px-5 py-3.5 bg-pure-navy text-white text-sm font-semibold"
          >
            Request a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
