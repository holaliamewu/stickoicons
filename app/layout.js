import { Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';

const manrope = Manrope({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "MicroStore",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
    
      <body
        className={`${manrope.variable} antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
