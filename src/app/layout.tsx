import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Aureon Digital Agency | Ti ke vizionin, ne japim formen",
    template: "%s | Aureon Digital Agency",
  },
  description:
    "Aureon Digital Agency — Web Development, App Development dhe SEO. Ti ke vizionin, ne japim formen.",
  openGraph: {
    title: "Aureon Digital Agency",
    description: "Ti ke vizionin, ne japim formen.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sq" className={`${syne.variable} ${outfit.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col bg-bg text-fg">
        <div className="grain" aria-hidden />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
