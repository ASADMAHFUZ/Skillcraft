"use client";

import { useRef } from "react";
import { reviews } from "@/data/site";
import { IconStar } from "./Icons";

export default function Reviews() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Learner Reviews</h2>
            <p className="mt-2 text-muted">See what our learners are saying</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollBy(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition hover:border-brand-orange hover:text-brand-orange-deep"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next reviews"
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
          {reviews.map((review) => (
            <article
              key={review.name}
              className="min-w-[300px] max-w-md flex-1 rounded-2xl border border-border bg-surface-soft p-6 shadow-sm"
            >
              <div className="mb-3 flex gap-1 text-brand-yellow">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <IconStar key={i} className="h-4 w-4" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-ink-soft">&quot;{review.text}&quot;</p>
              <div className="mt-5 border-t border-border pt-4">
                <p className="font-bold text-ink">{review.name}</p>
                <p className="mt-1 text-xs text-muted">{review.course}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
