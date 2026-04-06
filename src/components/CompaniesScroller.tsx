"use client";

import { useState, JSX } from "react";
import Image from "next/image";
import { COMPANIES, REGISTER_URL } from "@/lib/data";
import SectionLabel from "./SectionLabel";

function LogoChip({ logo }: { logo: string }): JSX.Element {
  const [failed, setFailed] = useState(false);
  const name = logo.replace(/\.[^.]+$/, "");

  return (
    <a
      href={REGISTER_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: 70,
        minWidth: 160,
        padding: "10px 20px",
        background: "#fff",
        border: "1px solid rgba(0,0,0,.08)",
        borderRadius: 12,
        flexShrink: 0,
        boxShadow: "0 2px 8px rgba(0,0,0,.05)",
        transition: "transform .2s, box-shadow .2s, border-color .2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(52,179,80,.15)";
        e.currentTarget.style.borderColor = "rgba(52,179,80,.35)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "none";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.05)";
        e.currentTarget.style.borderColor = "rgba(0,0,0,.08)";
      }}
    >
      {!failed ? (
        <Image
          src={`logos/${logo}`}
          alt={name}
          width={120}
          height={40}
          unoptimized
          onError={() => setFailed(true)}
          style={{ objectFit: "contain", maxHeight: 40, width: "auto" }}
        />
      ) : (
        <span style={{
          fontSize: 11, fontWeight: 600, color: "var(--text)",
          fontFamily: "var(--font-display)", textAlign: "center",
          lineHeight: 1.35, maxWidth: 120,
        }}>
          {name}
        </span>
      )}
    </a>
  );
}

export default function CompaniesExpandable(): JSX.Element {
  const [showAll, setShowAll] = useState(false);

  const logos: string[] = COMPANIES.map((c: string) => `${c}`);
  const first12 = logos.slice(0, 12);

  return (
    <section
      id="companies"
      style={{
        background: "linear-gradient(180deg,#e9f7ef 0%,#f6fbf8 100%)",
        padding: "clamp(48px,6vw,80px) clamp(24px,5vw,80px)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <SectionLabel>Participating Companies</SectionLabel>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px,3vw,42px)",
          fontWeight: 800, color: "var(--text)", marginBottom: 8,
        }}>
        {/*  {logos.length}*/}78 + <span style={{ color: "var(--g)" }}>Companies</span> Presenting
        </h2>
        <p style={{ color: "var(--text2)", fontSize: 13 }}>
          Click any company to register for their Zoom session directly.
        </p>
      </div>

      {/* ── AUTO-SCROLL CAROUSEL ── */}
      {!showAll && (
        <div style={{ position: "relative", overflow: "hidden", marginBottom: 32 }}>
          {/* Edge fades */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 60, background: "linear-gradient(to right,#e9f7ef,transparent)", zIndex: 2, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 60, background: "linear-gradient(to left,#f6fbf8,transparent)", zIndex: 2, pointerEvents: "none" }} />

          <div style={{
            display: "flex",
            gap: 16,
            animation: "scrollLeft 28s linear infinite",
            width: "max-content",
          }}>
            {[...first12, ...first12].map((logo, i) => (
              <LogoChip key={i} logo={logo} />
            ))}
          </div>
        </div>
      )}

      {/* ── FULL GRID ── */}
      {showAll && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 14,
          marginBottom: 32,
          animation: "fadeUp .3s ease both",
        }}>
          {logos.map((logo) => (
            <LogoChip key={logo} logo={logo} />
          ))}
        </div>
      )}

      {/* Toggle */}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            background: "var(--g)", color: "#fff",
            padding: "12px 28px", borderRadius: 8,
            border: "none", fontSize: 13, fontWeight: 600,
            letterSpacing: ".5px", cursor: "pointer",
            boxShadow: "0 6px 18px rgba(52,179,80,.35)",
            transition: "transform .2s, box-shadow .2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 10px 24px rgba(52,179,80,.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "0 6px 18px rgba(52,179,80,.35)";
          }}
        >
          {showAll ? "Back to Carousel ↑" : `View All 78 Companies →`}
        </button>
      </div>

      <style>{`
        @keyframes scrollLeft {
          from { transform: translateX(0) }
          to   { transform: translateX(-50%) }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px) }
          to   { opacity: 1; transform: none }
        }
      `}</style>
    </section>
  );
}