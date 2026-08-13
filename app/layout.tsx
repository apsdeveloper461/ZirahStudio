import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import AnnouncementBar from "./components/AnnouncementBar";
import MobileBottomNav from "./components/MobileBottomNav";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "FemaleBazaar | Intimate Wear for Everyday Confidence",
    template: "%s | FemaleBazaar",
  },
  description:
    "Discover bras, panties, and soft sets designed for comfort, fit, and confidence.",
  icons: {
    icon: "/female_bazaar_favicon.png",
    apple: "/female_bazaar_favicon.png",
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
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-fb-ink">
        <AnnouncementBar />
        <SiteHeader />
        <div className="flex flex-1 flex-col pb-20 lg:pb-0">
          {children}
          <SiteFooter />
        </div>
        <MobileBottomNav />
        <Analytics />
      </body>
    </html>
  );
}
