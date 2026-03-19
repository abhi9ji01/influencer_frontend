import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Localfluence — Run campaigns end-to-end",
  description: "Connect local businesses with micro-influencers. Campaign builder, chat, escrow payments.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
