"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
  ReferenceLine,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Download,
  RefreshCcw,
  Target,
} from "lucide-react";
import { PILLARS, BENCHMARK_SCORES, getMaturityLevel } from "@/lib/evaluation-data";
import { generateEvaluationPDF } from "@/lib/generate-pdf";
import type { EvaluationResult } from "@/lib/evaluation-store";
import type { CompanyInfo } from "@/lib/evaluation-store";
import { ScoreCircle } from "./score-circle";

interface ResultsDashboardProps {
  result: EvaluationResult;
  companyInfo: CompanyInfo;
  answers: Record<string, number>;
  onRestart: () => void;
}

// Paleta ForjaConsulting para gráficos y UI
const COLORS = {
  primary: "#33487A",
  accent: "#4CCED5",
  warning: "#EE8028",
  destructive: "#ef4444",
  muted: "#64748b",
  purple: "#8560C0",
  orange: "#EE8028",
};

function getScoreColor(score: number): string {
  if (score <= 1.8) return COLORS.destructive;
  if (score <= 2.6) return COLORS.warning;
  if (score <= 3.4) return "#eab308";
  if (score <= 4.2) return COLORS.accent;
  return "#059669";
}

function getPriorityColor(priority: string): string {
  if (priority === "critico") return COLORS.destructive;
  if (priority === "importante") return COLORS.warning;
  return COLORS.accent;
}

function getPriorityLabel(priority: string): string {
  if (priority === "critico") return "Critico";
  if (priority === "importante") return "Importante";
  return "Sugerido";
}

export function ResultsDashboard({ result, companyInfo, answers, onRestart }: ResultsDashboardProps) {
  const handleDownloadPDF = async () => {
    let logoDataUrl: string | undefined;
    try {
      const res = await fetch("/Logo_Color_Sin_Fondo.png");
      const blob = await res.blob();
      logoDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch {
      // PDF se genera sin logo si falla la carga
    }
    generateEvaluationPDF(result, companyInfo, answers, logoDataUrl);
  };

  // Radar chart data
  const radarData = useMemo(() => {
    return PILLARS.map((p) => ({
      pillar: p.name.replace("Nucleo ", "N. ").replace("Inteligencia ", "I. ").replace("Enfoque al ", ""),
      fullName: p.name,
      score: Math.round((result.pillarScores[p.key] || 0) * 100) / 100,
      benchmark: (() => {
        const dims = p.dimensions.map((d) => BENCHMARK_SCORES[d.key] || 3.0);
        return Math.round((dims.reduce((a, b) => a + b, 0) / dims.length) * 100) / 100;
      })(),
    }));
  }, [result.pillarScores]);

  // Bar chart data (dimensions sorted by score ascending)
  const barData = useMemo(() => {
    const items: Array<{ name: string; score: number; benchmark: number; color: string; key: string }> = [];
    for (const pillar of PILLARS) {
      for (const dim of pillar.dimensions) {
        const score = result.dimensionScores[dim.key] || 0;
        items.push({
          name: dim.name.length > 25 ? `${dim.name.substring(0, 22)}...` : dim.name,
          score: Math.round(score * 100) / 100,
          benchmark: BENCHMARK_SCORES[dim.key] || 3.0,
          color: getScoreColor(score),
          key: dim.key,
        });
      }
    }
    return items.sort((a, b) => a.score - b.score);
  }, [result.dimensionScores]);

  // Scatter chart data (priority matrix)
  const scatterData = useMemo(() => {
    const impactMap: Record<string, number> = {
      estrategia_direccion: 5,
      gobierno_empresarial: 4,
      sostenibilidad: 2,
      finanzas: 5,
      operaciones: 4,
      talento_cultura: 4,
      innovacion: 3,
      inteligencia_datos: 3,
      estrategia_tech: 3,
      experiencia_cliente: 5,
    };
    const difficultyMap: Record<string, number> = {
      estrategia_direccion: 3,
      gobierno_empresarial: 4,
      sostenibilidad: 2,
      finanzas: 3,
      operaciones: 4,
      talento_cultura: 4,
      innovacion: 5,
      inteligencia_datos: 5,
      estrategia_tech: 4,
      experiencia_cliente: 3,
    };

    const items: Array<{ name: string; impact: number; difficulty: number; score: number; color: string; gap: number }> = [];
    for (const pillar of PILLARS) {
      for (const dim of pillar.dimensions) {
        const score = result.dimensionScores[dim.key] || 0;
        const gap = (BENCHMARK_SCORES[dim.key] || 3.0) - score;
        items.push({
          name: dim.name,
          impact: impactMap[dim.key] || 3,
          difficulty: difficultyMap[dim.key] || 3,
          score: Math.round(score * 100) / 100,
          color: getScoreColor(score),
          gap: Math.max(0, gap),
        });
      }
    }
    return items;
  }, [result.dimensionScores]);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="h-1 w-full bg-forja-gradient" aria-hidden />
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/Logo_Icono-Sin-Fondo.png"
                alt=""
                width={56}
                height={56}
                className="h-12 w-12 flex-shrink-0 sm:h-14 sm:w-14"
              />
              <div>
                <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                  Resultados de la Evaluacion
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {companyInfo.name} &middot; {companyInfo.sector} &middot; {companyInfo.size}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                onClick={handleDownloadPDF}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Descargar PDF
              </Button>
              <Button variant="outline" size="sm" onClick={onRestart} className="gap-2 bg-transparent">
                <RefreshCcw className="h-4 w-4" />
                Nueva Evaluacion
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Hero Score */}
        <Card className="mb-8 overflow-hidden">
          <CardContent className="flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-center sm:gap-16">
            <ScoreCircle
              score={result.overall}
              color={result.maturityColor}
              label={result.maturityLabel}
            />
            <div className="max-w-md text-center sm:text-left">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Nivel de Madurez: {result.maturityLabel}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {result.maturityMessage}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {PILLARS.map((p) => {
                  const score = result.pillarScores[p.key] || 0;
                  const level = getMaturityLevel(score);
                  return (
                    <Badge
                      key={p.key}
                      variant="outline"
                      className="gap-1 text-xs"
                      style={{ borderColor: level.color, color: level.color }}
                    >
                      {p.name.split(" ")[0]}: {score.toFixed(1)}
                    </Badge>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                <Target className="h-5 w-5 text-primary" />
                Radar de Pilares
              </CardTitle>
              <CardDescription>
                Comparacion con benchmark PYME ideal (linea punteada)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="pillar" tick={{ fontSize: 11, fill: "#64748b" }} />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 5]}
                      tick={{ fontSize: 10, fill: "#94a3b8" }}
                      tickCount={6}
                    />
                    <Radar
                      name="Tu Empresa"
                      dataKey="score"
                      stroke={COLORS.primary}
                      fill={COLORS.primary}
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Radar
                      name="Benchmark"
                      dataKey="benchmark"
                      stroke="#ea580c"
                      fill="none"
                      strokeDasharray="6 4"
                      strokeWidth={2.5}
                    />
                    <Legend />
                    <Tooltip
                      content={({ payload }) => {
                        if (!payload?.length) return null;
                        const data = payload[0]?.payload;
                        return (
                          <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                            <p className="font-medium text-foreground text-sm">{data?.fullName}</p>
                            <p className="text-sm text-primary">Tu Score: {data?.score}</p>
                            <p className="text-sm text-muted-foreground">Benchmark: {data?.benchmark}</p>
                          </div>
                        );
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                <BarChart3 className="h-5 w-5 text-primary" />
                Score por Dimension
              </CardTitle>
              <CardDescription>
                10 dimensiones ordenadas de menor a mayor score
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={barData}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis type="number" domain={[0, 5]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={130}
                      tick={{ fontSize: 10, fill: "#64748b" }}
                    />
                    <Tooltip
                      content={({ payload }) => {
                        if (!payload?.length) return null;
                        const data = payload[0]?.payload;
                        return (
                          <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                            <p className="font-medium text-foreground text-sm">{data?.name}</p>
                            <p className="text-sm" style={{ color: data?.color }}>
                              Score: {data?.score}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Benchmark: {data?.benchmark}
                            </p>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                      {barData.map((entry) => (
                        <Cell key={entry.key} fill={entry.color} />
                      ))}
                    </Bar>
                    <ReferenceLine x={3} stroke={COLORS.muted} strokeDasharray="3 3" label="" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Priority Matrix */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                <Target className="h-5 w-5 text-primary" />
                Matriz de Priorizacion
              </CardTitle>
              <CardDescription>
                Eje X: Impacto en el negocio &middot; Eje Y: Dificultad de implementacion &middot; Color: Nivel actual
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      type="number"
                      dataKey="impact"
                      domain={[1, 5.5]}
                      name="Impacto"
                      tick={{ fontSize: 11, fill: "#64748b" }}
                      label={{ value: "Impacto en el negocio", position: "bottom", offset: 0, style: { fontSize: 11, fill: "#94a3b8" } }}
                    />
                    <YAxis
                      type="number"
                      dataKey="difficulty"
                      domain={[1, 5.5]}
                      name="Dificultad"
                      tick={{ fontSize: 11, fill: "#64748b" }}
                      label={{ value: "Dificultad", angle: -90, position: "insideLeft", style: { fontSize: 11, fill: "#94a3b8" } }}
                    />
                    <ZAxis dataKey="gap" range={[80, 300]} name="Brecha" />
                    <Tooltip
                      content={({ payload }) => {
                        if (!payload?.length) return null;
                        const data = payload[0]?.payload;
                        return (
                          <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                            <p className="font-medium text-foreground text-sm">{data?.name}</p>
                            <p className="text-sm" style={{ color: data?.color }}>Score: {data?.score}</p>
                            <p className="text-sm text-muted-foreground">Impacto: {data?.impact}/5</p>
                            <p className="text-sm text-muted-foreground">Dificultad: {data?.difficulty}/5</p>
                          </div>
                        );
                      }}
                    />
                    <ReferenceLine x={3} stroke={COLORS.muted} strokeDasharray="3 3" />
                    <ReferenceLine y={3} stroke={COLORS.muted} strokeDasharray="3 3" />
                    <Scatter data={scatterData}>
                      {scatterData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              {/* Matrix legend */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-4">
                <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2 py-1">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  Alto impacto, Baja dificultad = Prioridad 1
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2 py-1">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Alto impacto, Alta dificultad = Estrategico
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2 py-1">
                  <div className="h-2 w-2 rounded-full bg-warning" />
                  Bajo impacto, Baja dificultad = Quick wins
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2 py-1">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS.muted }} />
                  Bajo impacto, Alta dificultad = Diferir
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        {result.recommendations.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-6 font-heading text-xl font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Recomendaciones Priorizadas
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {result.recommendations.map((rec) => (
                <Card key={rec.dimensionKey} className="overflow-hidden">
                  <div
                    className="h-1"
                    style={{ backgroundColor: getPriorityColor(rec.priority) }}
                  />
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-heading">{rec.dimension}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          style={{
                            borderColor: getPriorityColor(rec.priority),
                            color: getPriorityColor(rec.priority),
                          }}
                        >
                          {getPriorityLabel(rec.priority)}
                        </Badge>
                        <Badge
                          variant="outline"
                          style={{
                            borderColor: getScoreColor(rec.score),
                            color: getScoreColor(rec.score),
                          }}
                        >
                          {rec.score.toFixed(1)}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {rec.actions.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <ArrowRight className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Pillar Detail Cards */}
        <div className="mt-8">
          <h2 className="mb-6 font-heading text-xl font-semibold text-foreground">
            Detalle por Pilar
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PILLARS.map((pillar) => {
              const score = result.pillarScores[pillar.key] || 0;
              const level = getMaturityLevel(score);
              return (
                <Card key={pillar.key} className="overflow-hidden">
                  <div className="h-1" style={{ backgroundColor: pillar.color }} />
                  <CardContent className="pt-5">
                    <div className="mb-3 text-center">
                      <p className="text-2xl font-bold text-foreground">{score.toFixed(1)}</p>
                      <Badge
                        variant="outline"
                        className="mt-1"
                        style={{ borderColor: level.color, color: level.color }}
                      >
                        {level.label}
                      </Badge>
                    </div>
                    <p className="text-center text-sm font-medium text-foreground">{pillar.name}</p>
                    <div className="mt-3 space-y-1.5">
                      {pillar.dimensions.map((dim) => {
                        const dimScore = result.dimensionScores[dim.key] || 0;
                        const dimLevel = getMaturityLevel(dimScore);
                        return (
                          <div key={dim.key} className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground truncate max-w-[120px]">
                              {dim.name}
                            </span>
                            <span style={{ color: dimLevel.color }} className="font-medium">
                              {dimScore.toFixed(1)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* PDF Download CTA */}
        <div className="mt-8">
          <Card className="overflow-hidden border-primary/20">
            <div className="h-1 bg-primary" />
            <CardContent className="flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between">
              <div className="text-center sm:text-left">
                <h3 className="font-heading text-lg font-semibold text-foreground flex items-center gap-2 justify-center sm:justify-start">
                  <Download className="h-5 w-5 text-primary" />
                  Descarga tu Reporte Completo
                </h3>
                <p className="mt-1 text-sm text-muted-foreground max-w-md">
                  Obtiene un PDF profesional con el analisis detallado de tu evaluacion, scores por dimension,
                  respuestas individuales y recomendaciones priorizadas de accion.
                </p>
              </div>
              <Button
                size="lg"
                onClick={handleDownloadPDF}
                className="gap-2 flex-shrink-0"
              >
                <Download className="h-5 w-5" />
                Descargar Reporte PDF
              </Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
