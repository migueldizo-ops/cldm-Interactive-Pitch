import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chain Lightning — Book Your Design Show",
  description:
    "You didn't open a dojo to sit behind a laptop. We build your website, brand, and content in a single live Design Show.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-black">{children}</body>
    </html>
  );
}
