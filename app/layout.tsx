import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "wall-calendar",
  description: "A premium editorial wall calendar app built with Next.js, inspired by high-end print design.",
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
