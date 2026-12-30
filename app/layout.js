import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollRestoration from "@/components/ScrollRestoration";
import MobileGate from "@/components/MobileGate";
import JsonLd from "@/components/seo/JsonLd";
import { CORE_KEYWORDS, SITE_URL, organizationLd, websiteLd } from "@/lib/seo";

const interTight = Inter_Tight({
  variable: "--font-tsk",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-lilasons-display",
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  display: "swap",
});

const DEFAULT_TITLE = "Lilasons RR Realty | Builders in Chhatrapati Sambhaji Nagar, Aurangabad";
const DEFAULT_DESCRIPTION =
  "Trusted builders in Chhatrapati Sambhaji Nagar (Aurangabad), Lilasons Group legacy since 1971. RERA flats, row houses, NA plots & offices on Paithan Road & Jalna Road.";

export const viewport = {
  themeColor: "#0a0a0a",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Lilasons RR Realty",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: CORE_KEYWORDS,
  applicationName: "Lilasons RR Realty Developers",
  authors: [{ name: "Lilasons RR Realty Developers", url: SITE_URL }],
  creator: "Lilasons RR Realty Developers",
  publisher: "Lilasons RR Realty Developers",
  category: "Real Estate",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Chhatrapati Sambhaji Nagar (Aurangabad)",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Lilasons RR Realty Developers",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Lilasons RR Realty Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-share.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${interTight.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <SmoothScroll>
          <ScrollRestoration />
          <MobileGate>{children}</MobileGate>
        </SmoothScroll>
      </body>
    </html>
  );
}
