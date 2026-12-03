"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Works out "open now" in the bakery's own timezone, not the visitor's.
function nowInBakery() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = (parseInt(get("hour")) % 24) * 60 + parseInt(get("minute"));
  return { day, minutes };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export function fmt(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

function status() {
  const { day, minutes } = nowInBakery();
  const today = site.hours[day];
  if (today.open && today.close && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, text: `Open now, until ${fmt(today.close)}`, day };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = site.hours[d];
    if (!h.open) continue;
    if (i === 0 && minutes >= toMin(h.open)) continue;
    const when = i === 0 ? "today" : i === 1 ? "tomorrow" : h.day;
    return { open: false, text: `Closed now. Opens ${when} at ${fmt(h.open)}`, day };
  }
  return { open: false, text: "Closed", day };
}

export function useBakeryStatus() {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => {
    setS(status());
    const id = setInterval(() => setS(status()), 60_000);
    return () => clearInterval(id);
  }, []);
  return s;
}

export default function OpenNow({ className = "" }: { className?: string }) {
  const s = useBakeryStatus();
  if (!s) return <span className={className}>&nbsp;</span>;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className={`size-2.5 rounded-full ${s.open ? "bg-[#7cc35a]" : "bg-rasp"}`} />
      {s.text}
    </span>
  );
}

export function HoursTable() {
  const s = useBakeryStatus();
  return (
    <table className="w-full text-left">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {site.hours.map((h, i) => {
          const today = s?.day === i;
          return (
            <tr key={h.day} className={`border-b border-cream/10 ${today ? "font-semibold" : ""}`}>
              <th scope="row" className="py-2 pr-4 font-[inherit]">
                {h.day}
                {today && <span className="ml-2 rounded-full bg-butter px-2 py-0.5 text-xs text-ink">today</span>}
              </th>
              <td className="py-2 text-right tabular-nums">
                {h.open && h.close ? `${fmt(h.open)} to ${fmt(h.close)}` : "Closed"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
