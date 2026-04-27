"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const time = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "America/Los_Angeles",
        hour12: false,
      }).format(d);
      const date = new Intl.DateTimeFormat("en-GB", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "America/Los_Angeles",
      }).format(d).replace(/\//g, ".");
      return `${date} · ${time} PT`;
    };
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--paper-faint)]">
      {now || "—"}
    </span>
  );
}
