"use client";

import { useState, useCallback, useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Save,
  ChevronRight,
  BookOpen,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QUESTIONS, PILLARS } from "@/lib/evaluation-data";

const LEVEL_HOVER_COLORS: Record<number, { border: string; bg: string; badge: string; text: string }> = {
  1: { border: "#ef4444", bg: "rgba(239,68,68,0.08)", badge: "#ef4444", text: "#dc2626" },
  2: { border: "#f97316", bg: "rgba(249,115,22,0.08)", badge: "#f97316", text: "#ea580c" },
  3: { border: "#eab308", bg: "rgba(234,179,8,0.08)", badge: "#eab308", text: "#ca8a04" },
  4: { border: "#33487A", bg: "rgba(51,72,122,0.08)", badge: "#33487A", text: "#27325A" },
  5: { border: "#22c55e", bg: "rgba(34,197,94,0.08)", badge: "#22c55e", text: "#16a34a" },
};

interface QuestionFlowProps {
  answers: Record<string, number>;
  currentIndex: number;
  onAnswer: (questionId: string, value: number) => void;
  onIndexChange: (index: number) => void;
  onComplete: () => void;
  onSaveAndExit: () => void;
}

export function QuestionFlow({
  answers,
  currentIndex,
  onAnswer,
  onIndexChange,
  onComplete,
  onSaveAndExit,
}: QuestionFlowProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [dismissedDimensionIntros, setDismissedDimensionIntros] = useState<Set<string>>(() => new Set());
  const [hoveredOption, setHoveredOption] = useState<number | null>(null);

  const question = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length;
  const answeredCount = Object.keys(answers).filter((k) => answers[k] > 0).length;
  const progressPercentage = Math.round((answeredCount / totalQuestions) * 100);

  const currentPillar = useMemo(
    () => PILLARS.find((p) => p.key === question.pillarKey),
    [question.pillarKey],
  );

  const currentDimension = useMemo(
    () => currentPillar?.dimensions.find((d) => d.key === question.dimensionKey),
    [currentPillar, question.dimensionKey],
  );

  const dimensionQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.dimensionKey === question.dimensionKey),
    [question.dimensionKey],
  );
  const questionInDimension =
    dimensionQuestions.findIndex((q) => q.id === question.id) + 1;

  // Detect if this is the first question in a new dimension
  const isFirstQuestionInDimension = useMemo(() => {
    if (currentIndex === 0) return true;
    const prevQuestion = QUESTIONS[currentIndex - 1];
    return prevQuestion.dimensionKey !== question.dimensionKey;
  }, [currentIndex, question.dimensionKey]);

  const showDimensionIntro =
    isFirstQuestionInDimension && !dismissedDimensionIntros.has(question.dimensionKey);

  const dismissDimensionIntro = useCallback(() => {
    setDismissedDimensionIntros((prev) => new Set(prev).add(question.dimensionKey));
  }, [question.dimensionKey]);

  const canGoNext = currentIndex < totalQuestions - 1;
  const canGoPrev = currentIndex > 0;
  const isLast = currentIndex === totalQuestions - 1;
  const allAnswered = answeredCount === totalQuestions;
  const currentAnswer = answers[question.id] || 0;

  const goNext = useCallback(() => {
    if (!canGoNext && allAnswered) {
      onComplete();
      return;
    }
    if (canGoNext) {
      setIsAnimating(true);
      setTimeout(() => {
        onIndexChange(currentIndex + 1);
        setIsAnimating(false);
      }, 150);
    }
  }, [canGoNext, currentIndex, onIndexChange, allAnswered, onComplete]);

  const goPrev = useCallback(() => {
    if (canGoPrev) {
      setIsAnimating(true);
      setTimeout(() => {
        onIndexChange(currentIndex - 1);
        setIsAnimating(false);
      }, 150);
    }
  }, [canGoPrev, currentIndex, onIndexChange]);

  const handleSelect = useCallback(
    (value: number) => {
      onAnswer(question.id, value);
      if (canGoNext) {
        setTimeout(() => {
          setIsAnimating(true);
          setTimeout(() => {
            onIndexChange(currentIndex + 1);
            setIsAnimating(false);
          }, 150);
        }, 300);
      }
    },
    [question.id, onAnswer, canGoNext, currentIndex, onIndexChange],
  );

  const pillarProgress = useMemo(() => {
    return PILLARS.map((p) => {
      const pQuestions = QUESTIONS.filter((q) => q.pillarKey === p.key);
      const pAnswered = pQuestions.filter((q) => answers[q.id] > 0).length;
      return {
        key: p.key,
        name: p.name,
        color: p.color,
        total: pQuestions.length,
        answered: pAnswered,
        isCurrent: p.key === question.pillarKey,
        isComplete: pAnswered === pQuestions.length,
      };
    });
  }, [answers, question.pillarKey]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-3">
          {/* Pillar progress dots */}
          <div className="mb-3 flex items-center gap-2">
            {pillarProgress.map((p) => (
              <div key={p.key} className="flex items-center gap-1.5">
                <div
                  className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                    p.isComplete
                      ? "min-w-8"
                      : p.isCurrent
                        ? "min-w-12"
                        : "min-w-6"
                  }`}
                  style={{
                    backgroundColor: p.isComplete
                      ? p.color
                      : p.isCurrent
                        ? `${p.color}60`
                        : `${p.color}25`,
                  }}
                >
                  {p.isCurrent && (
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(p.answered / p.total) * 100}%`,
                        backgroundColor: p.color,
                      }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span
                style={{ color: currentPillar?.color }}
                className="font-medium"
              >
                {question.pillar}
              </span>
              <ChevronRight className="h-3 w-3" />
              <span>{question.dimension}</span>
              <ChevronRight className="h-3 w-3" />
              <span>
                Pregunta {questionInDimension}/{dimensionQuestions.length}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                {answeredCount}/{totalQuestions}
              </span>
              <button
                onClick={onSaveAndExit}
                className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                type="button"
              >
                <Save className="h-3 w-3" />
                <span className="hidden sm:inline">Guardar</span>
              </button>
            </div>
          </div>

          <Progress value={progressPercentage} className="mt-2 h-1" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <div
          className={`w-full max-w-2xl transition-all duration-150 ${
            isAnimating
              ? "opacity-0 translate-x-4"
              : "opacity-100 translate-x-0"
          }`}
        >
          {/* Dimension Introduction Card — diseño profesional Forja */}
          {isFirstQuestionInDimension && showDimensionIntro && currentDimension && (
            <div
              className="mb-8 overflow-hidden rounded-2xl border border-border bg-card shadow-lg animate-fade-in"
              style={{
                borderLeftWidth: "4px",
                borderLeftColor: currentPillar?.color ?? "#33487A",
              }}
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${currentPillar?.color}12`,
                      borderWidth: "1px",
                      borderColor: `${currentPillar?.color}30`,
                    }}
                  >
                    <BookOpen
                      className="h-6 w-6"
                      style={{ color: currentPillar?.color }}
                      aria-hidden
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: currentPillar?.color }}
                    >
                      {question.pillar}
                    </p>
                    <h2 className="font-heading mt-1 text-xl font-bold text-forja-navy sm:text-2xl">
                      {currentDimension.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                  {currentDimension.description}
                </p>

                <div
                  className="mt-5 flex items-start gap-3 rounded-xl border border-border/80 bg-muted/40 p-4"
                  role="complementary"
                  aria-label="Por qué es importante"
                >
                  <Lightbulb
                    className="h-5 w-5 mt-0.5 flex-shrink-0 text-forja-orange"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Por qué es importante
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {currentDimension.importance}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {dimensionQuestions.length}
                    </span>{" "}
                    preguntas en esta dimensión
                  </p>
                  <Button
                    onClick={dismissDimensionIntro}
                    className="w-full gap-2 rounded-xl bg-forja-blue px-6 py-5 font-semibold text-white shadow-sm transition-colors hover:bg-forja-navy sm:w-auto"
                  >
                    Comenzar
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Question content (shown when intro is dismissed or not first question) */}
          {(!isFirstQuestionInDimension || !showDimensionIntro) && (
            <>
              {/* Dimension badge */}
              <div className="mb-6 flex items-center gap-2">
                <div
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: currentPillar?.color }}
                />
                <span className="text-sm font-medium text-muted-foreground">
                  {question.dimension}
                </span>
              </div>

              {/* Question text */}
              <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl leading-relaxed">
                {question.text}
              </h2>

              {/* Options with hover colors */}
              <div className="mt-8 flex flex-col gap-3">
                {question.options.map((option) => {
                  const isSelected = currentAnswer === option.value;
                  const isHovered = hoveredOption === option.value;
                  const hoverColor = LEVEL_HOVER_COLORS[option.value];

                  const borderColor = isSelected
                    ? hoverColor.border
                    : isHovered
                      ? hoverColor.border
                      : undefined;

                  const bgColor = isSelected
                    ? hoverColor.bg
                    : isHovered
                      ? hoverColor.bg
                      : undefined;

                  return (
                    <button
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      onMouseEnter={() => setHoveredOption(option.value)}
                      onMouseLeave={() => setHoveredOption(null)}
                      className={`group flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                        isSelected || isHovered
                          ? "shadow-md"
                          : "border-border bg-card hover:shadow-sm"
                      }`}
                      style={{
                        borderColor: borderColor,
                        backgroundColor: bgColor,
                      }}
                      type="button"
                    >
                      {/* Level indicator */}
                      <div
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-lg font-semibold transition-all duration-200 ${
                          isSelected || isHovered
                            ? ""
                            : "bg-muted text-muted-foreground"
                        }`}
                        style={
                          isSelected || isHovered
                            ? {
                                backgroundColor: hoverColor.badge,
                                color: "#ffffff",
                              }
                            : undefined
                        }
                      >
                        {option.value}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className="font-medium transition-colors duration-200"
                          style={{
                            color:
                              isSelected || isHovered
                                ? hoverColor.text
                                : undefined,
                          }}
                        >
                          {option.label}
                        </div>
                        <div className="mt-0.5 text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      </div>
                      {isSelected && (
                        <CheckCircle2
                          className="h-5 w-5 flex-shrink-0 mt-0.5"
                          style={{ color: hoverColor.border }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={goPrev}
                  disabled={!canGoPrev}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Anterior
                </Button>

                {isLast && allAnswered ? (
                  <Button onClick={onComplete} className="gap-2">
                    Ver Resultados
                    <CheckCircle2 className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={goNext}
                    disabled={!canGoNext}
                    className="gap-2"
                  >
                    Siguiente
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>

              {/* Question counter */}
              <div className="mt-6 text-center text-xs text-muted-foreground">
                Pregunta {currentIndex + 1} de {totalQuestions} &middot;{" "}
                {progressPercentage}% completado
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
