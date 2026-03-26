import type { ElementKey } from "./element";
import type { CharacterType } from "./characterType";

/** 분석 입력 데이터 */
export interface AnalysisInput {
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  birthHour: number | null; // null = 모름
  birthCity: string;
  gender?: "male" | "female";
}

/** 오행 점수 분포 (0-8) */
export type ElementScores = Record<ElementKey, number>;

/** 사주 분석 결과 */
export interface SajuResult {
  pillars: {
    year: { heavenly: string; earthly: string };
    month: { heavenly: string; earthly: string };
    day: { heavenly: string; earthly: string };
    hour: { heavenly: string; earthly: string };
  };
  scores: ElementScores;
  strongElements: ElementKey[];
  weakElements: ElementKey[];
}

/** 교차 분석 결과 */
export interface CrossAnalysis {
  combinedScores: ElementScores;
  deficientElement: ElementKey;
  secondaryElement: ElementKey | null;
  confidence: "A" | "B" | "C" | "D";
  confidenceScore: number; // 0-100
  characterTypeId: string;
  narrative: string;
}

/** 전체 분석 결과 */
export interface AnalysisResult {
  input: AnalysisInput;
  saju: SajuResult;
  cross: CrossAnalysis;
  characterType: CharacterType;
  recommendedPlantIds: string[];
  sajuCompact?: string;
}
