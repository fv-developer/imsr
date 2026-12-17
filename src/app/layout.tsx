import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import FloatingSupport from "@/components/ui/FloatingSupport";
import { cn } from "@/lib/utils";

const kanit = Kanit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IMSR – Institute of Management Studies and Research | Future Varsity",
  description: "Join IMSR for world-class Sports Management, Sciences, and Business programs. Admissions open for 2025.",
  icons: {
    icon: "/images/IMSR-favicon.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn("antialiased", kanit.variable)}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Kanit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body className="flex flex-col bg-white text-zinc-900 font-sans">
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>

        {/* FLOATING WHATSAPP & SUPPORT CHAT WIDGET */}
        <FloatingSupport />
      </body>
    </html>
  );
}
