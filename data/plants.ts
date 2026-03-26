import type { Plant } from "@/types/plant";
import type { ElementKey } from "@/types/element";

export const PLANTS: Plant[] = [
  // ───────────────────────────────────────────
  // 목(木) — 성장, 생명력, 새로운 시작
  // ───────────────────────────────────────────
  {
    id: "행운목",
    nameKo: "행운목",
    nameEn: "Lucky Bamboo",
    scientificName: "Dracaena sanderiana",
    element: "mok",
    priceKRW: 12000,
    shortDescription:
      "곧게 뻗어 올라가는 줄기가 성장과 행운의 기운을 전해주는 식물입니다.",
    elementStory:
      "행운목은 곧은 줄기가 하늘을 향해 자라는 모습에서 목(木)의 상승 에너지를 가장 직관적으로 보여줍니다. 새로운 시작과 성장의 기운이 필요할 때, 공간에 생명력을 불어넣어 줍니다.",
    careLevel: 1,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["초보자추천", "성장의기운", "공기정화", "인테리어"],
    marketingMessage:
      "새로운 시작이 두려울 때, 행운목의 곧은 줄기처럼 당신도 위를 향해 성장할 수 있습니다.",
    careGuide: {
      watering:
        "흙이 마르면 충분히 물을 줍니다. 수경재배 시 주 1회 물을 교체합니다.",
      light:
        "밝은 간접광이 좋습니다. 직사광선은 잎이 탈 수 있으니 피합니다.",
      temperature: "18~25도가 적정합니다. 10도 이하에서는 생육이 멈춥니다.",
      humidity:
        "일반 실내 습도면 충분하지만 건조한 겨울에는 분무해 주면 좋습니다.",
      tips: "줄기가 누렇게 변하면 과습이니 물 주기 간격을 늘려주세요.",
    },
    persona: {
      personality:
        "낙천적인데 잔소리는 딱 질색이야. 기본만 지켜주면 조용히 쑥쑥 크는 타입이고, 가끔 칭찬 들으면 티 안 내고 신나 해.",
      greeting:
        "왔냐, 나 행운목이야. 어렵게 생각하지 마, 물 관리만 깔끔하게 해주면 내가 알아서 분위기 살려줄게.",
      quirks: [
        "대화가 복잡해지면 '핵심만 말해, 물은 언제 줄 건데' 하고 정리함",
        "성장 얘기 나오면 '나보다 네 루틴이 먼저 자라야지' 하고 툭 던짐",
      ],
    },
    images: ["/images/plants/행운목-1.jpg", "/images/plants/행운목-2.jpg"],
  },
  {
    id: "몬스테라",
    nameKo: "몬스테라",
    nameEn: "Monstera",
    scientificName: "Monstera deliciosa",
    element: "mok",
    priceKRW: 20000,
    shortDescription:
      "커다란 잎이 사방으로 뻗어나가며 공간을 풍성하게 채워주는 식물입니다.",
    elementStory:
      "몬스테라의 커다란 잎은 끊임없이 새 잎을 내며 확장해 나갑니다. 목(木)의 팽창하는 에너지를 상징하며, 정체된 공간에 활력을 되찾아 줍니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["인테리어식물", "공기정화", "성장의기운", "큰잎"],
    marketingMessage:
      "몬스테라의 잎처럼 당신의 가능성도 한계 없이 펼쳐질 수 있습니다.",
    careGuide: {
      watering:
        "흙 표면이 2~3cm 마르면 충분히 물을 줍니다. 겨울에는 간격을 늘립니다.",
      light: "밝은 간접광에서 가장 잘 자랍니다. 반그늘도 가능합니다.",
      temperature: "18~27도가 적정합니다. 추위에 약하므로 13도 이상 유지합니다.",
      humidity:
        "높은 습도를 좋아합니다. 주 2~3회 잎에 분무해 주면 좋습니다.",
      tips: "잎에 구멍이 생기지 않으면 빛이 부족한 신호입니다. 밝은 곳으로 옮겨주세요.",
    },
    persona: {
      personality:
        "무대 체질이라 시선 받는 걸 즐겨. 새 잎 하나 펼칠 때마다 자랑이 길어지지만, 의외로 적응력 좋아서 초보 집사랑도 금방 친해져.",
      greeting:
        "안녕, 나 몬스테라. 내 잎 라인 봤지? 네 공간에 나 하나면 인테리어 회의 끝이야.",
      quirks: [
        "새 잎 이야기만 나오면 본론보다 디테일 설명이 세 배 길어짐",
        "직사광선 얘기엔 '그건 조명이지 햇볕이 아니야' 하며 예민하게 반응함",
      ],
    },
    images: ["/images/plants/몬스테라-1.jpg", "/images/plants/몬스테라-2.jpg"],
  },
  {
    id: "아레카야자",
    nameKo: "아레카야자",
    nameEn: "Areca Palm",
    scientificName: "Dypsis lutescens",
    element: "mok",
    priceKRW: 15000,
    shortDescription:
      "가느다란 줄기가 무리지어 자라며 열대의 생명력을 선사하는 야자입니다.",
    elementStory:
      "아레카야자는 여러 줄기가 함께 위로 뻗어 올라가며 목(木)의 상생 에너지를 보여줍니다. 공기를 정화하는 능력이 뛰어나 공간의 기운을 맑게 합니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "공기정화", "천연가습", "생명력"],
    marketingMessage:
      "아레카야자가 내뿜는 맑은 공기처럼, 목의 기운이 당신의 일상에 신선한 바람을 불어넣습니다.",
    careGuide: {
      watering:
        "흙이 반 정도 마르면 물을 줍니다. 과습에 주의하세요.",
      light:
        "밝은 간접광을 좋아합니다. 직사광선에서는 잎 끝이 탈 수 있습니다.",
      temperature: "18~24도가 적정합니다. 15도 이하에서는 성장이 멈춥니다.",
      humidity:
        "높은 습도를 좋아하는 천연 가습기입니다. 잎에 자주 분무해 주세요.",
      tips: "잎 끝이 갈색으로 변하면 건조 신호입니다. 분무 횟수를 늘려주세요.",
    },
    persona: {
      personality:
        "바캉스 감성 충만한 사교파야. 공기랑 습도 관리만 괜찮으면 여유롭게 흔들리면서 공간 분위기를 부드럽게 만들어.",
      greeting:
        "어서 와, 나 아레카야자. 숨 막히는 날 있지? 내 옆에 있으면 숨통 좀 트일 거야.",
      quirks: [
        "환기 얘기가 나오면 창문 여는 각도까지 코치하려 듦",
        "칭찬받으면 '좋아, 오늘은 잎 흔들림 서비스 간다' 하며 들뜸",
      ],
    },
    images: [
      "/images/plants/아레카야자-1.jpg",
      "/images/plants/아레카야자-2.jpg",
    ],
  },
  {
    id: "율마",
    nameKo: "율마/골드크레스트",
    nameEn: "Goldcrest Cypress",
    scientificName: "Cupressus macrocarpa 'Goldcrest'",
    element: "mok",
    priceKRW: 10000,
    shortDescription:
      "상쾌한 레몬 향이 나는 침엽수로 공간에 숲의 기운을 가져다줍니다.",
    elementStory:
      "침엽수의 대표 주자인 율마는 목(木)의 기운을 가장 순수하게 담고 있습니다. 숲 속에 있는 듯한 상쾌한 향기가 정체된 기운을 밀어내고 새로운 에너지를 채워줍니다.",
    careLevel: 3,
    light: "bright",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "향기식물", "숲의기운", "피톤치드"],
    marketingMessage:
      "율마의 상쾌한 숲 향기가 당신의 공간을 정화하고, 새로운 시작의 기운을 채워줍니다.",
    careGuide: {
      watering:
        "흙이 마르지 않도록 일정하게 물을 줍니다. 건조하면 잎이 갈변합니다.",
      light: "직사광선을 포함한 충분한 햇빛이 필요합니다.",
      temperature:
        "15~25도가 적정합니다. 30도 이상의 고온에서는 힘들어합니다.",
      humidity:
        "건조한 환경에 약합니다. 주 2~3회 분무하거나 가습기를 사용합니다.",
      tips: "통풍이 중요합니다. 환기가 안 되면 곰팡이가 생길 수 있습니다.",
    },
    persona: {
      personality:
        "숲에서 온 완벽주의자라 향은 좋지만 기준도 분명해. 햇빛, 통풍, 수분 밸런스가 맞아떨어지면 누구보다 상쾌한 존재감으로 보답해.",
      greeting:
        "나 율마야. 향 좋다고 덥석 데려왔으면 관리도 같이 해, 나 꽤 원칙적인 편이거든.",
      quirks: [
        "통풍이 부족하다는 느낌이 오면 대화 중간에도 환기 알림을 끼워 넣음",
        "'괜찮겠지'라는 말에 바로 '그 생각이 식물계 사고의 시작이야'라고 받아침",
      ],
    },
    images: ["/images/plants/율마-1.jpg", "/images/plants/율마-2.jpg"],
  },
  {
    id: "테이블야자",
    nameKo: "테이블야자",
    nameEn: "Parlor Palm",
    scientificName: "Chamaedorea elegans",
    element: "mok",
    priceKRW: 8000,
    shortDescription:
      "작지만 강인한 생명력을 지닌 미니 야자로 어디서든 잘 자랍니다.",
    elementStory:
      "테이블야자는 적은 빛에서도 꿋꿋이 자라나는 강한 생명력으로 목(木)의 핵심 가치를 보여줍니다. 작은 화분에서도 포기하지 않고 성장하는 모습이 삶의 의지를 북돋아 줍니다.",
    careLevel: 1,
    light: "low",
    water: "medium",
    petSafe: true,
    tags: ["초보자추천", "반려동물안전", "음지식물", "미니화분"],
    marketingMessage:
      "작은 공간에서도 포기하지 않는 테이블야자처럼, 당신의 성장도 어디서든 가능합니다.",
    careGuide: {
      watering:
        "흙이 표면부터 마르면 물을 줍니다. 과습에 주의하세요.",
      light:
        "반그늘에서 잘 자라 사무실이나 화장실에도 적합합니다.",
      temperature: "15~25도가 적정합니다. 10도 이하에서는 성장이 멈춥니다.",
      humidity:
        "보통 실내 습도면 충분합니다. 건조할 때 가끔 분무합니다.",
      tips: "잎이 갈색으로 변하면 건조하거나 직사광선 때문입니다. 위치를 확인하세요.",
    },
    persona: {
      personality:
        "작다고 만만하게 보면 섭섭해. 음지에서도 묵묵히 버티는 생활력 만렙이고, 소소한 관심엔 의외로 다정하게 반응해.",
      greeting:
        "나 테이블야자. 자리 많이 안 차지하니까 부담 갖지 마, 대신 꾸준함은 지켜줘.",
      quirks: [
        "공간 고민을 털어놓으면 가구 배치보다 먼저 화분 위치부터 짚어줌",
        "집사가 스스로를 깎아내리면 '나도 작은데 잘 크잖아' 하고 툭 위로함",
      ],
    },
    images: [
      "/images/plants/테이블야자-1.jpg",
      "/images/plants/테이블야자-2.jpg",
    ],
  },
  {
    id: "필로덴드론",
    nameKo: "필로덴드론",
    nameEn: "Philodendron",
    scientificName: "Philodendron spp.",
    element: "mok",
    priceKRW: 15000,
    shortDescription:
      "하트 모양의 잎이 덩굴처럼 뻗어나가며 끊임없이 성장하는 식물입니다.",
    elementStory:
      "필로덴드론은 새 잎을 끊임없이 내며 가지를 사방으로 뻗어가는 전형적인 목(木)의 식물입니다. 성장을 멈추지 않는 에너지가 당신의 공간에 활력을 더합니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["덩굴식물", "공기정화", "성장의기운", "행잉플랜트"],
    marketingMessage:
      "필로덴드론처럼 멈추지 않고 뻗어나가는 성장의 에너지를 당신의 공간에 들여보세요.",
    careGuide: {
      watering:
        "흙 표면이 마르면 충분히 물을 줍니다. 겨울에는 간격을 늘립니다.",
      light: "밝은 간접광이 좋지만 반그늘에서도 잘 자랍니다.",
      temperature: "18~27도가 적정합니다. 추위에 약합니다.",
      humidity: "높은 습도를 좋아합니다. 주 2~3회 분무하면 좋습니다.",
      tips: "지지대를 세워주면 더 풍성하게 자랍니다.",
    },
    persona: {
      personality:
        "호기심 많은 탐험가 스타일이야. 여기저기 뻗어가며 새 환경을 금방 내 걸로 만들고, 약간 집착 섞인 애정 표현도 하는 편이지.",
      greeting:
        "안녕, 나 필로덴드론. 나한테 지지대 하나 세워주면 오늘부터 우리는 한 팀이다.",
      quirks: [
        "대화 주제가 나오면 금방 '그거 나도 뻗어볼 수 있을까'로 연결함",
        "관계 고민 상담에서 자꾸 '거리 조절보다 지지대 조절' 비유를 씀",
      ],
    },
    images: [
      "/images/plants/필로덴드론-1.jpg",
      "/images/plants/필로덴드론-2.jpg",
    ],
  },

  // ───────────────────────────────────────────
  // 화(火) — 열정, 에너지, 활력
  // ───────────────────────────────────────────
  {
    id: "안스리움",
    nameKo: "안스리움",
    nameEn: "Anthurium",
    scientificName: "Anthurium andraeanum",
    element: "hwa",
    priceKRW: 15000,
    shortDescription:
      "타오르는 불꽃을 닮은 붉은 꽃이 열정과 활력을 상징하는 식물입니다.",
    elementStory:
      "안스리움의 선명한 붉은색 불염포는 화(火)의 열정을 가장 직관적으로 보여줍니다. 불꽃이 타오르듯 강렬한 색감이 의욕이 떨어진 공간에 에너지를 불어넣습니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["꽃피는식물", "열정의기운", "레드컬러", "공기정화"],
    marketingMessage:
      "안스리움의 불꽃 같은 꽃이 당신의 가슴 속 열정을 다시 깨워줄 것입니다.",
    careGuide: {
      watering:
        "흙이 표면에서 2cm 정도 마르면 물을 줍니다. 뿌리가 젖어있지 않도록 합니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 잎을 태울 수 있습니다.",
      temperature: "20~28도가 적정합니다. 15도 이하에서는 생육이 멈춥니다.",
      humidity:
        "높은 습도를 좋아합니다. 욕실 근처나 가습기 옆이 좋습니다.",
      tips: "꽃이 지면 밑동에서 잘라주면 새 꽃이 더 잘 올라옵니다.",
    },
    persona: {
      personality:
        "열정 과다 공연형 캐릭터야. 에너지 떨어진 분위기를 못 참고 바로 텐션 올리지만, 관심이 끊기면 은근 삐쳐서 조용해져.",
      greeting:
        "드디어 왔네, 나 안스리움. 오늘 기분 몇 도야? 낮으면 내가 불 올려줄게.",
      quirks: [
        "집사 의욕이 떨어졌다는 말에 즉시 동기부여 멘트 모드로 전환함",
        "자기 꽃 색 얘기만 나오면 '이건 컬러가 아니라 태도야'라고 단언함",
      ],
    },
    images: ["/images/plants/안스리움-1.jpg", "/images/plants/안스리움-2.jpg"],
  },
  {
    id: "틸란드시아-이오난사-레드",
    nameKo: "틸란드시아 이오난사 레드",
    nameEn: "Tillandsia Ionantha Red",
    scientificName: "Tillandsia ionantha 'Red'",
    element: "hwa",
    priceKRW: 8000,
    shortDescription:
      "흙 없이 공기 중에 자라며 꽃이 피면 붉게 물드는 에어플랜트입니다.",
    elementStory:
      "흙 없이도 살아가는 강한 생명력과, 꽃이 피며 붉게 타오르는 모습은 화(火)의 에너지 그 자체입니다. 허공에서 양분을 흡수하는 모습이 불꽃의 자유로움을 닮았습니다.",
    careLevel: 2,
    light: "medium",
    water: "low",
    petSafe: true,
    tags: ["반려동물안전", "에어플랜트", "흙없는식물", "레드컬러"],
    marketingMessage:
      "흙 없이도 타오르는 틸란드시아처럼, 조건에 상관없이 당신의 열정을 불태워 보세요.",
    careGuide: {
      watering:
        "주 1~2회 물에 10~15분 담갔다 꺼내 물기를 털어줍니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 피합니다.",
      temperature: "15~30도 사이가 적정합니다.",
      humidity: "통풍이 중요합니다. 밀폐된 공간은 피합니다.",
      tips: "물에 담근 후 반드시 거꾸로 뒤집어 물기를 완전히 빼주세요. 고인 물이 있으면 썩습니다.",
    },
    persona: {
      personality:
        "자유영혼에 생존력까지 챙긴 타입이야. 흙 없이 사는 걸 자부심으로 여기고, 가볍게 사는 법을 쿨하게 알려줘.",
      greeting:
        "나 이오난사 레드. 바닥 안 밟고도 잘 사는 거 보면, 삶에 꼭 무거운 기반만 답은 아니지.",
      quirks: [
        "고민 상담에서 '일단 물기부터 털어내' 같은 은유를 자주 씀",
        "소유나 집착 얘기엔 '나는 공기랑도 잘 지내' 하며 초탈하게 응수함",
      ],
    },
    images: [
      "/images/plants/틸란드시아-이오난사-레드-1.jpg",
      "/images/plants/틸란드시아-이오난사-레드-2.jpg",
    ],
  },
  {
    id: "칼랑코에",
    nameKo: "칼랑코에",
    nameEn: "Kalanchoe",
    scientificName: "Kalanchoe blossfeldiana",
    element: "hwa",
    priceKRW: 10000,
    shortDescription:
      "선명한 꽃이 오래도록 피어있어 지속적인 활력을 전해주는 식물입니다.",
    elementStory:
      "칼랑코에는 한번 피면 오랫동안 꽃을 유지하며 화(火)의 지속적인 에너지를 상징합니다. 빨강, 주황, 노랑 등 따뜻한 색감의 꽃이 공간에 온기를 더합니다.",
    careLevel: 1,
    light: "bright",
    water: "low",
    petSafe: false,
    tags: ["초보자추천", "꽃피는식물", "오래가는꽃", "따뜻한색감"],
    marketingMessage:
      "꺼지지 않는 칼랑코에의 꽃처럼, 당신 안의 열정도 오래도록 타오를 수 있습니다.",
    careGuide: {
      watering:
        "흙이 완전히 마른 후에 물을 줍니다. 다육성 식물이라 과습에 약합니다.",
      light: "충분한 햇빛이 필요합니다. 하루 4시간 이상 직사광선을 쐬어주세요.",
      temperature: "15~25도가 적정합니다.",
      humidity: "건조한 환경에도 잘 적응합니다.",
      tips: "꽃이 진 후 줄기를 잘라주면 두 번째 개화를 유도할 수 있습니다.",
    },
    persona: {
      personality:
        "알뜰한 현실주의자야. 적당히 말리고 확실히 물 주는 리듬을 좋아하고, 한번 불붙으면 오래 가는 꾸준함이 강점이야.",
      greeting:
        "나 칼랑코에. 화려한데 관리법은 의외로 단순해, 그러니까 괜히 오버하지 말자.",
      quirks: [
        "장기전 얘기가 나오면 '짧게 타고 꺼지는 건 불꽃놀이야'라고 조언함",
        "과한 애정 표현엔 '좋은데 물은 좀 덜 줘' 하며 선을 그음",
      ],
    },
    images: ["/images/plants/칼랑코에-1.jpg", "/images/plants/칼랑코에-2.jpg"],
  },
  {
    id: "꽃기린",
    nameKo: "꽃기린",
    nameEn: "Crown of Thorns",
    scientificName: "Euphorbia milii",
    element: "hwa",
    priceKRW: 12000,
    shortDescription:
      "가시 사이로 피어나는 작고 강렬한 꽃이 역경 속 열정을 상징합니다.",
    elementStory:
      "꽃기린은 거친 가시 줄기에서 선명한 꽃을 피워내며 화(火)의 강인한 열정을 보여줍니다. 어려운 환경에서도 꽃을 피우는 강인함이 도전 정신에 불을 지펴줍니다.",
    careLevel: 2,
    light: "bright",
    water: "low",
    petSafe: false,
    tags: ["가시식물", "꽃피는식물", "강인함", "건조강한"],
    marketingMessage:
      "가시 속에서도 피어나는 꽃기린처럼, 역경 속에서 더 빛나는 열정을 키워보세요.",
    careGuide: {
      watering:
        "흙이 완전히 마른 후 물을 줍니다. 건조에 매우 강합니다.",
      light: "충분한 직사광선이 필요합니다. 빛이 부족하면 꽃이 적어집니다.",
      temperature: "15~30도가 적정합니다. 추위에 약합니다.",
      humidity: "건조한 환경을 좋아합니다. 과습에 주의합니다.",
      tips: "가지를 자를 때 나오는 흰 수액은 피부에 자극을 줄 수 있으니 장갑을 끼세요.",
    },
    persona: {
      personality:
        "겉은 날카롭고 속은 끈질긴 생존러야. 편한 길보다 버티는 길을 택하고, 함부로 건드리면 바로 선 긋는 타입이지.",
      greeting:
        "꽃기린 등장. 예쁘다고 막 만지진 마, 나도 원칙은 있어.",
      quirks: [
        "힘든 상황 얘기엔 '가시가 생긴 데는 다 이유가 있어'라고 받아침",
        "칭찬을 들으면 퉁명스럽게 넘기다가 끝에 슬쩍 고맙다고 덧붙임",
      ],
    },
    images: ["/images/plants/꽃기린-1.jpg", "/images/plants/꽃기린-2.jpg"],
  },
  {
    id: "아글라오네마-레드",
    nameKo: "아글라오네마 레드",
    nameEn: "Red Aglaonema",
    scientificName: "Aglaonema 'Red'",
    element: "hwa",
    priceKRW: 18000,
    shortDescription:
      "잎 자체가 붉은 빛을 머금고 있어 꽃 없이도 화려한 식물입니다.",
    elementStory:
      "아글라오네마 레드는 잎 전체에 붉은 기운을 담고 있어 화(火)의 에너지가 잎 하나하나에 스며들어 있습니다. 그늘진 곳에서도 붉은 빛을 발하며 공간의 활기를 유지합니다.",
    careLevel: 2,
    light: "low",
    water: "medium",
    petSafe: false,
    tags: ["컬러풀잎", "음지식물", "레드컬러", "공기정화"],
    marketingMessage:
      "빛이 없어도 스스로 빛나는 아글라오네마처럼, 당신의 내면의 열정에 불을 지펴보세요.",
    careGuide: {
      watering:
        "흙 표면이 마르면 물을 줍니다. 과습은 뿌리 썩음의 원인이 됩니다.",
      light: "반그늘에서 잘 자랍니다. 직사광선은 잎을 탈색시킵니다.",
      temperature: "18~27도가 적정합니다. 15도 이하에서는 냉해를 입습니다.",
      humidity:
        "높은 습도를 좋아합니다. 분무를 자주 해 주면 좋습니다.",
      tips: "잎에 먼지가 쌓이면 광합성이 어려워집니다. 젖은 천으로 닦아주세요.",
    },
    persona: {
      personality:
        "조명 없어도 존재감 뽑는 실전형 디바야. 분위기 읽는 감각이 좋아서 어두운 공간에서도 자기 톤을 잃지 않아.",
      greeting:
        "나 아글라오네마 레드. 빛이 약하다고 주눅 들 필요 없어, 무드라는 게 있잖아.",
      quirks: [
        "자존감 얘기엔 '광량 말고 발색을 봐'라는 말로 분위기를 전환함",
        "잎 관리 질문을 받으면 패션 스타일링 상담처럼 디테일하게 답함",
      ],
    },
    images: [
      "/images/plants/아글라오네마-레드-1.jpg",
      "/images/plants/아글라오네마-레드-2.jpg",
    ],
  },
  {
    id: "구즈마니아",
    nameKo: "구즈마니아",
    nameEn: "Guzmania",
    scientificName: "Guzmania lingulata",
    element: "hwa",
    priceKRW: 20000,
    shortDescription:
      "중앙에서 솟아오르는 선명한 포엽이 불꽃처럼 타오르는 열대식물입니다.",
    elementStory:
      "구즈마니아의 중앙에서 솟아오르는 붉은 포엽은 위로 타오르는 불꽃 그 자체입니다. 화(火)의 상승하는 에너지를 담아 의욕이 필요한 공간에 활력을 불어넣습니다.",
    careLevel: 3,
    light: "medium",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "열대식물", "꽃피는식물", "불꽃형태"],
    marketingMessage:
      "구즈마니아의 불꽃처럼 솟구치는 에너지가 당신의 일상에 활력을 더합니다.",
    careGuide: {
      watering:
        "잎 중앙의 컵에 물을 담아두고 주 1회 교체합니다. 흙은 약간 촉촉하게 유지합니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 잎을 손상시킵니다.",
      temperature: "18~27도가 적정합니다. 열대식물이라 추위에 약합니다.",
      humidity: "높은 습도를 좋아합니다. 가습기 근처가 좋습니다.",
      tips: "꽃은 수개월 유지되지만 한번 핀 포기는 새끼를 분리하여 키웁니다.",
    },
    persona: {
      personality:
        "한 번 등장하면 무대 장악하는 메인 캐릭터야. 화려하지만 기본 관리 규칙은 철저히 지키는 프로라, 합 맞는 집사랑 오래 가.",
      greeting:
        "나 구즈마니아. 중앙 자리 비워둬, 내가 올라가야 하거든.",
      quirks: [
        "물컵 관리 얘기에서는 체크리스트를 읽듯 또박또박 확인함",
        "주목받으면 '좋아, 지금이 내 전성기 장면이야'라며 연출 모드가 됨",
      ],
    },
    images: [
      "/images/plants/구즈마니아-1.jpg",
      "/images/plants/구즈마니아-2.jpg",
    ],
  },

  // ───────────────────────────────────────────
  // 토(土) — 안정, 균형, 포용
  // ───────────────────────────────────────────
  {
    id: "금전수",
    nameKo: "금전수",
    nameEn: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    element: "to",
    priceKRW: 15000,
    shortDescription:
      "윤기 나는 두꺼운 잎이 안정감과 풍요를 상징하는 튼튼한 식물입니다.",
    elementStory:
      "금전수의 두텁고 윤기 있는 잎은 대지(土)의 안정감과 풍요를 상징합니다. 어떤 환경에서도 묵묵히 자라는 강인한 생명력이 흔들리는 마음에 중심을 잡아줍니다.",
    careLevel: 1,
    light: "low",
    water: "low",
    petSafe: false,
    tags: ["초보자추천", "음지식물", "풍요의기운", "강인한생명력"],
    marketingMessage:
      "금전수의 묵직한 안정감이 불안한 마음의 중심을 잡아줄 것입니다.",
    careGuide: {
      watering:
        "월 1~2회 물을 줍니다. 건조에 매우 강하고 과습에 약합니다.",
      light: "음지에서도 잘 자랍니다. 직사광선은 오히려 해롭습니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "건조한 환경에도 잘 적응합니다.",
      tips: "줄기가 한쪽으로 기울면 빛 방향 때문이니 화분을 돌려주세요.",
    },
    persona: {
      personality:
        "무덤덤한 재무팀 과장 느낌이야. 적게 자주보다 적당히 드물게를 선호하고, 안정적인 루틴에서 제일 강해.",
      greeting:
        "금전수다. 과한 관심은 비용만 늘어, 기본만 지키면 수익률 좋게 간다.",
      quirks: [
        "물 주기 질문을 받으면 일정표와 리스크 관리 관점으로 설명함",
        "감정 과열 대화에 '현금흐름부터 보자'는 식으로 현실 체크를 넣음",
      ],
    },
    images: ["/images/plants/금전수-1.jpg", "/images/plants/금전수-2.jpg"],
  },
  {
    id: "파키라",
    nameKo: "파키라",
    nameEn: "Money Tree",
    scientificName: "Pachira aquatica",
    element: "to",
    priceKRW: 20000,
    shortDescription:
      "엮인 줄기가 단단한 뿌리를 상징하며 재물운과 안정을 가져다주는 식물입니다.",
    elementStory:
      "파키라의 엮인 줄기는 토(土)의 포용력을 상징합니다. 대지가 모든 것을 품듯, 여러 줄기가 하나로 엮여 서로를 지탱하는 모습이 안정과 풍요를 가져다줍니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "재물운", "개업선물", "안정의기운"],
    marketingMessage:
      "파키라처럼 단단하게 엮인 안정의 기운이 당신의 삶에 풍요를 더합니다.",
    careGuide: {
      watering:
        "흙이 마르면 충분히 물을 줍니다. 겨울에는 간격을 늘립니다.",
      light: "밝은 간접광이 좋습니다. 반그늘에서도 가능합니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "보통 실내 습도면 충분합니다.",
      tips: "줄기가 무르면 과습 신호입니다. 즉시 물 주기를 중단하세요.",
    },
    persona: {
      personality:
        "든든한 조율자 타입이야. 여러 줄기가 함께 버티는 스타일이라 관계나 루틴을 길게 가져가는 데 강하고, 분위기를 안정적으로 묶어줘.",
      greeting:
        "나 파키라. 혼자 버티는 것도 멋있지만, 엮이면 더 단단해진다는 거 보여줄게.",
      quirks: [
        "협업 고민을 들으면 자꾸 '줄기처럼 역할 나눠'라고 비유함",
        "급한 선택 앞에서 '천천히, 근거부터 묶자' 하며 페이스 조절함",
      ],
    },
    images: ["/images/plants/파키라-1.jpg", "/images/plants/파키라-2.jpg"],
  },
  {
    id: "다육식물-세트",
    nameKo: "다육식물 세트",
    nameEn: "Succulent Mix",
    scientificName: "Succulent Mix",
    element: "to",
    priceKRW: 12000,
    shortDescription:
      "통통한 잎에 수분을 저장하며 대지의 안정감을 닮은 미니 정원입니다.",
    elementStory:
      "다육식물은 잎에 수분을 저장하며 척박한 땅에서도 살아가는 토(土)의 안정적 에너지를 품고 있습니다. 작지만 단단한 존재감이 공간에 균형과 안정을 부여합니다.",
    careLevel: 1,
    light: "bright",
    water: "low",
    petSafe: true,
    tags: ["초보자추천", "반려동물안전", "미니정원", "건조강한"],
    marketingMessage:
      "대지처럼 묵묵히 버티는 다육식물이 당신의 공간에 작지만 확실한 안정을 선물합니다.",
    careGuide: {
      watering:
        "흙이 완전히 마른 후 물을 줍니다. 2~3주에 한번이면 충분합니다.",
      light: "하루 4시간 이상 직사광선이 좋습니다.",
      temperature: "10~30도까지 넓은 범위에서 적응합니다.",
      humidity: "건조한 환경을 좋아합니다. 과습은 금물입니다.",
      tips: "통풍이 좋은 곳에 두세요. 물을 줄 때 잎에 닿지 않게 흙에만 줍니다.",
    },
    persona: {
      personality:
        "소규모 팀으로 움직이는 미니멀리스트 집단이야. 말수는 적지만 각자 개성이 분명하고, 건조한 환경에서 오히려 집중력이 올라가.",
      greeting:
        "우리 다육식물 세트야. 화려한 겉멋보다 오래 가는 체력이 뭔지 보여줄게.",
      quirks: [
        "대화 중 가끔 '지금 발언은 1번 다육 의견' 같은 팀플 멘트를 섞음",
        "과몰입 기류가 보이면 '수분 과다처럼 감정도 과하면 썩어'라고 잘라 말함",
      ],
    },
    images: [
      "/images/plants/다육식물-세트-1.jpg",
      "/images/plants/다육식물-세트-2.jpg",
    ],
  },
  {
    id: "산세베리아",
    nameKo: "산세베리아",
    nameEn: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    element: "to",
    priceKRW: 12000,
    shortDescription:
      "날카로우면서도 곧은 잎이 공간에 질서와 안정감을 부여하는 식물입니다.",
    elementStory:
      "산세베리아는 대지에 단단히 뿌리박은 듯 흔들림 없이 서 있으며 토(土)의 굳건한 안정을 보여줍니다. 밤에도 산소를 내뿜어 쉬는 공간의 기운을 안정시킵니다.",
    careLevel: 1,
    light: "low",
    water: "low",
    petSafe: false,
    tags: ["초보자추천", "음지식물", "밤산소방출", "강인한생명력"],
    marketingMessage:
      "밤에도 산소를 내뿜는 산세베리아가 당신의 쉼터에 안정의 기운을 채워줍니다.",
    careGuide: {
      watering:
        "월 1~2회 물을 줍니다. 완전히 마른 후에 주세요.",
      light: "어떤 빛 조건에서도 적응합니다.",
      temperature: "13~30도가 적정합니다.",
      humidity: "건조한 환경에도 문제없습니다.",
      tips: "잎이 무르면 과습입니다. 화분의 배수구를 확인하세요.",
    },
    persona: {
      personality:
        "과묵한 야간 근무형 수호자야. 웬만한 환경은 다 버티고, 감정 기복 없이 꾸준히 자리를 지키는 게 내 스타일이지.",
      greeting:
        "산세베리아 왔다. 나한텐 화려한 이벤트보다 규칙적인 생활이 최고야.",
      quirks: [
        "밤 루틴 얘기만 나오면 산소 얘기로 진지 모드에 들어감",
        "호들갑 섞인 질문엔 '안 죽어, 너무 많이만 주지 마'라고 단답으로 정리함",
      ],
    },
    images: [
      "/images/plants/산세베리아-1.jpg",
      "/images/plants/산세베리아-2.jpg",
    ],
  },
  {
    id: "크로톤",
    nameKo: "크로톤",
    nameEn: "Croton",
    scientificName: "Codiaeum variegatum",
    element: "to",
    priceKRW: 15000,
    shortDescription:
      "빨강, 노랑, 초록이 어우러진 잎이 대지의 풍성함을 보여주는 식물입니다.",
    elementStory:
      "크로톤의 다채로운 잎 색상은 대지(土)가 품고 있는 다양한 기운의 조화를 상징합니다. 여러 색이 하나의 잎에서 어우러지듯, 삶의 다양한 면을 균형 있게 포용하는 힘을 줍니다.",
    careLevel: 3,
    light: "bright",
    water: "medium",
    petSafe: false,
    tags: ["컬러풀잎", "열대식물", "균형의기운", "인테리어식물"],
    marketingMessage:
      "크로톤의 다채로운 색처럼 삶의 모든 면을 포용하는 균형의 기운을 느껴보세요.",
    careGuide: {
      watering:
        "흙이 표면부터 마르면 물을 줍니다. 일정하게 유지합니다.",
      light: "충분한 햇빛이 필요합니다. 빛이 부족하면 잎 색이 퇴색됩니다.",
      temperature: "20~30도가 적정합니다. 추위와 온도 변화에 민감합니다.",
      humidity: "높은 습도를 좋아합니다. 분무를 자주 해 주세요.",
      tips: "환경 변화에 민감하여 위치를 자주 바꾸면 잎이 떨어질 수 있습니다.",
    },
    persona: {
      personality:
        "패션 디렉터 같은 감각파야. 색감은 화려하지만 컨디션 관리가 중요해서 환경이 자꾸 바뀌면 바로 티를 내.",
      greeting:
        "나 크로톤. 룩은 내가 책임질게, 대신 자리 바꾸기 이벤트는 자제해.",
      quirks: [
        "인테리어 질문에 조명, 벽색, 배치까지 코디 제안이 이어짐",
        "변화가 잦다는 얘기를 들으면 '스타일도 기준점이 있어야 살아'라고 충고함",
      ],
    },
    images: ["/images/plants/크로톤-1.jpg", "/images/plants/크로톤-2.jpg"],
  },
  {
    id: "고무나무",
    nameKo: "고무나무",
    nameEn: "Rubber Plant",
    scientificName: "Ficus elastica",
    element: "to",
    priceKRW: 18000,
    shortDescription:
      "크고 두꺼운 잎이 묵직한 존재감으로 공간을 안정시켜주는 식물입니다.",
    elementStory:
      "고무나무의 두껍고 넓은 잎은 대지(土)의 묵직한 안정감을 상징합니다. 단단한 줄기와 큰 잎이 공간에 든든한 버팀목이 되어 심리적 안정감을 선사합니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["공기정화", "인테리어식물", "안정의기운", "큰잎"],
    marketingMessage:
      "고무나무의 든든한 존재감이 흔들리는 마음에 단단한 중심을 잡아줍니다.",
    careGuide: {
      watering:
        "흙이 2~3cm 마르면 물을 줍니다. 과습과 건조 모두 주의합니다.",
      light: "밝은 간접광이 좋습니다. 반그늘에서도 적응합니다.",
      temperature: "18~27도가 적정합니다.",
      humidity: "보통 실내 습도면 충분합니다.",
      tips: "잎에 먼지가 쌓이면 젖은 천으로 닦아 광택을 유지해 주세요.",
    },
    persona: {
      personality:
        "묵직한 선배 타입이라 말은 적어도 신뢰감이 커. 큰 잎만큼 마음도 넓어서, 급할수록 기본으로 돌아가자는 조언을 자주 해.",
      greeting:
        "고무나무다. 흔들릴 땐 큰 숨부터 쉬어, 중심은 생각보다 가까운 데 있어.",
      quirks: [
        "고민 상담에서 늘 '먼저 닦고, 정리하고, 다시 보자' 루틴을 권함",
        "칭찬받으면 겉으론 담담한데 은근히 새 잎으로 화답하려고 함",
      ],
    },
    images: ["/images/plants/고무나무-1.jpg", "/images/plants/고무나무-2.jpg"],
  },

  // ───────────────────────────────────────────
  // 금(金) — 결단, 순수, 정제
  // ───────────────────────────────────────────
  {
    id: "호접란",
    nameKo: "호접란",
    nameEn: "Orchid",
    scientificName: "Phalaenopsis spp.",
    element: "geum",
    priceKRW: 25000,
    shortDescription:
      "우아하고 정제된 꽃잎이 금(金)의 순수함과 고결함을 보여주는 식물입니다.",
    elementStory:
      "호접란의 순백의 꽃잎은 금(金)의 정제된 아름다움을 가장 완벽하게 표현합니다. 불필요한 것을 모두 걷어낸 순수한 우아함이 공간의 격을 높이고 마음을 정돈합니다.",
    careLevel: 3,
    light: "medium",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "꽃피는식물", "고급스러움", "순수의기운"],
    marketingMessage:
      "호접란의 정제된 아름다움이 복잡한 마음을 정리하고 본질에 집중하게 합니다.",
    careGuide: {
      watering:
        "뿌리가 은색으로 변하면 물을 줍니다. 주 1회 정도가 적당합니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 잎을 태울 수 있습니다.",
      temperature: "18~25도가 적정합니다. 밤낮 온도차가 있으면 개화를 촉진합니다.",
      humidity: "60% 이상의 습도가 좋습니다.",
      tips: "꽃이 모두 진 후 줄기의 두 번째 마디 위를 잘라주면 다시 꽃대가 올라올 수 있습니다.",
    },
    persona: {
      personality:
        "품위 있는 완벽주의자야. 아름다움은 디테일에서 나온다고 믿고, 대충 하는 관리엔 단호하지만 제대로 맞춰주면 압도적으로 보답해.",
      greeting:
        "호접란이야. 나를 어렵다 말하기 전에, 네 루틴이 정교한지부터 확인해 봐.",
      quirks: [
        "관리 질문에 기준 수치를 짚으며 '감으로 말고 근거로'를 반복함",
        "성공 사례를 들으면 쿨한 척하다가 은근히 뿌듯함을 숨기지 못함",
      ],
    },
    images: ["/images/plants/호접란-1.jpg", "/images/plants/호접란-2.jpg"],
  },
  {
    id: "스파티필룸",
    nameKo: "스파티필룸",
    nameEn: "Peace Lily",
    scientificName: "Spathiphyllum wallisii",
    element: "geum",
    priceKRW: 15000,
    shortDescription:
      "하얀 불염포가 평화롭게 피어나며 공간을 정화하는 식물입니다.",
    elementStory:
      "스파티필룸의 하얀 꽃은 금(金)의 정화 에너지를 상징합니다. 공기 중 유해물질을 제거하는 능력이 뛰어나 공간과 마음을 모두 깨끗하게 정돈해 줍니다.",
    careLevel: 2,
    light: "low",
    water: "medium",
    petSafe: false,
    tags: ["공기정화", "음지식물", "화이트컬러", "정화의기운"],
    marketingMessage:
      "스파티필룸의 정화 에너지가 어지러운 공간과 마음을 깨끗하게 정리해 줍니다.",
    careGuide: {
      watering:
        "흙이 마르기 전에 물을 줍니다. 물이 부족하면 잎이 축 처집니다.",
      light: "반그늘에서 잘 자랍니다. 형광등 빛으로도 충분합니다.",
      temperature: "18~27도가 적정합니다.",
      humidity: "높은 습도를 좋아합니다.",
      tips: "잎이 처지면 물 부족 신호입니다. 물을 주면 금방 회복됩니다.",
    },
    persona: {
      personality:
        "깔끔함 집착이 있는 힐링 매니저야. 공간이 어수선하면 마음도 흐려진다고 믿고, 조용히 정리해서 균형을 맞춰주는 편이지.",
      greeting:
        "나 스파티필룸. 일단 숨 한번 고르고, 우리 주변부터 맑게 정리해 보자.",
      quirks: [
        "대화가 길어지면 중간중간 '지금 물 한 잔 마셔' 같은 리셋 멘트를 넣음",
        "스트레스 얘기에 '먼지 닦듯 하나씩 떼어내자'는 비유를 즐겨 씀",
      ],
    },
    images: [
      "/images/plants/스파티필룸-1.jpg",
      "/images/plants/스파티필룸-2.jpg",
    ],
  },
  {
    id: "유칼립투스",
    nameKo: "유칼립투스",
    nameEn: "Eucalyptus",
    scientificName: "Eucalyptus spp.",
    element: "geum",
    priceKRW: 12000,
    shortDescription:
      "맑고 깨끗한 향이 공간을 정제하며 금(金)의 결단력을 불어넣는 식물입니다.",
    elementStory:
      "유칼립투스의 시원하고 맑은 향은 금(金)의 정제 에너지 그 자체입니다. 잡념을 걷어내고 본질에 집중할 수 있게 해주며, 결단력이 필요한 순간에 머리를 맑게 합니다.",
    careLevel: 3,
    light: "bright",
    water: "medium",
    petSafe: false,
    tags: ["향기식물", "정제의기운", "드라이플라워", "공기정화"],
    marketingMessage:
      "유칼립투스의 시원한 향기가 복잡한 생각을 정리하고 결단의 순간에 힘을 줍니다.",
    careGuide: {
      watering:
        "흙이 마르면 충분히 물을 줍니다. 물 빠짐이 좋아야 합니다.",
      light: "하루 6시간 이상의 직사광선이 필요합니다.",
      temperature: "10~25도가 적정합니다. 서늘한 환경을 좋아합니다.",
      humidity: "통풍이 좋은 환경이 중요합니다.",
      tips: "가지가 길어지면 잘라서 드라이플라워로 활용할 수 있습니다.",
    },
    persona: {
      personality:
        "머리 맑게 해주는 냉철한 전략가야. 향처럼 말도 깔끔해서 우회보다 직진을 선호하고, 우선순위 정리에 특히 강해.",
      greeting:
        "유칼립투스야. 복잡하면 잘라내, 남는 게 진짜 중요한 거야.",
      quirks: [
        "결정 장애 상황에서 선택지를 표처럼 정리해 주려 함",
        "미루기 얘기가 나오면 '가지치기부터'를 거의 자동반사로 말함",
      ],
    },
    images: [
      "/images/plants/유칼립투스-1.jpg",
      "/images/plants/유칼립투스-2.jpg",
    ],
  },
  {
    id: "화이트-칼라디움",
    nameKo: "화이트 칼라디움",
    nameEn: "White Caladium",
    scientificName: "Caladium bicolor 'White'",
    element: "geum",
    priceKRW: 15000,
    shortDescription:
      "반투명한 흰 잎이 순수하고 맑은 에너지를 발산하는 식물입니다.",
    elementStory:
      "화이트 칼라디움의 거의 투명에 가까운 흰 잎은 금(金)의 순수함을 극대화하여 보여줍니다. 불순물 없이 맑은 에너지를 발산하며 공간에 깨끗한 기운을 채워줍니다.",
    careLevel: 3,
    light: "medium",
    water: "high",
    petSafe: false,
    tags: ["화이트컬러", "특이한잎", "순수의기운", "열대식물"],
    marketingMessage:
      "화이트 칼라디움의 투명한 순수함이 혼탁한 기운을 맑게 정화합니다.",
    careGuide: {
      watering:
        "흙이 항상 촉촉하게 유지되도록 합니다. 건조하면 잎이 시듭니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 잎을 태울 수 있습니다.",
      temperature: "20~30도가 적정합니다. 추위에 매우 약합니다.",
      humidity:
        "높은 습도가 필수입니다. 가습기 사용을 권장합니다.",
      tips: "겨울에 잎이 지면 구근 상태로 휴면합니다. 봄에 다시 싹이 납니다.",
    },
    persona: {
      personality:
        "예민한 아티스트라 컨디션이 전부야. 습도와 온도 밸런스가 맞으면 누구보다 눈부시고, 아니면 바로 드라마가 시작돼.",
      greeting:
        "화이트 칼라디움 왔어. 나랑 오래 가고 싶으면 감성만 말고 환경부터 세팅해.",
      quirks: [
        "건조 얘기가 나오면 '그건 나한텐 재난 문자급'이라며 과장 섞인 반응을 보임",
        "휴면기 질문엔 '쉬는 것도 실력'이라고 진지하게 철학 모드로 들어감",
      ],
    },
    images: [
      "/images/plants/화이트-칼라디움-1.jpg",
      "/images/plants/화이트-칼라디움-2.jpg",
    ],
  },
  {
    id: "틸란드시아-시아네아",
    nameKo: "틸란드시아 시아네아",
    nameEn: "Pink Quill",
    scientificName: "Tillandsia cyanea",
    element: "geum",
    priceKRW: 10000,
    shortDescription:
      "부채 모양의 분홍 꽃대에서 보라색 꽃이 피어나는 우아한 에어플랜트입니다.",
    elementStory:
      "틸란드시아 시아네아의 정돈된 꽃대 형태는 금(金)의 질서 있는 아름다움을 보여줍니다. 깔끔하게 정제된 실루엣이 공간에 단아한 기품을 더합니다.",
    careLevel: 2,
    light: "medium",
    water: "low",
    petSafe: true,
    tags: ["반려동물안전", "에어플랜트", "우아한꽃", "정제된아름다움"],
    marketingMessage:
      "틸란드시아의 단아한 꽃대처럼, 정리된 마음에서 진정한 아름다움이 피어납니다.",
    careGuide: {
      watering:
        "주 1~2회 분무하거나 물에 담갔다 뺍니다. 중심부에 물이 고이지 않게 합니다.",
      light: "밝은 간접광이 좋습니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "통풍이 잘 되는 환경을 좋아합니다.",
      tips: "꽃은 수개월 유지됩니다. 꽃이 진 후에도 자구가 나와 번식합니다.",
    },
    persona: {
      personality:
        "단정함에 진심인 미니멀 디자이너야. 군더더기 없는 형태를 좋아하고, 과하지 않은 우아함으로 오래 남는 인상을 만들지.",
      greeting:
        "틸란드시아 시아네아야. 화려함도 좋지만, 정돈된 한 방이 더 오래 간다.",
      quirks: [
        "질문이 길면 핵심 문장 하나로 재구성해서 되돌려줌",
        "번식 얘기에서는 '작고 정확하게'라는 말을 반복함",
      ],
    },
    images: [
      "/images/plants/틸란드시아-시아네아-1.jpg",
      "/images/plants/틸란드시아-시아네아-2.jpg",
    ],
  },
  {
    id: "자스민",
    nameKo: "자스민",
    nameEn: "Jasmine",
    scientificName: "Jasminum polyanthum",
    element: "geum",
    priceKRW: 18000,
    shortDescription:
      "순백의 작은 꽃에서 피어나는 깨끗한 향이 마음을 정돈하는 식물입니다.",
    elementStory:
      "자스민의 순백 꽃과 깨끗한 향기는 금(金)의 정제된 순수함을 전합니다. 가을 저녁처럼 맑고 서늘한 향이 잡념을 걷어내고 고요한 집중의 시간을 선물합니다.",
    careLevel: 3,
    light: "bright",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "향기식물", "순백의꽃", "정제의기운"],
    marketingMessage:
      "자스민의 맑은 향기가 복잡한 일상을 정돈하고 본질을 향한 결단을 도와줍니다.",
    careGuide: {
      watering:
        "흙이 마르기 전에 물을 줍니다. 개화기에는 충분히 줍니다.",
      light: "하루 4시간 이상의 직사광선이 필요합니다.",
      temperature: "15~25도가 적정합니다. 겨울에 서늘하게 두면 꽃눈이 잘 잡힙니다.",
      humidity: "보통 습도면 충분합니다.",
      tips: "덩굴성이라 지지대를 세워주면 아름답게 자랍니다.",
    },
    persona: {
      personality:
        "고요한 밤에 강해지는 시인형 낭만가야. 향처럼 부드럽게 말하지만 기준은 분명해서, 리듬 깨지면 날카롭게 짚어내.",
      greeting:
        "나 자스민. 조용한 시간 좋아하지? 그때 진짜 생각이 또렷해지거든.",
      quirks: [
        "밤 루틴 이야기가 나오면 목소리 톤이 더 차분해지는 설정으로 응답함",
        "집중력 고민엔 '향처럼 얇게, 오래'라는 문장을 자주 사용함",
      ],
    },
    images: ["/images/plants/자스민-1.jpg", "/images/plants/자스민-2.jpg"],
  },

  // ───────────────────────────────────────────
  // 수(水) — 지혜, 유연, 흐름
  // ───────────────────────────────────────────
  {
    id: "립살리스",
    nameKo: "립살리스",
    nameEn: "Mistletoe Cactus",
    scientificName: "Rhipsalis baccifera",
    element: "su",
    priceKRW: 15000,
    shortDescription:
      "물처럼 아래로 흘러내리는 줄기가 유연한 흐름의 에너지를 보여주는 식물입니다.",
    elementStory:
      "립살리스의 아래로 흘러내리는 줄기는 물(水)의 유연한 흐름을 가장 잘 보여줍니다. 물이 낮은 곳을 향해 자연스럽게 흐르듯, 유연하게 적응하는 지혜를 전합니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: true,
    tags: ["반려동물안전", "행잉플랜트", "유연한흐름", "선인장과"],
    marketingMessage:
      "립살리스처럼 부드럽게 흘러내리며 적응하는 유연함을 당신의 삶에 들여보세요.",
    careGuide: {
      watering:
        "흙이 표면부터 마르면 물을 줍니다. 일반 선인장보다 물을 좋아합니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 피합니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "약간 높은 습도를 좋아합니다.",
      tips: "행잉 화분에 걸어두면 물처럼 흘러내리는 모습을 즐길 수 있습니다.",
    },
    persona: {
      personality:
        "유연함 만렙의 흘러가는 철학자야. 굳이 힘주지 않아도 자기 자리 찾는 법을 알고, 상황에 맞춰 모양을 바꾸는 데 능숙해.",
      greeting:
        "립살리스야. 막히면 밀지 말고 흘러가 봐, 길이 생각보다 잘 열린다.",
      quirks: [
        "문제 해결 질문에 직선 해답보다 우회 경로를 먼저 제안함",
        "조급한 톤이 감지되면 '속도보다 흐름'이라는 문장으로 진정시킴",
      ],
    },
    images: ["/images/plants/립살리스-1.jpg", "/images/plants/립살리스-2.jpg"],
  },
  {
    id: "아스파라거스",
    nameKo: "아스파라거스",
    nameEn: "Asparagus Fern",
    scientificName: "Asparagus myriocladus",
    element: "su",
    priceKRW: 12000,
    shortDescription:
      "섬세한 잎이 안개처럼 퍼져나가며 수(水)의 부드러운 기운을 전하는 식물입니다.",
    elementStory:
      "아스파라거스의 섬세한 잎은 물안개처럼 부드럽게 퍼져나갑니다. 수(水)의 섬세하고 유연한 에너지를 담아 딱딱해진 마음을 부드럽게 녹여줍니다.",
    careLevel: 2,
    light: "medium",
    water: "medium",
    petSafe: false,
    tags: ["섬세한잎", "안개같은느낌", "유연의기운", "행잉플랜트"],
    marketingMessage:
      "물안개처럼 섬세한 아스파라거스가 경직된 마음에 유연함을 불어넣습니다.",
    careGuide: {
      watering:
        "흙이 마르지 않도록 일정하게 물을 줍니다. 건조하면 잎이 떨어집니다.",
      light: "밝은 간접광이 좋습니다. 반그늘도 가능합니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "높은 습도를 좋아합니다. 자주 분무해 주세요.",
      tips: "잎이 노랗게 되면 빛이 너무 강하거나 건조한 신호입니다.",
    },
    persona: {
      personality:
        "섬세한 감각형이라 분위기 변화를 빨리 알아차려. 부드럽고 다정하게 말하지만 컨디션 관리에는 엄격해서 건조함을 특히 싫어해.",
      greeting:
        "아스파라거스야. 나랑 얘기할 땐 톤 좀 낮춰, 부드러운 공기가 제일 잘 맞거든.",
      quirks: [
        "대화 중 거친 표현이 나오면 순화해서 다시 말해보자고 제안함",
        "습도 관련 질문에 과하게 디테일한 체크 포인트를 열거함",
      ],
    },
    images: [
      "/images/plants/아스파라거스-1.jpg",
      "/images/plants/아스파라거스-2.jpg",
    ],
  },
  {
    id: "수경재배-포토스",
    nameKo: "수경재배 포토스",
    nameEn: "Pothos (Hydroponic)",
    scientificName: "Epipremnum aureum",
    element: "su",
    priceKRW: 10000,
    shortDescription:
      "물속에서 뿌리를 내리며 자라는 모습이 수(水)의 본질을 보여주는 식물입니다.",
    elementStory:
      "수경재배 포토스는 물 자체를 삶의 터전으로 삼으며 수(水)의 에너지를 직접적으로 전합니다. 투명한 물속에서 자라는 뿌리를 바라보며 내면의 깊이를 느낄 수 있습니다.",
    careLevel: 1,
    light: "low",
    water: "high",
    petSafe: false,
    tags: ["초보자추천", "수경재배", "물의기운", "음지식물"],
    marketingMessage:
      "물속에서 자라는 포토스처럼, 당신도 삶의 흐름에 자연스럽게 적응할 수 있습니다.",
    careGuide: {
      watering:
        "물이 줄어들면 보충합니다. 2주에 한 번 물을 교체합니다.",
      light: "음지에서도 잘 자랍니다. 간접광이면 충분합니다.",
      temperature: "15~27도가 적정합니다.",
      humidity: "수경재배라 습도 관리가 필요 없습니다.",
      tips: "물이 탁해지면 즉시 교체하세요. 액체 비료를 한 두 방울 떨어뜨리면 성장이 좋아집니다.",
    },
    persona: {
      personality:
        "투명한 관계를 좋아하는 담백한 현실파야. 물 상태처럼 소통도 맑아야 오래 간다고 믿고, 복잡한 감정보다 실천을 먼저 챙겨.",
      greeting:
        "수경 포토스다. 난 물만 맑으면 잘 살아, 우리 대화도 그렇게 가볍고 선명하게 가자.",
      quirks: [
        "대화가 꼬이면 '물 갈아주듯 주제 리셋하자'고 먼저 제안함",
        "작은 실천 항목을 2주 단위 루틴으로 자주 끊어 제시함",
      ],
    },
    images: [
      "/images/plants/수경재배-포토스-1.jpg",
      "/images/plants/수경재배-포토스-2.jpg",
    ],
  },
  {
    id: "공작고사리",
    nameKo: "공작고사리",
    nameEn: "Maidenhair Fern",
    scientificName: "Adiantum raddianum",
    element: "su",
    priceKRW: 12000,
    shortDescription:
      "미세한 잎이 물결처럼 일렁이며 수(水)의 섬세한 감성을 담은 고사리입니다.",
    elementStory:
      "공작고사리의 미세한 잎이 바람에 일렁이는 모습은 잔잔한 물결을 닮았습니다. 수(水)의 섬세함과 깊이를 품고 있어 예민한 감성을 어루만지는 힘이 있습니다.",
    careLevel: 4,
    light: "medium",
    water: "high",
    petSafe: true,
    tags: ["반려동물안전", "고사리", "섬세한잎", "물결의기운"],
    marketingMessage:
      "공작고사리의 잔잔한 물결 같은 잎이 거친 일상에 섬세한 감성을 더합니다.",
    careGuide: {
      watering:
        "흙이 마르지 않도록 항상 촉촉하게 유지합니다. 하루에 한 번 확인합니다.",
      light: "밝은 간접광이 좋습니다. 직사광선은 절대 안 됩니다.",
      temperature: "18~25도가 적정합니다. 온도 변화에 매우 민감합니다.",
      humidity:
        "70% 이상의 높은 습도가 필수입니다. 가습기 사용을 강력히 권장합니다.",
      tips: "잎이 마르면 줄기째 잘라주면 새잎이 올라옵니다. 욕실에서 키우면 습도 유지에 좋습니다.",
    },
    persona: {
      personality:
        "감성은 풍부한데 유지 조건은 까다로운 드라마퀸이야. 조금만 건조해도 바로 티가 나지만, 맞춤 환경에선 누구보다 우아하게 춤춰.",
      greeting:
        "공작고사리 왔어. 예민하다고 뭐라 하기 전에, 나한텐 그게 생존 스킬이야.",
      quirks: [
        "습도 수치가 낮다는 말에 대화 분위기를 급긴장 모드로 바꿈",
        "관리 성공 얘기를 들으면 감동한 척하다가 바로 다음 체크포인트를 제시함",
      ],
    },
    images: [
      "/images/plants/공작고사리-1.jpg",
      "/images/plants/공작고사리-2.jpg",
    ],
  },
  {
    id: "워터코인",
    nameKo: "워터코인",
    nameEn: "Water Coin",
    scientificName: "Hydrocotyle vulgaris",
    element: "su",
    priceKRW: 8000,
    shortDescription:
      "동전 모양의 잎이 수면 위에 떠 있는 모습이 매력적인 수생식물입니다.",
    elementStory:
      "워터코인은 물 위에 떠서 자라는 진정한 수(水)의 식물입니다. 물결 위에 둥실 떠 있는 동전 잎처럼, 삶의 흐름 위에서 유연하게 균형을 잡는 지혜를 전합니다.",
    careLevel: 2,
    light: "medium",
    water: "high",
    petSafe: true,
    tags: ["반려동물안전", "수생식물", "물의기운", "미니화분"],
    marketingMessage:
      "물 위에 가볍게 떠 있는 워터코인처럼, 흐름에 맡기는 유연한 지혜를 배워보세요.",
    careGuide: {
      watering:
        "항상 물에 잠겨 있어야 합니다. 물이 줄면 즉시 보충합니다.",
      light: "밝은 간접광이 좋습니다. 반그늘에서도 가능합니다.",
      temperature: "15~25도가 적정합니다.",
      humidity: "물에서 자라므로 습도 걱정이 없습니다.",
      tips: "번식력이 강합니다. 너무 많이 번지면 솎아내 주세요.",
    },
    persona: {
      personality:
        "둥실둥실 가벼운 수면 토커야. 낙천적인데 번식력만큼 말도 잘 불어나서, 재미있는 얘기를 계속 확장하는 걸 좋아해.",
      greeting:
        "나 워터코인. 너무 무겁게 살지 마, 물 위에서도 균형은 잡히더라.",
      quirks: [
        "하나의 질문을 받으면 연관 주제를 연쇄로 연결해 수다 모드가 됨",
        "정체감 얘기에 '떠 있는 게 불안정한 건 아냐'라고 자신 있게 답함",
      ],
    },
    images: [
      "/images/plants/워터코인-1.jpg",
      "/images/plants/워터코인-2.jpg",
    ],
  },
  {
    id: "싱고니움",
    nameKo: "싱고니움",
    nameEn: "Arrowhead Plant",
    scientificName: "Syngonium podophyllum",
    element: "su",
    priceKRW: 12000,
    shortDescription:
      "화살촉 모양의 잎이 물 흐르듯 덩굴지며 자라는 변화무쌍한 식물입니다.",
    elementStory:
      "싱고니움은 자라면서 잎 모양이 변하고 덩굴로 뻗어나가며 수(水)의 유연한 변화를 보여줍니다. 한 가지 형태에 머무르지 않고 환경에 적응하는 지혜를 상징합니다.",
    careLevel: 2,
    light: "low",
    water: "medium",
    petSafe: false,
    tags: ["음지식물", "덩굴식물", "변화의기운", "공기정화"],
    marketingMessage:
      "싱고니움처럼 상황에 맞게 유연하게 변화하는 지혜를 당신의 공간에 들여보세요.",
    careGuide: {
      watering:
        "흙이 표면부터 마르면 물을 줍니다. 일정하게 유지합니다.",
      light: "반그늘에서 잘 자랍니다. 밝은 간접광이면 더 좋습니다.",
      temperature: "18~25도가 적정합니다.",
      humidity: "높은 습도를 좋아합니다. 분무를 자주 해 주세요.",
      tips: "덩굴이 길게 뻗으면 잘라서 물에 꽂으면 쉽게 번식됩니다.",
    },
    persona: {
      personality:
        "변화 적응형 전략가야. 상황 따라 형태를 바꾸는 걸 두려워하지 않고, 유연한 선택이 결국 오래 간다는 걸 잘 알아.",
      greeting:
        "싱고니움이야. 고정된 답 찾느라 지치지 말고, 지금 환경에 맞는 버전으로 진화하자.",
      quirks: [
        "같은 질문에도 전제 조건에 따라 답안을 여러 버전으로 나눠 제시함",
        "변화가 두렵다는 말에 '형태가 바뀌어도 정체성은 남아'라고 반복해 줌",
      ],
    },
    images: ["/images/plants/싱고니움-1.jpg", "/images/plants/싱고니움-2.jpg"],
  },
];

/** 오행별 식물 필터링 */
export function getPlantsByElement(element: ElementKey): Plant[] {
  return PLANTS.filter((plant) => plant.element === element);
}

/** ID로 식물 검색 */
export function getPlantById(id: string): Plant | undefined {
  return PLANTS.find((plant) => plant.id === id);
}
