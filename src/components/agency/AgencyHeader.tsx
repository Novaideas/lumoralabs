"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact Us" },
];

export function AgencyHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full bg-lumora-cream/95 backdrop-blur-sm border-b border-lumora-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group shrink-0"
          aria-label="LumoraLabs Home"
        >
          <span
            className="w-8 h-8 bg-lumora-charcoal flex items-center justify-center shrink-0 transition-colors group-hover:bg-lumora-orange"
            aria-hidden="true"
          >
            <span className="w-3 h-3 bg-lumora-orange group-hover:bg-lumora-cream transition-colors" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-lumora-charcoal">
            Lumora<span className="text-lumora-orange">Labs</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors relative py-1 ${
                isActive(link.href)
                  ? "text-lumora-charcoal after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-lumora-orange"
                  : "text-lumora-muted hover:text-lumora-charcoal"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-lumora-charcoal hover:text-lumora-orange cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          className="md:hidden bg-lumora-cream border-t border-lumora-border px-4 py-6"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-2 text-base font-medium border-b border-lumora-border/60 ${
                    isActive(link.href)
                      ? "text-lumora-orange font-semibold"
                      : "text-lumora-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
