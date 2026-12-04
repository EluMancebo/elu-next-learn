// app/leads/LeadForm.tsx
// -----------------------------------------------------------------------------
// COMPONENTE CLIENTE: se ejecuta en el navegador (necesita interactividad).
// useActionState conecta el formulario con la Server Action y nos devuelve:
//   - state:     lo que devolvió el servidor (éxito, error, errores por campo)
//   - formAction: la función que ponemos en <form action={...}>
//   - isPending: true mientras se está enviando
// -----------------------------------------------------------------------------
"use client";

import { useActionState } from "react";
import { submitLead, type LeadFormState } from "./actions";
import { SECTORS } from "./sectors";

const initialState: LeadFormState = { status: "idle", message: "" };

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 " +
  "focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-200";

function FieldError({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="mt-1 text-sm text-red-600">{text}</p>;
}

export default function LeadForm({ defaultSector = "" }: { defaultSector?: string }) {
  const [state, formAction, isPending] = useActionState(submitLead, initialState);
  const errors = state.fieldErrors ?? {};

  // Tras un envío correcto mostramos solo el mensaje de agradecimiento.
  if (state.status === "success") {
    return (
      <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">
        <p className="text-lg font-semibold">{state.message}</p>
        <p className="mt-1 text-sm">Te responderemos en menos de 24 h laborables.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
      {/* HONEYPOT: oculto para personas, visible para bots. No quitar. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          No rellenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">Nombre *</label>
        <input id="name" name="name" required autoComplete="name" className={inputClass} />
        <FieldError text={errors.name} />
      </div>

      <div>
        <label htmlFor="company" className="mb-1 block text-sm font-medium">Empresa / despacho</label>
        <input id="company" name="company" autoComplete="organization" className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">Email *</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        <FieldError text={errors.email} />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium">Teléfono</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        <FieldError text={errors.phone} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="sector" className="mb-1 block text-sm font-medium">Sector *</label>
        <select id="sector" name="sector" required defaultValue={defaultSector} className={inputClass}>
          <option value="" disabled>Elige tu sector…</option>
          {SECTORS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
        <FieldError text={errors.sector} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          ¿Qué te gustaría mejorar? (opcional)
        </label>
        <textarea id="message" name="message" rows={4} maxLength={1000} className={inputClass} />
        <FieldError text={errors.message} />
      </div>

      {/* RGPD: casilla SIN marcar por defecto (obligatorio por ley). */}
      <div className="sm:col-span-2">
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-fuchsia-500" />
          <span>
            Acepto que se usen mis datos para responder a mi solicitud y enviarme información
            relacionada. Puedo darme de baja cuando quiera. *
          </span>
        </label>
        <FieldError text={errors.consent} />
      </div>

      <div className="sm:col-span-2 flex flex-col gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="self-start rounded-full bg-fuchsia-500 px-6 py-2.5 font-medium text-white shadow-lg shadow-fuchsia-500/25 transition hover:bg-fuchsia-600 disabled:opacity-50"
        >
          {isPending ? "Enviando…" : "Quiero mi diagnóstico gratuito"}
        </button>

        {/* aria-live: los lectores de pantalla anuncian el mensaje al cambiar */}
        <p aria-live="polite" className="text-sm text-red-600">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
