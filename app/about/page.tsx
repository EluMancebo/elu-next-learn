import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Sobre mí</h1>

      <p className="mt-4 text-lg">
        Esta es la página <strong>/about</strong> creada con App Router.
      </p>

      <Link
        href="/"
        className="inline-block mt-6 text-blue-600 underline"
      >
        Volver a Inicio
      </Link>
    </main>
  );
}
