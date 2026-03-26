/** 오행 (Five Elements) */
export type ElementKey = "mok" | "hwa" | "to" | "geum" | "su";

export interface ElementInfo {
  key: ElementKey;
  nameKo: string;
  hanja: string;
  meaning: string;
  season: string;
  direction: string;
  color: string;
  /** CSS variable name, e.g. "var(--el-mok)" */
  cssVar: string;
  /** Tailwind class, e.g. "text-el-mok" */
  twClass: string;
  description: string;
  deficientTraits: string;
}

export const ELEMENTS: Record<ElementKey, ElementInfo> = {
  mok: {
    key: "mok",
    nameKo: "목",
    hanja: "木",
    meaning: "성장, 생명력, 새로운 시작",
    season: "봄",
    direction: "동",
    color: "sage green",
    cssVar: "var(--el-mok)",
    twClass: "el-mok",
    description:
      "씨앗이 땅을 뚫고 솟아오르는 힘, 나무가 하늘을 향해 뻗어나가는 생명력을 상징합니다.",
    deficientTraits:
      "추진력이 약해지거나 새로운 시작에 두려움을 느낄 수 있습니다.",
  },
  hwa: {
    key: "hwa",
    nameKo: "화",
    hanja: "火",
    meaning: "열정, 에너지, 활력",
    season: "여름",
    direction: "남",
    color: "terracotta",
    cssVar: "var(--el-hwa)",
    twClass: "el-hwa",
    description:
      "타오르는 불꽃처럼 위로 솟구치는 열정과 에너지를 상징합니다.",
    deficientTraits:
      "의욕이 저하되거나 소극적이 될 수 있습니다.",
  },
  to: {
    key: "to",
    nameKo: "토",
    hanja: "土",
    meaning: "안정, 균형, 포용",
    season: "환절기",
    direction: "중앙",
    color: "warm sand",
    cssVar: "var(--el-to)",
    twClass: "el-to",
    description:
      "대지의 안정감과 포용력을 상징합니다. 모든 것을 담아내는 기운입니다.",
    deficientTraits:
      "불안감을 느끼거나 중심을 잡기 어려울 수 있습니다.",
  },
  geum: {
    key: "geum",
    nameKo: "금",
    hanja: "金",
    meaning: "결단, 순수, 정제",
    season: "가을",
    direction: "서",
    color: "ivory",
    cssVar: "var(--el-geum)",
    twClass: "el-geum",
    description:
      "가을의 수확과 정제, 불필요한 것을 잘라내는 결단력을 상징합니다.",
    deficientTraits:
      "우유부단하거나 정리정돈이 어려울 수 있습니다.",
  },
  su: {
    key: "su",
    nameKo: "수",
    hanja: "水",
    meaning: "지혜, 유연, 흐름",
    season: "겨울",
    direction: "북",
    color: "soft blue",
    cssVar: "var(--el-su)",
    twClass: "el-su",
    description:
      "물처럼 유연하게 흐르며 낮은 곳으로 향하는 지혜와 적응력을 상징합니다.",
    deficientTraits:
      "고집이 세지거나 소통이 어려울 수 있습니다.",
  },
};

export const ELEMENT_KEYS: ElementKey[] = ["mok", "hwa", "to", "geum", "su"];
