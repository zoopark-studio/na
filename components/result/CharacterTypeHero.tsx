"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ELEMENTS, type ElementKey } from "@/types/element";
import type { CharacterType } from "@/types/characterType";
import {
  ELEMENT_TEXT_CLASSES,
  ELEMENT_BG_CLASSES,
  ELEMENT_BORDER_CLASSES,
  getElementLabel,
} from "@/data/elements";
import { Blob } from "@/components/quirky/Blob";
import { Sticker } from "@/components/quirky/Sticker";

interface CharacterTypeHeroProps {
  characterType: CharacterType;
  deficientElement: ElementKey;
  className?: string;
}

export function CharacterTypeHero({
  characterType,
  deficientElement,
  className,
}: CharacterTypeHeroProps) {
  const defEl = ELEMENTS[deficientElement];

  return (
    <section
      className={cn(
        "relative overflow-hidden px-5 py-16 md:px-8 md:py-24",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${defEl.cssVar}, transparent 70%)`,
        }}
      />

      <Blob
        variant={1}
        size={320}
        color={defEl.cssVar}
        className="pointer-events-none absolute -top-16 -right-20 opacity-[0.05] blur-sm"
      />
      <Blob
        variant={3}
        size={240}
        color={defEl.cssVar}
        className="pointer-events-none absolute -bottom-12 -left-16 opacity-[0.04] blur-sm"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Sticker rotate={-1} className="mx-auto px-6 py-4 md:px-10 md:py-6">
            <h1
              className={cn(
                "font-serif text-4xl font-bold tracking-tight md:text-6xl",
                ELEMENT_TEXT_CLASSES[deficientElement],
              )}
            >
              {characterType.name}
            </h1>
          </Sticker>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mx-auto mt-6 max-w-lg font-hand text-lg text-muted-foreground"
        >
          {characterType.oneLiner}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-6 flex justify-center"
        >
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium",
              ELEMENT_BG_CLASSES[deficientElement],
              ELEMENT_BORDER_CLASSES[deficientElement],
              ELEMENT_TEXT_CLASSES[deficientElement],
            )}
          >
            부족한 기운: {getElementLabel(deficientElement)}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
