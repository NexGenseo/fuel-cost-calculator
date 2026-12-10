import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ALLOW_INDEXING, SITE_CONFIG } from "@/lib/seo/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.siteName} — Gas Cost, Budget & Fuel Consumption`,
  description:
    "Free fuel consumption calculator for L/100km, km/L, and MPG. Estimate trip costs, full-tank range, CO2 emissions, and compare vehicles in your browser.",
  robots: {
    index: ALLOW_INDEXING,
    follow: ALLOW_INDEXING,
  },
  icons: {
    icon: [
      { url: "/images/favicon.webp", type: "image/webp", sizes: "64x64" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // No non-essential cookies, analytics, or ads are active on this site.
  // If enabled later, gate non-essential scripts behind NEXT_PUBLIC_ENABLE_ANALYTICS
  // and render an equal-weight Accept/Reject consent banner before loading them.
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${archivo.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
