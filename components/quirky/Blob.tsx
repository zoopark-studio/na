import { cn } from "@/lib/utils"

interface BlobProps {
  className?: string
  color?: string
  size?: number
  variant?: 1 | 2 | 3
}

export function Blob({
  className,
  color = "var(--color-primary, currentColor)",
  size = 200,
  variant = 1,
}: BlobProps) {
  // Hand-drawn organic blob paths — each deliberately imperfect
  const paths: Record<1 | 2 | 3, string> = {
    // Rounder, soft and bulgy — like a dropped pudding
    1: "M 4,-72 C 18,-78 36,-76 52,-64 C 66,-52 78,-34 82,-12 C 86,10 80,32 68,48 C 54,64 36,74 14,78 C -8,82 -30,76 -48,64 C -62,52 -74,34 -78,14 C -80,-6 -76,-26 -66,-40 C -54,-56 -36,-68 -14,-74 C -4,-76 0,-74 4,-72 Z",
    // Elongated, horizontal — like a stretched cloud
    2: "M -4,-44 C 20,-54 44,-52 62,-40 C 76,-28 86,-10 88,10 C 90,28 82,44 66,52 C 48,60 28,58 8,54 C -14,50 -36,44 -52,34 C -66,22 -78,8 -82,-8 C -84,-22 -78,-36 -64,-44 C -50,-50 -30,-48 -4,-44 Z",
    // Asymmetric, amoeba — lopsided and playful
    3: "M 18,-54 C 40,-64 64,-48 76,-28 C 86,-10 88,16 80,34 C 70,52 52,66 32,72 C 12,76 -10,74 -30,62 C -48,50 -62,34 -70,14 C -76,-6 -74,-26 -64,-42 C -52,-56 -34,-60 -12,-58 C 2,-56 10,-54 18,-54 Z",
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="-100 -100 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("inline-block", className)}
      aria-hidden="true"
    >
      <path d={paths[variant]} fill={color} />
    </svg>
  )
}
