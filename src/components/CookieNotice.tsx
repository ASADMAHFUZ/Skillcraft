"use client";

import { useEffect, useState } from "react";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("skillcraft-cookies");
    if (!accepted) setVisible(true);
  }, []);

  if (!visible) return null;

  const choose = (value: string) => {
    localStorage.setItem("skillcraft-cookies", value);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-ink px-4 py-4 text-white shadow-2xl md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-white/75">
          Cookie Notice: We use cookies to enhance your experience, analyze traffic, and improve
          Skillcraft services.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Reject All
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="btn-primary px-4 py-2 text-sm"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
