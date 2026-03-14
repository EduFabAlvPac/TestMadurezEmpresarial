"use client";

import React from "react"

import { useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Users, Briefcase, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { CompanyInfo } from "@/lib/evaluation-store";

interface CompanyFormProps {
  initialData: CompanyInfo;
  onSubmit: (info: CompanyInfo) => void;
  onBack: () => void;
}

const SECTORS = [
  "Tecnologia",
  "Manufactura",
  "Comercio / Retail",
  "Servicios Profesionales",
  "Salud",
  "Educacion",
  "Alimentos y Bebidas",
  "Construccion",
  "Logistica y Transporte",
  "Financiero",
  "Turismo y Hospitalidad",
  "Agricultura",
  "Otro",
];

const SIZES = [
  "1-10 empleados",
  "11-50 empleados",
  "51-200 empleados",
  "201-500 empleados",
  "500+ empleados",
];

export function CompanyForm({ initialData, onSubmit, onBack }: CompanyFormProps) {
  const [info, setInfo] = useState<CompanyInfo>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!info.name.trim()) newErrors.name = "El nombre de la empresa es requerido";
    if (!info.sector) newErrors.sector = "Selecciona un sector";
    if (!info.size) newErrors.size = "Selecciona el tamano de la empresa";
    if (!info.contact.trim()) newErrors.contact = "El email de contacto es requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.contact))
      newErrors.contact = "Ingresa un email valido";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(info);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg animate-fade-in">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          type="button"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </button>

        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Antes de comenzar
          </h1>
          <p className="mt-2 text-muted-foreground">
            Necesitamos algunos datos de tu empresa para personalizar la evaluacion y los resultados.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass rounded-xl p-6 space-y-5">
            {/* Company Name */}
            <div className="space-y-2">
              <Label htmlFor="company-name" className="flex items-center gap-2 text-sm font-medium">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                Nombre de la empresa
              </Label>
              <Input
                id="company-name"
                placeholder="Ej: Mi Empresa S.A."
                value={info.name}
                onChange={(e) => setInfo({ ...info, name: e.target.value })}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>

            {/* Sector */}
            <div className="space-y-2">
              <Label htmlFor="sector" className="flex items-center gap-2 text-sm font-medium">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                Sector / Industria
              </Label>
              <Select value={info.sector} onValueChange={(v) => setInfo({ ...info, sector: v })}>
                <SelectTrigger className={errors.sector ? "border-destructive" : ""}>
                  <SelectValue placeholder="Selecciona un sector" />
                </SelectTrigger>
                <SelectContent>
                  {SECTORS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.sector && <p className="text-xs text-destructive">{errors.sector}</p>}
            </div>

            {/* Size */}
            <div className="space-y-2">
              <Label htmlFor="size" className="flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4 text-muted-foreground" />
                Tamano de la empresa
              </Label>
              <Select value={info.size} onValueChange={(v) => setInfo({ ...info, size: v })}>
                <SelectTrigger className={errors.size ? "border-destructive" : ""}>
                  <SelectValue placeholder="Numero de empleados" />
                </SelectTrigger>
                <SelectContent>
                  {SIZES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.size && <p className="text-xs text-destructive">{errors.size}</p>}
            </div>

            {/* Contact */}
            <div className="space-y-2">
              <Label htmlFor="contact" className="flex items-center gap-2 text-sm font-medium">
                <Mail className="h-4 w-4 text-muted-foreground" />
                Email de contacto
              </Label>
              <Input
                id="contact"
                type="email"
                placeholder="tu@empresa.com"
                value={info.contact}
                onChange={(e) => setInfo({ ...info, contact: e.target.value })}
                className={errors.contact ? "border-destructive" : ""}
              />
              {errors.contact && <p className="text-xs text-destructive">{errors.contact}</p>}
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full gap-2">
            Comenzar Evaluacion
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
