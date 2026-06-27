import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Unriel Trade | Premium Handcrafted Tables & Doors",
  description:
    "Discover our exquisite collection of handcrafted tables and doors. Each piece is meticulously designed to bring elegance and warmth to your home.",
  keywords: [
    "furniture",
    "tables",
    "doors",
    "handcrafted",
    "premium",
    "oak",
    "dining table",
    "interior doors",
  ],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Unriel Trade | Premium Tables & Doors",
    description: "Handcrafted tables and doors for the modern home. Quality that lasts generations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
