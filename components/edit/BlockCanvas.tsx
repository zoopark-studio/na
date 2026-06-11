"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
    ChevronUp,
    ChevronDown,
    Trash2,
    Plus,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEdit } from "./EditProvider";
import { ImageEditOverlay } from "./Editable";
import {
    BLOCK_TYPES,
    createBlock,
    type Block,
    type BlockAlign,
    type BlockType,
} from "@/lib/content";
import Image from "next/image";

const ALIGN_CLASS: Record<BlockAlign, string> = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
};

const SPACER_CLASS = { sm: "h-6", md: "h-12", lg: "h-24" };

export default function BlockCanvas({
    section,
    path,
    value,
}: {
    section: string;
    path: string;
    value: Block[];
}) {
    const { editing, get, set } = useEdit();
    const live = get(section, path);
    const blocks: Block[] = (live === undefined ? value : live) || [];

    const update = (next: Block[]) => set(section, path, next);

    const updateBlock = (i: number, patch: Partial<Block>) =>
        update(blocks.map((b, idx) => (idx === i ? ({ ...b, ...patch } as Block) : b)));
    const move = (i: number, dir: -1 | 1) => {
        const j = i + dir;
        if (j < 0 || j >= blocks.length) return;
        const next = [...blocks];
        [next[i], next[j]] = [next[j], next[i]];
        update(next);
    };
    const remove = (i: number) => update(blocks.filter((_, idx) => idx !== i));
    const insert = (i: number, type: BlockType) => {
        const next = [...blocks];
        next.splice(i, 0, createBlock(type));
        update(next);
    };

    if (!editing && blocks.length === 0) return null;

    return (
        <section className="container mx-auto max-w-3xl px-4 py-4">
            {editing && blocks.length === 0 && (
                <p className="text-center text-gray-500 text-sm mb-4">
                    아래 <strong className="text-amber-400">＋</strong> 버튼으로 제목·문단·이미지·버튼 등을 자유롭게 추가하세요.
                </p>
            )}

            {editing && <AddBlockBar onPick={(t) => insert(0, t)} />}

            {blocks.map((block, i) => (
                <div key={block.id}>
                    <div className={cn("relative", editing && "group/block my-1")}>
                        {editing && (
                            <BlockControls
                                index={i}
                                total={blocks.length}
                                block={block}
                                onMove={move}
                                onRemove={remove}
                                onPatch={updateBlock}
                            />
                        )}
                        <BlockView
                            block={block}
                            editing={editing}
                            onText={(text) => updateBlock(i, { text } as Partial<Block>)}
                            onLabel={(label) => updateBlock(i, { label } as Partial<Block>)}
                            onImage={(url) => updateBlock(i, { url } as Partial<Block>)}
                        />
                    </div>
                    {editing && <AddBlockBar onPick={(t) => insert(i + 1, t)} />}
                </div>
            ))}
        </section>
    );
}

// ----------------------------------------------------------------------------
// 블록 표시/편집
// ----------------------------------------------------------------------------
function BlockView({
    block,
    editing,
    onText,
    onLabel,
    onImage,
}: {
    block: Block;
    editing: boolean;
    onText: (t: string) => void;
    onLabel: (t: string) => void;
    onImage: (url: string) => void;
}) {
    switch (block.type) {
        case "heading":
            return (
                <InlineEditable
                    as="h2"
                    editing={editing}
                    value={block.text}
                    onChange={onText}
                    className={cn(
                        "font-serif text-3xl md:text-4xl py-3 flex flex-col",
                        block.accent ? "text-primary" : "text-white",
                        ALIGN_CLASS[block.align]
                    )}
                />
            );
        case "paragraph":
            return (
                <InlineEditable
                    as="p"
                    editing={editing}
                    value={block.text}
                    onChange={onText}
                    multiline
                    className={cn(
                        "text-gray-300 leading-relaxed font-light py-2 flex flex-col whitespace-pre-line",
                        ALIGN_CLASS[block.align]
                    )}
                />
            );
        case "image":
            return (
                <figure className="py-3">
                    <div className="relative group/img w-full aspect-[16/9] bg-gray-900 overflow-hidden">
                        {block.url ? (
                            <Image
                                src={block.url}
                                alt={block.caption || ""}
                                fill
                                className={cn("object-cover", block.rounded && "rounded-xl")}
                                sizes="(max-width: 768px) 100vw, 768px"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">
                                {editing ? "이미지를 추가하세요" : ""}
                            </div>
                        )}
                        {editing && <ImageEditOverlay onUploaded={onImage} />}
                    </div>
                    {(editing || block.caption) && (
                        <InlineEditable
                            as="figcaption"
                            editing={editing}
                            value={block.caption}
                            onChange={(c) => onLabel(c)}
                            placeholder="이미지 설명 (선택)"
                            className="text-center text-xs text-gray-500 mt-2 block"
                        />
                    )}
                </figure>
            );
        case "button":
            return (
                <div className={cn("py-4 flex", ALIGN_CLASS[block.align])}>
                    {editing ? (
                        <InlineEditable
                            as="span"
                            editing
                            value={block.label}
                            onChange={onLabel}
                            className="inline-block border border-white/70 px-8 py-3 text-white tracking-widest text-sm"
                        />
                    ) : (
                        <a
                            href={block.href}
                            className="inline-block border border-white/70 px-8 py-3 text-white tracking-widest text-sm hover:bg-white hover:text-black transition-colors"
                        >
                            {block.label}
                        </a>
                    )}
                </div>
            );
        case "divider":
            return <hr className="border-gray-800 my-6" />;
        case "spacer":
            return <div className={SPACER_CLASS[block.size]} />;
        default:
            return null;
    }
}

// ----------------------------------------------------------------------------
// 인라인 편집 가능한 텍스트 (블록 내부용)
// ----------------------------------------------------------------------------
function InlineEditable({
    as,
    editing,
    value,
    onChange,
    className,
    multiline = false,
    placeholder = "내용을 입력하세요",
}: {
    as: "h2" | "p" | "span" | "figcaption";
    editing: boolean;
    value: string;
    onChange: (t: string) => void;
    className?: string;
    multiline?: boolean;
    placeholder?: string;
}) {
    const ref = useRef<HTMLElement>(null);
    const Tag = as as any;

    useLayoutEffect(() => {
        if (editing && ref.current) ref.current.textContent = value;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editing]);

    if (!editing) {
        return <Tag className={className}>{value || placeholder}</Tag>;
    }

    return (
        <Tag
            ref={ref}
            contentEditable
            suppressContentEditableWarning
            className={cn(
                className,
                "outline-dashed outline-1 outline-amber-400/40 focus:outline-amber-400 focus:bg-amber-400/5 rounded-sm cursor-text min-w-[2ch]"
            )}
            onKeyDown={(e: React.KeyboardEvent) => {
                if (!multiline && e.key === "Enter") {
                    e.preventDefault();
                    (e.currentTarget as HTMLElement).blur();
                }
            }}
            onBlur={(e: React.FocusEvent) => {
                const text = (e.currentTarget as HTMLElement).innerText;
                if (text !== value) onChange(text);
            }}
        />
    );
}

// ----------------------------------------------------------------------------
// 블록별 컨트롤 (이동/삭제/정렬/강조)
// ----------------------------------------------------------------------------
function BlockControls({
    index,
    total,
    block,
    onMove,
    onRemove,
    onPatch,
}: {
    index: number;
    total: number;
    block: Block;
    onMove: (i: number, dir: -1 | 1) => void;
    onRemove: (i: number) => void;
    onPatch: (i: number, patch: Partial<Block>) => void;
}) {
    const hasAlign = block.type === "heading" || block.type === "paragraph" || block.type === "button";
    const cycleAlign = () => {
        const order: BlockAlign[] = ["left", "center", "right"];
        const cur = (block as any).align as BlockAlign;
        const next = order[(order.indexOf(cur) + 1) % order.length];
        onPatch(index, { align: next } as Partial<Block>);
    };
    const AlignIcon =
        (block as any).align === "left" ? AlignLeft : (block as any).align === "right" ? AlignRight : AlignCenter;

    return (
        <div className="absolute -top-3 right-0 z-30 flex items-center gap-0.5 bg-black/90 border border-gray-700 rounded-full px-1 py-0.5 opacity-0 group-hover/block:opacity-100 transition-opacity">
            <Ctl title="위로" disabled={index === 0} onClick={() => onMove(index, -1)}>
                <ChevronUp size={14} />
            </Ctl>
            <Ctl title="아래로" disabled={index === total - 1} onClick={() => onMove(index, 1)}>
                <ChevronDown size={14} />
            </Ctl>
            {hasAlign && (
                <Ctl title="정렬" onClick={cycleAlign}>
                    <AlignIcon size={14} />
                </Ctl>
            )}
            {block.type === "heading" && (
                <Ctl
                    title="강조색"
                    active={block.accent}
                    onClick={() => onPatch(index, { accent: !block.accent } as Partial<Block>)}
                >
                    <Sparkles size={14} />
                </Ctl>
            )}
            <Ctl title="삭제" danger onClick={() => onRemove(index)}>
                <Trash2 size={14} />
            </Ctl>
        </div>
    );
}

function Ctl({
    children,
    onClick,
    title,
    disabled,
    danger,
    active,
}: {
    children: React.ReactNode;
    onClick: () => void;
    title: string;
    disabled?: boolean;
    danger?: boolean;
    active?: boolean;
}) {
    return (
        <button
            type="button"
            title={title}
            disabled={disabled}
            onClick={onClick}
            className={cn(
                "p-1.5 rounded-full transition-colors",
                disabled
                    ? "text-gray-700 cursor-not-allowed"
                    : danger
                    ? "text-gray-300 hover:text-white hover:bg-primary"
                    : active
                    ? "text-amber-400 hover:bg-gray-800"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
            )}
        >
            {children}
        </button>
    );
}

// ----------------------------------------------------------------------------
// "블록 추가" 바
// ----------------------------------------------------------------------------
function AddBlockBar({ onPick }: { onPick: (type: BlockType) => void }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative flex justify-center py-1">
            {!open ? (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="group flex items-center justify-center w-full"
                >
                    <span className="flex-1 h-px bg-amber-400/0 group-hover:bg-amber-400/30 transition-colors" />
                    <span className="flex items-center gap-1 text-amber-400/70 group-hover:text-amber-400 text-xs px-3 py-1 border border-amber-400/30 group-hover:border-amber-400/70 rounded-full mx-2 transition-colors">
                        <Plus size={13} /> 블록 추가
                    </span>
                    <span className="flex-1 h-px bg-amber-400/0 group-hover:bg-amber-400/30 transition-colors" />
                </button>
            ) : (
                <div className="flex flex-wrap items-center justify-center gap-1.5 bg-black/90 border border-gray-700 rounded-xl p-2">
                    {BLOCK_TYPES.map((bt) => (
                        <button
                            key={bt.type}
                            type="button"
                            onClick={() => {
                                onPick(bt.type);
                                setOpen(false);
                            }}
                            className="flex items-center gap-1.5 text-xs text-gray-200 hover:text-white bg-gray-800/60 hover:bg-gray-700 rounded-lg px-3 py-2 transition-colors"
                        >
                            <span className="text-amber-400">{bt.icon}</span>
                            {bt.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="text-xs text-gray-500 hover:text-white px-2 py-2"
                    >
                        닫기
                    </button>
                </div>
            )}
        </div>
    );
}
