"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { ELEMENTS, ELEMENT_KEYS, type ElementKey } from "@/types/element";
import { ELEMENT_TEXT_CLASSES } from "@/data/elements";
import type { AnalysisResult } from "@/types/analysis";

const TOTAL_SLOTS = 8;
const SLOT_KEYS = Array.from({ length: TOTAL_SLOTS }, (_, i) => i);

const ELEMENT_GRADIENT: Record<ElementKey, string> = {
  mok: "from-el-mok/10 via-el-mok/5 to-transparent",
  hwa: "from-el-hwa/10 via-el-hwa/5 to-transparent",
  to: "from-el-to/10 via-el-to/5 to-transparent",
  geum: "from-el-geum/10 via-el-geum/5 to-transparent",
  su: "from-el-su/10 via-el-su/5 to-transparent",
};

interface ShareCardProps {
  result: AnalysisResult & { reading?: string };
  format?: "story" | "square";
  className?: string;
}

export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  function ShareCard({ result, format = "story", className }, ref) {
    const { cross, characterType } = result;
    const defEl = ELEMENTS[cross.deficientElement];

    const reading = (result as AnalysisResult & { reading?: string }).reading;
    const firstSentence =
      reading?.split(/(?<=[.!?])\s/)[0] ??
      cross.narrative.split(/(?<=[.!?])\s/)[0] ??
      cross.narrative;



    const isStory = format === "story";

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${characterType.name} - ${defEl.nameKo}(${defEl.hanja}) 오행 분석 결과 공유 카드`}
        className={cn(
          "relative flex flex-col overflow-hidden",
          isStory ? "aspect-[9/16] w-80" : "aspect-square w-80",
          "max-w-full",
          "wobbly-card paper-shadow grain-overlay",
          "bg-card text-card-foreground",
          "border-2 border-foreground/8",
          className,
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-b",
            ELEMENT_GRADIENT[cross.deficientElement],
          )}
        />

        <div
          className={cn(
            "h-1.5 w-full shrink-0",
          )}
          style={{ backgroundColor: defEl.cssVar }}
        />

        <div
          className={cn(
            "relative flex flex-1 flex-col justify-between",
            isStory ? "gap-5 px-7 py-6" : "gap-3 px-6 py-5",
          )}
        >
          <header className="text-center">
            <p className="font-serif text-lg tracking-widest text-foreground/60">
              변화{" "}
              <span className="text-sm text-muted-foreground/50">變化</span>
            </p>
          </header>

          <section className="text-center">
            <p
              className={cn(
                "font-serif font-bold tracking-tight",
                isStory ? "text-3xl" : "text-2xl",
                ELEMENT_TEXT_CLASSES[cross.deficientElement],
              )}
            >
              {characterType.name}
            </p>
            <p className="mt-2 font-hand text-sm leading-relaxed text-muted-foreground">
              {characterType.oneLiner}
            </p>
          </section>

          <div className="flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-foreground/8" />
            <span
              className={cn(
                "font-serif text-xs tracking-widest text-muted-foreground/40",
              )}
            >
              五行
            </span>
            <div className="h-px flex-1 bg-foreground/8" />
          </div>

          <section className="text-center">
            <p className="text-xs text-muted-foreground/70">
              부족한 기운
            </p>
            <p
              className={cn(
                "mt-1.5 font-serif font-bold",
                isStory ? "text-5xl" : "text-4xl",
                ELEMENT_TEXT_CLASSES[cross.deficientElement],
              )}
            >
              {defEl.hanja}
            </p>
            <p
              className={cn(
                "mt-1 text-sm font-medium",
                ELEMENT_TEXT_CLASSES[cross.deficientElement],
              )}
            >
              {defEl.nameKo}
            </p>
            <p className="mt-1 text-xs text-muted-foreground/60">
              {defEl.meaning}
            </p>
          </section>

          <section className={cn("space-y-1.5", isStory ? "px-4" : "px-2")}>
            {ELEMENT_KEYS.map((key) => {
              const el = ELEMENTS[key];
              const score = cross.combinedScores[key];
              const isDeficient = key === cross.deficientElement;

              return (
                <div key={key} className="flex items-center gap-2 text-xs">
                  <span
                    className={cn(
                      "w-7 shrink-0 text-right font-serif font-medium",
                      isDeficient
                        ? ELEMENT_TEXT_CLASSES[key]
                        : "text-muted-foreground/60",
                    )}
                  >
                    {el.hanja}
                  </span>
                  <div className="flex flex-1 items-center gap-[3px]">
                    {SLOT_KEYS.map((slotIdx) => (
                      <div
                        key={slotIdx}
                        className="rounded-full"
                        style={{
                          width: isStory ? 6 : 5,
                          height: isStory ? 6 : 5,
                          background:
                            slotIdx < score
                              ? el.cssVar
                              : isDeficient
                                ? `color-mix(in oklch, ${el.cssVar} 20%, transparent)`
                                : "color-mix(in oklch, var(--color-foreground) 10%, transparent)",
                          opacity: slotIdx < score ? (isDeficient ? 1 : 0.6) : 1,
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className={cn(
                      "w-5 shrink-0 text-right text-[10px] tabular-nums",
                      isDeficient
                        ? ELEMENT_TEXT_CLASSES[key]
                        : "text-muted-foreground/50",
                    )}
                  >
                    {score}
                  </span>
                </div>
              );
            })}
          </section>

          {isStory && (
            <p className="line-clamp-3 text-center font-hand text-sm leading-relaxed text-muted-foreground/80">
              {firstSentence}
            </p>
          )}

          <footer className="mt-auto text-center">
            <div className="h-px w-full bg-foreground/6" />
            <p className="mt-3 text-xs font-medium text-foreground/50">
              나도 분석해보기
            </p>
            <p className="mt-0.5 font-serif text-[11px] tracking-wider text-muted-foreground/40">
              byeonhwa.kr
            </p>
          </footer>
        </div>

        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: defEl.cssVar }}
        />
      </div>
    );
  },
);
