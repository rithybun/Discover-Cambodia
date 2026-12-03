import type { Metadata } from "next";
import { Angkor, Google_Sans, Roboto_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { ThemeProvider } from "@/theme/ThemeContext";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin", "khmer"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const angkor = Angkor({
  variable: "--font-angkor",
  subsets: ["khmer", "latin"],
  weight: "400",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Discover Cambodia — CCTIMES",
  description:
    "Explore authentic stories, food & drink, culture & traditions, people, and videos from across Cambodia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${angkor.variable} ${robotoMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--sds-color-background-default-default)] text-[var(--sds-color-text-default-default)] font-sans">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
