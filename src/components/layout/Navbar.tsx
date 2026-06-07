"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Fokus Karier", href: "/#fokus-karier" },
  { label: "Pengalaman", href: "/#pengalaman" },
  { label: "Pendidikan", href: "/#pendidikan" },
  { label: "Resume", href: "/resume" },
  { label: "Kontak", href: "/#kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Navigasi utama"
      >
        <Link
          href="/#beranda"
          className="flex items-center gap-3 text-neutral-950 transition hover:text-professional-accent"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300 bg-white text-lg font-bold">
            R
          </span>
          <span className="hidden text-sm font-bold sm:inline">Riasari, SE</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300 text-neutral-800 transition hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-professional-accent focus:ring-offset-2 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-neutral-200 bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <div className="mx-auto grid max-w-6xl gap-1 sm:px-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
