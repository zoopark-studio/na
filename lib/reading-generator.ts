import { ELEMENTS, type ElementKey } from "@/types/element";
import type { AnalysisInput, CrossAnalysis, SajuResult } from "@/types/analysis";
import type { CharacterType } from "@/types/characterType";

const OPENING_VARIANTS = [
  (input: AnalysisInput, characterType: CharacterType) =>
    `${input.birthYear}년 ${input.birthMonth}월 ${input.birthDay}일, ${input.birthCity}에서 태어난 당신은 '${characterType.name}' 타입이에요.`,
  (input: AnalysisInput, characterType: CharacterType) =>
    `${input.birthYear}년생인 당신의 기운을 펼쳐보니 결은 '${characterType.name}'에 가장 가까워요.`,
  (input: AnalysisInput, characterType: CharacterType) =>
    `${input.birthMonth}월 ${input.birthDay}일의 흐름을 따라 읽어보면, 당신은 '${characterType.name}'의 색이 진하게 묻어나요.`,
  (input: AnalysisInput, characterType: CharacterType) =>
    `${input.birthCity}의 공기를 처음 마신 날부터 지금까지, 당신의 기본 결은 '${characterType.name}'으로 이어져 있어요.`,
] as const;

const DEFICIENT_EXPLANATIONS: Record<ElementKey, string[]> = {
  mok: [
    "목의 기운이 약하면 시작 버튼은 눌렀는데도 금방 멈칫하고, 새로운 판을 여는 추진력이 끊기기 쉬워요.",
    "지금의 당신은 성장 엔진이 잠깐 쉬는 국면이라, 변화 앞에서 몸보다 머리가 먼저 굳어질 수 있어요.",
    "목의 빈자리가 생기면 하고 싶은 건 많은데 첫 걸음이 무거워져 정체감이 길어질 수 있어요.",
  ],
  hwa: [
    "화의 기운이 부족하면 마음속 불씨가 약해져 의욕은 있는데도 속도가 붙지 않는 날이 늘어나요.",
    "열정의 온도가 낮아진 시기라, 해야 할 일을 알아도 시작 에너지가 늦게 올라올 수 있어요.",
    "화가 비면 동력과 표현력이 함께 떨어져, 하고 싶은 말과 행동이 안쪽에서만 맴돌기 쉬워요.",
  ],
  to: [
    "토의 기운이 약하면 중심축이 흔들려 계획은 많아도 마음이 쉽게 불안해질 수 있어요.",
    "지금은 안정과 접지력이 비어 있는 구간이라, 작은 변수에도 리듬이 크게 흔들리기 쉬워요.",
    "토가 부족하면 버티는 힘이 떨어져 선택 기준이 자주 바뀌고 마음의 착지점이 늦어질 수 있어요.",
  ],
  geum: [
    "금의 기운이 약하면 정리와 절단이 늦어져 결단이 필요한 순간에 오래 망설일 수 있어요.",
    "지금의 빈자리는 선명함이에요. 해야 할 것과 덜어낼 것을 가르는 칼끝이 무뎌지기 쉬워요.",
    "금이 부족한 흐름에서는 우선순위가 흐려져, 중요한 결론을 미루며 에너지를 새기 쉬워요.",
  ],
  su: [
    "수의 기운이 약하면 유연한 전환이 어려워져 상황이 바뀔 때 사고가 경직되기 쉬워요.",
    "지혜와 흐름의 영역이 비어 있어, 감정과 판단 사이를 부드럽게 연결하는 힘이 떨어질 수 있어요.",
    "수의 부족은 듣고 흘려보내는 여유를 줄여서, 관계와 일에서 완충지대가 얇아지기 쉬워요.",
  ],
};

const ELEMENT_LINE_VARIANTS = [
  (elementKey: ElementKey) =>
    `당신에게 부족한 건 ${ELEMENTS[elementKey].nameKo}(${ELEMENTS[elementKey].hanja})의 기운이에요.`,
  (elementKey: ElementKey) =>
    `지금 당신의 흐름에서 가장 비어 있는 자리는 ${ELEMENTS[elementKey].nameKo}(${ELEMENTS[elementKey].hanja})예요.`,
  (elementKey: ElementKey) =>
    `리듬을 맞추기 위해 가장 먼저 채워야 할 기운은 ${ELEMENTS[elementKey].nameKo}(${ELEMENTS[elementKey].hanja})입니다.`,
  (elementKey: ElementKey) =>
    `오행 균형을 보면 ${ELEMENTS[elementKey].nameKo}(${ELEMENTS[elementKey].hanja}) 에너지가 특히 약하게 잡혀요.`,
] as const;

function hashSeed(input: AnalysisInput): number {
  return input.birthYear * 10000 + input.birthMonth * 100 + input.birthDay;
}

function pickBySeed<T>(items: readonly T[], seed: number, offset = 0): T {
  const index = Math.abs(seed + offset) % items.length;
  return items[index];
}

export function generateReading(params: {
  input: AnalysisInput;
  characterType: CharacterType;
  cross: CrossAnalysis;
  saju: SajuResult;
}): string {
  const { input, characterType, cross } = params;
  const deficientElement = cross.deficientElement;
  const seed = hashSeed(input);
  const opening = pickBySeed(OPENING_VARIANTS, seed)(input, characterType);
  const elementLine = pickBySeed(ELEMENT_LINE_VARIANTS, seed, 3)(deficientElement);
  const deficientExplanation = pickBySeed(DEFICIENT_EXPLANATIONS[deficientElement], seed, 7);
  const plantConnection = `그래서 ${ELEMENTS[deficientElement].nameKo} 에너지를 담은 식물을 곁에 두길 권해요.`;
  const elementMeaning = `${ELEMENTS[deficientElement].nameKo}은 ${ELEMENTS[deficientElement].meaning}을 뜻해요.`;

  return [
    opening,
    `${characterType.oneLiner} ${characterType.description}`,
    `${elementLine} ${deficientExplanation} ${elementMeaning}`,
    plantConnection,
    characterType.advice,
  ]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
