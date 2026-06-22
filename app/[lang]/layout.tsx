import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/getDictionary";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BAHJA Manpower Company",
    template: "%s | BAHJA Manpower Company",
  },
  description:
    "BAHJA Manpower Company connects skilled Ethiopian workers with legal and trusted overseas employment opportunities in the Gulf.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "BAHJA Manpower Company",
    description: "Professional Foreign Employment Recruitment Agency for Gulf Employers",
    images: ["/logo.jpg"],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dir = lang === "ar" ? "rtl" : "ltr";
  const dict = await getDictionary(lang as "en" | "am" | "ar");
  
  return (
    <html lang={lang} dir={dir} className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col font-sans bg-bg text-text selection:bg-gold selection:text-bg">
        <Header lang={lang as "en" | "am" | "ar"} navDict={dict.nav} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang as "en" | "am" | "ar"} />
      </body>
    </html>
  );
}