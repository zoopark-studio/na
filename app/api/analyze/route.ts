import { getPlantsByElement } from "@/data/plants";
import { determineCharacterType } from "@/lib/characterType";
import { runMockAnalysis } from "@/lib/mockAnalysis";
import { generateReading } from "@/lib/reading-generator";
import type { AnalysisInput, AnalysisResult } from "@/types/analysis";

function getMaxDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeapYear ? 29 : 28;
  }

  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  return 31;
}

function isValidBirthInput(value: unknown): value is AnalysisInput {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as Record<string, unknown>;
  const { birthYear, birthMonth, birthDay, birthHour, birthCity, gender } = data;

  if (
    typeof birthYear !== "number" ||
    !Number.isInteger(birthYear) ||
    birthYear < 1900 ||
    birthYear > 2100
  ) {
    return false;
  }

  if (typeof birthMonth !== "number" || !Number.isInteger(birthMonth) || birthMonth < 1 || birthMonth > 12) {
    return false;
  }

  if (typeof birthDay !== "number" || !Number.isInteger(birthDay) || birthDay < 1 || birthDay > 31) {
    return false;
  }

  if (birthDay > getMaxDaysInMonth(birthYear, birthMonth)) {
    return false;
  }

  if (birthHour !== null && birthHour !== undefined) {
    if (typeof birthHour !== "number" || !Number.isInteger(birthHour) || birthHour < 0 || birthHour > 23) {
      return false;
    }
  }

  if (typeof birthCity !== "string" || birthCity.trim().length === 0) {
    return false;
  }

  if (gender !== undefined && gender !== "male" && gender !== "female") {
    return false;
  }

  return true;
}

export async function POST(request: Request): Promise<Response> {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidBirthInput(payload)) {
    return Response.json({ error: "Invalid input payload" }, { status: 400 });
  }

  const input: AnalysisInput = {
    birthYear: payload.birthYear,
    birthMonth: payload.birthMonth,
    birthDay: payload.birthDay,
    birthHour: payload.birthHour ?? null,
    birthCity: payload.birthCity.trim(),
    gender: payload.gender,
  };

  const mockResult = runMockAnalysis(input);
  const characterType = determineCharacterType(mockResult.cross.combinedScores);
  const recommendedPlants = getPlantsByElement(mockResult.cross.deficientElement).slice(0, 4);

  const analysisResult: AnalysisResult = {
    input,
    saju: mockResult.saju,
    cross: {
      ...mockResult.cross,
      characterTypeId: characterType.id,
    },
    characterType,
    recommendedPlantIds: recommendedPlants.map((plant) => plant.id),
  };

  const reading = generateReading({
    input,
    characterType,
    cross: analysisResult.cross,
    saju: mockResult.saju,
  });

  const analysisId = crypto.randomUUID();

  return Response.json({ analysisId, result: analysisResult, reading });
}
