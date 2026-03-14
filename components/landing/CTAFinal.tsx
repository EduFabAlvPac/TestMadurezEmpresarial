"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function CTAFinal() {
  return (
    <section
      className="px-4 py-16 sm:py-20"
      aria-label="Llamado a la acción final"
    >
      <motion.div
        initial={fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true }}
        transition={fadeInUp.transition}
        className="mx-auto max-w-4xl rounded-2xl px-6 py-14 text-center sm:px-10 sm:py-16"
        style={{
          background: "linear-gradient(135deg, #1D1A70 0%, #8560C0 100%)",
        }}
      >
        <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
          ¿Listo para conocer el potencial real de tu empresa?
        </h2>
        <Link
          href="/evaluacion"
          className={cn(
            "mt-8 inline-flex items-center justify-center gap-2 rounded-[10px] bg-white px-8 py-4",
            "font-heading text-base font-semibold text-[#27325A]",
            "transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D1A70]",
          )}
        >
          Comenzar mi evaluación gratuita
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
        <p className="mt-6 text-sm text-white/80">
          Más de 200 empresas latinoamericanas ya lo hicieron
        </p>
      </motion.div>
    </section>
  );
}
