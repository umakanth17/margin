import type { Metadata } from "next";
import "./globals.css";
import { MarginProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Margin — Dropshipping Profit Tracker & Analytics",
  description:
    "Know Your Real Dropshipping Profit. Track every cost, calculate product profitability, monitor ROAS, and manage orders and expenses in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">
        <MarginProvider>{children}</MarginProvider>
      </body>
    </html>
  );
}
