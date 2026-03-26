"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";
import { BirthDateStep } from "./steps/BirthDateStep";
import { BirthTimeStep } from "./steps/BirthTimeStep";
import { BirthLocationStep } from "./steps/BirthLocationStep";
import type { AnalysisInput } from "@/types/analysis";

const STEPS = [
  { label: "생년월일", step: 1 },
  { label: "태어난 시간", step: 2 },
  { label: "태어난 곳", step: 3 },
] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    filter: "blur(2px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    filter: "blur(2px)",
  }),
};

interface AnalyzeStepperProps {
  onSubmit: (data: AnalysisInput) => void;
}

export function AnalyzeStepper({ onSubmit }: AnalyzeStepperProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState<Partial<AnalysisInput>>({});

  const updateFormData = useCallback(
    (updates: Partial<AnalysisInput>) => {
      setFormData((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1: {
        const { birthYear, birthMonth, birthDay } = formData;
        return (
          birthYear !== undefined &&
          birthYear >= 1940 &&
          birthYear <= 2025 &&
          birthMonth !== undefined &&
          birthMonth >= 1 &&
          birthMonth <= 12 &&
          birthDay !== undefined &&
          birthDay >= 1 &&
          birthDay <= 31
        );
      }
      case 2:
        return formData.birthHour !== undefined;
      case 3:
        return formData.birthCity !== undefined && formData.birthCity !== "";
      default:
        return false;
    }
  };

  const goNext = () => {
    if (!isStepValid(currentStep)) return;
    if (currentStep < 3) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  };

  const handleSubmit = () => {
    if (!isStepValid(1) || !isStepValid(2) || !isStepValid(3)) return;

    onSubmit({
      birthYear: formData.birthYear!,
      birthMonth: formData.birthMonth!,
      birthDay: formData.birthDay!,
      birthHour: formData.birthHour ?? null,
      birthCity: formData.birthCity!,
      gender: formData.gender,
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5">
      <StepIndicator currentStep={currentStep} isStepValid={isStepValid} />

      <div className="relative min-h-[250px] md:min-h-[280px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {currentStep === 1 && (
              <BirthDateStep data={formData} onUpdate={updateFormData} />
            )}
            {currentStep === 2 && (
              <BirthTimeStep data={formData} onUpdate={updateFormData} />
            )}
            {currentStep === 3 && (
              <BirthLocationStep data={formData} onUpdate={updateFormData} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-2.5">
        {currentStep > 1 && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-10 flex-1"
            onClick={goBack}
          >
            이전
          </Button>
        )}
        {currentStep < 3 ? (
          <Button
            type="button"
            variant="primary-quirky"
            size="lg"
            className="h-10 flex-1"
            disabled={!isStepValid(currentStep)}
            onClick={goNext}
          >
            다음
          </Button>
        ) : (
          <Button
            type="button"
            variant="accent"
            size="lg"
            className="h-10 flex-1 text-sm"
            disabled={!isStepValid(currentStep)}
            onClick={handleSubmit}
          >
            분석하기
          </Button>
        )}
      </div>
    </div>
  );
}

function StepIndicator({
  currentStep,
  isStepValid,
}: {
  currentStep: number;
  isStepValid: (step: number) => boolean;
}) {
  return (
    <div className="flex items-center justify-center gap-0">
      {STEPS.map((s, idx) => {
        const isCompleted = s.step < currentStep && isStepValid(s.step);
        const isCurrent = s.step === currentStep;

        return (
          <div key={s.step} className="flex items-center" aria-current={isCurrent ? "step" : undefined}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 font-hand text-xs transition-all",
                  "wobbly-card",
                  isCurrent &&
                    "border-primary bg-primary text-primary-foreground sticker-shadow scale-105",
                  isCompleted &&
                    "border-primary bg-primary/15 text-primary",
                  !isCurrent &&
                    !isCompleted &&
                    "border-muted-foreground/30 text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <CheckIcon className="size-3.5" />
                ) : (
                  s.step
                )}
              </div>
              <span
                className={cn(
                  "whitespace-nowrap text-[11px] font-hand",
                  isCurrent && "text-primary font-medium",
                  !isCurrent && "text-muted-foreground"
                )}
              >
                {s.label}
              </span>
            </div>

            {idx < STEPS.length - 1 && (
              <svg
                viewBox="0 0 40 8"
                className="mx-1 -mt-4 h-2 w-8"
                aria-hidden="true"
              >
                <path
                  d="M0 4 Q10 1 20 5 T40 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  className={cn(
                    isStepValid(s.step)
                      ? "text-primary"
                      : "text-muted-foreground/30"
                  )}
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
