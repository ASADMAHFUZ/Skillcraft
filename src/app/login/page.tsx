"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push("/account");
  };

  return (
    <section className="section soft">
      <div className="container auth-grid">
        <div className="auth-brand">
          <Image src="/assets/logo.png" alt="Skillcraft" width={140} height={48} />
          <h1>Welcome back</h1>
          <p>Login to continue learning with live classes, recorded courses, and mentor support.</p>
        </div>
        <div className="auth-panel">
          <h2>Login</h2>
          <p className="muted" style={{ marginTop: "0.4rem" }}>
            Use your email/username and password to sign in.
          </p>
          <form className="form" onSubmit={onSubmit}>
            <label>
              Email / Username
              <input
                name="email"
                type="text"
                defaultValue="skillcraft@gmail.com"
                placeholder="skillcraft@gmail.com"
                required
              />
            </label>
            <label>
              Password
              <input name="password" type="password" placeholder="Enter your password" required />
            </label>
            {error ? <div className="form-error">{error}</div> : null}
            <button className="btn btn-primary" type="submit">
              Login
            </button>
          </form>
          <p className="muted" style={{ marginTop: "1.2rem" }}>
            Don&apos;t have an account?{" "}
            <Link className="link-accent" href="/register">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}