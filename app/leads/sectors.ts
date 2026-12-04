// app/leads/sectors.ts
// -----------------------------------------------------------------------------
// Configuración de los sectores a los que nos dirigimos.
// Tenerlo en un único sitio permite:
//   1) pintar el <select> del formulario,
//   2) validar en el servidor que el valor recibido es uno de estos,
//   3) etiquetar el lead en el CRM con un identificador estable (id).
// Si mañana añadimos un sector nuevo, solo se toca este archivo.
// -----------------------------------------------------------------------------

export const SECTORS = [
  {
    id: "peritaciones",
    label: "Peritaciones",
    pain: "Gestión de expedientes e informes, y captar encargos de aseguradoras y particulares.",
  },
  {
    id: "talleres",
    label: "Talleres",
    pain: "Citas online, recordatorios de ITV/revisiones y reseñas en Google.",
  },
  {
    id: "abogados",
    label: "Abogados",
    pain: "Primera consulta online, captación por especialidad y confianza en la web.",
  },
  {
    id: "asesores",
    label: "Asesores / Gestorías",
    pain: "Captar autónomos y pymes, y automatizar la recogida de documentación.",
  },
  {
    id: "inmobiliarias",
    label: "Inmobiliarias",
    pain: "Captar propietarios que quieren vender o alquilar, y valoraciones online.",
  },
] as const;

// Tipo derivado automáticamente: "peritaciones" | "talleres" | ...
export type SectorId = (typeof SECTORS)[number]["id"];

export function isSectorId(value: string): value is SectorId {
  return SECTORS.some((s) => s.id === value);
}
