import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Checkers Coach",
  description:
    "AI-powered checkers training platform with post-game analysis, replay, best-move comparison, skill scores, training missions, and Pro upgrade mock.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
