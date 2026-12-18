import { Arvo, Fraunces, Inter } from "next/font/google";

export const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
export const inter = Inter({ variable: "--font-inter", subsets: ["latin"], style: ["normal"], display: "swap" });
export const arvo = Arvo({ variable: "--font-arvo", subsets: ["latin"], weight: "700", display: "swap" });
export const fontVars = `${fraunces.variable} ${inter.variable} ${arvo.variable}`;
