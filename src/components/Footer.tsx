import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image className="footer-logo" src="/assets/logo.png" alt="Skillcraft" width={140} height={48} />
          <h3>Online live skill development platform</h3>
          <p className="muted" style={{ color: "rgba(255,255,255,.65)" }}>
            Stay connected with social community
          </p>
          <div className="socials">
            <a href="#">IN</a>
            <a href="#">F</a>
            <a href="#">IG</a>
            <a href="#">X</a>
            <a href="#">YT</a>
          </div>
        </div>
        <div>
          <h3>Explore Links</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/courses">All Courses</Link>
            </li>
            <li>
              <Link href="/courses">Live Classes</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link href="/#reviews">Testimonials</Link>
            </li>
            <li>
              <Link href="/about">Terms & Condition</Link>
            </li>
            <li>
              <Link href="/about">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/contact">Support Portal</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Support</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Skillcraft. All rights reserved.</div>
    </footer>
  );
}