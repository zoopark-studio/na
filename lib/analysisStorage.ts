import { AnalysisResult } from "@/types/analysis";

export type StoredAnalysis = AnalysisResult & { reading?: string };

export function saveAnalysis(id: string, result: StoredAnalysis): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(`analysis:${id}`, JSON.stringify(result));
}

export function loadAnalysis(id: string): StoredAnalysis | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(`analysis:${id}`);
  if (!raw) return null;
  return JSON.parse(raw) as StoredAnalysis;
}
