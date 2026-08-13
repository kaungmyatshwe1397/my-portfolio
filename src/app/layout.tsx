import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata ={
  title: "Kaung Myat Shwe | Full Stack Developer",
  description:
    "Full Stack Developer specializing in web development with AI augmentation, spec-driven development and cloud infrastructure",
  keywords: ["developer", "portfolio", "full stack", "react", "next.js", "JavaScript"],
  authors: [{ name: "Kaung Myat Shwe" }],
  verification: {
    google: "lhTHhXs3jz9V9e9X-YSBrveUKu0i9i51kCIy_Ionw5k", 
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Kaung Myat Shwe Portfolio",
    title: "Kaung Myat Shwe | Full Stack Developer",
    description: "Full Stack Developer specializing in AI augmentation and Cloud infrastructure",
  },
};

// Root layout — light mode only, Apple-style
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}

        {/* GoatCounter Analytics Script */}
        <Script
          src="//gc.zgo.at/count.js"
          data-goatcounter="https://kaungmyatshwe1397.goatcounter.com/count"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
