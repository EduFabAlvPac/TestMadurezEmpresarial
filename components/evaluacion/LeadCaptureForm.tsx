"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Briefcase,
  Users,
  Globe,
  MapPin,
  Clock,
  TrendingUp,
  ArrowRightLeft,
  User,
  Mail,
  Phone,
  Target,
  Megaphone,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { pasoASchema, pasoBSchema, type PasoAData, type PasoBData } from "@/lib/evaluacion-schema";
import { buildLeadPayload, submitLead } from "@/lib/submit-lead";

type PasoBFormState = Omit<PasoBData, "aceptaPolitica"> & { aceptaPolitica: boolean };

const SECTOR_OPTIONS: { value: string; label: string }[] = [
  { value: "comercio_retail", label: "Comercio / Retail" },
  { value: "manufactura", label: "Manufactura y Agroindustria" },
  { value: "servicios_profesionales", label: "Servicios Profesionales y Consultoría" },
  { value: "tecnologia_digital", label: "Tecnología e Innovación Digital" },
  { value: "salud_bienestar", label: "Salud y Bienestar" },
  { value: "educacion", label: "Educación y Formación" },
  { value: "construccion", label: "Construcción e Inmobiliario" },
  { value: "agro", label: "Agro y Agricultura" },
  { value: "logistica", label: "Logística y Transporte" },
  { value: "turismo", label: "Turismo y Hotelería" },
  { value: "financiero_fintech", label: "Financiero / Fintech" },
  { value: "otro", label: "Otro sector" },
];

const TAMANO_OPTIONS = [
  { value: "micro", label: "Micro (1–10 empleados)" },
  { value: "pequena", label: "Pequeña (11–50 empleados)" },
  { value: "mediana", label: "Mediana (51–200 empleados)" },
  { value: "grande", label: "Grande (200+ empleados)" },
];

const PAIS_OPTIONS = [
  { value: "colombia", label: "🇨🇴 Colombia" },
  { value: "ecuador", label: "🇪🇨 Ecuador" },
  { value: "peru", label: "🇵🇪 Perú" },
  { value: "chile", label: "🇨🇱 Chile" },
  { value: "mexico", label: "🇲🇽 México" },
  { value: "panama", label: "🇵🇦 Panamá" },
  { value: "costa_rica", label: "🇨🇷 Costa Rica" },
  { value: "otro_latam", label: "🌎 Otro país LATAM" },
];

const ANOS_OPTIONS = [
  { value: "menos_1", label: "Menos de 1 año" },
  { value: "1_3", label: "1 a 3 años" },
  { value: "3_5", label: "3 a 5 años" },
  { value: "5_10", label: "5 a 10 años" },
  { value: "mas_10", label: "Más de 10 años" },
];

const INGRESO_OPTIONS = [
  { value: "menos_100m", label: "Menos de $100M COP / $25K USD" },
  { value: "100m_500m", label: "$100M – $500M COP" },
  { value: "500m_2b", label: "$500M – $2B COP" },
  { value: "2b_10b", label: "$2B – $10B COP" },
  { value: "mas_10b", label: "Más de $10B COP" },
  { value: "no_indica", label: "Prefiero no indicar" },
];

const EXPORTA_OPTIONS = [
  { value: "si", label: "Sí exporto" },
  { value: "planea", label: "Planeamos exportar" },
  { value: "no", label: "No exportamos" },
];

const RETO_OPTIONS = [
  { value: "sin_estrategia", label: "No tenemos una estrategia clara y ejecutable" },
  { value: "desalineamiento", label: "La tecnología no conecta con nuestros procesos" },
  { value: "financiero", label: "Flujo de caja, rentabilidad o acceso a crédito" },
  { value: "brecha_digital", label: "No hemos podido digitalizar nuestras operaciones" },
  { value: "talento", label: "Atraer, retener o desarrollar talento clave" },
  { value: "clientes", label: "Perdemos clientes y no sabemos cómo retenerlos" },
  { value: "normativo", label: "La carga regulatoria nos desborda" },
  { value: "productividad", label: "Operamos de forma manual, baja productividad" },
  { value: "otro", label: "Otro reto — lo describo a continuación" },
];

const COMO_NOS_OPTIONS = [
  { value: "google", label: "Búsqueda en Google" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "referido", label: "Referido por alguien" },
  { value: "camara_comercio", label: "Cámara de Comercio o Gremio" },
  { value: "evento", label: "Evento o conferencia" },
  { value: "redes", label: "Instagram / Facebook" },
  { value: "youtube", label: "YouTube" },
  { value: "otro", label: "Otro medio" },
];

const inputClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-base placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-0 border-gray-200";

interface LeadCaptureFormProps {
  initialPasoA?: Partial<PasoAData>;
  initialPasoB?: Partial<PasoBData>;
  onSubmit: (pasoA: PasoAData, pasoB: PasoBData) => void;
  onBack: () => void;
}

export function LeadCaptureForm({
  initialPasoA,
  initialPasoB,
  onSubmit,
  onBack,
}: LeadCaptureFormProps) {
  const [pasoA, setPasoA] = useState<PasoAData>({
    nombreEmpresa: initialPasoA?.nombreEmpresa ?? "",
    sector: initialPasoA?.sector ?? "",
    tamano: initialPasoA?.tamano ?? "",
    pais: initialPasoA?.pais ?? "",
    ciudad: initialPasoA?.ciudad ?? "",
    anosOperacion: initialPasoA?.anosOperacion ?? "",
    ingresoAnual: initialPasoA?.ingresoAnual ?? "",
    exporta: initialPasoA?.exporta ?? "",
  });
  const [pasoB, setPasoB] = useState<PasoBFormState>({
    nombreContacto: initialPasoB?.nombreContacto ?? "",
    cargo: initialPasoB?.cargo ?? "",
    emailCorporativo: initialPasoB?.emailCorporativo ?? "",
    whatsapp: initialPasoB?.whatsapp ?? "",
    retoPrincipal: initialPasoB?.retoPrincipal ?? "",
    otroReto: initialPasoB?.otroReto ?? "",
    comoNosConocio: initialPasoB?.comoNosConocio ?? "",
    aceptaPolitica: initialPasoB?.aceptaPolitica === true,
  });
  const [errorsA, setErrorsA] = useState<Record<string, string>>({});
  const [errorsB, setErrorsB] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePasoA = useCallback((): boolean => {
    const result = pasoASchema.safeParse(pasoA);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      const fieldErrorsRaw = result.error.flatten().fieldErrors;
      if (fieldErrorsRaw) {
        Object.entries(fieldErrorsRaw).forEach(([k, v]) => {
          if (v?.[0]) fieldErrors[k] = v[0];
        });
      }
      setErrorsA(fieldErrors);
      return false;
    }
    setErrorsA({});
    return true;
  }, [pasoA]);

  const validatePasoB = useCallback((): boolean => {
    const toValidate = { ...pasoB, aceptaPolitica: pasoB.aceptaPolitica === true };
    const result = pasoBSchema.safeParse(toValidate);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      const fieldErrorsRaw = result.error.flatten().fieldErrors;
      if (fieldErrorsRaw) {
        Object.entries(fieldErrorsRaw).forEach(([k, v]) => {
          if (v?.[0]) fieldErrors[k] = v[0];
        });
      }
      setErrorsB(fieldErrors);
      return false;
    }
    setErrorsB({});
    return true;
  }, [pasoB]);

  const handleSubmitLead = async () => {
    setSubmitError(null);
    const aOk = validatePasoA();
    const bOk = validatePasoB();
    if (!aOk || !bOk) return;
    setIsSubmitting(true);
    const payload = buildLeadPayload(pasoA, { ...pasoB, aceptaPolitica: true } as PasoBData);
    const { success, error } = await submitLead(payload);
    setIsSubmitting(false);
    if (success) {
      onSubmit(pasoA, { ...pasoB, aceptaPolitica: true } as PasoBData);
    } else {
      setSubmitError(error ?? "No se pudo enviar. Puedes reintentar.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto w-full max-w-5xl">
        <button
          onClick={onBack}
          type="button"
          className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver al inicio
        </button>

        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
            Antes de comenzar
          </h1>
          <p className="mt-2 text-gray-500">
            Necesitamos algunos datos de tu empresa y de contacto para personalizar la evaluación y enviarte el reporte.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Columna izquierda: Tu Empresa */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-6">
            <h2 className="font-heading text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">
              Tu Empresa
            </h2>
              <div className="space-y-2">
                <Label htmlFor="nombreEmpresa" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Building2 className="h-4 w-4 text-gray-500" aria-hidden />
                  Nombre de la empresa
                </Label>
                <Input
                  id="nombreEmpresa"
                  placeholder="Ej: TechStart SAS, Distribuidora Andina Ltda."
                  value={pasoA.nombreEmpresa}
                  onChange={(e) => setPasoA({ ...pasoA, nombreEmpresa: e.target.value })}
                  className={cn(inputClass, errorsA.nombreEmpresa && "border-red-500")}
                />
                {errorsA.nombreEmpresa && <p className="text-xs text-red-600">{errorsA.nombreEmpresa}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Briefcase className="h-4 w-4 text-gray-500" aria-hidden />
                  Sector / Industria
                </Label>
                <Select value={pasoA.sector} onValueChange={(v) => setPasoA({ ...pasoA, sector: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsA.sector && "border-red-500")}>
                    <SelectValue placeholder="Selecciona un sector" />
                  </SelectTrigger>
                  <SelectContent>
                    {SECTOR_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsA.sector && <p className="text-xs text-red-600">{errorsA.sector}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Users className="h-4 w-4 text-gray-500" aria-hidden />
                  Tamaño de la empresa
                </Label>
                <Select value={pasoA.tamano} onValueChange={(v) => setPasoA({ ...pasoA, tamano: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsA.tamano && "border-red-500")}>
                    <SelectValue placeholder="Número de empleados" />
                  </SelectTrigger>
                  <SelectContent>
                    {TAMANO_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsA.tamano && <p className="text-xs text-red-600">{errorsA.tamano}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Globe className="h-4 w-4 text-gray-500" aria-hidden />
                  País
                </Label>
                <Select value={pasoA.pais} onValueChange={(v) => setPasoA({ ...pasoA, pais: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsA.pais && "border-red-500")}>
                    <SelectValue placeholder="Selecciona tu país" />
                  </SelectTrigger>
                  <SelectContent>
                    {PAIS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsA.pais && <p className="text-xs text-red-600">{errorsA.pais}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="ciudad" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <MapPin className="h-4 w-4 text-gray-500" aria-hidden />
                  Ciudad
                </Label>
                <Input
                  id="ciudad"
                  placeholder="Ej: Bogotá, Medellín, Lima"
                  value={pasoA.ciudad}
                  onChange={(e) => setPasoA({ ...pasoA, ciudad: e.target.value })}
                  className={cn(inputClass, errorsA.ciudad && "border-red-500")}
                />
                {errorsA.ciudad && <p className="text-xs text-red-600">{errorsA.ciudad}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Clock className="h-4 w-4 text-gray-500" aria-hidden />
                  Años en operación
                </Label>
                <Select value={pasoA.anosOperacion} onValueChange={(v) => setPasoA({ ...pasoA, anosOperacion: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsA.anosOperacion && "border-red-500")}>
                    <SelectValue placeholder="Selecciona un rango" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANOS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsA.anosOperacion && <p className="text-xs text-red-600">{errorsA.anosOperacion}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <TrendingUp className="h-4 w-4 text-gray-500" aria-hidden />
                  Rango de ingresos anuales
                </Label>
                <p className="text-xs text-gray-500">(opcional — nos ayuda a personalizar tu reporte)</p>
                <Select value={pasoA.ingresoAnual || "no_indica"} onValueChange={(v) => setPasoA({ ...pasoA, ingresoAnual: v === "no_indica" ? undefined : v })}>
                  <SelectTrigger className="rounded-xl border-gray-200 bg-white">
                    <SelectValue placeholder="Prefiero no indicar" />
                  </SelectTrigger>
                  <SelectContent>
                    {INGRESO_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <ArrowRightLeft className="h-4 w-4 text-gray-500" aria-hidden />
                  ¿Tu empresa exporta o tiene planes de exportar?
                </Label>
                <div className="flex flex-wrap gap-2">
                  {EXPORTA_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => setPasoA({ ...pasoA, exporta: o.value })}
                      className={cn(
                        "rounded-xl border-2 px-4 py-2 text-sm font-medium transition-colors",
                        pasoA.exporta === o.value
                          ? "border-forja-navy bg-forja-navy/10 text-forja-navy"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      )}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
                {errorsA.exporta && <p className="text-xs text-red-600">{errorsA.exporta}</p>}
              </div>
            </div>

            {/* Columna derecha: Tu Contacto + Política */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-6">
            <h2 className="font-heading text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">
              Tu Contacto
            </h2>
              <div className="space-y-2">
                <Label htmlFor="nombreContacto" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <User className="h-4 w-4 text-gray-500" aria-hidden />
                  Nombre completo
                </Label>
                <Input
                  id="nombreContacto"
                  placeholder="Tu nombre y apellidos"
                  value={pasoB.nombreContacto}
                  onChange={(e) => setPasoB({ ...pasoB, nombreContacto: e.target.value })}
                  className={cn(inputClass, errorsB.nombreContacto && "border-red-500")}
                />
                {errorsB.nombreContacto && <p className="text-xs text-red-600">{errorsB.nombreContacto}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cargo" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Briefcase className="h-4 w-4 text-gray-500" aria-hidden />
                  Tu cargo
                </Label>
                <Input
                  id="cargo"
                  placeholder="Ej: CEO, Gerente General, Director de Operaciones"
                  value={pasoB.cargo}
                  onChange={(e) => setPasoB({ ...pasoB, cargo: e.target.value })}
                  className={cn(inputClass, errorsB.cargo && "border-red-500")}
                />
                {errorsB.cargo && <p className="text-xs text-red-600">{errorsB.cargo}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="emailCorporativo" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Mail className="h-4 w-4 text-gray-500" aria-hidden />
                  Email corporativo
                </Label>
                <Input
                  id="emailCorporativo"
                  type="email"
                  placeholder="tu@empresa.com"
                  value={pasoB.emailCorporativo}
                  onChange={(e) => setPasoB({ ...pasoB, emailCorporativo: e.target.value })}
                  className={cn(inputClass, errorsB.emailCorporativo && "border-red-500")}
                />
                {errorsB.emailCorporativo && <p className="text-xs text-red-600">{errorsB.emailCorporativo}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Phone className="h-4 w-4 text-gray-500" aria-hidden />
                  WhatsApp / Teléfono
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="+57 300 123 4567"
                  value={pasoB.whatsapp}
                  onChange={(e) => setPasoB({ ...pasoB, whatsapp: e.target.value })}
                  className={cn(inputClass, errorsB.whatsapp && "border-red-500")}
                />
                {errorsB.whatsapp && <p className="text-xs text-red-600">{errorsB.whatsapp}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Target className="h-4 w-4 text-gray-500" aria-hidden />
                  ¿Cuál es tu mayor reto empresarial hoy?
                </Label>
                <Select value={pasoB.retoPrincipal} onValueChange={(v) => setPasoB({ ...pasoB, retoPrincipal: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsB.retoPrincipal && "border-red-500")}>
                    <SelectValue placeholder="Selecciona el que más resuena" />
                  </SelectTrigger>
                  <SelectContent>
                    {RETO_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsB.retoPrincipal && <p className="text-xs text-red-600">{errorsB.retoPrincipal}</p>}

                <AnimatePresence>
                  {pasoB.retoPrincipal === "otro" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <Textarea
                        placeholder="Cuéntanos brevemente cuál es el mayor desafío..."
                        value={pasoB.otroReto ?? ""}
                        onChange={(e) => setPasoB({ ...pasoB, otroReto: e.target.value })}
                        className={cn(inputClass, "min-h-[80px] resize-y")}
                        rows={3}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Megaphone className="h-4 w-4 text-gray-500" aria-hidden />
                  ¿Cómo llegaste a ForjaConsulting?
                </Label>
                <Select value={pasoB.comoNosConocio} onValueChange={(v) => setPasoB({ ...pasoB, comoNosConocio: v })}>
                  <SelectTrigger className={cn("rounded-xl border-gray-200 bg-white", errorsB.comoNosConocio && "border-red-500")}>
                    <SelectValue placeholder="Selecciona cómo nos conociste" />
                  </SelectTrigger>
                  <SelectContent>
                    {COMO_NOS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorsB.comoNosConocio && <p className="text-xs text-red-600">{errorsB.comoNosConocio}</p>}
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="aceptaPolitica"
                    checked={pasoB.aceptaPolitica === true}
                    onCheckedChange={(checked) => setPasoB({ ...pasoB, aceptaPolitica: checked === true })}
                    className="mt-0.5 rounded border-gray-300"
                  />
                  <Label
                    htmlFor="aceptaPolitica"
                    className="text-sm font-normal text-gray-700 leading-snug cursor-pointer"
                  >
                    Acepto la{" "}
                    <Link href="/politica-de-datos" className="text-forja-navy underline hover:no-underline">
                      Política de Tratamiento de Datos Personales
                    </Link>{" "}
                    y autorizo a ForjaConsulting a contactarme con información relevante, de acuerdo con la Ley 1581 de 2012 y normativas aplicables en mi país.
                  </Label>
                </div>
                {errorsB.aceptaPolitica && <p className="text-xs text-red-600">{errorsB.aceptaPolitica}</p>}
              </div>
            </div>
          </div>

          {submitError && (
            <p className="text-sm text-red-600 text-center rounded-xl bg-red-50 border border-red-100 px-4 py-2">
              {submitError}
            </p>
          )}

          <Button
            type="button"
            onClick={handleSubmitLead}
            disabled={isSubmitting}
            className="w-full rounded-full bg-forja-navy py-6 font-semibold text-white hover:bg-forja-blue gap-2 disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Enviando…
              </>
            ) : (
              <>
                Comenzar Evaluación
                <ArrowRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
