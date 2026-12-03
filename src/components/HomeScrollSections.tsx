"use client";

import { useRef } from "react";
import Link from "next/link";
import { categories, reviews } from "@/data/site";

export function CategoriesSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (dx: number) => rowRef.current?.scrollBy({ left: dx, behavior: "smooth" });

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Our Course Categories</h2>
          <div className="arrow-btns">
            <button className="arrow-btn" type="button" aria-label="Previous" onClick={() => scroll(-280)}>
              ‹
            </button>
            <button className="arrow-btn" type="button" aria-label="Next" onClick={() => scroll(280)}>
              ›
            </button>
          </div>
        </div>
        <div className="scroll-row" ref={rowRef}>
          {categories.map((c) => (
            <article key={c.title} className="category-card">
              <div className="cat-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <ul>
                <li>{c.courses} Courses</li>
                <li>{c.workshops} Workshops</li>
              </ul>
              <Link className="link-accent" href="/courses">
                View Courses →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (dx: number) => rowRef.current?.scrollBy({ left: dx, behavior: "smooth" });

  return (
    <section className="section" id="reviews">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Learner Reviews</h2>
            <p className="section-sub">See what our learners are saying</p>
          </div>
          <div className="arrow-btns">
            <button className="arrow-btn" type="button" aria-label="Previous" onClick={() => scroll(-280)}>
              ‹
            </button>
            <button className="arrow-btn" type="button" aria-label="Next" onClick={() => scroll(280)}>
              ›
            </button>
          </div>
        </div>
        <div className="scroll-row" ref={rowRef}>
          {reviews.map((r) => (
            <article key={r.name + r.course} className="review-card">
              <div className="stars">★★★★★</div>
              <p>&quot; {r.text} &quot;</p>
              <div className="review-user">
                <strong>{r.name}</strong>
                <span>{r.course}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}