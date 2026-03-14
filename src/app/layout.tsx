import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Roobal Waghmare | Strategic Thinker with CS Background",
  description: "Cyberpunk-inspired portfolio uniting strategy, data, and technology.",
  openGraph: {
    title: "Roobal Waghmare | Strategy + Data + Tech",
    description: "Cyberpunk portfolio showcasing strategy protocols and technical rigor.",
    type: "website",
    url: "https://roobalwaghmare.vercel.app",
  },
  metadataBase: new URL("https://roobalwaghmare.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-base text-textPrimary">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
