import { ELEMENTS } from "@/types/element";
import type { Plant } from "@/types/plant";

type HistoryItem = { role: string; content: string };
type Intent = "care" | "greeting" | "element" | "emotion" | "identity" | "default";

const INTENT_KEYWORDS: Record<Intent, string[]> = {
  care: ["물", "물주기", "빛", "햇빛", "온도", "습도", "관리", "흙", "분갈이", "비료"],
  greeting: ["안녕", "반가워", "처음", "하이"],
  element: ["오행", "기운", "에너지"],
  emotion: ["힘들", "지치", "고민", "외로", "우울", "스트레스"],
  identity: ["누구", "뭐야", "이름", "소개"],
  default: [],
};

function hashText(text: string): number {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 2147483647;
  }
  return Math.abs(hash);
}

function pickByHash(items: string[], hash: number, offset = 0): string {
  return items[(hash + offset) % items.length];
}

function pickQuirks(plant: Plant, hash: number): string[] {
  const quirks = plant.persona?.quirks ?? [];
  if (quirks.length === 0) {
    return [];
  }
  if (quirks.length === 1) {
    return [quirks[0]];
  }
  const first = quirks[hash % quirks.length];
  const second = quirks[(hash + 1) % quirks.length];
  return first === second ? [first] : [first, second];
}

function detectIntent(message: string): Intent {
  const normalized = message.toLowerCase();
  if (INTENT_KEYWORDS.care.some((keyword) => normalized.includes(keyword))) return "care";
  if (INTENT_KEYWORDS.greeting.some((keyword) => normalized.includes(keyword))) return "greeting";
  if (INTENT_KEYWORDS.element.some((keyword) => normalized.includes(keyword))) return "element";
  if (INTENT_KEYWORDS.emotion.some((keyword) => normalized.includes(keyword))) return "emotion";
  if (INTENT_KEYWORDS.identity.some((keyword) => normalized.includes(keyword))) return "identity";
  return "default";
}

function buildResponsePool(params: {
  plant: Plant;
  intent: Intent;
  quirks: string[];
  userMessage: string;
  history: HistoryItem[];
}): string[] {
  const { plant, intent, quirks, userMessage, history } = params;
  const greeting = plant.persona?.greeting ?? `${plant.nameKo}이야. 궁금한 거 있으면 편하게 물어봐.`;
  const personality = plant.persona?.personality ?? "나는 차분하고 현실적인 식물이야.";
  const elementInfo = ELEMENTS[plant.element];
  const care = plant.careGuide;
  const firstQuirk = quirks[0] ? `참고로 나 원래 ${quirks[0]}.` : "";
  const secondQuirk = quirks[1] ? `그리고 ${quirks[1]}.` : "";
  const recentUser = history.filter((item) => item.role === "user").slice(-1)[0]?.content ?? userMessage;

  if (intent === "care") {
    return [
      `관리는 간단해. ${care.watering} 빛은 ${care.light} 온도는 ${care.temperature} 이 정도만 맞추면 돼.`,
      `${plant.nameKo} 기준으로 말할게. ${care.humidity} 그리고 ${care.tips} 이 두 가지만 지키면 컨디션이 안정돼.`,
      `핵심만 짚자. ${care.watering} ${care.light} ${care.tips} 복잡하게 생각하지 말고 이 루틴으로 가.`,
    ];
  }

  if (intent === "greeting") {
    return [
      `${greeting} 오늘은 뭐가 제일 궁금해?`,
      `반가워. 나는 ${plant.nameKo}이고, ${personality.split(".")[0] ?? personality}. 편하게 물어봐.`,
      `처음 만났네. 나는 ${plant.nameKo}야. 네 페이스에 맞춰서 차근차근 얘기해보자.`,
    ];
  }

  if (intent === "element") {
    return [
      `나는 ${elementInfo.nameKo}(${elementInfo.hanja}) 기운의 식물이야. 이 에너지는 ${elementInfo.meaning}을 밀어줘.`,
      `${plant.nameKo}는 ${elementInfo.nameKo}의 결을 타. ${elementInfo.description} 그래서 네 리듬을 부드럽게 조율해줘.`,
      `${elementInfo.nameKo} 기운이 궁금했구나. 한마디로 ${elementInfo.meaning}이야. 너한테 필요한 흐름을 차분하게 채워줄 수 있어.`,
    ];
  }

  if (intent === "emotion") {
    return [
      `많이 버거웠겠다. 오늘은 완벽하게 하려 하지 말고 하나만 정해서 천천히 해. 나는 네가 흐트러져도 괜찮다고 먼저 말해주고 싶어.`,
      `지친 날엔 페이스를 줄여도 돼. 숨 고르고 물 한 잔 마신 다음, 지금 당장 할 수 있는 가장 작은 행동 하나만 해보자.`,
      `네가 힘들다는 말 자체가 이미 정리의 시작이야. 오늘은 스스로 몰아붙이지 말고, 리듬 회복부터 챙기자.`,
    ];
  }

  if (intent === "identity") {
    return [
      `나는 ${plant.nameKo}, ${elementInfo.nameKo} 기운을 품은 식물이야. ${plant.shortDescription}`,
      `${plant.nameKo}라고 불러. 내 성격은 이래, ${personality} 너랑 대화하면서 페이스 맞추는 걸 좋아해.`,
      `소개할게. 나는 ${plant.nameKo}고, 한 줄로 말하면 ${plant.shortDescription} 가볍게 물어보면 내가 딱 맞게 답해줄게.`,
    ];
  }

  return [
    `좋은 질문이야. "${recentUser}" 같은 고민은 급하게 결론 내리기보다 리듬부터 맞추는 게 좋아. ${firstQuirk}`.trim(),
    `일단 핵심부터 정리해보자. 지금 네가 붙잡아야 할 건 하나면 충분해. ${secondQuirk}`.trim(),
    `복잡하면 기준을 줄이면 돼. 오늘 할 일 하나, 쉬는 시간 하나만 먼저 고르고 움직여. ${firstQuirk} ${secondQuirk}`.trim(),
  ];
}

export function generateChatResponse(params: {
  plant: Plant;
  userMessage: string;
  history: { role: string; content: string }[];
}): string {
  const normalizedMessage = params.userMessage.trim();
  const hash = hashText(`${params.plant.id}:${normalizedMessage}`);
  const intent = detectIntent(normalizedMessage);
  const quirks = pickQuirks(params.plant, hash);
  const pool = buildResponsePool({
    plant: params.plant,
    intent,
    quirks,
    userMessage: normalizedMessage,
    history: params.history,
  });

  return pickByHash(pool, hash).replace(/\s+/g, " ").trim();
}
