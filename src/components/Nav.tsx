"use client";

import { NAV_LINKS, REGISTER_URL } from "@/lib/data";
import { useScrolled } from "@/lib/hooks";
import type { NavLink } from "@/lib/types";
import LogoMark from "./LogoMark";
import { JSX } from "react";
import Image from "next/image";

export default function Nav(): JSX.Element {
  const scrolled = useScrolled();

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        height: "clamp(56px,5vw,72px)",
        padding: "0 clamp(20px,4vw,64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(255,255,255,.97)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,.08)" : "none",
        transition: "box-shadow .3s",
        animation: "navSlideDown .6s cubic-bezier(.22,1,.36,1) both",
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
        }}
      >
        <Image
          src="/ACML - Logo - Primary - White Bg.svg"
          alt="Arihant Capital Logo"
          width={180}
          height={60}
        />
      </a>

      {/* Links */}
      <ul
        style={{
          display: "flex",
          gap: "clamp(14px,2vw,32px)",
          listStyle: "none",
        }}
      >
        {NAV_LINKS.map((link: NavLink) => (
          <li key={link.href}>
            <a
              href={link.href}
              style={{
                color: "var(--text2)",
                textDecoration: "none",
                fontSize: "clamp(11px,.9vw,14px)",
                fontWeight: 500,
                letterSpacing: ".3px",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--g)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text2)")
              }
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={REGISTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: "var(--o)",
          color: "var(--white)",
          padding: "9px 20px",
          borderRadius: "var(--r)",
          fontFamily: "var(--font-display)",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: ".8px",
          textTransform: "uppercase",
          textDecoration: "none",
          boxShadow: "0 4px 14px rgba(246,146,0,.3)",
          transition: "background .2s,transform .15s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--o1)";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "var(--o)";
          e.currentTarget.style.transform = "none";
        }}
      >
        Register Now
      </a>
    </nav>
  );
}
