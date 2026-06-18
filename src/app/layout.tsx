import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

const SITE = "https://little-shop-of-hip-hop.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title:
    "Little Shop of Hip-Hop · Streetwear in the heart of South Orange, NJ",
  description:
    "A hip-hop shop in the heart of South Orange. Men's and women's streetwear hand-picked by Ron Boogie Brown, open late on South Orange Avenue. Walk in, cards welcome.",
  keywords: [
    "streetwear South Orange NJ",
    "hip hop clothing South Orange",
    "Little Shop of Hip-Hop",
    "Black owned streetwear 07079",
    "South Orange Avenue clothing store",
    "Ron Boogie Brown",
  ],
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "Little Shop of Hip-Hop · South Orange, NJ",
    description:
      "Men's and women's streetwear, hand-picked in the heart of South Orange. Walk in off the Avenue. Cards welcome.",
    url: SITE,
    siteName: "Little Shop of Hip-Hop",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Little Shop of Hip-Hop, streetwear in South Orange NJ",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Shop of Hip-Hop · South Orange, NJ",
    description: "Streetwear hand-picked in the heart of South Orange. Walk in.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@400,500,600,700&f[]=author@400,500,600&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap"
        />
        <style>{`
          :root {
            --font-display: "Clash Grotesk";
            --font-body: "Author";
            --font-mono: "Space Mono";
          }
        `}</style>
      </head>
      <body>
        <Script id="reveal-arm" strategy="beforeInteractive">
          {`(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.visibilityState!=='hidden'){document.documentElement.classList.add('reveal-armed');}}catch(e){}})();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
