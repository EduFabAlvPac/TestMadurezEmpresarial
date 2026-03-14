"use client";

import { Target, Settings, Users, Cpu, Heart, ArrowRight, Clock, CheckCircle2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const PILLAR_ITEMS = [
  { icon: Target, name: "ADN Estrategico", desc: "Estrategia, gobierno y sostenibilidad", color: "#3b82f6" },
  { icon: Settings, name: "Nucleo Operativo", desc: "Finanzas y operaciones eficientes", color: "#8b5cf6" },
  { icon: Users, name: "Motor Humano", desc: "Talento y cultura organizacional", color: "#f59e0b" },
  { icon: Cpu, name: "Inteligencia Digital", desc: "Innovacion, datos y tecnologia", color: "#10b981" },
  { icon: Heart, name: "Enfoque al Cliente", desc: "Experiencia del cliente excepcional", color: "#ec4899" },
];

interface LandingHeroProps {
  onStart: () => void;
}

export function LandingHero({ onStart }: LandingHeroProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BarChart3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-semibold text-foreground">Pilares</span>
        </div>
        <Button onClick={onStart} size="sm">
          Iniciar Evaluacion
        </Button>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            Metodologia Pilares de Escalabilidad
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Descubre el nivel de madurez de tu empresa
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Evalua 10 dimensiones criticas de tu PYME en un diagnostico profesional.
            Obtiene un informe visual con recomendaciones accionables para escalar tu negocio.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button onClick={onStart} size="lg" className="gap-2 px-8 text-base">
              Comenzar Evaluacion
              <ArrowRight className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              15-20 minutos para completar
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="mx-auto mt-20 w-full max-w-5xl">
          <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Las 5 dimensiones que evaluamos
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PILLAR_ITEMS.map((pillar) => (
              <div
                key={pillar.name}
                className="group glass rounded-xl p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${pillar.color}15` }}
                >
                  <pillar.icon className="h-5 w-5" style={{ color: pillar.color }} />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground">{pillar.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mx-auto mt-20 grid w-full max-w-3xl grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { title: "50 Preguntas", desc: "Diagnostico profundo en 10 dimensiones empresariales" },
            { title: "Resultados Visuales", desc: "Graficos interactivos y analisis de madurez" },
            { title: "Plan de Accion", desc: "Recomendaciones priorizadas para cada area" },
          ].map((f) => (
            <div key={f.title} className="text-center">
              <h4 className="font-heading text-lg font-semibold text-foreground">{f.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
