import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { IconMail, IconPin } from "./Icons";

const explore = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "All Courses" },
  { href: "/courses", label: "Live Classes" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const quick = [
  { href: "/#reviews", label: "Testimonials" },
  { href: "/about", label: "Terms & Condition" },
  { href: "/about", label: "Privacy Policy" },
  { href: "/contact", label: "Support Portal" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <Image
            src="/logo.png"
            alt="Skillcraft"
            width={170}
            height={44}
            className="mb-4 h-10 w-auto brightness-0 invert"
          />
          <h3 className="mb-2 text-lg font-bold">Online live skill development platform</h3>
          <p className="mb-4 text-sm text-white/65">Stay connected with social community</p>
          <div className="flex flex-wrap gap-2">
            {["in", "f", "ig", "x", "yt"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-yellow to-brand-orange text-xs font-bold text-ink"
              >
                {s.toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Explore Links</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {explore.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-brand-yellow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {quick.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-brand-yellow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Support</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <IconMail className="mt-0.5 h-4 w-4 text-brand-yellow" />
              <a href={`mailto:${site.email}`} className="hover:text-brand-yellow">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <IconPin className="mt-0.5 h-4 w-4 text-brand-yellow" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50 md:px-6">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
