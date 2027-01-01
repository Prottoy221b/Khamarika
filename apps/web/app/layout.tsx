
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KHAMARIKA | Smart Agriculture Platform",
  description:
    "বাংলাদেশের কৃষক, খামারি, কৃষিবিদ ও ক্রেতা-বিক্রেতাদের জন্য একটি সমন্বিত AgriTech platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
