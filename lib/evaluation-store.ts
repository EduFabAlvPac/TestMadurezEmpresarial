"use client";

import { QUESTIONS, PILLARS, getMaturityLevel, generateRecommendations, type MaturityLevelKey } from "./evaluation-data";
import type { PasoAData, PasoBData } from "./evaluacion-schema";

export interface CompanyInfo {
  name: string;
  sector: string;
  size: string;
  contact: string;
}

export interface LeadFormData {
  pasoA: PasoAData;
  pasoB: PasoBData;
}

export function companyInfoFromLeadData(pasoA: PasoAData, pasoB: PasoBData): CompanyInfo {
  return {
    name: pasoA.nombreEmpresa,
    sector: pasoA.sector,
    size: pasoA.tamano,
    contact: pasoB.emailCorporativo,
  };
}

export interface EvaluationState {
  step: "landing" | "form" | "evaluation" | "results";
  companyInfo: CompanyInfo;
  leadData?: LeadFormData;
  answers: Record<string, number>;
  currentQuestionIndex: number;
}

export interface EvaluationResult {
  overall: number;
  pillarScores: Record<string, number>;
  dimensionScores: Record<string, number>;
  maturityLevel: MaturityLevelKey;
  maturityLabel: string;
  maturityColor: string;
  maturityMessage: string;
  recommendations: Array<{
    dimension: string;
    dimensionKey: string;
    priority: "critico" | "importante" | "sugerido";
    score: number;
    actions: string[];
  }>;
}

const STORAGE_KEY = "pilares_eval_state";

export function loadState(): EvaluationState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore
  }
  return getDefaultState();
}

export function saveState(state: EvaluationState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function clearState() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getDefaultState(): EvaluationState {
  return {
    step: "landing",
    companyInfo: { name: "", sector: "", size: "", contact: "" },
    leadData: undefined,
    answers: {},
    currentQuestionIndex: 0,
  };
}

export function calculateResults(answers: Record<string, number>): EvaluationResult {
  const dimensionScores: Record<string, number> = {};
  const pillarScores: Record<string, number> = {};

  // Calculate dimension scores
  for (const pillar of PILLARS) {
    for (const dimension of pillar.dimensions) {
      const dimQuestions = QUESTIONS.filter((q) => q.dimensionKey === dimension.key);
      const dimAnswers = dimQuestions.map((q) => answers[q.id] || 0).filter((a) => a > 0);
      dimensionScores[dimension.key] = dimAnswers.length > 0 ? dimAnswers.reduce((s, v) => s + v, 0) / dimAnswers.length : 0;
    }
  }

  // Calculate pillar scores
  for (const pillar of PILLARS) {
    const pillarDimScores = pillar.dimensions.map((d) => dimensionScores[d.key]).filter((s) => s > 0);
    pillarScores[pillar.key] = pillarDimScores.length > 0 ? pillarDimScores.reduce((s, v) => s + v, 0) / pillarDimScores.length : 0;
  }

  // Overall score
  const validPillarScores = Object.values(pillarScores).filter((s) => s > 0);
  const overall = validPillarScores.length > 0 ? validPillarScores.reduce((s, v) => s + v, 0) / validPillarScores.length : 0;

  const maturity = getMaturityLevel(overall);
  const recommendations = generateRecommendations(dimensionScores);

  const messages: Record<MaturityLevelKey, string> = {
    INICIAL: "Tu empresa esta en las etapas iniciales de formalizacion. Existe una gran oportunidad de crecimiento al establecer procesos basicos.",
    EN_DESARROLLO: "Tu empresa esta dando pasos importantes hacia la profesionalizacion. Es momento de consolidar lo que funciona.",
    GESTIONADO: "Tu empresa tiene una base solida de gestion. El siguiente paso es optimizar y buscar la excelencia.",
    OPTIMIZADO: "Tu empresa demuestra un alto nivel de madurez. Estas bien posicionado para escalar.",
    INNOVADOR: "Tu empresa opera a nivel de excelencia. Mantener este nivel requiere innovacion continua.",
  };

  return {
    overall: Math.round(overall * 100) / 100,
    pillarScores,
    dimensionScores,
    maturityLevel: maturity.key,
    maturityLabel: maturity.label,
    maturityColor: maturity.color,
    maturityMessage: messages[maturity.key],
    recommendations,
  };
}

export function getProgress(answers: Record<string, number>): {
  total: number;
  answered: number;
  percentage: number;
  currentPillar: string;
  currentDimension: string;
} {
  const total = QUESTIONS.length;
  const answered = Object.keys(answers).filter((k) => answers[k] > 0).length;
  const percentage = Math.round((answered / total) * 100);

  return {
    total,
    answered,
    percentage,
    currentPillar: "",
    currentDimension: "",
  };
}
