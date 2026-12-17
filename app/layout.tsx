import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "MidHotel — Тихий бутик-отель в бежевой эстетике",
  description:
    "MidHotel: шумоизолированные номера до -52 дБ, бесплатный Wi-Fi 1 Гбит/с, библиотека, панорамная терраса, скидка 15% на первый визит и ИИ-консьерж.",
  icons: {
    icon: "/images/midhotel-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f2ef] text-[#282727] selection:bg-[#344541] selection:text-[#f5f2ef]">
        {children}
      </body>
    </html>
  );
}
