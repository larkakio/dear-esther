import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { headers } from "next/headers";
import { cookieToInitialState } from "wagmi";

import { Providers } from "@/components/providers";
import { config } from "@/lib/wagmi-config";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

/** Public id from Base.dev — fallback if NEXT_PUBLIC_BASE_APP_ID is missing at build (Base URL verification). */
const BASE_APP_ID_FALLBACK = "69d21ed224f9e4259fec45e5";

const baseAppId =
  process.env.NEXT_PUBLIC_BASE_APP_ID?.trim() || BASE_APP_ID_FALLBACK;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://dear-esther.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Neon Drift — Letters in static",
  description:
    "A Dear Esther–inspired walking echo. Swipe the neon field, find memories, reach the beacon. On Base.",
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
  openGraph: {
    title: "Neon Drift",
    description: "Swipe to walk. Memories on a neon grid. Base.",
    images: ["/thumbnail.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const initialState = cookieToInitialState(config, cookie);

  return (
    <html lang="en">
      <head>
        <meta name="base:app_id" content={baseAppId} />
      </head>
      <body className={`${dmSans.className} antialiased`}>
        <Providers initialState={initialState}>{children}</Providers>
      </body>
    </html>
  );
}
