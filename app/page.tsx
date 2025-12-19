import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Hola, Elu 👋</h1>

      <p className="mt-4 text-lg">
        Next + Tailwind funcionando correctamente.
      </p>

      <Link
        href="/about"
        className="inline-block mt-6 text-blue-600 underline"
      >
        Ir a Sobre mí
      </Link>
    </main>
  );
}


    