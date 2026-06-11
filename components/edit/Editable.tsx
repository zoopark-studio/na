"use client";

import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type ElementType,
} from "react";
import Image from "next/image";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useEdit } from "./EditProvider";
import { uploadContentImage } from "@/lib/content.client";

// 편집 가능한 요소에 적용되는 외곽선 스타일
const EDIT_OUTLINE =
    "outline-dashed outline-1 outline-amber-400/40 hover:outline-amber-400/80 focus:outline-amber-400 focus:bg-amber-400/5 rounded-sm cursor-text transition-[outline-color] px-0.5 -mx-0.5";

// ----------------------------------------------------------------------------
// 섹션 시더 — 페이지가 서버에서 받은 콘텐츠를 편집 컨텍스트에 주입
// ----------------------------------------------------------------------------
export function ContentSeeder({ section, value }: { section: string; value: any }) {
    const { seed } = useEdit();
    useEffect(() => {
        seed(section, value);
        // value는 서버 렌더 시점 고정값이라 의존성에 넣어도 안전
    }, [section, value, seed]);
    return null;
}

// ----------------------------------------------------------------------------
// 인라인 편집 텍스트
// ----------------------------------------------------------------------------
export function EditableText({
    section,
    path,
    value,
    as = "span",
    className,
    multiline = false,
    placeholder = "내용을 입력하세요",
}: {
    section: string;
    path: string;
    value: string;
    as?: ElementType;
    className?: string;
    multiline?: boolean;
    placeholder?: string;
}) {
    const { editing, get, set } = useEdit();
    const ref = useRef<HTMLElement>(null);
    const live = get(section, path);
    const current = (live === undefined ? value : live) ?? "";
    const Tag = as as ElementType;

    // 편집 진입 시 textContent 주입 (커서 점프 방지 위해 입력 중에는 갱신 안 함)
    useLayoutEffect(() => {
        if (editing && ref.current) {
            ref.current.textContent = current;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editing]);

    if (!editing) {
        return (
            <Tag className={cn(multiline && "whitespace-pre-line", className)}>
                {current || placeholder}
            </Tag>
        );
    }

    return (
        <Tag
            ref={ref as any}
            contentEditable
            suppressContentEditableWarning
            data-placeholder={placeholder}
            className={cn(
                multiline && "whitespace-pre-line",
                "min-w-[1ch]",
                EDIT_OUTLINE,
                className
            )}
            onKeyDown={(e: React.KeyboardEvent) => {
                if (!multiline && e.key === "Enter") {
                    e.preventDefault();
                    (e.currentTarget as HTMLElement).blur();
                }
            }}
            onBlur={(e: React.FocusEvent) => {
                const text = (e.currentTarget as HTMLElement).innerText.replace(/ /g, " ");
                if (text !== current) set(section, path, text);
            }}
        />
    );
}

// ----------------------------------------------------------------------------
// 인라인 편집 이미지 (next/image 기반, fill 또는 고정크기)
// ----------------------------------------------------------------------------
export function EditableImage({
    section,
    path,
    value,
    alt,
    fill = false,
    width,
    height,
    sizes,
    className,
    imgClassName,
}: {
    section: string;
    path: string;
    value: string;
    alt: string;
    fill?: boolean;
    width?: number;
    height?: number;
    sizes?: string;
    className?: string;
    imgClassName?: string;
}) {
    const { editing, get, set } = useEdit();
    const live = get(section, path);
    const url = (live === undefined ? value : live) || "";

    return (
        <div className={cn(fill ? "absolute inset-0" : "relative", "group/img", className)}>
            {url ? (
                <Image
                    src={url}
                    alt={alt}
                    fill={fill}
                    width={!fill ? width : undefined}
                    height={!fill ? height : undefined}
                    sizes={sizes}
                    className={imgClassName}
                />
            ) : (
                <div className="w-full h-full min-h-[120px] flex items-center justify-center bg-gray-900 text-gray-600 text-sm">
                    이미지 없음
                </div>
            )}
            {editing && (
                <ImageEditOverlay
                    onUploaded={(u) => set(section, path, u)}
                />
            )}
        </div>
    );
}

// ----------------------------------------------------------------------------
// 인라인 편집 배경 이미지 (bg-cover div용 — 히어로 등)
// ----------------------------------------------------------------------------
export function EditableBgImage({
    section,
    path,
    value,
    className,
    style,
    children,
}: {
    section: string;
    path: string;
    value: string;
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
}) {
    const { editing, get, set } = useEdit();
    const live = get(section, path);
    const url = (live === undefined ? value : live) || "";

    return (
        <div
            className={cn(className, editing && "group/img")}
            style={{ ...style, backgroundImage: url ? `url(${url})` : undefined }}
        >
            {editing && <ImageEditOverlay onUploaded={(u) => set(section, path, u)} label="배경 이미지 변경" />}
            {children}
        </div>
    );
}

// ----------------------------------------------------------------------------
// 이미지 업로드 오버레이 (공용)
// ----------------------------------------------------------------------------
export function ImageEditOverlay({
    onUploaded,
    label = "이미지 변경",
}: {
    onUploaded: (url: string) => void;
    label?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);

    const handleFile = async (file: File) => {
        if (!file.type.startsWith("image/")) {
            toast.error("이미지 파일만 업로드할 수 있습니다.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("이미지 크기는 5MB 이하여야 합니다.");
            return;
        }
        setUploading(true);
        try {
            const url = await uploadContentImage(file);
            onUploaded(url);
            toast.success("이미지가 변경되었습니다.");
        } catch (err: any) {
            toast.error(err?.message || "업로드에 실패했습니다.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                }}
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 opacity-0 group-hover/img:opacity-100 hover:opacity-100 transition-opacity"
            >
                <span className="flex items-center gap-2 bg-white/95 text-black text-sm font-medium px-4 py-2 rounded-full">
                    {uploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                    {uploading ? "업로드 중..." : label}
                </span>
            </button>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                    e.target.value = "";
                }}
            />
        </>
    );
}
