import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type StickerVariant = "circle" | "rounded" | "blob"

interface StickerProps {
  children: ReactNode
  className?: string
  variant?: StickerVariant
  rotate?: number
}

export function Sticker({
  children,
  className,
  variant = "rounded",
  rotate = -2,
}: StickerProps) {
  const variantClasses: Record<StickerVariant, string> = {
    circle: "rounded-full",
    rounded: "wobbly-card",
    blob: "wobbly-md",
  }

  return (
    <div
      className={cn(
        "relative inline-block bg-card sticker-shadow sticker-outline",
        variantClasses[variant],
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  )
}
