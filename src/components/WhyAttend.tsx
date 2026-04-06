"use client";

import { useState, JSX } from "react";
import { SECTORS, REGISTER_URL } from "@/lib/data";
import type { Sector, SectorCompany } from "@/lib/types";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import CompanyModal from "./CompanyModal";

// Height of one pill row ≈ 30px, gap 6px → 5 rows ≈ 166px
const PILLS_MAX_H = 166;
const GREEN = "#34B350";
interface ActiveCompany {
  company: SectorCompany;
  sector: string;
  accent: string;
}

function SectorCard({
  sector,
  onCompanyClick,
}: {
  sector: Sector;
  onCompanyClick: (c: SectorCompany) => void;
}): JSX.Element {
  return (
    <div
      style={{
        background: "rgba(52,179,80,.08)",
        border: `1px solid ${GREEN}20`,
        borderRadius: 12,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        height: 320,
        transition: "transform .25s cubic-bezier(.34,1.56,.64,1)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
    >
      {/* Header */}
      <div style={{ flexShrink: 0 }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>{sector.icon}</div>

        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 800,
            color: sector.accent,
            marginBottom: 4,
          }}
        >
          {sector.name}
        </div>

        <div style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>
          {sector.count} companies
        </div>
      </div>

      {/* Company pills */}
      <div
        className="pill-scroll"
  style={{
    flex: 1,
    overflowY: "auto",
    maxHeight: PILLS_MAX_H,
    marginBottom: 14,
    paddingRight: 2,
  }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 6 }}>
          {sector.companies.map((c: SectorCompany, i: number) => (
            <button
              key={i}
              onClick={() => onCompanyClick(c)}
              style={{
                background: `${GREEN}12`,
                border: `1px solid ${GREEN}30`,
                color: sector.name,
                padding: "6px 10px",
                borderRadius: 16,
                fontSize: 11,
                fontWeight: 500,
                fontFamily:'Futura PT',
                cursor: "pointer",
                transition: "background .2s, transform .15s",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                textAlign: "left",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${GREEN}25`;
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${GREEN}12`;
                e.currentTarget.style.transform = "none";
              }}
            >
              {c.name}
              {/* {c.time && (
                <span style={{ opacity: 0.55, marginLeft: 4 }}>{c.time}</span>
              )} */}
            </button>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div style={{ flexShrink: 0 }}>
        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            textAlign: "center",
            background: GREEN,
            color: "#fff",
            padding: "9px 16px",
            borderRadius: "var(--r)",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".5px",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "opacity .15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = ".85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Register for {sector.name} Sessions →
        </a>
      </div>
    </div>
  );
}

export default function WhyAttend(): JSX.Element {
  const [active, setActive] = useState<ActiveCompany | null>(null);

  return (
    <section id="why" style={{ padding: "clamp(60px,8vw,100px) clamp(24px,5vw,80px)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal><SectionLabel>Why Attend</SectionLabel></Reveal>
        <Reveal>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px,3vw,44px)",
            fontWeight: 800, color: "var(--text)", marginBottom: 8,
          }}>
            Built for <span style={{ color: "var(--g)" }}>Serious Investors</span>
          </h2>
        </Reveal>
        <Reveal>
          <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 40 }}>
            Each sector has its own registration pathway. Click any company to learn more, or register directly.
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 20 }}>
          {SECTORS.map((s: Sector, i: number) => (
            <SectorCard
              key={i}
              sector={s}
              onCompanyClick={(c) => setActive({ company: c, sector: s.name, accent: s.accent })}
            />
          ))}
        </div>
      </div>

      {/* Company detail modal */}
      {active && (
        <CompanyModal
          company={active.company}
          sector={active.sector}
          accent={active.accent}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}