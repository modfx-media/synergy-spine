import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import LeadTracker from "@/components/analytics/LeadTracker";
import BookingProvider from "@/components/booking/BookingProvider";
import BottomBookBar from "@/components/BottomBookBar";
import { rootMetadata } from "@/lib/site-metadata";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning>
        <BookingProvider>
          <LeadTracker />
          {children}
          <BottomBookBar />
        </BookingProvider>
      </body>
      {/* Google tag (gtag.js) */}
      <Script
        id="ga4-src"
        src="https://www.googletagmanager.com/gtag/js?id=G-QPZT8FNXYE"
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', 'G-QPZT8FNXYE');
        `}
      </Script>
      {/* Microsoft Clarity */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yj6pbasssm");
        `}
      </Script>
      <Script id="knock-knock-config" strategy="afterInteractive">
        {`window.company_id = '6a44c93ffb43c2761ccbc33c';`}
      </Script>
      <Script
        id="knock-knock-widget"
        src="https://api.knock-knockapp.com/widget/widget.js"
        strategy="lazyOnload"
      />
      <Script
        id="google-swg-publisher"
        src="https://news.google.com/swg/js/v1/publisher.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
