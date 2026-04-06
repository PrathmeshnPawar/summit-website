import { ABOUT_STATS, FOOTER_CONTACTS } from "@/lib/data";
import type { AboutStat } from "@/lib/types";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import LogoMark from "./LogoMark";
import { JSX } from "react";
import Image from "next/image";

export default function About(): JSX.Element {
  return (
    <section
      id="about"
      style={{
        background: "var(--off)",
        padding: "clamp(60px,8vw,100px) clamp(24px,5vw,80px)",
      }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel>About the Organiser</SectionLabel>
        </Reveal>
        <Reveal>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px,3vw,44px)",
              fontWeight: 800,
              color: "var(--text)",
              marginBottom: 40,
            }}
          >
            About <span style={{ color: "var(--g)" }}>Arihant Capital</span>
          </h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr clamp(280px,35%,420px)",
            gap: "clamp(32px,5vw,80px)",
            alignItems: "start",
          }}
        >
          {/* Left: copy + stats */}
          <div>
            <Reveal dir="left">
              <p
                style={{
                  color: "var(--text2)",
                  lineHeight: 1.75,
                  marginBottom: 18,
                  fontSize: 15,
                }}
              >
                Arihant Capital Markets Limited is a leading financial services
                company in India, offering a comprehensive range of services
                including equity broking, wealth management, investment banking,
                and institutional research. Founded in 1992 and headquartered in
                Indore, the firm has built a strong reputation for delivering
                research-driven investment insights and disciplined advisory
                across India’s capital markets.
              </p>

              <p
                style={{
                  color: "var(--text2)",
                  lineHeight: 1.75,
                  marginBottom: 18,
                  fontSize: 15,
                }}
              >
                With a nationwide network of branches, partners, and digital
                platforms, Arihant serves retail investors, high-net-worth
                individuals, corporates, and institutional clients. The firm is
                known for its deep research capabilities and sector expertise,
                helping investors identify long-term opportunities in India’s
                fast-growing economy.
              </p>

              <p
                style={{
                  color: "var(--text2)",
                  lineHeight: 1.75,
                  fontSize: 15,
                }}
              >
                Through initiatives like the Bharat Connect Conference, Arihant
                Capital aims to connect promising emerging companies with the
                investor community, enabling transparent dialogue between
                corporate management teams and capital market participants.
              </p>
            </Reveal>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 20,
                marginTop: 40,
              }}
            >
              {ABOUT_STATS.map((s: AboutStat, i: number) => (
                <div
                  key={i}
                  style={{
                    textAlign: "center",
                    padding: "20px 12px",
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--r)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 22,
                      fontWeight: 800,
                      color: "var(--g)",
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      marginTop: 4,
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: contact panel */}
          <Reveal dir="right">
            <div
              style={{
                background: "var(--dark)",
                border: "1px solid rgba(52,179,80,.2)",
                borderRadius: 12,
                padding: 32,
                animation: "floatGlow 5s ease-in-out infinite",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 20,
                }}
              >
                <Image
                  src="/ACML - Logo - Primary - White - Transaparent.svg"
                  alt="Arihant Capital Logo"
                  width={180}
                  height={60}
                  style={{ objectFit: "contain" }}
                />
              </div>

              <div
                style={{
                  fontSize: 11,
                  color: "var(--g1)",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                SEBI Registered Research Analyst · INH000002764
              </div>
              <div
                style={{
                  height: 1,
                  background: "rgba(52,179,80,.2)",
                  marginBottom: 16,
                }}
              />
              <p
                style={{
                  color: "rgba(255,255,255,.5)",
                  fontSize: 12,
                  lineHeight: 1.65,
                  marginBottom: 20,
                }}
              >
                1011 Solitaire Corporate Park, Bldg No.10, 1st Floor, Andheri
                Ghatkopar Link Rd, Chakala, Andheri (E), Mumbai 400093
              </p>

              <h4
                style={{
                  color: "var(--g1)",
                  fontSize: 11,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                RSVP Contacts
              </h4>
              {FOOTER_CONTACTS.map((c, i: number) => (
                <div
                  key={i}
                  style={{
                    marginBottom: 14,
                    paddingBottom: 14,
                    borderBottom:
                      i < FOOTER_CONTACTS.length - 1
                        ? "1px solid rgba(255,255,255,.06)"
                        : "none",
                  }}
                >
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>
                    {c.name}
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,.4)",
                      fontSize: 11,
                      marginTop: 2,
                    }}
                  >
                    {c.phone}
                  </div>
                  <div
                    style={{ color: "var(--g1)", fontSize: 11, marginTop: 2 }}
                  >
                    {c.email}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
