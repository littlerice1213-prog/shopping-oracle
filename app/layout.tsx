import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "瞎拚占卜神諭｜Shopping Oracle",
  description:
    "有些商品，不是買不起，而是還不到時候。請依照第一直覺，讓瞎拚占卜神諭給你一個答案。",

  openGraph: {
    title: "瞎拚占卜神諭｜Shopping Oracle",
    description:
      "有些商品，不是買不起，而是還不到時候。請依照第一直覺，讓瞎拚占卜神諭給你一個答案。",
    url: "https://shopping-oracle.vercel.app",
    siteName: "Shopping Oracle",
    locale: "zh_TW",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "瞎拚占卜神諭",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "瞎拚占卜神諭｜Shopping Oracle",
    description:
      "有些商品，不是買不起，而是還不到時候。",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}