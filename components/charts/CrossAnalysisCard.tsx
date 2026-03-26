import { cn } from "@/lib/utils";
import { ELEMENTS } from "@/types/element";
import type { CrossAnalysis } from "@/types/analysis";
import {
  ELEMENT_BG_CLASSES,
  ELEMENT_TEXT_CLASSES,
  ELEMENT_BORDER_CLASSES,
} from "@/data/elements";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const GRADE_STYLES: Record<CrossAnalysis["confidence"], string> = {
  A: "border-green-600/40 bg-green-500/10 text-green-700",
  B: "border-blue-600/40 bg-blue-500/10 text-blue-700",
  C: "border-yellow-600/40 bg-yellow-500/10 text-yellow-700",
  D: "border-red-600/40 bg-red-500/10 text-red-700",
};

interface CrossAnalysisCardProps {
  cross: CrossAnalysis;
  className?: string;
}

export function CrossAnalysisCard({ cross, className }: CrossAnalysisCardProps) {
  const defEl = ELEMENTS[cross.deficientElement];
  const secEl = cross.secondaryElement
    ? ELEMENTS[cross.secondaryElement]
    : null;

  return (
    <Card quirky className={className}>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>오행 분석 결과</CardTitle>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn("text-xs font-bold", GRADE_STYLES[cross.confidence])}
            >
              {cross.confidence}등급
            </Badge>
            <span className="text-sm tabular-nums text-muted-foreground">
              {cross.confidenceScore}%
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div
          className={cn(
            "rounded-lg border-2 p-4",
            ELEMENT_BG_CLASSES[cross.deficientElement],
            ELEMENT_BORDER_CLASSES[cross.deficientElement]
          )}
        >
          <p className="mb-1 text-xs tracking-wider text-muted-foreground">
            부족한 기운
          </p>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span
              className={cn(
                "font-serif text-2xl font-bold hand-underline",
                ELEMENT_TEXT_CLASSES[cross.deficientElement]
              )}
            >
              {defEl.nameKo}({defEl.hanja})
            </span>
            <span className="text-sm text-muted-foreground">
              {defEl.meaning}
            </span>
          </div>
        </div>

        {secEl && cross.secondaryElement && (
          <div
            className={cn(
              "rounded-lg border p-3",
              ELEMENT_BG_CLASSES[cross.secondaryElement],
              ELEMENT_BORDER_CLASSES[cross.secondaryElement]
            )}
          >
            <p className="mb-0.5 text-xs tracking-wider text-muted-foreground">
              보조 기운
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                className={cn(
                  "text-lg font-semibold",
                  ELEMENT_TEXT_CLASSES[cross.secondaryElement]
                )}
              >
                {secEl.nameKo}({secEl.hanja})
              </span>
              <span className="text-xs text-muted-foreground">
                {secEl.meaning}
              </span>
            </div>
          </div>
        )}

        <blockquote className="border-l-2 border-primary/40 pl-4 font-serif text-sm italic leading-relaxed text-muted-foreground">
          {cross.narrative}
        </blockquote>
      </CardContent>
    </Card>
  );
}
