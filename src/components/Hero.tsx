"use client";

import { HERO_CARD_ITEMS, REGISTER_URL } from "@/lib/data";
import type { HeroCardItem } from "@/lib/types";
import Image from "next/image";
import { JSX } from "react";

export default function Hero(): JSX.Element {
  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        background: `
          linear-gradient(to right,rgba(8,40,16,.88) 0%,rgba(15,60,25,.65) 40%,rgba(20,70,30,.2) 100%),
          url('/gateway.jpeg')
        `,
        backgroundSize: "cover",
        backgroundPosition: "right center",
      }}
    >
      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center,transparent 30%,rgba(5,15,8,.85) 100%),linear-gradient(to bottom,rgba(5,15,8,.5) 0%,transparent 30%,transparent 60%,rgba(5,15,8,.9) 100%)",
        }}
      />
      {/* Grid texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.04,
          backgroundImage:
            "linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40%",
          zIndex: 1,
          background: "linear-gradient(to top,var(--dark) 0%,transparent 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding:
            "clamp(80px,8vw,120px) clamp(24px,5vw,100px) clamp(60px,7vw,100px)",
          maxWidth: 1400,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: "clamp(32px,4vw,80px)",
          alignItems: "end",
        }}
      >
        {/* Left content */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                background: "rgba(246,146,0,.15)",
                border: "1px solid rgba(246,146,0,.3)",
                color: "var(--o1)",
                fontFamily: "var(--font-display)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                padding: "5px 14px",
                borderRadius: 20,
                animation: "fadeUp .5s ease .3s both",
              }}
            >
              Rising Stars 2026
            </span>
            <span
              style={{
                background: "rgba(52,179,80,.12)",
                border: "1px solid var(--border2)",
                color: "var(--g1)",
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                padding: "5px 14px",
                borderRadius: 20,
                animation: "fadeUp .5s ease .45s both",
              }}
            >
              Virtual · Zoom Webinar
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(44px,5.5vw,80px)",
              fontWeight: 800,
              lineHeight: 1,
              color: "var(--white)",
              marginBottom: 10,
              animation: "slideInLeft .8s cubic-bezier(.22,1,.36,1) .5s both",
            }}
          >
            Bharat
            <br />
            <span style={{ color: "var(--g)" }}>Connect</span>
            <br />
            <span style={{ color: "rgba(255,255,255,.8)", fontWeight: 400 }}>
              Conference
            </span>
          </h1>

          <p
            style={{
              color: "var(--g1)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(14px,1.2vw,18px)",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
              marginBottom: 12,
              animation: "slideInLeft .7s cubic-bezier(.22,1,.36,1) .7s both",
            }}
          >
            Enhanced Access. Sharper Insights.
          </p>
          <p
            style={{
              color: "rgba(255,255,255,.7)",
              fontSize: "clamp(13px,1vw,16px)",
              lineHeight: 1.65,
              maxWidth: 520,
              marginBottom: 32,
              animation: "fadeUp .7s ease .85s both",
            }}
          >
            78+ emerging companies. 4 days. Direct access to management teams
            across India&apos;s most dynamic growth sectors — all from one
            virtual platform.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              animation: "fadeUp .6s ease 1s both",
            }}
          >
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--o)",
                color: "var(--white)",
                padding: "14px 28px",
                borderRadius: "var(--r)",
                fontFamily: "var(--font-display)",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: ".8px",
                textTransform: "uppercase",
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(246,146,0,.3)",
                transition: "transform .2s,box-shadow .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(246,146,0,.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(246,146,0,.3)";
              }}
            >
              Register Now →
            </a>
            <a
              href="#agenda"
              style={{
                border: "1px solid rgba(255,255,255,.25)",
                color: "rgba(255,255,255,.8)",
                padding: "14px 28px",
                borderRadius: "var(--r)",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                transition: "border-color .2s,color .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,.5)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,.25)";
                e.currentTarget.style.color = "rgba(255,255,255,.8)";
              }}
            >
              View Schedule
            </a>
          </div>
        </div>

        {/* Info card */}
        <div
          style={
            HERO_CARD_ITEMS.length > 0
              ? {
                  background: "rgba(13,35,18,.85)",
                  border: "1px solid rgba(52,179,80,.25)",
                  borderRadius: 12,
                  padding: 28,
                  backdropFilter: "blur(20px)",
                  animation:
                    "slideInRight .8s cubic-bezier(.22,1,.36,1) .6s both,floatGlow 4s ease-in-out 2s infinite",
                }
              : {}
          }
        >
          {HERO_CARD_ITEMS.length > 0 ? (
            <>
              {HERO_CARD_ITEMS.map((item: HeroCardItem, i: number) => (
                <div
                  key={item.label}
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,.06)",
                    paddingBottom: 16,
                    marginBottom: 16,
                    animation: `fadeUp .5s ease ${0.8 + i * 0.15}s both`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      marginBottom: 4,
                    }}
                  >
                    {item.label}
                  </div>

                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "var(--white)",
                    }}
                  >
                    <span style={{ color: "var(--g1)" }}>{item.hi}</span>
                    {item.rest}

                    <small
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "rgba(255,255,255,.4)",
                        fontWeight: 400,
                        marginTop: 2,
                      }}
                    >
                      {item.sub}
                    </small>
                  </div>
                </div>
              ))}

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-register"
              >
                Secure Your Access →
              </a>
            </>
          ) : (
            <div
            
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    textAlign: "center",
  }}
>
  <div
    style={{
      maxWidth: 400,
      padding: "30px 24px",
      border: "5px solid #2e7d32",
      borderRadius: "8px",
      background: "#f6fff6",
      color: "#1b5e20",
      fontSize: 18,
      fontWeight: 500,
      lineHeight: 1.6,
    }}
  >
    <h2 style={{ marginBottom: 10 }}>Thank you for participating</h2>
    <p>
      
Thank you for participating in 6th edition of our Bharat Connect Conference.
    </p>
  </div>

  <a
    href="/upcoming-sessions"
    style={{
      background: "#2e7d32",
      color: "#fff",
      padding: "12px 26px",
      borderRadius: "8px",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".6px",
      textTransform: "uppercase",
      textDecoration: "none",
      boxShadow: "0 6px 18px rgba(46,125,50,.35)",
      transition: "transform .2s ease, box-shadow .2s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-3px)";
      e.currentTarget.style.boxShadow = "0 10px 26px rgba(46,125,50,.45)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.boxShadow = "0 6px 18px rgba(46,125,50,.35)";
    }}
  >
    View Upcoming Sessions →
  </a>
</div>
          )}
        </div>
      </div>
    </section>
  );
}
