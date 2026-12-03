"use client";

import { useEffect, useState } from "react";

const COOKIE_KEY = "skillcraft-cookies";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_KEY)) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = (value: string) => {
    localStorage.setItem(COOKIE_KEY, value);
    setVisible(false);
  };

  return (
    <div className="cookie show">
      <div className="cookie-inner">
        <p>
          Cookie Notice: We use cookies to enhance your experience and improve Skillcraft services.
        </p>
        <div className="cookie-actions">
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => accept("rejected")}
            style={{ color: "#fff", borderColor: "rgba(255,255,255,.25)" }}
          >
            Reject All
          </button>
          <button className="btn btn-primary" type="button" onClick={() => accept("accepted")}>
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}