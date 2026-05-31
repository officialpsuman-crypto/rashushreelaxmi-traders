import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rashu Shreelaxmi Traders",
  description: "Household Essentials & Baby Care Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}