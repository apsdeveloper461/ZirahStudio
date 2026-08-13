import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import AnnouncementBar from "./components/AnnouncementBar";
import MobileBottomNav from "./components/MobileBottomNav";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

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
    <html lang="en" className={`${body.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-fb-ink">
        <AnnouncementBar />
        <SiteHeader />
        <div className="flex flex-1 flex-col pb-20 lg:pb-0">
          {children}
          <SiteFooter />
        </div>
        <MobileBottomNav />
      </body>
    </html>
  );
}
