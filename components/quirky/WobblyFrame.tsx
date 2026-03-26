import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface WobblyFrameProps {
  children: ReactNode
  className?: string
  color?: string
  thickness?: 1 | 2 | 3
}

export function WobblyFrame({
  children,
  className,
  color = "oklch(0.25 0.015 55 / 0.15)",
  thickness = 2,
}: WobblyFrameProps) {
  const strokeWidths: Record<1 | 2 | 3, number> = {
    1: 1.5,
    2: 2.5,
    3: 3.5,
  }

  return (
    <div className={cn("relative", className)}>
      <svg
        className="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 3,2 C 16,0.5 36,3 50,1 C 64,-0.5 84,2.5 97,2 C 99.5,16 97,36 99,50 C 101,64 98,82 97.5,97 C 84,99 64,97 50,99 C 36,101 16,98 3,97.5 C 1,84 3,64 1,50 C -0.5,36 2,16 3,2 Z"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidths[thickness]}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative p-4">{children}</div>
    </div>
  )
}
