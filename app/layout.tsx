import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Flower Invitation",
  description: "An interactive flower and butterfly invitation",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
