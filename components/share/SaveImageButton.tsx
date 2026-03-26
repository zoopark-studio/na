"use client";

import { useCallback, useState } from "react";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SaveState = "idle" | "saving" | "done";

function DownloadIcon({ className }: { className?: string }) {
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
        d="M8 2v8m0 0L5 7m3 3l3-3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 12h10"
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

interface SaveImageButtonProps {
  targetRef: React.RefObject<HTMLDivElement | null>;
  fileName?: string;
  className?: string;
}

export function SaveImageButton({
  targetRef,
  fileName = "byeonhwa-result",
  className,
}: SaveImageButtonProps) {
  const [state, setState] = useState<SaveState>("idle");

  const handleSave = useCallback(async () => {
    const node = targetRef.current;
    if (!node) return;

    setState("saving");

    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `${fileName}.png`;
      link.href = dataUrl;
      link.click();

      setState("done");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      try {
        const dataUrl = await toPng(node, {
          cacheBust: true,
          pixelRatio: 2,
          backgroundColor: "#ffffff",
        });
        const newTab = window.open();
        if (newTab) {
          newTab.document.write(
            `<img src="${dataUrl}" style="max-width:100%;height:auto;" />`,
          );
          newTab.document.title = fileName;
          setState("done");
          setTimeout(() => setState("idle"), 2000);
        } else {
          throw new Error("popup blocked");
        }
      } catch {
        toast("이미지 저장에 실패했어요. 다시 시도해주세요.");
        setState("idle");
      }
    }
  }, [targetRef, fileName]);

  const label =
    state === "saving"
      ? "저장 중..."
      : state === "done"
        ? "저장 완료!"
        : "이미지 저장";

  return (
    <Button
      variant="primary-quirky"
      onClick={handleSave}
      disabled={state === "saving"}
      className={cn("gap-2", className)}
    >
      {state === "done" ? (
        <CheckIcon className="size-4" />
      ) : (
        <DownloadIcon className="size-4" />
      )}
      {label}
    </Button>
  );
}
