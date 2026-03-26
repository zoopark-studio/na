import type { AnalysisInput, AnalysisResult, ElementScores, SajuResult, CrossAnalysis } from "@/types/analysis";
import type { ElementKey } from "@/types/element";
import { ELEMENT_KEYS } from "@/types/element";
import { determineCharacterType } from "@/lib/characterType";

const NARRATIVES: Record<ElementKey, string> = {
  mok: "사주 오행에서 목(木)의 기운이 부족하게 나타나요. 새로운 시작에 대한 두려움이 있거나, 추진력이 약해졌다고 느끼고 계실 수 있어요. 위로 곧게 뻗어 자라는 식물이 당신의 목 기운을 깨워줄 거예요.",
  hwa: "사주 오행 기준으로 화(火)의 기운이 약하게 나타나요. 열정이나 에너지가 예전만 못하다고 느끼셨다면, 선명한 붉은빛의 식물이 당신의 불꽃을 다시 지펴줄 수 있어요.",
  to: "사주 오행에서 토(土)의 기운이 부족하다는 흐름이에요. 마음의 중심이 흔들리거나 불안감이 있으시다면, 단단하고 안정적인 식물이 당신의 토 기운을 채워줄 거예요.",
  geum: "당신에게는 금(金)의 기운이 필요해요. 결단력이 흐려지거나 정리가 어려웠다면, 순백의 꽃이나 은빛 잎을 가진 식물이 맑은 기운을 더해줄 거예요.",
  su: "사주 오행에서 수(水)의 기운이 부족하다고 보여요. 유연함이나 소통에 어려움을 느끼셨다면, 물과 친한 식물이 당신의 흐름을 되찾아줄 거예요.",
};

// 천간 (Heavenly Stems)
const HEAVENLY_STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
// 지지 (Earthly Branches)
const EARTHLY_BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

// 지지별 오행 매핑
const BRANCH_ELEMENTS: Record<string, string> = {
  '인': '목', '묘': '목',
  '사': '화', '오': '화',
  '진': '토', '술': '토', '축': '토', '미': '토',
  '신': '금', '유': '금',
  '자': '수', '해': '수'
};

// 생년월일을 기반으로 사주 계산 (간단한 구현)
function calculateSimpleSaju(year: number, month: number, day: number, hour: number = 12) {
  // 년주 계산
  const yearStemIndex = (year - 4) % 10;
  const yearBranchIndex = (year - 4) % 12;
  
  // 월주 계산 (간단화)
  const monthStemIndex = (yearStemIndex * 2 + month) % 10;
  const monthBranchIndex = (month + 2) % 12;
  
  // 일주 계산 (간단한 해시 기반)
  const dayHash = year * 365 + month * 31 + day;
  const dayStemIndex = dayHash % 10;
  const dayBranchIndex = dayHash % 12;
  
  // 시주 계산
  const hourBranchIndex = Math.floor((hour + 1) / 2) % 12;
  const hourStemIndex = (dayStemIndex * 2 + hourBranchIndex) % 10;

  const pillars = {
    year: { heavenly: HEAVENLY_STEMS[yearStemIndex], earthly: EARTHLY_BRANCHES[yearBranchIndex] },
    month: { heavenly: HEAVENLY_STEMS[monthStemIndex], earthly: EARTHLY_BRANCHES[monthBranchIndex] },
    day: { heavenly: HEAVENLY_STEMS[dayStemIndex], earthly: EARTHLY_BRANCHES[dayBranchIndex] },
    hour: { heavenly: HEAVENLY_STEMS[hourStemIndex], earthly: EARTHLY_BRANCHES[hourBranchIndex] },
  };

  // 오행 계산
  const fiveElements: Record<string, number> = { '목': 0, '화': 0, '토': 0, '금': 0, '수': 0 };
  
  Object.values(pillars).forEach(pillar => {
    const element = BRANCH_ELEMENTS[pillar.earthly];
    if (element) {
      fiveElements[element] = (fiveElements[element] || 0) + 1;
    }
  });

  return {
    pillars,
    fiveElements,
    toCompact: () => `${pillars.year.heavenly}${pillars.year.earthly} ${pillars.month.heavenly}${pillars.month.earthly} ${pillars.day.heavenly}${pillars.day.earthly} ${pillars.hour.heavenly}${pillars.hour.earthly}`
  };
}

function findDeficient(scores: ElementScores): ElementKey {
  let min = Infinity;
  let key: ElementKey = "mok";
  for (const k of ELEMENT_KEYS) {
    if (scores[k] < min) {
      min = scores[k];
      key = k;
    }
  }
  return key;
}

function findSecondary(scores: ElementScores, deficient: ElementKey): ElementKey | null {
  let min = Infinity;
  let key: ElementKey | null = null;
  for (const k of ELEMENT_KEYS) {
    if (k === deficient) continue;
    if (scores[k] < min) {
      min = scores[k];
      key = k;
    }
  }
  if (key && scores[key] === 0) return key;
  return null;
}

export function runMockAnalysis(input: AnalysisInput): AnalysisResult {
  const sajuResult = calculateSimpleSaju(
    input.birthYear,
    input.birthMonth,
    input.birthDay,
    input.birthHour ?? 12
  );

  const KOREAN_TO_KEY: Record<string, ElementKey> = {
    "목": "mok",
    "화": "hwa",
    "토": "to",
    "금": "geum",
    "수": "su",
  };

  const sajuScores: ElementScores = { mok: 0, hwa: 0, to: 0, geum: 0, su: 0 };
  for (const [ko, count] of Object.entries(sajuResult.fiveElements)) {
    const key = KOREAN_TO_KEY[ko];
    if (key) {
      sajuScores[key] = typeof count === "number" ? count : 0;
    }
  }

  const combinedScores: ElementScores = { ...sajuScores };

  const characterType = determineCharacterType(combinedScores);
  const deficientElement = findDeficient(combinedScores);
  const secondaryElement = findSecondary(combinedScores, deficientElement);

  const saju: SajuResult = {
    pillars: {
      year: sajuResult.pillars.year,
      month: sajuResult.pillars.month,
      day: sajuResult.pillars.day,
      hour: sajuResult.pillars.hour,
    },
    scores: sajuScores,
    strongElements: ELEMENT_KEYS.filter((k) => sajuScores[k] >= 2),
    weakElements: ELEMENT_KEYS.filter((k) => sajuScores[k] === 0),
  };

  const confidenceScore = 100;
  const confidence = "A";

  const cross: CrossAnalysis = {
    combinedScores,
    deficientElement,
    secondaryElement,
    confidence,
    confidenceScore,
    characterTypeId: characterType.id,
    narrative: NARRATIVES[deficientElement],
  };

  return {
    input,
    saju,
    cross,
    characterType,
    recommendedPlantIds: [],
    sajuCompact: sajuResult.toCompact(),
  };
}
