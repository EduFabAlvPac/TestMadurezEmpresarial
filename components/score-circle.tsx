"use client";

import { useEffect, useState } from "react";

interface ScoreCircleProps {
  score: number;
  maxScore?: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  label: string;
  animate?: boolean;
}

export function ScoreCircle({
  score,
  maxScore = 5,
  size = 200,
  strokeWidth = 12,
  color,
  label,
  animate = true,
}: ScoreCircleProps) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const [offset, setOffset] = useState(animate ? 283 : 0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = (score / maxScore) * 100;
  const targetOffset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    if (!animate) return;

    // Animate score number
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current * 100) / 100);
      }
    }, duration / steps);

    // Animate circle
    requestAnimationFrame(() => {
      setOffset(targetOffset);
    });

    return () => clearInterval(timer);
  }, [score, animate, targetOffset]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animate ? offset : targetOffset}
            style={{
              transition: animate ? "stroke-dashoffset 1.5s ease-out" : "none",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-4xl font-bold text-foreground">
            {displayScore.toFixed(1)}
          </span>
          <span className="text-xs text-muted-foreground">de {maxScore}.0</span>
        </div>
      </div>
      <div
        className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold"
        style={{ backgroundColor: `${color}18`, color }}
      >
        {label}
      </div>
    </div>
  );
}
