"use client";

import { cn } from "@/lib/utils";
import type { AnalysisInput } from "@/types/analysis";

const TIME_SLOTS = [
  { name: "자시", range: "23:00~01:00", hour: 23 },
  { name: "축시", range: "01:00~03:00", hour: 1 },
  { name: "인시", range: "03:00~05:00", hour: 3 },
  { name: "묘시", range: "05:00~07:00", hour: 5 },
  { name: "진시", range: "07:00~09:00", hour: 7 },
  { name: "사시", range: "09:00~11:00", hour: 9 },
  { name: "오시", range: "11:00~13:00", hour: 11 },
  { name: "미시", range: "13:00~15:00", hour: 13 },
  { name: "신시", range: "15:00~17:00", hour: 15 },
  { name: "유시", range: "17:00~19:00", hour: 17 },
  { name: "술시", range: "19:00~21:00", hour: 19 },
  { name: "해시", range: "21:00~23:00", hour: 21 },
] as const;

interface BirthTimeStepProps {
  data: Partial<AnalysisInput>;
  onUpdate: (updates: Partial<AnalysisInput>) => void;
}

export function BirthTimeStep({ data, onUpdate }: BirthTimeStepProps) {
  const isUnknown = data.birthHour === null;

  return (
    <div className="flex flex-col gap-4.5">
      <div className="text-center">
        <h2 className="font-serif text-lg text-foreground md:text-xl">
          <span className="hand-underline">태어난 시간을 알려주세요</span>
        </h2>
        <p className="mt-1.5 text-xs text-muted-foreground md:text-sm">
          정확한 시간을 모르셔도 괜찮아요
        </p>
      </div>

      <button
        type="button"
        onClick={() => onUpdate({ birthHour: null })}
        aria-pressed={isUnknown}
        className={cn(
          "w-full rounded-xl border-2 border-dashed px-4 py-2 text-center transition-all",
          "font-hand text-sm",
          isUnknown
            ? "border-primary bg-primary/10 text-primary sticker-shadow ring-2 ring-primary/30"
            : "border-muted-foreground/30 text-muted-foreground hover:border-primary/50"
        )}
      >
        모름
      </button>

      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
        {TIME_SLOTS.map((slot) => {
          const isSelected =
            !isUnknown && data.birthHour === slot.hour;

          return (
            <button
              key={slot.hour}
              type="button"
              onClick={() => onUpdate({ birthHour: slot.hour })}
              aria-label={`${slot.name} (${slot.range})`}
              aria-pressed={isSelected}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl border px-1 py-1.5 transition-all",
                "wobbly-card",
                isSelected
                  ? "border-primary bg-primary/10 text-primary sticker-shadow ring-2 ring-primary/30"
                  : "border-muted-foreground/20 text-foreground hover:border-primary/40 hover:bg-primary/5"
              )}
            >
              <span className="font-serif text-sm font-medium">
                {slot.name}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {slot.range}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
