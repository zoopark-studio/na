import type { ElementKey } from "@/types/element";
import type { CharacterType } from "@/types/characterType";

type CharacterTypeGrid = Record<ElementKey, Partial<Record<ElementKey, CharacterType>>>;

function createCharacterType(type: Omit<CharacterType, "shareText">): CharacterType {
  return {
    ...type,
    shareText: `나는 ${type.name} 타입이래`,
  };
}

export const BALANCED_CHARACTER_TYPE: CharacterType = createCharacterType({
  id: "perfect-balancer",
  name: "완벽한 균형자",
  strongElement: "to",
  weakElement: "to",
  oneLiner: "모든 기운이 고르지만, 그래서 오히려 뭐가 특별한지 모르는 사람",
  description:
    "모든 기운이 고르게 분포돼 큰 결함은 없지만, 그래서 캐릭터가 흐릿해지는 역설이 있습니다. 어디서든 무난하게 적응하는 대신 '이건 진짜 내 스타일'이라고 밀어붙일 장면에서 망설이기 쉽습니다.",
  advice: "평균을 유지하는 재능 위에 일부러 뾰족한 취향 하나를 키워보세요.",
});

export const CHARACTER_TYPE_GRID: CharacterTypeGrid = {
  mok: {
    hwa: createCharacterType({
      id: "restless-sprout",
      name: "멈출 줄 모르는 새싹",
      strongElement: "mok",
      weakElement: "hwa",
      oneLiner: "시작은 잘 하는데 끝을 못 보는 사람",
      description:
        "아이디어는 번개처럼 터지는데 마무리 직전에 다른 씨앗을 또 심습니다. 일정표에는 시작한 일의 묘목이 빽빽한데, 수확한 열매는 생각보다 적어서 스스로도 황당해합니다.",
      advice: "한 번에 하나만 끝내는 습관이 당신의 성장을 진짜 성취로 바꿉니다.",
    }),
    to: createCharacterType({
      id: "rootless-old-tree",
      name: "뿌리 없는 고목",
      strongElement: "mok",
      weakElement: "to",
      oneLiner: "성장은 빠른데 중심이 없는 사람",
      description:
        "확장 속도는 빠른데 기준이 매번 바뀌어 어제의 결심을 오늘 뒤집습니다. 사람들은 추진력에 감탄하다가도 결국 어디로 가는지 묻고, 당신은 대답 대신 새 계획표를 펼칩니다.",
      advice: "새로운 기회보다 먼저 버티는 원칙 두 개를 정해 두세요.",
    }),
    geum: createCharacterType({
      id: "bent-bamboo",
      name: "구부러진 대나무",
      strongElement: "mok",
      weakElement: "geum",
      oneLiner: "유연한데 정리를 못 하는 사람",
      description:
        "분위기 읽고 맞춰 주는 능력은 탁월한데 정리와 절단을 미루다 일이 눌어붙습니다. 착한 사람 소리는 듣지만 결론이 늦어져, 결국 당신이 제일 오래 야근합니다.",
      advice: "모든 요청에 유연할 필요는 없으니 마감선부터 먼저 그으세요.",
    }),
    su: createCharacterType({
      id: "dry-forest",
      name: "마른 숲",
      strongElement: "mok",
      weakElement: "su",
      oneLiner: "앞만 보고 달리다 자기 관리를 잊는 사람",
      description:
        "앞을 향해 달릴 때는 무서울 게 없지만 쉬는 법을 몰라 배터리를 바닥까지 씁니다. 겉으로는 멀쩡한 척하다가 어느 날 말없이 꺼져버려 주변을 놀라게 합니다.",
      advice: "성장 계획표에 휴식부터 고정 일정으로 박아 두세요.",
    }),
  },
  hwa: {
    mok: createCharacterType({
      id: "eternal-match",
      name: "꺼지지 않는 성냥",
      strongElement: "hwa",
      weakElement: "mok",
      oneLiner: "열정은 있는데 성장이 멈춘 사람",
      description:
        "불은 계속 붙이는데 연료 관리가 약해 같은 자리에서 열정만 소모합니다. 의욕은 늘 만렙인데 실력이 계단식으로 안 오르니, 스스로에게 더 크게 소리치게 됩니다.",
      advice: "흥분되는 일보다 실력을 키우는 반복 루틴을 먼저 지키세요.",
    }),
    to: createCharacterType({
      id: "flying-spark",
      name: "날아다니는 불꽃",
      strongElement: "hwa",
      weakElement: "to",
      oneLiner: "에너지는 넘치는데 안착을 못 하는 사람",
      description:
        "사람을 들뜨게 만드는 재능이 있어 시작 분위기를 책임지지만 자리를 지키는 건 답답해합니다. 결과물이 굳기 전에 다음 자극을 찾아 떠나서, 좋은 아이디어가 공중에 흩어집니다.",
      advice: "재미가 식는 구간을 버티는 규칙 하나만 만들면 완성률이 급상승합니다.",
    }),
    geum: createCharacterType({
      id: "melted-iron",
      name: "녹여버린 쇠",
      strongElement: "hwa",
      weakElement: "geum",
      oneLiner: "감정이 앞서서 정리가 안 되는 사람",
      description:
        "감정의 온도가 판단 속도를 이겨서 말이 먼저 튀어나옵니다. 맞는 말을 해도 타이밍이 날카로워, 정리보다 수습에 에너지를 더 쓰는 날이 많습니다.",
      advice: "결정 전에 10분만 식히는 습관이 관계와 결과를 동시에 살립니다.",
    }),
    su: createCharacterType({
      id: "burning-desert",
      name: "타오르는 사막",
      strongElement: "hwa",
      weakElement: "su",
      oneLiner: "열정만으로 달리다 냉정함을 잃은 사람",
      description:
        "열정으로 밀어붙이는 힘은 압도적이지만 냉정한 점검을 귀찮아합니다. 속도가 빠른 만큼 실수도 크게 남아, 나중에 자신이 낸 불을 자신이 끄는 패턴이 반복됩니다.",
      advice: "달리기 전에 체크리스트 세 칸만 채우면 시행착오가 절반으로 줄어듭니다.",
    }),
  },
  to: {
    mok: createCharacterType({
      id: "still-rock",
      name: "움직이지 않는 바위",
      strongElement: "to",
      weakElement: "mok",
      oneLiner: "안정적인데 변화를 두려워하는 사람",
      description:
        "신뢰감은 최고인데 새 방식을 들으면 먼저 위험부터 계산합니다. 틀릴 확률은 낮지만, 기회가 지나간 뒤에야 안전하다는 결론을 내리는 편입니다.",
      advice: "작게라도 실험하는 연습을 하면 안정감은 유지한 채 변화 감각이 살아납니다.",
    }),
    hwa: createCharacterType({
      id: "dry-earth",
      name: "마른 대지",
      strongElement: "to",
      weakElement: "hwa",
      oneLiner: "다 품어주는데 정작 자기 열정이 없는 사람",
      description:
        "주변 사람 감정은 세심하게 챙기면서 자기 욕망은 끝까지 뒤로 미룹니다. 다들 당신을 고맙다고 말하지만, 정작 당신 표정은 점점 무표정해집니다.",
      advice: "남을 챙기기 전에 오늘의 욕구 한 가지를 먼저 실행하세요.",
    }),
    geum: createCharacterType({
      id: "muddy-water",
      name: "흙탕물",
      strongElement: "to",
      weakElement: "geum",
      oneLiner: "참을성은 좋은데 결단력이 약한 사람",
      description:
        "버티는 힘은 좋은데 결론을 미루며 가능성만 오래 휘젓습니다. 갈등을 피하려다 판단 시점을 놓쳐, 결국 더 큰 혼란을 정리하느라 지칩니다.",
      advice: "완벽한 답보다 기한 내 결정 하나를 우선으로 두세요.",
    }),
    su: createCharacterType({
      id: "cracked-ground",
      name: "갈라진 땅",
      strongElement: "to",
      weakElement: "su",
      oneLiner: "단단한데 유연하지 못한 사람",
      description:
        "책임감은 단단하지만 방식이 고정되면 예외 상황에 급격히 경직됩니다. 남들은 당신의 원칙을 존중하면서도, 대화가 막히는 순간 슬쩍 거리를 둡니다.",
      advice: "원칙 옆에 예외 조항 한 줄을 붙이면 관계가 훨씬 부드러워집니다.",
    }),
  },
  geum: {
    mok: createCharacterType({
      id: "shining-pebble",
      name: "빛나는 돌멩이",
      strongElement: "geum",
      weakElement: "mok",
      oneLiner: "완벽주의인데 변화가 두려운 사람",
      description:
        "디테일은 완벽하게 깎아내지만 새로운 시도 앞에서는 계산이 과열됩니다. 시작 전에 리스크를 다 없애려다, 출발선에서 가장 오래 서 있는 타입입니다.",
      advice: "70점짜리 초안을 먼저 내는 연습이 당신의 완벽주의를 무기로 바꿉니다.",
    }),
    hwa: createCharacterType({
      id: "cold-gem",
      name: "차가운 보석",
      strongElement: "geum",
      weakElement: "hwa",
      oneLiner: "정교한데 열정이 부족한 사람",
      description:
        "정확하고 우아하게 일하지만 마음을 데우는 표현이 부족해 거리감이 생깁니다. 실력은 인정받는데도 팀 분위기에서는 의외로 오해를 자주 삽니다.",
      advice: "사실 전달 뒤에 감정 한 문장을 덧붙이면 영향력이 훨씬 커집니다.",
    }),
    to: createCharacterType({
      id: "drifting-blade",
      name: "떠도는 칼날",
      strongElement: "geum",
      weakElement: "to",
      oneLiner: "날카롭지만 기댈 곳이 없는 사람",
      description:
        "판단은 빠르고 날카로운데 기대어 쉴 기반을 만들지 않습니다. 혼자 해결하는 습관이 쌓여, 결국 중요한 순간에 도와달라는 말이 제일 어렵습니다.",
      advice: "협업 루틴을 미리 만들면 당신의 결단력이 더 오래 유지됩니다.",
    }),
    su: createCharacterType({
      id: "rusty-mirror",
      name: "녹슨 거울",
      strongElement: "geum",
      weakElement: "su",
      oneLiner: "외면은 단단한데 내면이 메마른 사람",
      description:
        "겉으론 차분하고 단단하지만 속마음을 오래 봉인해 관계가 건조해집니다. 스스로는 효율적이라 믿지만, 어느 순간 주변이 당신을 읽기 어려워합니다.",
      advice: "일주일에 한 번은 감정을 언어로 꺼내는 시간을 의식적으로 만드세요.",
    }),
  },
  su: {
    mok: createCharacterType({
      id: "stagnant-water",
      name: "고인 물",
      strongElement: "su",
      weakElement: "mok",
      oneLiner: "깊은데 성장이 멈춘 사람",
      description:
        "생각의 깊이는 남다른데 행동 전 검토가 끝없이 늘어납니다. 준비는 완벽해지는데 실행은 미뤄져, 재능이 잠재력이라는 이름으로만 남기 쉽습니다.",
      advice: "완성보다 착수를 목표로 하루 20분 실행 슬롯을 고정하세요.",
    }),
    hwa: createCharacterType({
      id: "quiet-volcano",
      name: "고요한 화산",
      strongElement: "su",
      weakElement: "hwa",
      oneLiner: "속은 뜨거운데 밖으로 안 나오는 사람",
      description:
        "속에서는 이미 결론이 끓고 있는데 겉으로는 괜찮다는 말만 반복합니다. 참고 쌓아둔 감정이 한 번 터지면 본인도 놀랄 만큼 크게 분출됩니다.",
      advice: "작게라도 자주 표현하면 폭발 대신 조율이 가능해집니다.",
    }),
    to: createCharacterType({
      id: "drifting-boat",
      name: "떠내려가는 배",
      strongElement: "su",
      weakElement: "to",
      oneLiner: "유연한데 닻이 없는 사람",
      description:
        "상황 적응은 빠르지만 중심축이 약해 남의 기대에 방향을 쉽게 맡깁니다. 유능하다는 평은 듣는데, 정작 본인이 원하는 항로는 자주 놓칩니다.",
      advice: "중요 결정 전 '내 기준 세 가지'를 먼저 확인하고 움직이세요.",
    }),
    geum: createCharacterType({
      id: "deep-fog",
      name: "깊은 안개",
      strongElement: "su",
      weakElement: "geum",
      oneLiner: "신비로운데 결단을 못 하는 사람",
      description:
        "직관과 통찰은 예리한데 최종 결정을 내릴 때마다 시야가 흐려집니다. 가능성을 오래 품는 장점이 때로는 우유부단으로 보여 기회를 놓칩니다.",
      advice: "선택 기준을 문장으로 써 두고 기한 안에 반드시 하나를 고르세요.",
    }),
  },
};
