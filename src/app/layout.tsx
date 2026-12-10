import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = {
  title: "Hasna Ramadhani Salim — UI/UX Designer & Frontend Developer",
  description: "Portofolio Hasna Ramadhani Salim, mahasiswa D3 Teknik Informatika Polines yang fokus pada UI/UX Design dan Frontend Web & Mobile.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="id" data-theme="slate" className={`${jakarta.variable} ${inter.variable}`}><body className="font-sans">{children}</body></html>);
}
