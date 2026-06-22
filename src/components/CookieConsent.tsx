"use client";

import { useEffect, useState } from "react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("chunkygems-consent") !== "accepted");
  }, []);

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-label="Cookie-Einwilligung">
      <p><strong>Datenschutzfreundliche Analyse</strong></p>
      <p>Wir nutzen optionale Analyse- und Conversion-Cookies erst nach deiner Zustimmung. Notwendige Cookies sichern Warenkorb, Login und Checkout.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button className="btn" onClick={() => { localStorage.setItem("chunkygems-consent", "accepted"); setVisible(false); }}>Akzeptieren</button>
        <button className="btn secondary" onClick={() => { localStorage.setItem("chunkygems-consent", "declined"); setVisible(false); }}>Nur notwendige</button>
      </div>
    </div>
  );
}
