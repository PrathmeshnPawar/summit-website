import type { Metadata, Viewport } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Bharat Connect Conference — Rising Stars 2026 | Arihant Capital",
  description:
    "78+ emerging companies. 4 days. Direct access to management teams across India's most dynamic growth sectors.",
    icons:{
      icon: "/favicon.png"
    }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}