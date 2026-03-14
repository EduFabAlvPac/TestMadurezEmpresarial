import { z } from "zod";

export const pasoASchema = z.object({
  nombreEmpresa: z.string().min(2, "Ingresa el nombre de tu empresa"),
  sector: z.string().min(1, "Selecciona tu sector"),
  tamano: z.string().min(1, "Selecciona el tamaño"),
  pais: z.string().min(1, "Selecciona tu país"),
  ciudad: z.string().min(2, "Ingresa tu ciudad"),
  anosOperacion: z.string().min(1, "Selecciona los años en operación"),
  ingresoAnual: z.string().optional(),
  exporta: z.string().min(1, "Indica si exportas o planeas exportar"),
});

export const pasoBSchema = z.object({
  nombreContacto: z.string().min(2, "Ingresa tu nombre completo"),
  cargo: z.string().min(2, "Ingresa tu cargo"),
  emailCorporativo: z.string().email("Ingresa un email corporativo válido"),
  whatsapp: z.string().min(7, "Ingresa un número válido"),
  retoPrincipal: z.string().min(1, "Selecciona tu mayor reto"),
  otroReto: z.string().optional(),
  comoNosConocio: z.string().min(1, "Indica cómo nos conociste"),
  aceptaPolitica: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política de datos" }),
  }),
});

export type PasoAData = z.infer<typeof pasoASchema>;
export type PasoBData = z.infer<typeof pasoBSchema>;
