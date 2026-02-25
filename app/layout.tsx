import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuzzTax - AI-Powered R&D Tax Credits Made Simple",
  description:
    "BuzzTax helps small businesses claim R&D tax credits effortlessly. Our AI fills out your forms, tracks qualifying activities, and saves you hours of paperwork.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
