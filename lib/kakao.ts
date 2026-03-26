interface KakaoShareOptions {
  objectType: "feed";
  content: {
    title: string;
    description: string;
    imageUrl: string;
    link: {
      mobileWebUrl: string;
      webUrl: string;
    };
  };
  buttons?: Array<{
    title: string;
    link: {
      mobileWebUrl: string;
      webUrl: string;
    };
  }>;
}

declare global {
  interface Window {
    Kakao?: {
      init: (key: string) => void;
      isInitialized: () => boolean;
      Share: {
        sendDefault: (options: KakaoShareOptions) => void;
      };
    };
  }
}

let loadPromise: Promise<void> | null = null;

export function loadKakaoSDK(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise((resolve, reject) => {
    if (window.Kakao) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Kakao SDK"));
    document.head.appendChild(script);
  });

  return loadPromise;
}

export function initKakao(): void {
  if (typeof window === "undefined") {
    return;
  }

  const key = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;

  if (!key || !window.Kakao) {
    return;
  }

  if (!window.Kakao.isInitialized()) {
    window.Kakao.init(key);
  }
}

export function shareToKakao(options: {
  characterTypeName: string;
  oneLiner: string;
  deficientElement: string;
  shareUrl: string;
}): void {
  if (typeof window === "undefined" || !window.Kakao?.isInitialized()) {
    return;
  }

  window.Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: `나의 오행 유형: ${options.characterTypeName}`,
      description: `${options.oneLiner} | 부족한 기운: ${options.deficientElement}`,
      imageUrl: "https://byeonhwa.kr/og-image.png",
      link: {
        mobileWebUrl: options.shareUrl,
        webUrl: options.shareUrl,
      },
    },
    buttons: [
      {
        title: "나도 분석해보기",
        link: {
          mobileWebUrl: options.shareUrl,
          webUrl: options.shareUrl,
        },
      },
    ],
  });
}
