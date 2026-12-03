import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Skillcraft Blog</p>
          <h1>Latest Insights</h1>
          <p className="lead">
            Practical guides to help you learn faster and build a stronger career with skills.
          </p>
        </div>
      </section>
      <section className="section soft">
        <div className="container three-grid">
          {posts.map((p) => (
            <article key={p.title} className="info-card" style={{ padding: "1.35rem" }}>
              <div className="course-cat">{p.date}</div>
              <h3 style={{ marginTop: "0.6rem" }}>{p.title}</h3>
              <p className="muted" style={{ marginTop: "0.55rem" }}>
                {p.excerpt}
              </p>
              <Link className="link-accent" style={{ display: "inline-block", marginTop: "1rem" }} href="/blog">
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}