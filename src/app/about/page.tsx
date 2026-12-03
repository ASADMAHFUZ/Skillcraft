import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero hero">
        <div className="container">
          <p className="eyebrow">About Skillcraft</p>
          <h1>Learn today. Craft tomorrow.</h1>
          <p className="lead">
            Skillcraft is an online live and recorded skill development platform helping learners
            build career-ready abilities with expert mentors and practical projects.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container three-grid">
          <article className="info-card" style={{ padding: "1.4rem" }}>
            <h3>Live Classes</h3>
            <p className="muted" style={{ marginTop: "0.55rem" }}>
              Interactive sessions where you can ask questions and learn with a real cohort.
            </p>
          </article>
          <article className="info-card" style={{ padding: "1.4rem" }}>
            <h3>Expert Mentors</h3>
            <p className="muted" style={{ marginTop: "0.55rem" }}>
              Industry practitioners guide you through projects, feedback, and career paths.
            </p>
          </article>
          <article className="info-card" style={{ padding: "1.4rem" }}>
            <h3>Career Outcomes</h3>
            <p className="muted" style={{ marginTop: "0.55rem" }}>
              Certificates, portfolio work, and freelancing guidance to help you grow faster.
            </p>
          </article>
        </div>
      </section>
      <section className="section warm">
        <div className="container cta-box">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-sub">
            Make high-quality skill education accessible, practical, and supportive.
          </p>
          <Link className="btn btn-primary" href="/courses">
            Explore Courses
          </Link>
        </div>
      </section>
    </>
  );
}