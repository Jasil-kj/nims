import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { EVENT_CONFIG } from "@/config/event";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F0E6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${EVENT_CONFIG.batch} — ${EVENT_CONFIG.title}`,
  description: `An exclusive private invitation to the ${EVENT_CONFIG.eventName} in ${EVENT_CONFIG.location} on ${EVENT_CONFIG.date}.`,
  openGraph: {
    title: `${EVENT_CONFIG.batch} — ${EVENT_CONFIG.title}`,
    description: `${EVENT_CONFIG.hero.quoteLine1} ${EVENT_CONFIG.hero.quoteLine2} Join us on ${EVENT_CONFIG.date} at ${EVENT_CONFIG.venue}, ${EVENT_CONFIG.location}.`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: EVENT_CONFIG.media.posterPath,
        width: 1920,
        height: 1080,
        alt: `${EVENT_CONFIG.batch} ${EVENT_CONFIG.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_CONFIG.batch} — ${EVENT_CONFIG.title}`,
    description: `${EVENT_CONFIG.date} · ${EVENT_CONFIG.time} · ${EVENT_CONFIG.venue}`,
    images: [EVENT_CONFIG.media.posterPath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F5F0E6] text-[#201F1B] font-sans selection:bg-[#C5AD83]/40 selection:text-[#201F1B] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
