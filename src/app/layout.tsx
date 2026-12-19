import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SciFiBackdrop } from "@/components/layout/SciFiBackdrop";
import { GameProvider } from "@/components/game/GameContext";
import { HudOverlay } from "@/components/game/HudOverlay";
import { DomPlatformerGame } from "@/components/game/DomPlatformerGame";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Hizkia Jevon Chandra | Project Manager & Systems Architect",
  description:
    "Interactive portfolio of Hizkia Jevon Chandra — Project Manager, System Analyst, and Business Analyst transforming manual workflows into centralized enterprise platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(
          "relative min-h-screen bg-transparent font-sans antialiased text-foreground selection:bg-cyan-500/25",
          inter.variable
        )}
      >
        <GameProvider>
          <SciFiBackdrop />
          <Navbar />
          <main className="flex-grow pt-16">{children}</main>
          <Footer />
          <DomPlatformerGame />
          <HudOverlay />
        </GameProvider>
      </body>
    </html>
  );
}
