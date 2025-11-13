import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Technique Studio",
  description:
    "Discover bite-sized, actionable techniques you can try today to elevate your habits, mindset, and creative practice."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
