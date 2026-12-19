import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./studio.css";
import { profile } from "@/data/profile";
import { StudioProvider } from "./components/StudioContext";

const SITE_URL = "https://rajaryandev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.displayName} — Creative Engineer & AI Systems`,
  description: `Portfolio of ${profile.displayName} (SLIET Longowal). Crafting interactive 3D WebGL experiences, computer vision pipelines, voice AI, and full-stack software.`,
  keywords: [
    profile.displayName,
    "Raj Aryan",
    "SLIET",
    "SLIET Longowal",
    "Software Developer",
    "AI Developer",
    "Computer Vision",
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
  themeColor: "#f7f6f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="portfolio" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('dark',localStorage.getItem('raj-theme')==='dark');}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased min-h-dvh font-sans selection:bg-accent/25 selection:text-foreground">
        <StudioProvider>{children}</StudioProvider>
      </body>
    </html>
  );
}
