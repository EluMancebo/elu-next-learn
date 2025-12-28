// app/layout.tsx
import "./globals.css";
import Navbar from "./components/Navbar";
import FooterSignature from "./components/FooterSignature";
import { Satisfy } from "next/font/google";

const satisfy = Satisfy({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-satisfy",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={satisfy.variable}>
      <body className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100 text-slate-900 flex flex-col">
        <Navbar />

        
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
          <section className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm p-6 sm:p-10 shadow-xl shadow-slate-200/60">
            {children}
          </section>
        </main>

        <FooterSignature />
      </body>
    </html>
  );
}
