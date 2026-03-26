import { cn } from "@/lib/utils"

type DoodleVariant = "wavy" | "zigzag" | "dash" | "scribble"

interface DoodleLineProps {
  className?: string
  color?: string
  variant?: DoodleVariant
}

export function DoodleLine({
  className,
  color = "oklch(0.25 0.015 55 / 0.15)",
  variant = "wavy",
}: DoodleLineProps) {
  // Each variant is hand-drawn — intentionally uneven and imperfect
  const paths: Record<DoodleVariant, string> = {
    // Gentle wave like a sleepy hand-drawn underline
    wavy: "M 2,10 C 10,3 20,3 30,10 C 40,17 52,18 62,10 C 72,3 82,2 92,10 C 102,18 112,17 122,10 C 132,3 142,4 152,10 C 162,17 172,16 182,10 C 190,5 196,8 198,10",
    // Playful zigzag — uneven peaks and valleys
    zigzag:
      "M 2,14 L 18,5 L 32,17 L 48,4 L 62,16 L 78,5 L 96,15 L 110,4 L 126,16 L 142,6 L 158,15 L 174,5 L 190,14 L 198,7",
    // Irregular dashes — gaps vary like a dried-out pen
    dash: "M 2,10 L 20,11 M 30,9 L 54,10 M 62,11 L 76,9 M 88,10 L 116,11 M 126,9 L 144,11 M 156,10 L 184,9 M 192,11 L 198,10",
    // Messy scribble — like a nervous pen bouncing
    scribble:
      "M 2,12 C 8,4 16,18 24,8 C 30,2 38,16 46,10 C 52,4 62,18 70,8 C 78,2 84,16 92,12 C 98,6 106,18 114,8 C 120,2 128,16 136,10 C 144,4 152,18 160,8 C 166,2 174,16 182,10 C 190,4 196,14 198,10",
  }

  return (
    <svg
      width="100%"
      height="20"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block", className)}
      aria-hidden="true"
    >
      <path
        d={paths[variant]}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
