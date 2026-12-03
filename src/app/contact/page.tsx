import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact Us</p>
          <h1>Please contact us for any needs</h1>
          <p className="lead">
            Inquire about joining a course, community support, or becoming an instructor.
          </p>
        </div>
      </section>
      <section className="section soft">
        <div className="container split-grid">
          <div className="panel">
            <h2>Send a message</h2>
            <ContactForm />
          </div>
          <div>
            <div className="panel" style={{ marginBottom: "1rem" }}>
              <h3>Email</h3>
              <p className="muted" style={{ marginTop: "0.4rem" }}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            <div className="panel" style={{ marginBottom: "1rem" }}>
              <h3>Phone</h3>
              <p className="muted" style={{ marginTop: "0.4rem" }}>
                {site.phone}
              </p>
            </div>
            <div className="auth-brand">
              <h3>Visit / Community</h3>
              <p>{site.address}</p>
              <p style={{ marginTop: "1rem", color: "var(--brand-yellow)" }}>
                Join Skillcraft to learn live, practice daily, and grow with mentors.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}