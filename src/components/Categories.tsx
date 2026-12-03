"use client";

import Link from "next/link";
import { useRef } from "react";
import { categories } from "@/data/site";
import { CategoryIcon, IconArrowRight } from "./Icons";

export default function Categories() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="section-title">Our Course Categories</h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => scrollBy(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition hover:border-brand-orange hover:text-brand-orange-deep"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => scrollBy(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition hover:border-brand-orange hover:text-brand-orange-deep"
            >
              ›
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="min-w-[220px] flex-1 rounded-2xl border border-border bg-white p-5 shadow-[0_8px_30px_rgba(15,17,21,0.04)] transition hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(255,122,24,0.12)]"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-surface-warm text-brand-orange-deep">
                <CategoryIcon name={cat.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-ink">{cat.title}</h3>
              <ul className="mt-3 space-y-1 text-sm text-muted">
                <li>• {cat.courses} Courses</li>
                <li>• {cat.workshops} Workshops</li>
              </ul>
              <Link
                href="/courses"
                className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-orange-deep hover:underline"
              >
                View Courses <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
