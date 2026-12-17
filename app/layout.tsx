import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Syne,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { StudioProvider } from "./components/StudioContext";
import CustomCursor from "./components/CustomCursor";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://rajaryan2204.vercel.app";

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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080A" },
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('raj-signal-theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased min-h-dvh font-sans selection:bg-accent/25 selection:text-foreground">
        <StudioProvider>
          <CustomCursor />
          {children}
        </StudioProvider>
      </body>
    </html>
  );
}
