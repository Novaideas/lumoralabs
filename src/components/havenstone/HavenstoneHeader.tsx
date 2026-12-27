"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/demos/havenstone", label: "Home" },
  { href: "/demos/havenstone/properties", label: "Properties" },
  { href: "/demos/havenstone/about", label: "About" },
  { href: "/demos/havenstone/agents", label: "Agents" },
  { href: "/demos/havenstone/contact", label: "Contact" },
];

export function HavenstoneHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/demos/havenstone" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 bg-haven-ivory/95 backdrop-blur-sm border-b border-haven-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/demos/havenstone" className="leading-none shrink-0">
          <span className="font-luxury block text-xl font-semibold tracking-wide text-haven-charcoal">
            HAVENSTONE
          </span>
          <span className="block text-[9px] font-semibold uppercase tracking-[0.32em] text-haven-gold mt-1">
            Realty
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Havenstone navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                isActive(link.href)
                  ? "text-haven-gold-dark"
                  : "text-haven-charcoal/75 hover:text-haven-charcoal"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.14em] hover:bg-haven-gold-dark transition-colors"
          >
            Book a Viewing
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-haven-charcoal cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close Havenstone menu" : "Open Havenstone menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden bg-haven-ivory border-t border-haven-border px-4 py-6"
          aria-label="Havenstone mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-2 text-sm uppercase tracking-[0.14em] font-semibold border-b border-haven-border/70 ${
                    isActive(link.href) ? "text-haven-gold-dark" : "text-haven-charcoal"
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
            className="mt-5 w-full block text-center px-5 py-3.5 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.14em]"
          >
            Book a Viewing
          </Link>
        </nav>
      )}
    </header>
  );
}
