import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollRestoration from "@/components/ScrollRestoration";
import MobileGate from "@/components/MobileGate";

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

export const metadata = {
  metadataBase: new URL("https://www.lilasonsrrrealty.com"),
  title: {
    default:
      "Lilasons RR Realty Developers | Homes & Flats in Chhatrapati Sambhaji Nagar",
    template: "%s | Lilasons RR Realty Developers",
  },
  description:
    "Lilasons RR Realty Developers — Excellency Redefined. Building a Better Tomorrow. Residential & commercial projects in Chhatrapati Sambhaji Nagar, Maharashtra.",
  applicationName: "Lilasons RR Realty Developers",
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
    url: "https://www.lilasonsrrrealty.com",
    siteName: "Lilasons RR Realty Developers",
    title:
      "Lilasons RR Realty Developers | Homes & Flats in Chhatrapati Sambhaji Nagar",
    description:
      "Excellency Redefined. Building a Better Tomorrow — residential & commercial projects in Chhatrapati Sambhaji Nagar.",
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
    title:
      "Lilasons RR Realty Developers | Homes & Flats in Chhatrapati Sambhaji Nagar",
    description:
      "Excellency Redefined. Building a Better Tomorrow — residential & commercial projects in Chhatrapati Sambhaji Nagar.",
    images: ["/og-share.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <SmoothScroll>
          <ScrollRestoration />
          <MobileGate>{children}</MobileGate>
        </SmoothScroll>
      </body>
    </html>
  );
}
