import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const FontPoppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",  
  weight: ["400", "500", "600", "700"],
  display: "swap",  
});

export const metadata: Metadata = {
  title: "CEMD",
  description:
    "Mandaluyong City Environment Management Department Administrator Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${FontPoppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
