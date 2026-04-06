"use client";

import { REGISTER_URL } from "@/lib/data";
import type { FooterColumn } from "@/lib/types";
import LogoMark from "./LogoMark";
import { JSX } from "react";
import { Linkedin, Instagram, Youtube, X, Facebook } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";

const COLUMNS: FooterColumn[] = [
  {
    title: "Conference",
    links: [
      { href: "#overview", l: "Overview" },
      { href: "#agenda", l: "Schedule" },
      { href: "#companies", l: "Companies" },
      { href: "#why", l: "Why Attend" },
      { href: REGISTER_URL, l: "Register", ext: true },
    ],
  },
  {
    title: "Arihant Capital",
    links: [
      { href: "https://arihantcapital.com", l: "Website", ext: true },
      { href: "#", l: "Research" },
      { href: "#", l: "Wealth Management" },
      { href: "#", l: "Investment Banking" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "tel:02267114871", l: "022-67114871" },
      { href: "tel:+919920869996", l: "+91-9920869996" },
      {
        href: "mailto:contactus@arihantcapital.com",
        l: "contactus@arihantcapital.com",
      },
    ],
  },
];
const SOCIALS: { icon: LucideIcon; href: string }[] = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/arihant-capital-markets-ltd/",
  },
  { icon: X, href: "https://x.com/arihantplus" },
  { icon: Youtube, href: "https://www.youtube.com/@arihantcapital" },
  { icon: Instagram, href: "https://www.instagram.com/arihant_plus" },
  { icon: Facebook, href: "https://www.facebook.com/arihantcapitalplus" },
];
export default function Footer(): JSX.Element {
  return (
    <footer
      style={{
        background: "#080f0a",
        borderTop: "1px solid rgba(52,179,80,.1)",
        padding: "clamp(40px,5vw,64px) clamp(24px,5vw,80px) 24px",
      }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "clamp(24px,4vw,60px)",
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              
              <div>
                <Image
                          src="/ACML - Logo - Primary - White - Transaparent.svg"
                          alt="Arihant Capital Logo"
                          width={180}
                          height={60}
                        />
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.3)",
                  }}
                >
                  Bharat Connect Conference
                </div>
              </div>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,.3)",
                fontSize: 12,
                lineHeight: 1.65,
              }}
            >
              SEBI Registered Research Analyst · INH000002764
              <br />
              Andheri (E), Mumbai 400093
            </p>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col: FooterColumn, i: number) => (
            <div key={i}>
              <h4
                style={{
                  color: "rgba(255,255,255,.5)",
                  fontSize: 10,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {col.title}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {col.links.map((link, j: number) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      target={link.ext ? "_blank" : undefined}
                      rel={link.ext ? "noopener noreferrer" : undefined}
                      style={{
                        color: "rgba(255,255,255,.4)",
                        textDecoration: "none",
                        fontSize: 13,
                        transition: "color .2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "var(--g1)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "rgba(255,255,255,.4)")
                      }
                    >
                      {link.l}
                    </a>
                  </li>
                ))}

                {/* Social row */}
                {col.title === "Contact" && (
                  <li>
                    <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
                      {SOCIALS.map((s, i) => {
                        const Icon = s.icon;

                        return (
                          <a
                            key={i}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "rgba(255,255,255,.4)",
                              transition: "color .2s, transform .2s",
                              display: "flex",
                              alignItems: "center",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "var(--g1)";
                              e.currentTarget.style.transform =
                                "translateY(-2px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color =
                                "rgba(255,255,255,.4)";
                              e.currentTarget.style.transform = "none";
                            }}
                          >
                            <Icon size={18} strokeWidth={1.8} />
                          </a>
                        );
                      })}
                    </div>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.06)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <p style={{ color: "rgba(255,255,255,.2)", fontSize: 12 }}>
            © 2026 Arihant Capital Markets Ltd. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,.2)", fontSize: 12 }}>
            Bharat Connect Conference · Rising Stars 2026 · Virtual · 06, 09–11
            March 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
