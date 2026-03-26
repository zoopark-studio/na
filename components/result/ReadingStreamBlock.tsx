"use client";

import { cn } from "@/lib/utils";
import { WobblyFrame } from "@/components/quirky/WobblyFrame";

interface ReadingStreamBlockProps {
  text: string;
  isStreaming: boolean;
  className?: string;
}

export function ReadingStreamBlock({
  text,
  isStreaming,
  className,
}: ReadingStreamBlockProps) {
  if (!text && !isStreaming) return null;

  return (
    <div className={cn("mx-auto max-w-2xl", className)}>
      <WobblyFrame>
        <div className="whitespace-pre-wrap font-serif text-sm leading-relaxed text-foreground/90 md:text-[15px]">
          {text}
          {isStreaming && (
            <span
              className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] animate-pulse bg-foreground/60"
              aria-hidden="true"
            />
          )}
        </div>
      </WobblyFrame>
    </div>
  );
}
