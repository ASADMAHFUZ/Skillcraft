"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/site";
import { useAuth } from "@/components/AuthProvider";

function userInitial(user: { name?: string; email?: string }) {
  return (user?.name || user?.email || "S").trim().charAt(0).toUpperCase();
}

function activeId(pathname: string) {
  if (pathname === "/") return "home";
  const match = nav.find((item) => item.href !== "/" && pathname.startsWith(item.href));
  return match?.id ?? "home";
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const active = activeId(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
  <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/" aria-label="Skillcraft home">
          <Image src="/assets/logo.png" alt="Skillcraft" width={140} height={42} priority />
        </Link>
        <nav className="nav">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={item.id === active ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <Link className="btn-courses desktop-only" href="/courses">
                সব কোর্স ▾
              </Link>
              <Link className="btn-dashboard desktop-only" href="/account">
                <span className="dash-icon">▦</span> ড্যাশবোর্ড
              </Link>
              <div
                className={`user-menu desktop-only${menuOpen ? " open" : ""}`}
                ref={menuRef}
              >
                <button
                  className="user-menu-trigger"
                  type="button"
                  aria-label="Open profile menu"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen((v) => !v);
                  }}
                >
                  <span className="user-avatar">{userInitial(user)}</span>
                  <span className="user-menu-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </button>
                <div className="user-dropdown">
                  <div className="user-card">
                    <div className="user-card-avatar">{userInitial(user)}</div>
                    <div className="user-card-meta">
                      <div className="user-card-top">
                        <strong>{user.name.split(" ")[0].toLowerCase()}</strong>
                        <span className="user-badge">✓ ব্যাজ পান</span>
                      </div>
                      <span className="user-email">{user.email}</span>
                    </div>
                  </div>
                  <Link className="user-link" href="/account" onClick={() => setMenuOpen(false)}>
                    <span className="user-link-left">
                      <span className="u-ico">✓</span> ভেরিফাইড হই
                    </span>
                    <span>›</span>
                  </Link>
                  <Link className="user-link" href="/courses" onClick={() => setMenuOpen(false)}>
                    <span className="user-link-left">
                      <span className="u-ico">▣</span> ক্লাস জয়েনিং এ যাই
                    </span>
                    <span>›</span>
                  </Link>
                  <Link className="user-link" href="/courses" onClick={() => setMenuOpen(false)}>
                    <span className="user-link-left">
                      <span className="u-ico">☰</span> আমার কোর্সসমূহ
                    </span>
                    <span>›</span>
                  </Link>
                  <Link className="user-link" href="/account" onClick={() => setMenuOpen(false)}>
                    <span className="user-link-left">
                      <span className="u-ico">⧉</span> ডিভাইস ম্যানেজমেন্ট
                    </span>
                    <span>›</span>
                  </Link>
                  <div className="user-dropdown-footer">
                    <Link className="user-foot-btn" href="/account" onClick={() => setMenuOpen(false)}>
                      <span className="u-ico">☺</span> প্রোফাইল
                    </Link>
                    <button className="user-foot-btn" type="button" onClick={handleLogout}>
                      লগআউট <span className="u-ico">⎋</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link className="btn btn-ghost desktop-only" href="/register">
                Register
              </Link>
              <Link className="btn btn-primary desktop-only" href="/login">
                Login
              </Link>
            </>
          )}
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
      <div className={`container mobile-nav${mobileOpen ? " open" : ""}`}>
        {nav.map((item) => (
          <Link key={item.id} href={item.href}>
            {item.label}
          </Link>
        ))}
        {user ? (
          <>
            <Link href="/account">ড্যাশবোর্ড</Link>
            <Link href="/account">প্রোফাইল</Link>
            <Link href="/courses">আমার কোর্সসমূহ</Link>
            <button type="button" onClick={handleLogout}>
              লগআউট
            </button>
          </>
        ) : (
          <>
            <Link href="/register">Register</Link>
            <Link href="/login">Login</Link>
          </>
        )}
      </div>
    </header>
  );
}