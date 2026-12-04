"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Sobre mí" },
  { href: "/leads", label: "Diagnóstico" },
  { href: "/contact", label: "Contacto" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-800/90 backdrop-blur">
      <div className="w-full px-6 lg:px-12">
        {/* =========================
            DESKTOP / TABLET (>= sm)
            >>>> IGUAL que tu versión “buena” (grid 3 columnas)
           ========================= */}
        <div className="hidden sm:grid h-40 grid-cols-[160px_1fr_auto] items-center">
          {/* Logo */}
          <div className="flex items-center justify-start">
            <Image
              src="/logo.png"
              alt="Logo Elu"
              width={120}
              height={120}
              priority
              quality={100}
              className="h-20 w-20 sm:h-28 sm:w-28 lg:h-36 lg:w-36 object-contain"
            />
          </div>

          {/* Título */}
          <div className="flex flex-col items-center justify-center text-center leading-tight">
            <p className="text-lg sm:text-3xl lg:text-4xl font-semibold text-white">
              Elu · Next
            </p>
            <p className="text-xs sm:text-xl text-white/70">Mini app · App Router</p>
          </div>

          {/* Nav */}
          <nav className="flex items-center justify-end gap-2">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition sm:text-base",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300",
                    active
                      ? "bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/25"
                      : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* =========================
            MÓVIL (< sm)
            layout separado (no toca desktop)
           ========================= */}
        <div className="sm:hidden py-3">
          {/* fila 1: logo + título */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo Elu"
              width={80}
              height={80}
              priority
              quality={100}
              className="h-16 w-16 object-contain"
            />

            <div className="leading-tight">
              <p className="text-xl font-semibold text-white">Elu · Next</p>
              <p className="text-sm text-white/70">Mini app · App Router</p>
            </div>
          </div>

          {/* fila 2: botones */}
          <nav className="mt-3 flex flex-wrap gap-2">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300",
                    active
                      ? "bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/25"
                      : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
