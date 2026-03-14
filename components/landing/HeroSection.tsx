"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

const stagger = 0.15;

export function HeroSection() {
  return (
    <section
      className="bg-gradient-to-b from-background to-forja-navy/5 px-4 py-16 sm:py-20 md:py-24"
      aria-label="Introducción a la evaluación de madurez"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0 }}
          className="mb-8"
        >
          <Image
            src="/Logo_Color_Sin_Fondo.png"
            alt="ForjaConsulting"
            width={280}
            height={80}
            className="h-16 w-auto sm:h-20 md:h-24"
            priority
          />
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0 }}
          className="mb-6"
        >
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-forja-blue/30",
              "bg-forja-navy/10 px-3 py-1.5 text-xs font-medium uppercase tracking-wide text-forja-navy",
            )}
          >
            <CheckCircle2 className="h-4 w-4 text-forja-blue" aria-hidden />
            Metodología FORJA · ForjaConsulting
          </span>
        </motion.div>

        <motion.h1
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger }}
          className="font-heading text-[2.25rem] font-extrabold leading-tight text-forja-navy sm:text-4xl md:text-5xl lg:text-[4.5rem]"
        >
          Descubre el nivel de
          <br />
          madurez de tu empresa
        </motion.h1>

        <motion.p
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger * 2 }}
          className="mx-auto mt-6 max-w-[560px] font-sans text-base text-muted-foreground sm:text-lg"
        >
          Evalúa 10 dimensiones críticas de tu PYME en un diagnóstico profesional.
          Obtén un informe visual con recomendaciones accionables para escalar tu
          negocio.
        </motion.p>

        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger * 3 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
        >
          <Link
            href="/evaluacion"
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-[10px] bg-forja-blue px-8 py-4",
              "font-heading text-base font-semibold text-primary-foreground",
              "transition-all duration-200 hover:bg-forja-navy hover:shadow-lg focus-visible:outline focus-visible:ring-2 focus-visible:ring-forja-blue focus-visible:ring-offset-2",
            )}
          >
            Comenzar Evaluación
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" aria-hidden />
            15–20 minutos para completar
          </span>
        </motion.div>
      </div>
    </section>
  );
}
