"use client";

import { JSX, ReactNode } from "react";
import { useScrollReveal } from "@/lib/hooks";
import type { RevealDirection } from "@/lib/types";

interface RevealProps {
  children: ReactNode;
  className?: string;
  dir?: RevealDirection;
}

export default function Reveal({
  children,
  className = "",
  dir = "up",
}: RevealProps): JSX.Element {
  const [ref, vis] = useScrollReveal();
  const cls =
    dir === "left"  ? "reveal-left"  :
    dir === "right" ? "reveal-right" :
    "reveal";

  return (
    <div
      ref={ref}
      className={`${cls}${vis ? " is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
