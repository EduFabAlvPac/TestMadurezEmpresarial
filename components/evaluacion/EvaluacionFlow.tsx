"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LeadCaptureForm } from "@/components/evaluacion/LeadCaptureForm";
import { QuestionFlow } from "@/components/question-flow";
import { ResultsDashboard } from "@/components/results-dashboard";
import {
  loadState,
  saveState,
  clearState,
  getDefaultState,
  calculateResults,
  companyInfoFromLeadData,
  type EvaluationState,
  type EvaluationResult,
} from "@/lib/evaluation-store";
import type { PasoAData, PasoBData } from "@/lib/evaluacion-schema";
import { cn } from "@/lib/utils";

function getInitialState(): {
  state: EvaluationState;
  result: EvaluationResult | null;
} {
  const saved = loadState();
  if (saved.step === "results") {
    return {
      state: { ...saved, step: "results" },
      result: calculateResults(saved.answers),
    };
  }
  const step = saved.step === "landing" ? "form" : saved.step;
  return {
    state: { ...saved, step },
    result: null,
  };
}

export function EvaluacionFlow() {
  const router = useRouter();
  const [boot] = useState(getInitialState);
  const [state, setState] = useState<EvaluationState>(() => boot.state);
  const [result, setResult] = useState<EvaluationResult | null>(() => boot.result);
  const isLoaded = true;

  useEffect(() => {
    if (isLoaded) saveState(state);
  }, [state, isLoaded]);

  const startEvaluation = useCallback((pasoA: PasoAData, pasoB: PasoBData) => {
    const companyInfo = companyInfoFromLeadData(pasoA, pasoB);
    setState((prev) => ({
      ...prev,
      step: "evaluation",
      companyInfo,
      leadData: { pasoA, pasoB },
    }));
  }, []);

  const handleAnswer = useCallback((questionId: string, value: number) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  }, []);

  const handleIndexChange = useCallback((index: number) => {
    setState((prev) => ({ ...prev, currentQuestionIndex: index }));
  }, []);

  const handleComplete = useCallback(() => {
    const r = calculateResults(state.answers);
    setResult(r);
    setState((prev) => ({ ...prev, step: "results" }));
  }, [state.answers]);

  const handleSaveAndExit = useCallback(() => {
    saveState(state);
    setState((prev) => ({ ...prev, step: "form" }));
  }, [state]);

  const handleRestart = useCallback(() => {
    clearState();
    const fresh = getDefaultState();
    setState({ ...fresh, step: "form" });
    setResult(null);
  }, []);

  const goToHome = useCallback(() => {
    router.push("/");
  }, [router]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-forja-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Barra superior con "Volver al inicio" */}
      <header className="sticky top-0 z-10 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-4">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium text-muted-foreground transition hover:text-forja-blue",
            )}
          >
            ← Volver al inicio
          </Link>
          <div className="flex items-center gap-2">
            <Image
              src="/Logo_Icono-Sin-Fondo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <span className="font-heading text-sm font-semibold text-forja-navy">
              Evaluación de Madurez
            </span>
          </div>
        </div>
      </header>

      {state.step === "form" && (
        <LeadCaptureForm
          initialPasoA={state.leadData?.pasoA}
          initialPasoB={state.leadData?.pasoB}
          onSubmit={startEvaluation}
          onBack={goToHome}
        />
      )}

      {state.step === "evaluation" && (
        <QuestionFlow
          answers={state.answers}
          currentIndex={state.currentQuestionIndex}
          onAnswer={handleAnswer}
          onIndexChange={handleIndexChange}
          onComplete={handleComplete}
          onSaveAndExit={handleSaveAndExit}
        />
      )}

      {state.step === "results" && result && (
        <ResultsDashboard
          result={result}
          companyInfo={state.companyInfo}
          answers={state.answers}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
