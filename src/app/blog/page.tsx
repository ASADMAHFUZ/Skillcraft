import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tips, roadmaps, and updates from the Skillcraft learning community.",
};

export default function BlogPage() {
  return (
    <div className="bg-surface-soft">
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-deep">
            Skillcraft Blog
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-ink md:text-5xl">Latest Insights</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Practical guides to help you learn faster and build a stronger career with skills.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(255,122,24,0.12)]"
            >
              <p className="text-xs font-semibold text-brand-orange-deep">{post.date}</p>
              <h2 className="mt-3 text-xl font-bold text-ink">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <Link
                href="/blog"
                className="mt-5 inline-block text-sm font-bold text-brand-orange-deep hover:underline"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
