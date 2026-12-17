import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

const description =
  "Selim Reza, a backend engineer in Dhaka who also runs the servers. Explore the systems he built, from blood-donor matching to on-premises AI.";

export const metadata: Metadata = {
  title: "Selim Reza: I build the systems a city runs on",
  description,
  openGraph: { title: "Selim Reza: Backend & Infrastructure", description, type: "website" },
  twitter: { card: "summary_large_image", title: "Selim Reza: Backend & Infrastructure", description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
