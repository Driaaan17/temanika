import type { Metadata } from "next";
import { Sora, Lora } from "next/font/google";
import "./globals.css";
import { LayoutContent } from "@/components/layout/LayoutContent";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Temanika",
  description: "Teman untuk setiap momen hidupmu",
};

import { AppProvider } from "@/context/AppContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sora.variable} ${lora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="h-full bg-bg text-text selection:bg-accent/30 overflow-hidden" suppressHydrationWarning>
        <AppProvider>
          <LayoutContent>{children}</LayoutContent>
        </AppProvider>
      </body>
    </html>
  );
}
