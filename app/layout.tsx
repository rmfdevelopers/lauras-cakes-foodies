import { Playfair_Display, Outfit } from 'next/font/google';
import "./globals.css";

const heading = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['400', '700', '900']
});

const body = Outfit({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['300', '400', '500', '700']
});

export const metadata = {
  title: "Lauras Cakes Foodies | Bespoke Luxury Bakery Warri",
  description: "Warri's premier luxury bakery specializing in bespoke wedding cakes and gourmet treats.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}