import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unique — Premium Car Rental in India",
  description:
    "Rent reliable, comfortable Indian-market cars including Maruti Suzuki Baleno, Swift Dzire, Swift, Ertiga, Brezza, Kia Carens, Toyota Innova Crysta, Hycross, Rumion, and Etios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#0A0A0C] font-sans overflow-x-hidden selection:bg-[#0A0A0C] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
