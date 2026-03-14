"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  PILLARS,
  BENCHMARK_SCORES,
  getMaturityLevel,
  QUESTIONS,
  type Dimension,
} from "./evaluation-data";
import type { EvaluationResult } from "./evaluation-store";
import type { CompanyInfo } from "./evaluation-store";

// Colores ForjaConsulting (RGB para jsPDF)
const FORJA = {
  navy: [39, 50, 90] as [number, number, number],
  blue: [51, 72, 122] as [number, number, number],
  purple: [133, 96, 192] as [number, number, number],
  orange: [238, 128, 40] as [number, number, number],
  cyan: [76, 206, 213] as [number, number, number],
  gray100: [241, 245, 249] as [number, number, number],
  gray200: [226, 232, 240] as [number, number, number],
  gray500: [100, 116, 139] as [number, number, number],
  gray700: [51, 65, 85] as [number, number, number],
  gray900: [15, 23, 42] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

function getScoreColor(score: number): [number, number, number] {
  if (score <= 1.8) return [239, 68, 68];
  if (score <= 2.6) return [249, 115, 22];
  if (score <= 3.4) return [234, 179, 8];
  if (score <= 4.2) return [34, 197, 94];
  return [5, 150, 105];
}

function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16),
      ]
    : [59, 130, 246];
}

// Orden plano de dimensiones para el radar (igual que PILLARS)
function getDimensionsInOrder(): Dimension[] {
  const dims: Dimension[] = [];
  for (const p of PILLARS) {
    for (const d of p.dimensions) dims.push(d);
  }
  return dims;
}

// Etiquetas cortas para el radar
const RADAR_LABELS: Record<string, string> = {
  estrategia_direccion: "Estrategia",
  gobierno_empresarial: "Gobierno",
  sostenibilidad: "Sostenib.",
  finanzas: "Finanzas",
  operaciones: "Operac.",
  talento_cultura: "Talento",
  innovacion: "Innovación",
  inteligencia_datos: "Datos",
  estrategia_tech: "Tecnol.",
  experiencia_cliente: "CX",
};

function drawRadarChart(
  doc: jsPDF,
  dimensionScores: Record<string, number>,
  benchmarkScores: Record<string, number>,
  cx: number,
  cy: number,
  radius: number
) {
  const dims = getDimensionsInOrder();
  const n = dims.length;
  const labelRadius = radius + 12;

  // Grid: 5 niveles (1 a 5)
  doc.setDrawColor(FORJA.gray200[0], FORJA.gray200[1], FORJA.gray200[2]);
  doc.setLineWidth(0.2);
  for (let level = 1; level <= 5; level++) {
    const r = (level / 5) * radius;
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < n; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      points.push({
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      });
    }
    for (let i = 0; i < points.length; i++) {
      const next = (i + 1) % points.length;
      doc.line(points[i].x, points[i].y, points[next].x, points[next].y);
    }
  }

  // Ejes
  doc.setDrawColor(FORJA.gray200[0], FORJA.gray200[1], FORJA.gray200[2]);
  for (let i = 0; i < n; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    doc.line(
      cx,
      cy,
      cx + radius * Math.cos(angle),
      cy + radius * Math.sin(angle)
    );
  }

  // 1) Polígono BENCHMARK (dibujar primero, detrás)
  const benchmarkPoints: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < n; i++) {
    const score = benchmarkScores[dims[i].key] ?? 3;
    const r = (score / 5) * radius;
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    benchmarkPoints.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    });
  }
  doc.setDrawColor(FORJA.orange[0], FORJA.orange[1], FORJA.orange[2]);
  doc.setLineWidth(0.5);
  doc.setLineDashPattern([3, 2], 0);
  doc.moveTo(benchmarkPoints[0].x, benchmarkPoints[0].y);
  for (let i = 1; i < benchmarkPoints.length; i++) {
    doc.lineTo(benchmarkPoints[i].x, benchmarkPoints[i].y);
  }
  doc.close();
  doc.stroke();
  doc.setLineDashPattern([], 0);

  // 2) Polígono Tu empresa (solo borde para no tapar la línea del benchmark)
  const dataPoints: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < n; i++) {
    const score = dimensionScores[dims[i].key] || 0;
    const r = (score / 5) * radius;
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    dataPoints.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    });
  }
  doc.setDrawColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.setLineWidth(0.8);
  doc.moveTo(dataPoints[0].x, dataPoints[0].y);
  for (let i = 1; i < dataPoints.length; i++) {
    doc.lineTo(dataPoints[i].x, dataPoints[i].y);
  }
  doc.close();
  doc.stroke();

  // Etiquetas
  doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
  doc.setFontSize(6);
  doc.setFont("helvetica", "normal");
  for (let i = 0; i < n; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const tx = cx + labelRadius * Math.cos(angle);
    const ty = cy + labelRadius * Math.sin(angle);
    const label = RADAR_LABELS[dims[i].key] || dims[i].name.slice(0, 8);
    const align: "left" | "center" | "right" =
      Math.abs(Math.cos(angle)) < 0.35
        ? "center"
        : Math.cos(angle) > 0
          ? "left"
          : "right";
    doc.text(label, tx, ty, { align });
  }
}

// Descripción breve según nivel de madurez (para el PDF)
function getDescripcionSegunResultado(result: EvaluationResult): string[] {
  const bullets: string[] = [];
  const { overall, maturityLabel, dimensionScores } = result;
  const dims = getDimensionsInOrder();
  const conBrecha = dims
    .map((d) => ({
      name: d.name,
      score: dimensionScores[d.key] || 0,
      benchmark: BENCHMARK_SCORES[d.key] || 3,
    }))
    .filter((x) => x.benchmark - x.score > 0.3)
    .sort((a, b) => b.benchmark - b.score - (a.benchmark - a.score))
    .slice(0, 3);

  if (overall < 2) {
    bullets.push(
      "Tu empresa tiene un gran potencial de mejora en varias dimensiones. Priorizar estrategia, gobierno y operaciones suele generar el mayor impacto en esta etapa."
    );
  } else if (overall < 3.5) {
    bullets.push(
      "Estás en una fase de consolidación. Fortalecer las áreas con mayor brecha respecto al benchmark te acercará a un nivel de gestión más sólido."
    );
  } else {
    bullets.push(
      "Tu nivel de madurez te permite enfocarte en optimización e innovación. Mantener y profundizar en las dimensiones más fuertes refuerza tu ventaja competitiva."
    );
  }

  if (conBrecha.length > 0) {
    bullets.push(
      `Las dimensiones con mayor oportunidad de mejora en tu caso son: ${conBrecha.map((d) => d.name).join(", ")}.`
    );
  }

  bullets.push(
    "Este reporte es un punto de partida. ForjaConsulting puede ayudarte a diseñar un plan de acción a la medida de tu empresa."
  );
  return bullets;
}

export function generateEvaluationPDF(
  result: EvaluationResult,
  companyInfo: CompanyInfo,
  answers: Record<string, number>,
  logoDataUrl?: string
) {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - margin * 2;
  let y = 12;

  // ---------- ENCABEZADO PRIMERA PÁGINA: logo izquierda, fondo claro, título azul ----------
  const headerH = 38;
  doc.setFillColor(248, 247, 245);
  doc.rect(0, 0, pageWidth, headerH, "F");
  doc.setDrawColor(FORJA.gray200[0], FORJA.gray200[1], FORJA.gray200[2]);
  doc.setLineWidth(0.3);
  doc.line(0, headerH, pageWidth, headerH);

  if (logoDataUrl) {
    try {
      const logoW = 50;
      const logoH = 16;
      const logoX = margin;
      const logoY = (headerH - logoH) / 2;
      doc.addImage(logoDataUrl, "PNG", logoX, logoY, logoW, logoH);
    } catch {
      // si falla la imagen, se sigue sin logo
    }
  }

  const textLeft = margin + 54;
  doc.setTextColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("Evaluación de Madurez Empresarial", textLeft, headerH / 2 + 4);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
  doc.text("Reporte personalizado de resultados", margin, 46);

  y = 54;
  doc.setFillColor(FORJA.gray100[0], FORJA.gray100[1], FORJA.gray100[2]);
  doc.roundedRect(margin, y, contentWidth, 32, 3, 3, "F");
  doc.setDrawColor(FORJA.gray200[0], FORJA.gray200[1], FORJA.gray200[2]);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, contentWidth, 32, 3, 3, "S");

  doc.setTextColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(companyInfo.name || "Empresa", margin + 12, y + 12);

  doc.setTextColor(FORJA.gray500[0], FORJA.gray500[1], FORJA.gray500[2]);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(`Sector: ${companyInfo.sector || "—"}  ·  Tamaño: ${companyInfo.size || "—"}`, margin + 12, y + 22);
  const today = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  doc.text(`Fecha del reporte: ${today}`, margin + 12, y + 28);

  y += 44;

  // ---------- SECCIÓN: TU PERFIL DE MADUREZ (score + descripción) ----------
  doc.setTextColor(FORJA.gray900[0], FORJA.gray900[1], FORJA.gray900[2]);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Tu perfil de madurez", margin, y);

  y += 10;

  const scoreColor = getScoreColor(result.overall);
  const circleX = margin + 28;
  const circleY = y + 18;
  doc.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
  doc.circle(circleX, circleY, 18, "F");
  doc.setDrawColor(FORJA.white[0], FORJA.white[1], FORJA.white[2]);
  doc.setLineWidth(0.5);
  doc.circle(circleX, circleY, 18, "S");

  doc.setTextColor(FORJA.white[0], FORJA.white[1], FORJA.white[2]);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(result.overall.toFixed(1), circleX, circleY + 1, { align: "center" });
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("/ 5.0", circleX, circleY + 8, { align: "center" });

  doc.setTextColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`Nivel: ${result.maturityLabel}`, margin + 58, circleY - 4);
  doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  const msgLines = doc.splitTextToSize(result.maturityMessage, contentWidth - 62);
  doc.text(msgLines, margin + 58, circleY + 6);

  y += 50;

  // ---------- DIAGRAMA DE RED (RADAR) ----------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(FORJA.gray900[0], FORJA.gray900[1], FORJA.gray900[2]);
  doc.text("Diagrama de madurez por dimensiones", margin, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(FORJA.gray500[0], FORJA.gray500[1], FORJA.gray500[2]);
  doc.text("Tu empresa vs. benchmark de mercado (PYMEs LATAM). Escala 1-5 por dimensión.", margin, y + 5);

  const radarCx = margin + contentWidth / 2;
  const radarCy = y + 52;
  const radarR = Math.min(46, contentWidth / 2 - 16);
  drawRadarChart(doc, result.dimensionScores, BENCHMARK_SCORES, radarCx, radarCy, radarR);

  // Leyenda bajo el radar
  const legendY = radarCy + radarR + 16;
  doc.setDrawColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.setLineWidth(0.8);
  doc.setLineDashPattern([], 0);
  doc.line(margin, legendY, margin + 14, legendY);
  doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Tu empresa", margin + 18, legendY + 1);

  doc.setDrawColor(FORJA.orange[0], FORJA.orange[1], FORJA.orange[2]);
  doc.setLineWidth(0.5);
  doc.setLineDashPattern([3, 2], 0);
  doc.line(margin + 55, legendY, margin + 69, legendY);
  doc.setLineDashPattern([], 0);
  doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
  doc.text("Benchmark mercado", margin + 73, legendY + 1);

  // ---------- PÁGINA 2: RESULTADOS POR PILAR ----------
  doc.addPage();
  y = 14;

  doc.setFillColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.rect(margin, y, contentWidth, 12, "F");
  doc.setTextColor(FORJA.white[0], FORJA.white[1], FORJA.white[2]);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Resultados por pilar y dimensión", margin + 6, y + 8);

  y += 22;

  const nameColWidth = 72;
  const rightColWidth = 26;
  const barX = margin + nameColWidth + 4;
  const barWidth = contentWidth - nameColWidth - 4 - rightColWidth - 4;

  for (const pillar of PILLARS) {
    const score = result.pillarScores[pillar.key] || 0;
    const level = getMaturityLevel(score);
    const pillarColor = hexToRgb(pillar.color);

    if (y > 255) {
      doc.addPage();
      y = 14;
    }

    doc.setFillColor(pillarColor[0], pillarColor[1], pillarColor[2]);
    doc.rect(margin, y, 4, 28, "F");

    doc.setTextColor(FORJA.gray900[0], FORJA.gray900[1], FORJA.gray900[2]);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(pillar.name, margin + 10, y + 8);

    const scoreColorP = getScoreColor(score);
    doc.setTextColor(scoreColorP[0], scoreColorP[1], scoreColorP[2]);
    doc.setFontSize(14);
    doc.text(score.toFixed(1), margin + contentWidth, y + 8, { align: "right" });
    doc.setTextColor(FORJA.gray500[0], FORJA.gray500[1], FORJA.gray500[2]);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(level.label, margin + contentWidth, y + 14, { align: "right" });

    let dimY = y + 20;
    for (const dim of pillar.dimensions) {
      const dimScore = result.dimensionScores[dim.key] || 0;
      const benchmark = BENCHMARK_SCORES[dim.key] ?? 3;
      const dimColor = getScoreColor(dimScore);

      doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
      doc.setFontSize(9);
      doc.text(`  ${dim.name}`, margin + 10, dimY);

      doc.setFillColor(FORJA.gray100[0], FORJA.gray100[1], FORJA.gray100[2]);
      doc.roundedRect(barX, dimY - 3.5, barWidth, 5, 1, 1, "F");
      doc.setFillColor(dimColor[0], dimColor[1], dimColor[2]);
      doc.roundedRect(
        barX,
        dimY - 3.5,
        Math.max(2, (dimScore / 5) * barWidth),
        5,
        1,
        1,
        "F"
      );

      doc.setTextColor(dimColor[0], dimColor[1], dimColor[2]);
      doc.setFont("helvetica", "bold");
      doc.text(`${dimScore.toFixed(1)}`, barX + barWidth + 4, dimY);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(FORJA.gray500[0], FORJA.gray500[1], FORJA.gray500[2]);
      doc.setFontSize(7);
      doc.text(`ref. ${benchmark.toFixed(1)}`, barX + barWidth + 18, dimY);

      dimY += 8;
    }
    y = dimY + 6;
  }

  // ---------- PÁGINA 3: TABLA DETALLE DIMENSIONES ----------
  doc.addPage();
  y = 14;

  doc.setFillColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.rect(margin, y, contentWidth, 12, "F");
  doc.setTextColor(FORJA.white[0], FORJA.white[1], FORJA.white[2]);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Detalle de dimensiones y brecha vs. benchmark", margin + 6, y + 8);

  y += 18;

  const tableData: Array<[string, string, string, string, string]> = [];
  for (const pillar of PILLARS) {
    for (const dim of pillar.dimensions) {
      const dimScore = result.dimensionScores[dim.key] || 0;
      const benchmark = BENCHMARK_SCORES[dim.key] ?? 3;
      const gap = benchmark - dimScore;
      tableData.push([
        pillar.name,
        dim.name,
        dimScore.toFixed(1),
        benchmark.toFixed(1),
        gap > 0 ? `-${gap.toFixed(1)}` : `+${Math.abs(gap).toFixed(1)}`,
      ]);
    }
  }

  autoTable(doc, {
    startY: y,
    head: [["Pilar", "Dimensión", "Tu score", "Benchmark", "Brecha"]],
    body: tableData,
    margin: { left: margin, right: margin },
    headStyles: {
      fillColor: [FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]],
      textColor: [255, 255, 255],
      fontSize: 9,
      fontStyle: "bold",
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [51, 65, 85],
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 32 },
      2: { halign: "center", cellWidth: 22 },
      3: { halign: "center", cellWidth: 24 },
      4: { halign: "center", cellWidth: 22 },
    },
    didParseCell: (data) => {
      if (data.section === "body" && data.column.index === 4) {
        const val = String(data.cell.raw);
        if (val.startsWith("-")) {
          data.cell.styles.textColor = [239, 68, 68];
        } else {
          data.cell.styles.textColor = [34, 197, 94];
        }
      }
      if (data.section === "body" && data.column.index === 2) {
        const score = parseFloat(String(data.cell.raw));
        const color = getScoreColor(score);
        data.cell.styles.textColor = color;
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  // ---------- PÁGINA 4: RECOMENDACIONES ----------
  doc.addPage();
  y = 14;

  doc.setFillColor(FORJA.navy[0], FORJA.navy[1], FORJA.navy[2]);
  doc.rect(margin, y, contentWidth, 12, "F");
  doc.setTextColor(FORJA.white[0], FORJA.white[1], FORJA.white[2]);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Recomendaciones priorizadas", margin + 6, y + 8);

  y += 24;

  const priorityStyles: Record<string, { color: [number, number, number]; label: string }> = {
    critico: { color: [239, 68, 68], label: "Crítico" },
    importante: { color: [249, 115, 22], label: "Importante" },
    sugerido: { color: [34, 197, 94], label: "Sugerido" },
  };

  for (const rec of result.recommendations) {
    if (y > 258) {
      doc.addPage();
      y = 14;
    }
    const style = priorityStyles[rec.priority] || priorityStyles.sugerido;

    doc.setFillColor(style.color[0], style.color[1], style.color[2]);
    doc.rect(margin, y, 3, 8, "F");

    doc.setTextColor(FORJA.gray900[0], FORJA.gray900[1], FORJA.gray900[2]);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(rec.dimension, margin + 10, y + 5);

    doc.setTextColor(style.color[0], style.color[1], style.color[2]);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(
      `${style.label}  ·  Score: ${rec.score.toFixed(1)}`,
      pageWidth - margin,
      y + 5,
      { align: "right" }
    );
    y += 10;

    for (const action of rec.actions) {
      if (y > 278) {
        doc.addPage();
        y = 14;
      }
      doc.setTextColor(FORJA.gray700[0], FORJA.gray700[1], FORJA.gray700[2]);
      doc.setFontSize(9);
      const actionLines = doc.splitTextToSize(`  • ${action}`, contentWidth - 14);
      doc.text(actionLines, margin + 10, y);
      y += actionLines.length * 5 + 2;
    }
    y += 8;
  }

  // ---------- PIE DE PÁGINA EN TODAS ----------
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(FORJA.gray200[0], FORJA.gray200[1], FORJA.gray200[2]);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
    doc.setTextColor(FORJA.gray500[0], FORJA.gray500[1], FORJA.gray500[2]);
    doc.setFontSize(7);
    doc.setFont("helvetica", "normal");
    doc.text(
      "ForjaConsulting · Evaluación de Madurez Empresarial",
      margin,
      pageHeight - 8
    );
    doc.text(
      `Página ${i} de ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: "right" }
    );
  }

  const fileName = `Evaluacion_Madurez_${(companyInfo.name || "empresa").replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}
