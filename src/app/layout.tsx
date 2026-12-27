import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jalnan = localFont({ src: "./fonts/Jalnan2.woff2", variable: "--font-jalnan", display: "block" });

export const metadata: Metadata = {
  title: "아마스빈 | BUBBLE YOUR DAY",
  description: "2008년부터 이어온 버블티 브랜드 아마스빈. 인기 메뉴와 새로운 소식, 멤버십 혜택을 만나보세요.",
  // 리디자인 확인용이라 검색 노출을 막아 둔 상태. 정식 공개할 때 제거한다.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jalnan.variable} antialiased`}>
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
