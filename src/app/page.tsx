import Image from "next/image";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { CategoriesSection, ReviewsSection } from "@/components/HomeScrollSections";
import { courses, stats } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">The Best eLearning Platform</p>
            <h1>
              Level up your <span className="gradient-text">Skills</span> with the Best{" "}
              <span className="gradient-text">Online Courses</span>
            </h1>
            <p className="lead">
              Learn from industry experts anytime, anywhere and gain the practical skills you need
              to achieve your goals.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/courses">
                Start Learning →
              </Link>
              <Link className="btn btn-outline" href="/courses">
                Explore Courses
              </Link>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className={`stat ${s.tone}`}>
                  <div>•</div>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div>
              <div className="visual-card photo-card photo-card-accent">
                <Image src="/assets/hero/mentorship.jpg" alt="Live mentorship session" width={400} height={260} />
                <div className="photo-card-body">
                  <div className="label">Live Mentorship</div>
                  <h3>Learn with real projects</h3>
                </div>
              </div>
              <div className="visual-card photo-card" style={{ marginTop: "0.85rem" }}>
                <Image src="/assets/hero/certificate.jpg" alt="Students earning certificates" width={400} height={260} />
                <div className="photo-card-body">
                  <div className="label" style={{ color: "var(--brand-orange-deep)" }}>
                    Certificate Ready Paths
                  </div>
                  <h3>Validated skills for your career</h3>
                </div>
              </div>
            </div>
            <div className="offset">
              <div className="visual-card photo-card">
                <Image src="/assets/hero/students-1.jpg" alt="Students learning together" width={400} height={260} />
                <div className="photo-card-body">
                  <div className="label" style={{ color: "var(--brand-orange-deep)" }}>
                    Recorded Masterclasses
                  </div>
                  <h3>Learn at your own pace</h3>
                </div>
              </div>
              <div className="visual-card photo-card photo-card-dark" style={{ marginTop: "0.85rem" }}>
                <Image src="/assets/hero/students-2.jpg" alt="Learning community" width={400} height={260} />
                <div className="photo-card-body">
                  <div className="label">Community Support</div>
                  <h3>24/7 guidance for learners</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoriesSection />

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Explore All Courses</h2>
              <p className="section-sub">
                Live and recorded programs designed for career-ready skills.
              </p>
            </div>
            <Link className="link-accent" href="/courses">
              View all courses →
            </Link>
          </div>
          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      <section className="section warm">
        <div className="container cta-box">
          <h2 className="section-title">Ready to Start Learning?</h2>
          <p className="section-sub">
            Learn new skills, earn certifications, and advance your career from the comfort of your
            home.
          </p>
          <Link className="btn btn-primary" href="/courses">
            Start Learning
          </Link>
        </div>
      </section>
    </>
  );
}