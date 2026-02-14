import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "내 인생 영화 포스터 | 당신의 인생을 영화로",
  description:
    "당신의 인생이 영화가 된다면? AI가 만들어주는 나만의 인생 영화 포스터. 이름, 키워드, 장르만 입력하면 시네마틱한 영화 포스터가 완성됩니다.",
  keywords: "인생영화, 영화포스터, AI, 바이럴, 성격테스트, 영화, MBTI, 인생영화포스터",
  openGraph: {
    title: "내 인생 영화 포스터",
    description: "당신의 인생이 영화가 된다면? AI가 만들어주는 나만의 영화 포스터",
    type: "website",
    locale: "ko_KR",
    siteName: "내 인생 영화 포스터",
  },
  twitter: {
    card: "summary_large_image",
    title: "내 인생 영화 포스터",
    description: "당신의 인생이 영화가 된다면? AI가 만들어주는 나만의 영화 포스터",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased film-grain`}
      >
        {children}
      </body>
    </html>
  );
}
