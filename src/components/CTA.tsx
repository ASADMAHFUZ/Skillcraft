import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-surface-warm py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(255,210,63,0.35),transparent_35%),radial-gradient(circle_at_85%_30%,rgba(255,122,24,0.22),transparent_30%)]" />
      <div className="relative mx-auto max-w-3xl px-4 text-center md:px-6">
        <h2 className="section-title">Ready to Start Learning?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Learn new skills, earn certifications, and advance your career from the comfort of your
          home.
        </p>
        <Link href="/courses" className="btn-primary mt-8 inline-flex">
          Start Learning
        </Link>
      </div>
    </section>
  );
}
