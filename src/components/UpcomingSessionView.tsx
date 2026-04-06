"use client";

import { useState, useEffect, JSX } from "react";
import { SECTORS, REGISTER_URL } from "@/lib/data";
import type { Sector, SectorCompany } from "@/lib/types";

// ── Types ──────────────────────────────────────────────────────────────────
interface Session {
  id: string;
  company: string;
  sector: string;
  accent: string;
  icon: string;
  date: string;        // "2026-03-09"
  time: string;        // "10:00 AM"
  dateLabel: string;   // "Monday, 09 March 2026"
  day: number;         // 1-4
  url?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// ── Derive sessions from SECTORS data ────────────────────────────────────
const DAY_DATES: Record<number, { iso: string; label: string }> = {
  1: { iso: "2026-03-06", label: "Friday, 06 March 2026" },
  2: { iso: "2026-03-09", label: "Monday, 09 March 2026" },
  3: { iso: "2026-03-10", label: "Tuesday, 10 March 2026" },
  4: { iso: "2026-03-11", label: "Wednesday, 11 March 2026" },
};

function parseDayFromTime(time: string): number {
  // time format examples: "10:00", "D2 10:00", "Day3 11:00"
  const d = time?.match(/[Dd](?:ay)?[\s]?(\d)/);
  return d ? parseInt(d[1]) : 1;
}

function parseTimeOnly(time: string): string {
  const t = time?.replace(/[Dd](?:ay)?[\s]?\d[\s]?[-–]?[\s]?/g, "").trim();
  return t || "10:00 AM";
}

const ALL_SESSIONS: Session[] = SECTORS.flatMap((s: Sector) =>
  s.companies.map((c: SectorCompany, i: number) => {
    const day = parseDayFromTime(c.time ?? "") || ((i % 4) + 1);
    const dateInfo = DAY_DATES[day] ?? DAY_DATES[1];
    return {
      id: `${s.name}-${i}`,
      company: c.name,
      sector: s.name,
      accent: s.accent,
      icon: s.icon,
      date: dateInfo.iso,
      time: parseTimeOnly(c.time ?? "10:00 AM"),
      dateLabel: dateInfo.label,
      day,
      url: c.url,
    };
  })
).sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

// ── Countdown hook ────────────────────────────────────────────────────────


function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calc = () => {
      const diff =
        new Date(`${targetDate}T10:00:00+05:30`).getTime() - Date.now();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    calc();
    const interval = setInterval(calc, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

// ── Next session countdown banner ─────────────────────────────────────────
function NextSessionBanner({ session }: { session: Session }): JSX.Element {
  const t = useCountdown(session.date);
  const done = t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0;

  return (
    <div style={{
      background: "linear-gradient(135deg, var(--dark) 0%, var(--dark2) 100%)",
      border: "1px solid rgba(52,179,80,.2)",
      borderRadius: 16,
      padding: "32px 36px",
      marginBottom: 40,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* grid texture */}
      <div style={{ position: "absolute", inset: 0, opacity: .03, backgroundImage: "linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--g1)", fontWeight: 700, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--g1)", display: "inline-block", animation: "pulse 1.5s ease-in-out infinite" }} />
            Next Session
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px,2vw,26px)", fontWeight: 800, color: "#fff", marginBottom: 6 }}>
            {session.icon} {session.company}
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>
            {session.dateLabel} · {session.time} IST · Virtual via Zoom
          </div>
        </div>

        {/* Countdown */}
        {!done ? (
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { v: t.days,    l: "Days" },
              { v: t.hours,   l: "Hrs" },
              { v: t.minutes, l: "Min" },
              { v: t.seconds, l: "Sec" },
            ].map(({ v, l }) => (
              <div key={l} style={{ textAlign: "center", minWidth: 56, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, padding: "12px 8px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--g1)", lineHeight: 1 }}>
                  {String(v).padStart(2, "0")}
                </div>
                <div style={{ fontSize: 9, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,.35)", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ background: "rgba(52,179,80,.15)", border: "1px solid var(--g1)", borderRadius: 10, padding: "12px 20px", color: "var(--g1)", fontWeight: 700, fontSize: 14 }}>
            🔴 Live Now
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:.3} }`}</style>
    </div>
  );
}

// ── Session card ──────────────────────────────────────────────────────────
function SessionCard({ session, isPast }: { session: Session; isPast: boolean }): JSX.Element {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: isPast ? "#fafaf9" : "#fff",
        border: `1px solid ${hovered && !isPast ? session.accent + "40" : "var(--border)"}`,
        borderRadius: 12,
        padding: "18px 20px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        transition: "border-color .2s, box-shadow .2s, transform .2s",
        transform: hovered && !isPast ? "translateY(-2px)" : "none",
        boxShadow: hovered && !isPast ? `0 8px 24px ${session.accent}15` : "none",
        opacity: isPast ? 0.55 : 1,
      }}
    >
      {/* Sector icon bubble */}
      <div style={{
        width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
        background: `${session.accent}12`,
        border: `1px solid ${session.accent}25`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20,
      }}>
        {session.icon}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700,
          color: isPast ? "var(--muted)" : "var(--text)",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          marginBottom: 4,
        }}>
          {session.company}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{
            background: `${session.accent}12`, border: `1px solid ${session.accent}25`,
            color: session.accent, borderRadius: 20,
            fontSize: 10, fontWeight: 600, padding: "2px 8px",
          }}>
            {session.sector}
          </span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            {session.time} IST
          </span>
        </div>
      </div>

      {/* Status / CTA */}
      <div style={{ flexShrink: 0 }}>
        {isPast ? (
          <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500 }}>Completed</span>
        ) : (
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: session.accent, color: "#fff",
              padding: "7px 14px", borderRadius: 8,
              fontSize: 11, fontWeight: 700, letterSpacing: ".5px",
              textTransform: "uppercase", textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "opacity .15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = ".85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Register →
          </a>
        )}
      </div>
    </div>
  );
}

// ── Day group header ──────────────────────────────────────────────────────
function DayHeader({ day, label, count, isPast }: { day: number; label: string; count: number; isPast: boolean }): JSX.Element {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, marginTop: 8 }}>
      <div style={{
        width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
        background: isPast ? "var(--border)" : "var(--g)",
        color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 800,
      }}>
        {day}
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: isPast ? "var(--muted)" : "var(--text)" }}>
          {label}
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)" }}>{count} sessions · 10:00 AM IST onwards</div>
      </div>
      {isPast && (
        <span style={{ marginLeft: "auto", fontSize: 10, letterSpacing: "1px", textTransform: "uppercase", color: "var(--muted)", fontWeight: 600, border: "1px solid var(--border)", borderRadius: 20, padding: "3px 10px" }}>
          Completed
        </span>
      )}
    </div>
  );
}

// ── Main view ─────────────────────────────────────────────────────────────
export default function UpcomingSessionsView(): JSX.Element {
  const [filterSector, setFilterSector] = useState<string>("All");
  const [filterDay, setFilterDay]       = useState<number>(0); // 0 = all
  const [now, setNow]                   = useState<number>(0);

  useEffect(() => {
    // Set real time only on client after hydration
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const isSessionPast = (s: Session) =>
    new Date(`${s.date}T23:59:00+05:30`).getTime() < now;

  const filtered = ALL_SESSIONS.filter((s) => {
    if (filterSector !== "All" && s.sector !== filterSector) return false;
    if (filterDay !== 0 && s.day !== filterDay) return false;
    return true;
  });

  const upcoming = filtered.filter((s) => !isSessionPast(s));
  const nextSession = ALL_SESSIONS.find((s) => !isSessionPast(s));

  // Group by day
  const byDay = filtered.reduce<Record<number, Session[]>>((acc, s) => {
    if (!acc[s.day]) acc[s.day] = [];
    acc[s.day].push(s);
    return acc;
  }, {});

  const sectorNames = ["All", ...Array.from(new Set(ALL_SESSIONS.map((s) => s.sector)))];
  const days = [0, 1, 2, 3, 4];

  return (
    <div>
      {/* ── Stats strip ── */}
      

      <main style={{ padding: "clamp(40px,5vw,72px) clamp(24px,5vw,80px)", background: "var(--off)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>

          {/* Next session countdown */}
          {nextSession && <NextSessionBanner session={nextSession} />}

          {/* ── Filters ── */}
          <div style={{
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "16px 20px",
            marginBottom: 32,
            display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center",
          }}>
            {/* Day filter */}
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600, marginRight: 4 }}>Day:</span>
              {days.map((d) => (
                <button
                  key={d}
                  onClick={() => setFilterDay(d)}
                  style={{
                    padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                    cursor: "pointer", border: "1px solid",
                    borderColor: filterDay === d ? "var(--g)" : "var(--border)",
                    background: filterDay === d ? "var(--g)" : "transparent",
                    color: filterDay === d ? "#fff" : "var(--text2)",
                    transition: "all .15s",
                  }}
                >
                  {d === 0 ? "All" : `Day ${d}`}
                </button>
              ))}
            </div>

            <div style={{ width: 1, height: 24, background: "var(--border)", flexShrink: 0 }} />

            {/* Sector filter */}
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600, marginRight: 4 }}>Sector:</span>
              {sectorNames.map((name) => {
                const s = SECTORS.find((x: Sector) => x.name === name);
                const active = filterSector === name;
                return (
                  <button
                    key={name}
                    onClick={() => setFilterSector(name)}
                    style={{
                      padding: "5px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                      cursor: "pointer", border: "1px solid",
                      borderColor: active ? (s?.accent ?? "var(--g)") : "var(--border)",
                      background: active ? (s?.accent ?? "var(--g)") : "transparent",
                      color: active ? "#fff" : "var(--text2)",
                      transition: "all .15s",
                      display: "flex", alignItems: "center", gap: 4,
                    }}
                  >
                    {s?.icon && <span>{s.icon}</span>}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Session groups by day ── */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)", fontSize: 15 }}>
              No sessions match your filters.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              {Object.entries(byDay).map(([dayStr, sessions]) => {
                const dayNum = parseInt(dayStr);
                const dateInfo = DAY_DATES[dayNum];
                const past = sessions.every((s) => isSessionPast(s));
                return (
                  <div key={dayStr}>
                    <DayHeader
                      day={dayNum}
                      label={dateInfo?.label ?? `Day ${dayNum}`}
                      count={sessions.length}
                      isPast={past}
                    />
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {sessions.map((s) => (
                        <SessionCard key={s.id} session={s} isPast={isSessionPast(s)} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}