import "./globals.css";
import type { Metadata } from "next";
import { siteProfile } from "@/site/config/profile";

export const metadata: Metadata = {
  title: siteProfile.name,
  description: siteProfile.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
