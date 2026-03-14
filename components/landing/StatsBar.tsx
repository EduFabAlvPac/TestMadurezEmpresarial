import { MessageSquare, BarChart2, Lightbulb } from "lucide-react";

const STATS = [
  {
    id: "preguntas",
    title: "50 Preguntas",
    description:
      "Diagnóstico profundo en 10 dimensiones empresariales",
    icon: MessageSquare,
  },
  {
    id: "resultados",
    title: "Resultados Visuales",
    description:
      "Gráficos interactivos y análisis de madurez",
    icon: BarChart2,
  },
  {
    id: "plan",
    title: "Plan de Acción",
    description: "Recomendaciones priorizadas por área",
    icon: Lightbulb,
  },
] as const;

export function StatsBar() {
  return (
    <section
      className="bg-forja-navy/5 px-4 py-12 sm:py-16"
      aria-label="Beneficios de la evaluación"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 divide-y divide-border gap-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:gap-0">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center py-6 text-center first:pt-0 last:pb-0 sm:px-8 sm:py-0"
              >
                <Icon
                  className="mb-3 h-6 w-6 text-forja-blue"
                  aria-hidden
                />
                <h3 className="font-heading text-xl font-bold text-forja-navy">
                  {stat.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
