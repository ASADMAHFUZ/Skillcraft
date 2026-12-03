"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm") || "");

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    const result = register({ name, email, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push("/account");
  };

  return (
    <section className="section soft">
      <div className="container auth-grid">
        <div className="auth-brand register">
          <Image src="/assets/logo.png" alt="Skillcraft" width={140} height={48} />
          <h1>Create your account</h1>
          <p>Join Skillcraft and start learning with live mentors and career-ready projects.</p>
        </div>
        <div className="auth-panel">
          <h2>Register</h2>
          <p className="muted" style={{ marginTop: "0.4rem" }}>
            Fill in your details to create a new learner account.
          </p>
          <form className="form" onSubmit={onSubmit}>
            <label>
              Full name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@email.com" required />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                placeholder="At least 6 characters"
                minLength={6}
                required
              />
            </label>
            <label>
              Confirm password
              <input
                name="confirm"
                type="password"
                placeholder="Re-enter password"
                minLength={6}
                required
              />
            </label>
            {error ? <div className="form-error">{error}</div> : null}
            <button className="btn btn-primary" type="submit">
              Create account
            </button>
          </form>
          <p className="muted" style={{ marginTop: "1.2rem" }}>
            Already have an account?{" "}
            <Link className="link-accent" href="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}