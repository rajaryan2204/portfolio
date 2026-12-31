import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./studio.css";
import { profile } from "@/data/profile";
import { StudioProvider } from "./components/StudioContext";

const SITE_URL = "https://rajaryancodes.me";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.displayName} — Creative Engineer & AI Systems`,
  description: `Portfolio of ${profile.displayName} (SLIET Longowal). Native macOS apps, interactive 3D WebGL experiences, computer vision pipelines, voice AI, and full-stack software.`,
  keywords: [
    profile.displayName,
    "Raj Aryan",
    "SLIET",
    "SLIET Longowal",
    "Software Developer",
    "AI Developer",
    "Computer Vision",
    "PixelRush", "SwiftUI", "SLIET Hostel Hub", "RajJarvis",
    "VisionX",
    "SyncBridge",
    "SLIET Voice",
    "InterviewX AI",
    "TechFest 3D",
    "ArogyaDesk",
    "Portfolio",
  ],
  authors: [{ name: profile.displayName, url: SITE_URL }],
  creator: profile.displayName,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${profile.displayName} — Creative Engineer & AI Systems`,
    description: `Engineering Student at SLIET Longowal & Software Builder crafting 3D WebGL experiences, computer vision pipelines, and intelligent systems.`,
    url: SITE_URL,
    siteName: `${profile.displayName} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.displayName} — Creative Engineer & AI Systems`,
    description: `Personal portfolio of ${profile.displayName} (SLIET Longowal).`,
    creator: profile.displayName,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="portfolio dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('dark',localStorage.getItem('raj-theme')!=='light');}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased min-h-dvh font-sans selection:bg-accent/25 selection:text-foreground">
        <StudioProvider>{children}</StudioProvider>
      </body>
    </html>
  );
}
