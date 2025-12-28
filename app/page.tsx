import Link from "next/link";
import Counter from "./components/Counter";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Hola, Bienvenido a la mini-app de Elu con Next y Tailwind 👋</h1>

      <p className="mt-3 text-slate-700">
        Next + Tailwind funcionando correctamente. Esta mini-app practica rutas,
        layouts, componentes cliente/servidor y Server Actions.
      </p>

      <div className="mt-6 flex flex-col gap-4 items-start">
        <Link href="/about" className="text-sm font-medium underline">
          Ir a Sobre mí
        </Link>

        <Counter />
      </div>
    </>
  );
}



    