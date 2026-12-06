import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReadMeCraft — GitHub Profile README Generator",
  description:
    "Build a beautiful GitHub profile README in minutes: add your skills, socials and stats cards, preview it live, then copy or download the markdown. Free, no sign-up, 100% client-side.",
  keywords: [
    "github profile readme generator",
    "readme generator",
    "github readme",
    "profile readme maker",
    "github stats cards",
    "developer portfolio",
  ],
  openGraph: {
    title: "ReadMeCraft — GitHub Profile README Generator",
    description:
      "A profile README that gets you noticed. Pick skills, socials and stats cards, preview live, copy the markdown. Free, no sign-up.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
