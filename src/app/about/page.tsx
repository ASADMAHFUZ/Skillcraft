import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} — an online live and recorded skill development platform.`,
};

export default function AboutPage() {
  return (
    <div>
      <section className="hero-grid border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-deep">
            About Skillcraft
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-ink md:text-5xl">
            Learn today. Craft tomorrow.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Skillcraft is an online live and recorded skill development platform helping learners
            build career-ready abilities with expert mentors, practical projects, and continuous
            support.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-3 md:px-6 md:py-16">
        {[
          {
            title: "Live Classes",
            text: "Interactive sessions where you can ask questions and learn with a real cohort.",
          },
          {
            title: "Expert Mentors",
            text: "Industry practitioners guide you through projects, feedback, and career paths.",
          },
          {
            title: "Career Outcomes",
            text: "Certificates, portfolio work, and freelancing guidance to help you grow faster.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-border bg-white p-6 shadow-sm"
          >
            <div className="mb-4 h-1.5 w-12 rounded-full gradient-bg" />
            <h2 className="text-xl font-bold text-ink">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="bg-surface-warm py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="section-title">Our Mission</h2>
          <p className="mt-4 text-muted">
            Make high-quality skill education accessible, practical, and supportive — so every
            learner can level up with confidence.
          </p>
          <Link href="/courses" className="btn-primary mt-8 inline-flex">
            Explore Courses
          </Link>
        </div>
      </section>
    </div>
  );
}
