"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage({ type: "success", text: "Thanks! Your message has been received." });
    e.currentTarget.reset();
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Full name
        <input type="text" name="name" required placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required placeholder="you@email.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required placeholder="How can we help?" />
      </label>
      {message ? (
        <div className={message.type === "success" ? "form-success" : "form-error"}>
          {message.text}
        </div>
      ) : null}
      <button className="btn btn-primary" type="submit">
        Send Message
      </button>
    </form>
  );
}