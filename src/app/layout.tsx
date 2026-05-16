import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://goncrobiome-labo.vercel.app"),
  title: {
    default: "Microbiome Labo｜腸活で人生が変わる",
    template: "%s｜Microbiome Labo",
  },
  description:
    "1分でできる腸活診断チェック。あなたの腸内環境タイプを診断して、腸活を始めよう。腸ー脳・腸ー皮膚・腸ー肝臓など最新の腸活情報も満載。",
  keywords: ["腸活", "腸内環境", "マイクロバイオーム", "腸活診断", "腸内細菌"],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "Microbiome Labo",
    title: "Microbiome Labo｜腸活で人生が変わる",
    description:
      "1分でできる腸活診断チェック。あなたの腸内環境タイプを診断して、腸活を始めよう。",
    images: [{ url: "/images/logo/logo.png", width: 400, height: 500 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Microbiome Labo｜腸活で人生が変わる",
    description:
      "1分でできる腸活診断チェック。あなたの腸内環境タイプを診断して、腸活を始めよう。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.className} h-full`}>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        {children}
      </body>
    </html>
  );
}
