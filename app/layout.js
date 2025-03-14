import { Modak, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';
import { Analytics } from "@vercel/analytics/react"

const manrope = Manrope({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-manrope",
});

const modak = Modak({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-modak",
});

export const metadata = {
  title: "Sticko Icons",
  description: "A minimalist collection of human-like matchstick figures that capture emotion and movement with just a few lines.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
    
      <body
        className={`${manrope.variable} ${modak.variable} antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
      <Analytics />
    </html>
  );
}
