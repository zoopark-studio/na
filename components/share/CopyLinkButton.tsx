"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AnalysisResult } from "@/types/analysis";

interface CopyLinkButtonProps {
  result?: AnalysisResult;
  url?: string;
  defaultLabel?: string;
  className?: string;
}

function ClipboardIcon({ className }: { className?: string }) {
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
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3 10.5V3a1.5 1.5 0 0 1 1.5-1.5H9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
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
        d="M3 8.5l3.5 3.5L13 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyLinkButton({ result, url, defaultLabel, className }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const shareUrl = (() => {
      if (url) {
        return url;
      }

      if (!result) {
        throw new Error("No share source provided");
      }

      const { input } = result;
      const params = new URLSearchParams({
        y: String(input.birthYear),
        m: String(input.birthMonth),
        d: String(input.birthDay),
        c: input.birthCity,
      });

      if (input.birthHour !== null) {
        params.set("h", String(input.birthHour));
      }

      return `${window.location.origin}/result?${params.toString()}`;
    })();

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("링크가 복사되었어요!");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("복사에 실패했어요. 다시 시도해주세요.");
    }
  }, [result, url]);

  return (
    <Button
      variant="sticker"
      onClick={handleCopy}
      className={cn("gap-2", className)}
    >
      {copied ? (
        <>
          <CheckIcon className="size-4" />
          복사됨!
        </>
      ) : (
        <>
          <ClipboardIcon className="size-4" />
          {defaultLabel ?? "결과 공유하기"}
        </>
      )}
    </Button>
  );
}
