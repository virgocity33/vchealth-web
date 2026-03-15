import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";

/**
 * WEBSITE SETTINGS
 * 
 * Replace 'https://YOUR_NEW_DOMAIN.com' with your actual domain name 
 * from Namecheap (e.g., https://vchealth.com).
 */
export const metadata: Metadata = {
  title: 'VC Health | Premium Wellness & Vitality Supplements',
  description: 'Pure, high-quality supplements curated for peak wellness methods. Reclaim your vitality.',
  metadataBase: new URL('https://YOUR_NEW_DOMAIN.com'), 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-x-hidden">
        <FirebaseClientProvider>
          <FirebaseErrorListener />
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
