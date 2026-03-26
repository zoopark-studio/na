"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ELEMENTS, ELEMENT_KEYS, type ElementKey } from "@/types/element";
import type { ElementScores } from "@/types/analysis";

const TOTAL_SLOTS = 8;
const SLOT_KEYS = Array.from({ length: TOTAL_SLOTS }, (_, i) => i);
const TILTS = [1.2, -0.8, 0.6, -1.4, 1] as const;

interface ElementBarsProps {
  scores: ElementScores;
  deficientElement: ElementKey;
  className?: string;
}

function FilledDot({
  cssVar,
  rowIdx,
  slotIdx,
}: {
  cssVar: string;
  rowIdx: number;
  slotIdx: number;
}) {
  return (
    <motion.div
      className="wobbly-sm relative paper-shadow"
      style={{
        width: "clamp(20px, 8vw, 32px)",
        height: "clamp(20px, 8vw, 32px)",
        borderRadius: "50%",
        background: `color-mix(in oklch, ${cssVar} 70%, transparent)`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.35,
        delay: rowIdx * 0.08 + slotIdx * 0.04,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={{
        scale: 1.25,
        rotate: [0, -8, 8, -4, 0],
        transition: { type: "spring", stiffness: 500, damping: 12 },
      }}
    >
      <motion.div
        className="absolute inset-[3px] rounded-full"
        style={{
          background: `color-mix(in oklch, ${cssVar} 40%, white)`,
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.4 }}
        viewport={{ once: true }}
        transition={{ delay: rowIdx * 0.08 + slotIdx * 0.04 + 0.2 }}
      />
    </motion.div>
  );
}

function DeficientEmptyDot({
  cssVar,
  slotIdx,
}: {
  cssVar: string;
  slotIdx: number;
}) {
  return (
    <motion.div
      className="wobbly-sm border border-dashed"
      style={{
        width: "clamp(20px, 8vw, 32px)",
        height: "clamp(20px, 8vw, 32px)",
        borderRadius: "50%",
        background: "transparent",
        borderColor: `color-mix(in oklch, ${cssVar} 35%, transparent)`,
      }}
      animate={{
        opacity: [0.4, 0.8, 0.4],
        scale: [0.95, 1.05, 0.95],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: slotIdx * 0.15,
      }}
    />
  );
}

function NeutralEmptyDot({
  rowIdx,
  slotIdx,
}: {
  rowIdx: number;
  slotIdx: number;
}) {
  return (
    <motion.div
      className="wobbly-sm"
      style={{
        width: "clamp(20px, 8vw, 32px)",
        height: "clamp(20px, 8vw, 32px)",
        borderRadius: "50%",
        background: "color-mix(in oklch, var(--color-muted) 60%, transparent)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.35,
        delay: rowIdx * 0.08 + slotIdx * 0.04,
        ease: [0.34, 1.56, 0.64, 1],
      }}
    />
  );
}

export function ElementBars({
  scores,
  deficientElement,
  className,
}: ElementBarsProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {ELEMENT_KEYS.map((key, rowIdx) => {
        const el = ELEMENTS[key];
        const count = scores[key];
        const isDeficient = key === deficientElement;

        return (
          <motion.div
            key={key}
            className={cn(
              "group relative flex items-center gap-2.5 rounded-2xl px-3 py-2.5 transition-colors",
              isDeficient
                ? "bg-muted/60 ring-1 ring-dashed ring-foreground/10"
                : "hover:bg-muted/30",
            )}
            style={{
              transform: `rotate(${TILTS[rowIdx]}deg)`,
            }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{
              duration: 0.5,
              delay: rowIdx * 0.08,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            whileHover={{
              rotate: 0,
              scale: 1.02,
              transition: { type: "spring", stiffness: 400, damping: 20 },
            }}
          >
            <div className="flex w-14 shrink-0 flex-col items-center gap-0.5">
              <motion.span
                className="select-none font-serif text-lg font-bold leading-none"
                style={{ color: el.cssVar }}
                whileHover={{
                  rotate: [0, -10, 10, -5, 0],
                  scale: 1.2,
                  transition: { duration: 0.5 },
                }}
              >
                {el.hanja}
              </motion.span>
              <span
                className={cn(
                  "text-[9px] font-medium",
                  isDeficient ? "font-bold" : "text-muted-foreground",
                )}
                style={isDeficient ? { color: el.cssVar } : undefined}
              >
                {el.nameKo}
              </span>
            </div>

            <div className="flex flex-1 items-center gap-1">
              {SLOT_KEYS.map((slotIdx) => {
                if (slotIdx < count) {
                  return (
                    <FilledDot
                      key={slotIdx}
                      cssVar={el.cssVar}
                      rowIdx={rowIdx}
                      slotIdx={slotIdx}
                    />
                  );
                }
                if (isDeficient) {
                  return (
                    <DeficientEmptyDot
                      key={slotIdx}
                      cssVar={el.cssVar}
                      slotIdx={slotIdx}
                    />
                  );
                }
                return (
                  <NeutralEmptyDot
                    key={slotIdx}
                    rowIdx={rowIdx}
                    slotIdx={slotIdx}
                  />
                );
              })}
            </div>

            <div className="flex w-12 shrink-0 flex-col items-end gap-0.5">
              <span
                className={cn(
                  "text-xs font-bold tabular-nums",
                  isDeficient ? "" : "text-muted-foreground",
                )}
                style={isDeficient ? { color: el.cssVar } : undefined}
              >
                {count}/{TOTAL_SLOTS}
              </span>
              {isDeficient && (
                <motion.span
                  className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground sticker-shadow"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                >
                  부족
                </motion.span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
