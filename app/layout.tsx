import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://prontodo.com"),
  title: "PronTodo - Get Rewarded",
  description: "A productivity todo app that rewards you with your favorite content.",
  applicationName: "PronTodo",
  authors: [{ name: "PronTodo Team" }],
  keywords: ["todo", "productivity", "reward", "pronhub", "task manager"],
  openGraph: {
    title: "PronTodo",
    description: "Complete tasks, get rewards.",
    type: "website",
    siteName: "PronTodo",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PronTodo",
    description: "Complete tasks, get rewards.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PronTodo",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
