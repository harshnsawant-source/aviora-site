import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono, Rajdhani } from "next/font/google";
import { IntroOverlay } from "@/components/IntroOverlay";
import { CursorFollower } from "@/components/CursorFollower";
import "./globals.css";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "900"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });
const rajdhani = Rajdhani({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "AVIORA — We build what's next",
  description: "Aviora is an AI product studio: SaaS, RAG, automation, web design and upkeep.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${mono.variable} ${rajdhani.variable} antialiased`}>
      <body className="min-h-screen"><IntroOverlay /><CursorFollower />{children}</body>
    </html>
  );
}
