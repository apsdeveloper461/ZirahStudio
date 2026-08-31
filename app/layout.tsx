import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import CouponAlert from "./components/CouponAlert";
import CouponBanner from "./components/CouponBanner";
import MobileBottomNav from "./components/MobileBottomNav";
import MetaPixel from "./components/MetaPixel";
import RouteLoader from "./components/RouteLoader";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { ShopProvider } from "./lib/ShopProvider";
import { getApiUrl } from "./lib/api-url";
import { META_PIXEL_IDS } from "./lib/meta-pixel";
import VisitTracker from "./components/VisitTracker";
import "./globals.css";

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const API_URL = getApiUrl();

const icons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
    { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/femalebazaar-favicon.png", sizes: "512x512", type: "image/png" },
  ],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  shortcut: "/favicon.ico",
};

const googleVerification = {
  google: "gGdujc8ceEhKoD-3ZSTxs0hqH1kvQKzBeBg4Y0iQw8A",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${API_URL}/api/settings/public`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Could not load settings");
    const body = (await res.json()) as {
      item?: { siteName?: string; metaTitle?: string; metaDesc?: string };
    };
    const item = body.item || {};
    return {
      title: {
        default: item.metaTitle || "FemaleBazaar | Intimate Wear for Everyday Confidence",
        template: `%s | ${item.siteName || "FemaleBazaar"}`,
      },
      description:
        item.metaDesc ||
        "Discover bras, panties, and soft sets designed for comfort, fit, and confidence.",
      icons,
      verification: googleVerification,
    };
  } catch {
    return {
      title: {
        default: "FemaleBazaar | Intimate Wear for Everyday Confidence",
        template: "%s | FemaleBazaar",
      },
      description:
        "Discover bras, panties, and soft sets designed for comfort, fit, and confidence.",
      icons,
      verification: googleVerification,
    };
  }
}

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
        <script
          dangerouslySetInnerHTML={{
            __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
${META_PIXEL_IDS.map((id) => `fbq('init', '${id}');`).join("\n")}
fbq('track', 'PageView');
            `.trim(),
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: META_PIXEL_IDS.map(
              (id) =>
                `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1" alt="" />`,
            ).join(""),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-fb-ink">
        <ShopProvider>
          <Suspense fallback={null}>
            <RouteLoader />
            <MetaPixel />
          </Suspense>
          <VisitTracker />
          <AnnouncementBar />
          <CouponBanner />
          <CouponAlert />
          <SiteHeader />
          <div className="flex flex-1 flex-col pb-20 lg:pb-0">
            {children}
            <SiteFooter />
          </div>
          <MobileBottomNav />
          <WhatsAppFloat />
        </ShopProvider>
        <Analytics />
      </body>
    </html>
  );
}
