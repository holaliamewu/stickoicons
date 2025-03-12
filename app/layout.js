import { Modak, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  weight: "500",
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
  description: "Human-like icons for all kinds of projects",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${modak.variable} antialiased `}
      >
        {children}
      </body>
    </html>
  );
}
