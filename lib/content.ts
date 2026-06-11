// ============================================================================
// Site Content System (사이트 콘텐츠 시스템)
// ----------------------------------------------------------------------------
// 클라이언트/서버 양쪽에서 안전하게 import 할 수 있는 "순수" 모듈입니다.
// - 타입 정의
// - DEFAULT_CONTENT: 현재 사이트의 기본값 (DB가 비어 있어도 사이트가 정상 렌더됨)
// - deepMerge / mergeSection: DB에 저장된 부분 값을 기본값 위에 병합
// - SECTION_META: 관리자 편집기에서 사용하는 섹션 메타데이터
//
// 서버에서 DB를 읽는 함수: lib/content.server.ts
// 클라이언트에서 DB를 읽는 함수: lib/content.client.ts
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderContent {
  navItems: NavItem[];
}

export interface GlobalContent {
  brandNameKo: string;
  brandNameHanja: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  phone: string;
  footerDescription: string;
}

// ----------------------------------------------------------------------------
// 자유 편집 블록 (워드프레스식 페이지 빌더)
// 사용자가 본문 영역에 자유롭게 추가/삭제/순서변경할 수 있는 콘텐츠 단위.
// ----------------------------------------------------------------------------
export type BlockAlign = "left" | "center" | "right";

export type Block =
  | { id: string; type: "heading"; text: string; align: BlockAlign; accent: boolean }
  | { id: string; type: "paragraph"; text: string; align: BlockAlign }
  | { id: string; type: "image"; url: string; caption: string; rounded: boolean }
  | { id: string; type: "button"; label: string; href: string; align: BlockAlign }
  | { id: string; type: "divider" }
  | { id: string; type: "spacer"; size: "sm" | "md" | "lg" };

export type BlockType = Block["type"];

export interface HomeContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroCtaLabel: string;
  heroCtaHref: string;
  introHeading: string;
  introBody: string; // 줄바꿈(\n)으로 문단 구분
  blocks: Block[]; // 본문 자유 편집 영역
}

export interface AboutContent {
  image: string;
  roleLabel: string;
  name: string;
  paragraphs: string[];
}

export interface PortfolioContent {
  heading: string;
  categories: string[]; // 'All'은 자동으로 앞에 붙습니다. 여기엔 실제 카테고리만.
}

export interface ContactContent {
  heading: string;
  subtitle: string;
}

export interface EventContent {
  titleMain: string;
  titleSub: string;
  tickerPrefix: string;
  tickerSuffix: string;
  characterTypes: string[];
  ctaLabel: string;
  ctaHref: string;
  baseCount: number;
  countPrefix: string;
  countSuffix: string;
  plantsLinkLabel: string;
  plantsLinkHref: string;
}

export interface SiteContent {
  header: HeaderContent;
  global: GlobalContent;
  home: HomeContent;
  about: AboutContent;
  portfolio: PortfolioContent;
  contact: ContactContent;
  event: EventContent;
}

export type SiteContentKey = keyof SiteContent;

// ----------------------------------------------------------------------------
// 기본값 — 현재 하드코딩되어 있던 모든 텍스트/이미지를 이곳으로 옮겼습니다.
// 관리자가 아무것도 수정하지 않아도 사이트는 이 값으로 표시됩니다.
// ----------------------------------------------------------------------------
export const DEFAULT_CONTENT: SiteContent = {
  header: {
    navItems: [
      { label: "Home", href: "/" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Class", href: "/class" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Event", href: "/event" },
    ],
  },
  global: {
    brandNameKo: "변화",
    brandNameHanja: "變花",
    instagram: "@bye.on.hwa",
    instagramUrl: "https://instagram.com/bye.on.hwa",
    email: "hoss0225@naver.com",
    phone: "010-4086-6231",
    footerDescription:
      "변화(變花)는 꽃을 통해 일상의 특별한 순간을 디자인합니다.\n당신만의 감성을 담은 꽃을 만나보세요.",
  },
  home: {
    heroTitle: "BYUNHWA",
    heroSubtitle: "FLORAL ARTISTRY & CLASSES",
    heroImage: "/images/florist_portrait.jpg",
    heroCtaLabel: "EXPLORE WORK",
    heroCtaHref: "/portfolio",
    introHeading: "변화(變花)",
    introBody:
      "꽃은 단순히 아름다운 사물이 아닙니다.\n공간의 분위기를 바꾸고, 감정을 전달하는 매개체입니다.\n변화는 당신의 일상에 새로운 감각을 불어넣는 꽃을 디자인합니다.",
    blocks: [],
  },
  about: {
    image: "/images/florist_portrait.jpg",
    roleLabel: "Florist.",
    name: "Na HoSeong",
    paragraphs: [
      "안녕하세요, 플로리스트 나호성입니다.",
      "꽃은 저에게 단순한 식물이 아닌, 감정을 표현하는 언어입니다. 거친 질감과 부드러운 색감의 조화, 그리고 그 안에서 피어나는 생명력을 통해 공간에 새로운 숨결을 불어넣습니다.",
      "정형화된 아름다움보다는, 자연스러운 흐름과 예상치 못한 변주를 사랑합니다. 당신의 특별한 순간이 더욱 빛날 수 있도록, 진심을 담아 디자인합니다.",
    ],
  },
  portfolio: {
    heading: "Portfolio",
    categories: ["Flower", "Planterior", "Wedding", "Pop-Up", "Class", "Others"],
  },
  contact: {
    heading: "Contact Us",
    subtitle: "작품 의뢰 및 클래스 문의는 아래 연락처로 부탁드립니다.",
  },
  event: {
    titleMain: "변화",
    titleSub: "變化",
    tickerPrefix: "너는 혹시",
    tickerSuffix: "타입?",
    characterTypes: [
      "완벽한 균형자",
      "멈출 줄 모르는 새싹",
      "뿌리 없는 고목",
      "구부러진 대나무",
      "마른 숲",
      "꺼지지 않는 성냥",
      "날아다니는 불꽃",
      "녹여버린 쇠",
      "타오르는 사막",
      "움직이지 않는 바위",
      "마른 대지",
      "흙탕물",
      "갈라진 땅",
      "빛나는 돌멩이",
      "차가운 보석",
      "떠도는 칼날",
      "녹슨 거울",
      "고인 물",
      "고요한 화산",
      "떠난려가는 배",
      "깊은 안개",
    ],
    ctaLabel: "내 오행 분석하기",
    ctaHref: "/event/analyze",
    baseCount: 2847,
    countPrefix: "지금까지",
    countSuffix: "명이 분석했어요",
    plantsLinkLabel: "식물 구경하기",
    plantsLinkHref: "/event/plants",
  },
};

// ----------------------------------------------------------------------------
// deepMerge — DB의 부분 값(override)을 기본값(base) 위에 깊게 병합합니다.
// - 일반 객체는 재귀 병합
// - 배열/원시값은 override 가 존재하면 통째로 교체
// - override 의 null/undefined 는 무시 (기본값 유지)
// ----------------------------------------------------------------------------
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;

  if (isPlainObject(base) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const key of Object.keys(base)) {
      if (key in override) {
        result[key] = deepMerge(
          (base as Record<string, unknown>)[key],
          override[key]
        );
      }
    }
    return result as T;
  }

  // 배열 또는 원시값: override 로 교체
  return override as T;
}

// 한 섹션에 대해 기본값과 DB 값을 병합
export function mergeSection<K extends SiteContentKey>(
  key: K,
  dbValue: unknown
): SiteContent[K] {
  return deepMerge(DEFAULT_CONTENT[key], dbValue);
}

// ----------------------------------------------------------------------------
// 관리자 편집기용 섹션 메타데이터
// ----------------------------------------------------------------------------
export const SECTION_META: {
  key: SiteContentKey;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    key: "home",
    label: "홈 화면",
    icon: "🏠",
    description: "첫 화면의 대표 이미지, 제목, 소개 문구를 편집합니다.",
  },
  {
    key: "about",
    label: "소개 (About)",
    icon: "🌿",
    description: "플로리스트 프로필 사진, 이름, 소개 글을 편집합니다.",
  },
  {
    key: "portfolio",
    label: "포트폴리오",
    icon: "🖼️",
    description: "포트폴리오 페이지 제목과 카테고리(분류) 목록을 편집합니다.",
  },
  {
    key: "event",
    label: "이벤트 (오행)",
    icon: "🌳",
    description: "오행 분석 이벤트 페이지의 제목, 문구, 버튼을 편집합니다.",
  },
  {
    key: "contact",
    label: "연락처 안내",
    icon: "✉️",
    description: "연락처 페이지의 제목과 안내 문구를 편집합니다.",
  },
  {
    key: "header",
    label: "상단 메뉴",
    icon: "🧭",
    description: "사이트 상단 내비게이션 메뉴의 이름과 순서, 링크를 편집합니다.",
  },
  {
    key: "global",
    label: "공통 정보",
    icon: "🔗",
    description:
      "사이트 전체에서 사용하는 인스타그램·이메일·전화번호와 하단(푸터) 소개 글입니다.",
  },
];

export const STORAGE_BUCKET = "byunhwa-images";
export const CONTENT_IMAGE_FOLDER = "content";

// ----------------------------------------------------------------------------
// 블록 생성 헬퍼 (편집기에서 "+ 블록 추가" 시 사용)
// ----------------------------------------------------------------------------
export const BLOCK_TYPES: { type: BlockType; label: string; icon: string }[] = [
  { type: "heading", label: "제목", icon: "H" },
  { type: "paragraph", label: "문단", icon: "¶" },
  { type: "image", label: "이미지", icon: "🖼️" },
  { type: "button", label: "버튼", icon: "🔘" },
  { type: "divider", label: "구분선", icon: "―" },
  { type: "spacer", label: "여백", icon: "↕" },
];

function genId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `blk_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createBlock(type: BlockType): Block {
  const id = genId();
  switch (type) {
    case "heading":
      return { id, type, text: "제목을 입력하세요", align: "center", accent: true };
    case "paragraph":
      return { id, type, text: "내용을 입력하세요.", align: "center" };
    case "image":
      return { id, type, url: "", caption: "", rounded: false };
    case "button":
      return { id, type, label: "버튼", href: "/", align: "center" };
    case "divider":
      return { id, type };
    case "spacer":
      return { id, type, size: "md" };
  }
}
