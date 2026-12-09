import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVA SPACE | Simple Ideas, Better Solutions",
  description: "A simple space for ideas that make everyday work better.",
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
