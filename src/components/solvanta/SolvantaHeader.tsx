"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/demos/solvanta", label: "Home" },
  { href: "/demos/solvanta/about", label: "About" },
  { href: "/demos/solvanta/services", label: "Services" },
  { href: "/demos/solvanta/projects", label: "Projects" },
  { href: "/demos/solvanta/contact", label: "Contact" },
];

export function SolvantaHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/demos/solvanta" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 bg-solvanta-navy text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/demos/solvanta" className="inline-flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 bg-solvanta-lime text-solvanta-navy flex items-center justify-center shrink-0">
            <Sun className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
          </span>
          <div className="leading-none">
            <span className="block text-lg font-bold tracking-tight text-white">
              SOLVANTA
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-solvanta-lime mt-0.5">
              ENERGY
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Solvanta navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-solvanta-lime"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-solvanta-lime text-solvanta-navy text-sm font-bold hover:bg-solvanta-lime-dark transition-colors"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-white hover:text-solvanta-lime cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close Solvanta menu" : "Open Solvanta menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden bg-solvanta-navy-light border-t border-white/10 px-4 py-6"
          aria-label="Solvanta mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-2 text-base font-medium border-b border-white/10 ${
                    isActive(link.href) ? "text-solvanta-lime" : "text-white/85"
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
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-solvanta-lime text-solvanta-navy text-sm font-bold"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
