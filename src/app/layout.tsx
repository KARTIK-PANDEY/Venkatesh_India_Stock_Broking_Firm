import type { Metadata } from "next";
import { Inter, Outfit, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import CompanyIntro from "@/components/layout/CompanyIntro";
import MarketTicker from "@/components/layout/MarketTicker";
import Footer from "@/components/layout/Footer";
import VoiceReader from "@/components/ui/VoiceReader";
import SebiInvestorAwarenessPopup from "@/components/ui/SebiInvestorAwarenessPopup";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Shri Venkatesh Stock Broker Services India Pvt. Ltd. | SEBI Registered Broker Raipur",
  description: "Experience premium financial services with cutting-edge technology. SEBI-registered stock broker in Raipur, Chhattisgarh since 2010.",
  openGraph: {
    title: "Shri Venkatesh Stock Broker Services India Pvt. Ltd. | SEBI Registered Broker Raipur",
    description: "Experience premium financial services with cutting-edge technology.",
    url: "https://venkateshindia.com",
    siteName: "Venkatesh India",
    locale: "en_IN",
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
      <body
        className={`${inter.variable} ${outfit.variable} ${notoSansDevanagari.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col selection:bg-primary/30 selection:text-primary`}
      >
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-primary text-primary-foreground px-6 py-3 rounded-md text-sm font-bold shadow-2xl focus:ring-4 focus:ring-accent focus:outline-none"
        >
          Skip to Main Content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <AnnouncementBar />
            <Header />
            <CompanyIntro />
            <MarketTicker />
            <main id="main-content" tabIndex={-1} className="flex-1 w-full">
              {children}
            </main>
            <Footer />
            <VoiceReader />
            <SebiInvestorAwarenessPopup />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
