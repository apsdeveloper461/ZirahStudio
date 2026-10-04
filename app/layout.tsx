import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bebas_Neue, Rajdhani } from "next/font/google";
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
import {
  BRAND_META_DESCRIPTION,
  BRAND_NAME,
} from "./lib/brand";
import { META_PIXEL_IDS } from "./lib/meta-pixel";
import VisitTracker from "./components/VisitTracker";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400"],
});

const rajdhani = Rajdhani({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const icons: Metadata["icons"] = {
  icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  shortcut: "/favicon.svg",
};

const googleVerification = {
  google: "gGdujc8ceEhKoD-3ZSTxs0hqH1kvQKzBeBg4Y0iQw8A",
} as const;

export const metadata: Metadata = {
  title: {
    default: `${BRAND_NAME} | Activewear & Lifestyle Clothing`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: BRAND_META_DESCRIPTION,
  applicationName: BRAND_NAME,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} | Activewear & Lifestyle Clothing`,
    description: BRAND_META_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} | Activewear & Lifestyle Clothing`,
    description: BRAND_META_DESCRIPTION,
  },
  icons,
  verification: googleVerification,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${rajdhani.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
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
      <body className="flex min-h-full flex-col bg-white text-zirah-black font-secondary antialiased">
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
