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

const baseAppId = process.env.NEXT_PUBLIC_BASE_APP_ID ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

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
  ...(baseAppId
    ? {
        other: {
          "base:app_id": baseAppId,
        },
      }
    : {}),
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
      <body className={`${dmSans.className} antialiased`}>
        <Providers initialState={initialState}>{children}</Providers>
      </body>
    </html>
  );
}
