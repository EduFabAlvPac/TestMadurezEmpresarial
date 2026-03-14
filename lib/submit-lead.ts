import { mapRetoPrincipalToServicio } from "./crm-utils";
import type { PasoAData, PasoBData } from "./evaluacion-schema";

export interface LeadPayload {
  timestamp: string;
  nombreEmpresa: string;
  sector: string;
  tamano: string;
  pais: string;
  ciudad: string;
  anosOperacion: string;
  ingresoAnual: string;
  exporta: string;
  nombreContacto: string;
  cargo: string;
  emailCorporativo: string;
  whatsapp: string;
  retoPrincipal: string;
  otroReto: string;
  comoNosConocio: string;
  servicioSugeridoForja: string;
  estadoLead: string;
  fuenteFormulario: string;
}

export function buildLeadPayload(
  pasoAData: PasoAData,
  pasoBData: PasoBData
): LeadPayload {
  return {
    timestamp: new Date().toISOString(),
    nombreEmpresa: pasoAData.nombreEmpresa,
    sector: pasoAData.sector,
    tamano: pasoAData.tamano,
    pais: pasoAData.pais,
    ciudad: pasoAData.ciudad,
    anosOperacion: pasoAData.anosOperacion,
    ingresoAnual: pasoAData.ingresoAnual ?? "No indicado",
    exporta: pasoAData.exporta,
    nombreContacto: pasoBData.nombreContacto,
    cargo: pasoBData.cargo,
    emailCorporativo: pasoBData.emailCorporativo,
    whatsapp: pasoBData.whatsapp,
    retoPrincipal: pasoBData.retoPrincipal,
    otroReto: pasoBData.otroReto ?? "",
    comoNosConocio: pasoBData.comoNosConocio,
    servicioSugeridoForja: mapRetoPrincipalToServicio(pasoBData.retoPrincipal),
    estadoLead: "NUEVO",
    fuenteFormulario: "Evaluacion_Madurez",
  };
}

export async function submitLead(
  payload: LeadPayload
): Promise<{ success: boolean; error?: string }> {
  const endpoint = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_ENDPOINT;
  if (!endpoint) {
    return { success: true };
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const text = await res.text();
      return { success: false, error: text || `Error ${res.status}` };
    }
    return { success: true };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Error de conexión";
    return { success: false, error: message };
  }
}
