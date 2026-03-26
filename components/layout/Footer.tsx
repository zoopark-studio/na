"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const ELEMENT_COLORS = [
  "var(--el-mok)",
  "var(--el-hwa)",
  "var(--el-to)",
  "var(--el-geum)",
  "var(--el-su)",
] as const;

export function Footer({ className }: { className?: string }) {
  const [colorIndex, setColorIndex] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCycle = useCallback(() => {
    let idx = 0;
    setColorIndex(idx);
    intervalRef.current = setInterval(() => {
      idx = (idx + 1) % ELEMENT_COLORS.length;
      setColorIndex(idx);
    }, 400);
  }, []);

  const stopCycle = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setColorIndex(null);
  }, []);

  return (
    <footer
      className={cn(
        "border-t border-border/60 bg-muted/30 px-5 py-10 md:px-8 md:py-12",
        className
      )}
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <div>
          <p
            className="font-serif text-base font-bold tracking-tight text-foreground"
            onMouseEnter={startCycle}
            onMouseLeave={stopCycle}
          >
            <span
              className="transition-colors duration-300"
              style={
                colorIndex !== null
                  ? { color: ELEMENT_COLORS[colorIndex] }
                  : undefined
              }
            >
              변화
            </span>{" "}
            <span className="text-sm font-normal text-muted-foreground">
              變化
            </span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            당신에게 필요한 기운을 채우는 반려식물
          </p>
        </div>

        <p className="text-xs text-muted-foreground/70">
          {new Date().getFullYear()} 변화. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
