"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ELEMENTS, ELEMENT_KEYS } from "@/types/element";
import type { ElementScores } from "@/types/analysis";

const VERTEX_COUNT = 5;
const ANGLE_OFFSET = -Math.PI / 2;

function petalPath(
  index: number,
  length: number,
  cx: number,
  cy: number,
  petalWidth: number,
): string {
  const angle = ANGLE_OFFSET + ((2 * Math.PI) / VERTEX_COUNT) * index;

  const tipX = cx + length * Math.cos(angle);
  const tipY = cy + length * Math.sin(angle);

  const perpAngle = angle + Math.PI / 2;
  const halfW = petalWidth / 2;

  const baseLeftX = cx + halfW * Math.cos(perpAngle);
  const baseLeftY = cy + halfW * Math.sin(perpAngle);
  const baseRightX = cx - halfW * Math.cos(perpAngle);
  const baseRightY = cy - halfW * Math.sin(perpAngle);

  const wobble = length * 0.15;
  const cp1x = (cx + tipX) / 2 + wobble * Math.cos(perpAngle);
  const cp1y = (cy + tipY) / 2 + wobble * Math.sin(perpAngle);
  const cp2x = (cx + tipX) / 2 - wobble * Math.cos(perpAngle);
  const cp2y = (cy + tipY) / 2 - wobble * Math.sin(perpAngle);

  return [
    `M${baseLeftX.toFixed(1)},${baseLeftY.toFixed(1)}`,
    `Q${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`,
    `Q${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${baseRightX.toFixed(1)},${baseRightY.toFixed(1)}`,
    "Z",
  ].join(" ");
}

function labelPos(
  index: number,
  radius: number,
  cx: number,
  cy: number,
): [number, number] {
  const angle = ANGLE_OFFSET + ((2 * Math.PI) / VERTEX_COUNT) * index;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

function textAnchorFor(index: number): "middle" | "start" | "end" {
  if (index === 0) return "middle";
  if (index === 1 || index === 2) return "start";
  return "end";
}

interface ElementRadarProps {
  scores: ElementScores;
  className?: string;
  size?: number;
}

export function ElementRadar({
  scores,
  className,
  size = 300,
}: ElementRadarProps) {
  const padding = 52;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = (size - padding * 2) / 2;
  const labelR = maxR + 30;
  const petalWidth = maxR * 0.38;

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-auto"
        style={{ maxWidth: size }}
        role="img"
        aria-label="오행 꽃잎 차트"
      >
        {[0.33, 0.66, 1].map((level) => (
          <circle
            key={level}
            cx={cx}
            cy={cy}
            r={maxR * level}
            fill="none"
            stroke="var(--border)"
            strokeWidth={0.75}
            opacity={0.15}
            strokeDasharray="4 4"
          />
        ))}

        <g transform={`translate(${cx}, ${cy})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: -30 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.9,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            <g transform={`translate(${-cx}, ${-cy})`}>
              {ELEMENT_KEYS.map((key, i) => {
                const el = ELEMENTS[key];
                const score = scores[key];
                const petalLen = Math.max((score / 100) * maxR, maxR * 0.12);

                return (
                  <motion.path
                    key={key}
                    d={petalPath(i, petalLen, cx, cy, petalWidth)}
                    fill={`color-mix(in oklch, ${el.cssVar} 30%, transparent)`}
                    stroke={el.cssVar}
                    strokeWidth={2}
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                  />
                );
              })}

              <circle
                cx={cx}
                cy={cy}
                r={6}
                fill="var(--foreground)"
                opacity={0.15}
              />
            </g>
          </motion.g>
        </g>

        {ELEMENT_KEYS.map((key, i) => {
          const el = ELEMENTS[key];
          const score = scores[key];
          const [lx, ly] = labelPos(i, labelR, cx, cy);
          return (
            <g key={key}>
              <text
                x={lx}
                y={ly - 7}
                textAnchor={textAnchorFor(i)}
                dominantBaseline="central"
                fill="var(--foreground)"
                className="text-[11px] font-bold"
              >
                {el.hanja}
              </text>
              <text
                x={lx}
                y={ly + 7}
                textAnchor={textAnchorFor(i)}
                dominantBaseline="central"
                fill="var(--muted-foreground)"
                className="text-[9px] font-medium"
              >
                {el.nameKo} {score}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
