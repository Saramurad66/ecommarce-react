import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar/Navbar";
import Footer from "./_components/Footer/Footer";
import { Toaster } from "sonner";
import MyProvider from "./_components/MyProvider/MyProvider";
import CartContextProvider from "../context/CartContext"
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "E-Commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen flex flex-col antialiased font-sans">
        <MyProvider>
          <CartContextProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Toaster />
          <Footer />
          </CartContextProvider>
        </MyProvider>
      </body>
    </html>
  );
}
