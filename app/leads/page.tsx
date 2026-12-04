// app/leads/page.tsx
// -----------------------------------------------------------------------------
// LANDING DE CAPTACIÓN (Server Component).
// Estructura clásica de landing para un funnel:
//   1) Titular con la promesa (qué gana el visitante)
//   2) Para quién es (los sectores)
//   3) Formulario con un "lead magnet": diagnóstico gratuito
//
// Truco: /leads?sector=talleres preselecciona el sector. Así cada campaña
// (email, anuncio, QR...) puede llevar su propio enlace y sabemos de dónde viene.
// -----------------------------------------------------------------------------
import type { Metadata } from "next";
import LeadForm from "./LeadForm";
import { SECTORS, isSectorId } from "./sectors";

export const metadata: Metadata = {
  title: "Diagnóstico digital gratuito | Elu",
  description:
    "Webs y automatizaciones para peritaciones, talleres, abogados, asesores e inmobiliarias.",
};

type PageProps = {
  // En Next 15+ searchParams es una Promise.
  searchParams: Promise<{ sector?: string }>;
};

export default async function LeadsPage({ searchParams }: PageProps) {
  const { sector } = await searchParams;
  const defaultSector = sector && isSectorId(sector) ? sector : "";

  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-wider text-fuchsia-600">
        Diagnóstico gratuito · 15 minutos
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Consigue más clientes desde tu web, sin perder tiempo en tareas repetitivas
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Analizo tu presencia online y te propongo 3 mejoras concretas para captar y atender
        mejor a tus clientes. Sin compromiso.
      </p>

      <h2 className="mt-10 text-xl font-semibold">¿Para quién es?</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SECTORS.map((s) => (
          <li key={s.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold">{s.label}</p>
            <p className="mt-1 text-sm text-slate-600">{s.pain}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Solicita tu diagnóstico</h2>
      <LeadForm defaultSector={defaultSector} />
    </>
  );
}
