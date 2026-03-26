"use client";

import { useCallback, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { buildShareUrl } from "@/lib/referral";
import { cn } from "@/lib/utils";
import { initKakao, loadKakaoSDK, shareToKakao } from "@/lib/kakao";

interface KakaoShareButtonProps {
  characterTypeName: string;
  oneLiner: string;
  deficientElement: string;
  className?: string;
}

function KakaoBubbleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 1.5C4.4 1.5 1.5 3.74 1.5 6.5c0 1.73 1.12 3.26 2.82 4.08l-.57 2.85a.5.5 0 0 0 .73.53l3.17-1.7a8 8 0 0 0 .35 0c3.6 0 6.5-2.24 6.5-5s-2.9-5-6.5-5Z"
        fill="#FEE500"
        stroke="#1F1A00"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="5.8" cy="6.6" r="0.9" fill="#1F1A00" />
      <circle cx="8" cy="6.6" r="0.9" fill="#1F1A00" />
      <circle cx="10.2" cy="6.6" r="0.9" fill="#1F1A00" />
    </svg>
  );
}

export function KakaoShareButton({
  characterTypeName,
  oneLiner,
  deficientElement,
  className,
}: KakaoShareButtonProps) {
  useEffect(() => {
    void loadKakaoSDK()
      .then(() => {
        initKakao();
      })
      .catch(() => {
        return;
      });
  }, []);

  const copyShareUrl = useCallback(async (shareUrl: string) => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("카카오톡 공유가 준비되지 않았어요. 링크가 복사되었어요!");
    } catch {
      toast("링크 복사에 실패했어요. 다시 시도해주세요.");
    }
  }, []);

  const handleShare = useCallback(async () => {
    const analysisId = new URLSearchParams(window.location.search).get("id") ?? undefined;
    const shareUrl = buildShareUrl({ analysisId, source: "kakao" });
    const key = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
    const canUseKakao =
      Boolean(key) &&
      typeof window !== "undefined" &&
      Boolean(window.Kakao?.isInitialized());

    if (!canUseKakao) {
      await copyShareUrl(shareUrl);
      return;
    }

    try {
      shareToKakao({
        characterTypeName,
        oneLiner,
        deficientElement,
        shareUrl,
      });
    } catch {
      await copyShareUrl(shareUrl);
    }
  }, [characterTypeName, copyShareUrl, deficientElement, oneLiner]);

  return (
    <Button
      variant="sticker"
      onClick={handleShare}
      className={cn("gap-2", className)}
    >
      <KakaoBubbleIcon className="size-4" />
      카카오톡 공유
    </Button>
  );
}
