import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://checkers-coach-nu.vercel.app"),
  title: "Checkers Coach",
  description:
    "AI-powered checkers training platform with post-game analysis, replay, best-move comparison, skill scores, training missions, custom board skins, and Pro upgrade mock.",
  openGraph: {
    title: "Checkers Coach",
    description:
      "AI-powered checkers training platform with post-game analysis, replay, best-move comparison, skill scores, training missions, custom board skins, and Pro upgrade mock.",
    url: "https://checkers-coach-nu.vercel.app",
    siteName: "Checkers Coach",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Checkers Coach",
    description:
      "AI-powered checkers training platform with post-game analysis, replay, best-move comparison, skill scores, training missions, custom board skins, and Pro upgrade mock.",
  },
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
