// app/leads/actions.ts
// -----------------------------------------------------------------------------
// SERVER ACTION: este código se ejecuta SOLO en el servidor.
// El navegador nunca lo ve, por eso aquí es seguro:
//   - validar los datos (nunca hay que fiarse del cliente),
//   - usar variables de entorno secretas (la URL del webhook),
//   - enviar el lead al CRM / Zapier.
// -----------------------------------------------------------------------------
"use server";

import { isSectorId, type SectorId } from "./sectors";

// Lo que el formulario recibe de vuelta después de enviar.
export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
  // Errores por campo, para mostrarlos debajo de cada input.
  fieldErrors?: Partial<Record<keyof LeadInput | "consent", string>>;
};

// Forma "limpia" de un lead una vez validado.
type LeadInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  sector: SectorId;
  message: string;
};

// Helper: lee un campo de texto del FormData y le quita espacios.
function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Teléfono flexible: dígitos, espacios, +, guiones. Entre 9 y 15 dígitos.
const PHONE_RE = /^\+?[\d\s-]{9,20}$/;

export async function submitLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  // 1) HONEYPOT anti-spam -----------------------------------------------------
  // El campo "website" está oculto para las personas. Los bots rellenan todo,
  // así que si viene con contenido, fingimos éxito y no guardamos nada.
  if (text(formData, "website") !== "") {
    return { status: "success", message: "¡Gracias! Te contactaremos pronto." };
  }

  // 2) Leer los campos ---------------------------------------------------------
  const raw = {
    name: text(formData, "name"),
    company: text(formData, "company"),
    email: text(formData, "email").toLowerCase(),
    phone: text(formData, "phone"),
    sector: text(formData, "sector"),
    message: text(formData, "message"),
  };
  const consent = formData.get("consent") === "on";

  // 3) Validar -----------------------------------------------------------------
  const fieldErrors: LeadFormState["fieldErrors"] = {};

  if (raw.name.length < 2) fieldErrors.name = "Indica tu nombre.";
  if (!EMAIL_RE.test(raw.email)) fieldErrors.email = "Email no válido.";
  if (raw.phone && !PHONE_RE.test(raw.phone)) fieldErrors.phone = "Teléfono no válido.";
  if (!isSectorId(raw.sector)) fieldErrors.sector = "Elige tu sector.";
  if (raw.message.length > 1000) fieldErrors.message = "Máximo 1000 caracteres.";
  // RGPD: sin consentimiento explícito NO podemos guardar ni contactar.
  if (!consent) fieldErrors.consent = "Necesitamos tu consentimiento para contactarte.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Revisa los campos marcados.", fieldErrors };
  }

  const lead: LeadInput = { ...raw, sector: raw.sector as SectorId };

  // 4) Construir el "paquete" que viaja al CRM ---------------------------------
  // Añadimos metadatos útiles para el funnel: origen, fecha y prueba de consentimiento.
  const payload = {
    ...lead,
    source: "web-elu-next/leads",
    consent: true,
    consentAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    tags: [`sector:${lead.sector}`, "funnel:inbound"],
  };

  // 5) Enviar al webhook (Zapier, Make, n8n, Brevo...) -------------------------
  // La URL se guarda en .env.local (nunca en el código ni en GitHub).
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (!webhookUrl) {
    // Modo desarrollo: sin webhook configurado, solo lo mostramos en la terminal.
    console.log("[lead] (sin LEAD_WEBHOOK_URL, no se envía)", payload);
    return { status: "success", message: "¡Gracias! Te contactaremos pronto." };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook respondió ${res.status}`);
  } catch (err) {
    console.error("[lead] Error enviando al webhook:", err);
    return {
      status: "error",
      message: "No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos.",
    };
  }

  return { status: "success", message: "¡Gracias! Te contactaremos pronto." };
}
