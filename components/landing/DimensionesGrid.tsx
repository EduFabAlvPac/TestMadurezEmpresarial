"use client";

import { motion } from "framer-motion";
import {
  Target,
  Settings,
  Users,
  Brain,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface Categoria {
  id: string;
  nombre: string;
  icono: LucideIcon;
  colorAcento: string;
  colorFondo: string;
  dimensiones: string[];
  badgeLabel: string;
  hoverBorderClass?: string;
}

const CATEGORIAS: Categoria[] = [
  {
    id: "adn-estrategico",
    nombre: "ADN Estratégico",
    icono: Target,
    colorAcento: "#27325A",
    colorFondo: "rgba(39, 50, 90, 0.1)",
    dimensiones: [
      "Estrategia y Dirección",
      "Gobierno Empresarial",
      "Sostenibilidad y Responsabilidad",
    ],
    badgeLabel: "3 dims",
    hoverBorderClass: "hover:border-forja-navy",
  },
  {
    id: "nucleo-operativo",
    nombre: "Núcleo Operativo",
    icono: Settings,
    colorAcento: "#33487A",
    colorFondo: "rgba(51, 72, 122, 0.1)",
    dimensiones: [
      "Finanzas y Rentabilidad",
      "Operaciones y Cadena de Suministro",
    ],
    badgeLabel: "2 dims",
    hoverBorderClass: "hover:border-forja-blue",
  },
  {
    id: "motor-humano",
    nombre: "Motor Humano",
    icono: Users,
    colorAcento: "#EE8028",
    colorFondo: "rgba(238, 128, 40, 0.1)",
    dimensiones: ["Gestión de Talento y Cultura"],
    badgeLabel: "1 dim",
    hoverBorderClass: "hover:border-forja-orange",
  },
  {
    id: "inteligencia-digital",
    nombre: "Inteligencia Digital",
    icono: Brain,
    colorAcento: "#8560C0",
    colorFondo: "rgba(133, 96, 192, 0.1)",
    dimensiones: [
      "Innovación y Agilidad",
      "Inteligencia de Datos",
      "Estrategia Tecnológica",
    ],
    badgeLabel: "3 dims",
    hoverBorderClass: "hover:border-forja-purple",
  },
  {
    id: "enfoque-cliente",
    nombre: "Enfoque al Cliente",
    icono: Heart,
    colorAcento: "#4CCED5",
    colorFondo: "rgba(76, 206, 213, 0.1)",
    dimensiones: ["Experiencia del Cliente (CX)"],
    badgeLabel: "1 dim",
    hoverBorderClass: "hover:border-forja-cyan",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export function DimensionesGrid() {
  return (
    <section
      className="bg-background px-4 py-16 sm:py-20"
      aria-label="Dimensiones que evaluamos"
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.h2
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true }}
          transition={fadeInUp.transition}
          className="text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground"
        >
          Las 10 dimensiones que evaluamos
        </motion.h2>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-5"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {CATEGORIAS.map((cat) => {
            const Icon = cat.icono;
            return (
              <motion.article
                key={cat.id}
                variants={{
                  initial: { opacity: 0, y: 24 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className={cn(
                  "relative rounded-2xl border border-border bg-card p-6",
                  "shadow-sm transition-all duration-200 ease-out",
                  "hover:shadow-md",
                  cat.hoverBorderClass ?? "",
                )}
              >
                <span
                  className="absolute right-4 top-4 rounded-full bg-muted px-2 py-0.5 font-sans text-xs font-medium text-muted-foreground"
                  aria-hidden
                >
                  {cat.badgeLabel}
                </span>
                <div
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: cat.colorFondo }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: cat.colorAcento }}
                    aria-hidden
                  />
                </div>
                <h3 className="font-heading text-base font-bold text-foreground">
                  {cat.nombre}
                </h3>
                <ul className="mt-3 space-y-1.5 font-sans text-[13px] text-muted-foreground">
                  {cat.dimensiones.map((dim) => (
                    <li key={dim} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.colorAcento }}
                        aria-hidden
                      />
                      {dim}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
