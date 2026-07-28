import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "600", "800"],
});

export const metadata: Metadata = {
  title: "Number Quest v2.0",
  description: "A Premium Mobile Mathematics Puzzle Game built with Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${outfit.variable} h-full antialiased`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#070913" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5997251872196670" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-full flex flex-col font-primary overflow-hidden">
        <script dangerouslySetInnerHTML={{__html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/sw.js').catch(function(err) {
                console.log('SW registration error:', err);
              });
            });
          }
          function showError(message) {
            console.error('CLIENT LOG:', message);
          }
          window.onerror = function(message, source, lineno, colno, error) {
            console.error('JS Error:', message, source, lineno);
            return true;
          };
          window.onunhandledrejection = function(event) {
            console.error('Promise Rejection:', event.reason);
          };
        `}} />
        {children}
      </body>
    </html>
  );
}
