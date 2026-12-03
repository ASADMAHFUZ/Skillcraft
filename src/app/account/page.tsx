"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <section className="section soft">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="panel">
            <p className="muted">Loading...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section soft">
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="panel">
          <p className="eyebrow">Student Portal</p>
          <h1 style={{ marginTop: "0.5rem" }}>
            Hi, <span>{user.name}</span>
          </h1>
          <p className="muted" style={{ marginTop: "0.45rem" }}>
            You are logged in as <span>{user.email}</span>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.5rem" }}>
            <Link className="btn btn-primary" href="/courses">
              Browse Courses
            </Link>
            <button
              className="btn btn-outline"
              type="button"
              onClick={() => {
                logout();
                router.push("/login");
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}