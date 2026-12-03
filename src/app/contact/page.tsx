import type { Metadata } from "next";
import { site } from "@/data/site";
import { IconMail, IconPin } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Skillcraft for course admission, community support, or instructor inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface-soft">
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-deep">
            Contact Us
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-ink md:text-5xl">
            Please contact us for any needs
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Call or message to inquire about joining a course, community support, or becoming an
            instructor.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-bold text-ink">Send a message</h2>
          <form className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-soft" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-sm outline-none ring-brand-orange/30 focus:ring-2"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-soft" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-sm outline-none ring-brand-orange/30 focus:ring-2"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-soft" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-sm outline-none ring-brand-orange/30 focus:ring-2"
                placeholder="How can we help?"
              />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-surface-warm text-brand-orange-deep">
              <IconMail />
            </div>
            <h3 className="font-bold text-ink">Email</h3>
            <a href={`mailto:${site.email}`} className="mt-1 block text-muted hover:text-brand-orange-deep">
              {site.email}
            </a>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-surface-warm text-brand-orange-deep">
              <IconPin />
            </div>
            <h3 className="font-bold text-ink">Phone</h3>
            <p className="mt-1 text-muted">{site.phone}</p>
          </div>
          <div className="rounded-2xl bg-ink p-6 text-white shadow-sm">
            <h3 className="text-xl font-bold">Visit / Community</h3>
            <p className="mt-2 text-sm text-white/70">{site.address}</p>
            <p className="mt-4 text-sm text-brand-yellow">
              Join Skillcraft to learn live, practice daily, and grow with mentors.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
