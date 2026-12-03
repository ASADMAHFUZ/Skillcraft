"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categories, navLinks } from "@/data/site";
import {
  IconCart,
  IconChevronDown,
  IconClose,
  IconMenu,
  IconSearch,
} from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="shrink-0" aria-label="Skillcraft home">
          <Image
            src="/logo.png"
            alt="Skillcraft"
            width={180}
            height={48}
            className="h-10 w-auto md:h-11"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            if (link.hasDropdown) {
              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-orange-50 text-brand-orange-deep"
                        : "text-ink-soft hover:bg-surface-soft"
                    }`}
                  >
                    {link.label}
                    <IconChevronDown className="h-3.5 w-3.5" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-20 min-w-56 translate-y-2 rounded-2xl border border-border bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                    {categories.slice(0, 6).map((cat) => (
                      <Link
                        key={cat.title}
                        href="/courses"
                        className="block rounded-xl px-3 py-2 text-sm font-medium text-ink-soft hover:bg-surface-warm hover:text-brand-orange-deep"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-orange-50 text-brand-orange-deep"
                    : "text-ink-soft hover:bg-surface-soft"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            aria-label="Search courses"
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-full p-2 text-ink-soft transition hover:bg-surface-soft"
          >
            <IconSearch />
          </button>
          <button
            type="button"
            aria-label="Cart"
            className="hidden rounded-full p-2 text-ink-soft transition hover:bg-surface-soft sm:inline-flex"
          >
            <IconCart />
          </button>
          <Link href="/contact" className="btn-primary hidden px-4 py-2.5 text-sm sm:inline-flex">
            Login
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-white px-4 py-3 md:px-6">
          <div className="mx-auto flex max-w-7xl gap-2">
            <input
              type="search"
              placeholder="Search courses..."
              className="w-full rounded-full border border-border bg-surface-soft px-4 py-2.5 text-sm outline-none ring-brand-orange/30 focus:ring-2"
            />
            <button type="button" className="btn-primary px-5 py-2.5 text-sm">
              Search
            </button>
          </div>
        </div>
      )}

      {open && (
        <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                {link.hasDropdown ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold text-ink"
                      onClick={() => setCoursesOpen((v) => !v)}
                    >
                      {link.label}
                      <IconChevronDown
                        className={`h-4 w-4 transition ${coursesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {coursesOpen && (
                      <div className="mb-2 ml-2 space-y-1 border-l border-border pl-3">
                        {categories.map((cat) => (
                          <Link
                            key={cat.title}
                            href="/courses"
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-muted hover:text-brand-orange-deep"
                          >
                            {cat.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-3 py-3 text-sm font-semibold ${
                      pathname === link.href
                        ? "bg-orange-50 text-brand-orange-deep"
                        : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
