import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Sobre mí</h1>

      <p className="mt-3 text-slate-600">
        Esta página existe gracias a la estructura <strong>app/about/page.tsx</strong>.
      </p>

      <Link href="/" className="mt-6 inline-block text-sm font-medium underline">
        Volver a Inicio
      </Link>
    </>
  );
}

