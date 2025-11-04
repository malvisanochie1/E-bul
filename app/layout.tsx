import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Footer } from "@/components";
import { config } from "@/constants";
import Navnew from "@/components/home/navigation/navnew";
import Script from "next/script";
// import Navbar from "@/components/home/navigation/navbar";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: config.site_title,
  description: config.site_description,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-blend-darken bg-background text-foreground antialiased max-w-full w-full overflow-x-hidden",
          inter.className
        )}
      >
        <div className="w-full">
          <Navnew />
          {/* <Navbar /> */}
          <div className="overflow-x-hidden no-scrollbar ">{children}</div>
          <div className="px-2 pb-2 sm:pb-4 sm:px-0 overflow-x-hidden">
            <Footer />
          </div>
        </div>

        <Script
            src="//code.jivosite.com/widget/PleX93o2sf"
            strategy="afterInteractive"
        />
      </body>

    </html>
  );
}
