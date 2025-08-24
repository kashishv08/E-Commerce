//@ts-nocheck
"use client";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Theme } from "@radix-ui/themes";
import { createContext, useState } from "react";
import prismaClient from "@/services/prisma";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const CartContext = createContext();

export default function CartContextProvider({
  children,
  cartProd,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [cart, setCart] = useState(cartProd);

  return (
    <Theme>
      <CartContext.Provider value={{ cart, setCart }}>
        <Navbar />
        {children}
        <Footer />
      </CartContext.Provider>
    </Theme>
  );
}
