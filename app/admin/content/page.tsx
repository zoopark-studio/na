"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Save, RotateCcw, ExternalLink, Plus, Trash2, Info } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import ContentImageUploader from "@/components/admin/ContentImageUploader";
import {
    DEFAULT_CONTENT,
    mergeSection,
    SECTION_META,
    type SiteContent,
    type SiteContentKey,
} from "@/lib/content";

type FieldType = "text" | "textarea" | "image" | "stringList" | "number" | "linkList";

interface FieldDef {
    key: string;
    label: string;
    type: FieldType;
    help?: string;
    placeholder?: string;
}

// 섹션별 편집 필드 정의 (비개발자용 한글 라벨 + 도움말)
const SECTION_FIELDS: Record<SiteContentKey, FieldDef[]> = {
    home: [
        { key: "heroImage", label: "첫 화면 배경 이미지", type: "image", help: "방문 시 가장 먼저 보이는 큰 배경 사진입니다." },
        { key: "heroTitle", label: "큰 제목", type: "text", help: "화면 중앙의 가장 큰 글자입니다. (예: BYUNHWA)" },
        { key: "heroSubtitle", label: "제목 아래 한 줄 문구", type: "text", placeholder: "FLORAL ARTISTRY & CLASSES" },
        { key: "heroCtaLabel", label: "버튼 문구", type: "text", placeholder: "EXPLORE WORK" },
        { key: "heroCtaHref", label: "버튼 클릭 시 이동 주소", type: "text", help: "사이트 내부 주소를 적습니다. (예: /portfolio, /class)" },
        { key: "introHeading", label: "소개 영역 제목", type: "text", placeholder: "변화(變花)" },
        { key: "introBody", label: "소개 문구", type: "textarea", help: "줄을 바꾸면 사이트에서도 줄이 바뀝니다." },
    ],
    about: [
        { key: "image", label: "프로필 사진", type: "image" },
        { key: "roleLabel", label: "직함", type: "text", help: "이름 위에 작게 표시됩니다. (예: Florist.)" },
        { key: "name", label: "이름", type: "text", placeholder: "Na HoSeong" },
        { key: "paragraphs", label: "소개 글 (문단별)", type: "stringList", help: "문단을 추가/삭제할 수 있습니다. 각 칸이 하나의 문단입니다." },
    ],
    portfolio: [
        { key: "heading", label: "페이지 제목", type: "text", placeholder: "Portfolio" },
        {
            key: "categories",
            label: "카테고리(분류) 목록",
            type: "stringList",
            help: "여기 입력한 분류가 포트폴리오 필터와 작품 등록 화면에 그대로 나타납니다. ('전체'는 자동으로 추가됩니다)",
        },
    ],
    event: [
        { key: "titleMain", label: "큰 제목 (한글)", type: "text", placeholder: "변화" },
        { key: "titleSub", label: "작은 제목 (한자/영문)", type: "text", placeholder: "變化" },
        { key: "tickerPrefix", label: "돌아가는 문구 - 앞", type: "text", help: "예: '너는 혹시'" },
        { key: "tickerSuffix", label: "돌아가는 문구 - 뒤", type: "text", help: "예: '타입?'" },
        { key: "characterTypes", label: "돌아가는 유형 목록", type: "stringList", help: "한 줄씩 번갈아 화면에 나타납니다." },
        { key: "ctaLabel", label: "메인 버튼 문구", type: "text", placeholder: "내 오행 분석하기" },
        { key: "ctaHref", label: "메인 버튼 링크", type: "text", placeholder: "/event/analyze" },
        { key: "countPrefix", label: "참여자 수 문구 - 앞", type: "text", help: "예: '지금까지'" },
        { key: "baseCount", label: "기준 참여자 수", type: "number", help: "표시되는 참여자 수의 시작 값입니다. (시간이 지날수록 자동 증가)" },
        { key: "countSuffix", label: "참여자 수 문구 - 뒤", type: "text", help: "예: '명이 분석했어요'" },
        { key: "plantsLinkLabel", label: "하단 링크 문구", type: "text", placeholder: "식물 구경하기" },
        { key: "plantsLinkHref", label: "하단 링크 주소", type: "text", placeholder: "/event/plants" },
    ],
    contact: [
        { key: "heading", label: "제목", type: "text", placeholder: "Contact Us" },
        { key: "subtitle", label: "안내 문구", type: "textarea" },
    ],
    header: [
        {
            key: "navItems",
            label: "상단 메뉴 항목",
            type: "linkList",
            help: "메뉴 이름과 이동 주소를 정합니다. 위에서부터 표시 순서대로 나타납니다.",
        },
    ],
    global: [
        { key: "instagram", label: "인스타그램 아이디 (표시용)", type: "text", placeholder: "@bye.on.hwa" },
        { key: "instagramUrl", label: "인스타그램 링크", type: "text", placeholder: "https://instagram.com/bye.on.hwa" },
        { key: "email", label: "이메일", type: "text" },
        { key: "phone", label: "전화번호", type: "text" },
        { key: "footerDescription", label: "하단(푸터) 소개 글", type: "textarea", help: "모든 페이지 맨 아래에 표시되는 짧은 소개입니다." },
    ],
};

const PREVIEW_HREF: Record<SiteContentKey, string> = {
    home: "/",
    about: "/about",
    portfolio: "/portfolio",
    event: "/event",
    contact: "/contact",
    header: "/",
    global: "/",
};

export default function AdminContentPage() {
    const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
    const [activeKey, setActiveKey] = useState<SiteContentKey>("home");
    const [isLoading, setIsLoading] = useState(true);
    const [savingKey, setSavingKey] = useState<SiteContentKey | null>(null);

    const supabase = createClient();

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const load = async () => {
        setIsLoading(true);
        try {
            const { data, error } = await supabase
                .from("site_content")
                .select("key, content");
            if (error) throw error;

            const byKey = new Map((data || []).map((r: any) => [r.key, r.content]));
            const merged = {} as SiteContent;
            (Object.keys(DEFAULT_CONTENT) as SiteContentKey[]).forEach((k) => {
                (merged[k] as unknown) = mergeSection(k, byKey.get(k));
            });
            setContent(merged);
        } catch (err) {
            console.error("Content load error:", err);
            toast.error("콘텐츠를 불러오지 못했습니다. 기본값으로 표시합니다.");
            setContent(DEFAULT_CONTENT);
        } finally {
            setIsLoading(false);
        }
    };

    const updateField = (section: SiteContentKey, field: string, value: unknown) => {
        setContent((prev) => ({
            ...prev,
            [section]: { ...(prev[section] as unknown as Record<string, unknown>), [field]: value },
        }));
    };

    const handleSave = async (section: SiteContentKey) => {
        setSavingKey(section);
        try {
            const { error } = await supabase.from("site_content").upsert(
                { key: section, content: content[section] },
                { onConflict: "key" }
            );
            if (error) throw error;
            toast.success("저장되었습니다. 실제 사이트에 반영됩니다.");
        } catch (err: any) {
            console.error("Content save error:", err);
            toast.error(err.message || "저장에 실패했습니다.");
        } finally {
            setSavingKey(null);
        }
    };

    const handleResetSection = (section: SiteContentKey) => {
        setContent((prev) => ({ ...prev, [section]: DEFAULT_CONTENT[section] }));
        toast.info("기본값으로 되돌렸습니다. '저장하기'를 눌러야 실제로 적용됩니다.");
    };

    const activeMeta = SECTION_META.find((s) => s.key === activeKey)!;
    const fields = SECTION_FIELDS[activeKey];
    const sectionData = content[activeKey] as Record<string, any>;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-32">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-serif text-white">사이트 편집</h1>
                <p className="text-sm text-gray-400 mt-1">
                    개발 지식 없이 사이트의 글과 사진을 직접 바꿀 수 있습니다.
                </p>
            </div>

            {/* Info banner */}
            <div className="flex items-start gap-3 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
                <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-sm text-blue-300/90 leading-relaxed">
                    내용을 수정한 뒤 각 화면 아래의 <strong className="text-blue-200">저장하기</strong> 버튼을 누르면
                    즉시 실제 사이트에 반영됩니다. 저장 전에는 적용되지 않으니 안심하고 수정하세요.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-800 pb-4">
                {SECTION_META.map((s) => (
                    <button
                        key={s.key}
                        onClick={() => setActiveKey(s.key)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            activeKey === s.key
                                ? "bg-primary/15 text-primary border border-primary/30"
                                : "text-gray-400 hover:text-white hover:bg-gray-800 border border-transparent"
                        }`}
                    >
                        <span>{s.icon}</span>
                        {s.label}
                    </button>
                ))}
            </div>

            {/* Active section */}
            <div className="bg-gray-900/40 border border-gray-800 rounded-lg p-6">
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-lg font-medium text-white flex items-center gap-2">
                            <span>{activeMeta.icon}</span> {activeMeta.label}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">{activeMeta.description}</p>
                    </div>
                    <Link
                        href={PREVIEW_HREF[activeKey]}
                        target="_blank"
                        className="shrink-0 inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary transition-colors border border-gray-700 hover:border-primary/40 rounded-md px-3 py-1.5"
                    >
                        <ExternalLink size={14} /> 사이트에서 보기
                    </Link>
                </div>

                <div className="space-y-6">
                    {fields.map((field) => (
                        <FieldRenderer
                            key={field.key}
                            field={field}
                            value={sectionData[field.key]}
                            onChange={(v) => updateField(activeKey, field.key, v)}
                        />
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3 mt-8 pt-6 border-t border-gray-800">
                    <button
                        onClick={() => handleResetSection(activeKey)}
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        <RotateCcw size={15} /> 기본값으로 되돌리기
                    </button>
                    <button
                        onClick={() => handleSave(activeKey)}
                        disabled={savingKey === activeKey}
                        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 text-sm font-bold rounded-md hover:bg-red-900 transition-colors disabled:opacity-50"
                    >
                        {savingKey === activeKey ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        {savingKey === activeKey ? "저장 중..." : "저장하기"}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ----------------------------------------------------------------------------
// 개별 필드 렌더러
// ----------------------------------------------------------------------------
function FieldRenderer({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: any;
    onChange: (v: any) => void;
}) {
    if (field.type === "image") {
        return (
            <div>
                <ContentImageUploader label={field.label} value={value || ""} onChange={onChange} />
                {field.help && <p className="text-xs text-gray-500 mt-2">{field.help}</p>}
            </div>
        );
    }

    if (field.type === "textarea") {
        return (
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <textarea
                    value={value || ""}
                    onChange={(e) => onChange(e.target.value)}
                    rows={4}
                    placeholder={field.placeholder}
                    className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary resize-y"
                />
                {field.help && <p className="text-xs text-gray-500 mt-1.5">{field.help}</p>}
            </div>
        );
    }

    if (field.type === "number") {
        return (
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <input
                    type="number"
                    value={value ?? 0}
                    onChange={(e) => onChange(parseInt(e.target.value) || 0)}
                    className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary"
                />
                {field.help && <p className="text-xs text-gray-500 mt-1.5">{field.help}</p>}
            </div>
        );
    }

    if (field.type === "linkList") {
        const items: { label: string; href: string }[] = Array.isArray(value) ? value : [];
        const setItem = (i: number, patch: Partial<{ label: string; href: string }>) => {
            const next = items.map((it, idx) => (idx === i ? { ...it, ...patch } : it));
            onChange(next);
        };
        const removeItem = (i: number) => onChange(items.filter((_, idx) => idx !== i));
        const move = (i: number, dir: -1 | 1) => {
            const j = i + dir;
            if (j < 0 || j >= items.length) return;
            const next = [...items];
            [next[i], next[j]] = [next[j], next[i]];
            onChange(next);
        };
        const addItem = () => onChange([...items, { label: "", href: "/" }]);

        return (
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <div className="space-y-2">
                    {items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 bg-black/30 border border-gray-800 rounded-md p-2">
                            <div className="flex flex-col">
                                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="text-gray-500 hover:text-white disabled:opacity-30" aria-label="위로">▲</button>
                                <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="text-gray-500 hover:text-white disabled:opacity-30" aria-label="아래로">▼</button>
                            </div>
                            <input
                                type="text"
                                value={item.label}
                                onChange={(e) => setItem(i, { label: e.target.value })}
                                placeholder="메뉴 이름"
                                className="flex-1 bg-black/50 border border-gray-700 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
                            />
                            <input
                                type="text"
                                value={item.href}
                                onChange={(e) => setItem(i, { href: e.target.value })}
                                placeholder="/주소"
                                className="flex-1 bg-black/50 border border-gray-700 rounded-md px-3 py-2 text-gray-300 text-sm focus:outline-none focus:border-primary"
                            />
                            <button
                                type="button"
                                onClick={() => removeItem(i)}
                                className="text-gray-500 hover:text-primary transition-colors shrink-0"
                                aria-label="메뉴 삭제"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addItem}
                        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                        <Plus size={15} /> 메뉴 추가
                    </button>
                </div>
                {field.help && <p className="text-xs text-gray-500 mt-2">{field.help}</p>}
            </div>
        );
    }

    if (field.type === "stringList") {
        const items: string[] = Array.isArray(value) ? value : [];
        const setItem = (i: number, v: string) => {
            const next = [...items];
            next[i] = v;
            onChange(next);
        };
        const removeItem = (i: number) => onChange(items.filter((_, idx) => idx !== i));
        const addItem = () => onChange([...items, ""]);

        return (
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <div className="space-y-3">
                    {items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                            <span className="text-xs text-gray-600 mt-3 w-6 shrink-0">{i + 1}.</span>
                            <textarea
                                value={item}
                                onChange={(e) => setItem(i, e.target.value)}
                                rows={2}
                                className="flex-1 bg-black/50 border border-gray-700 rounded-md px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary resize-y"
                            />
                            <button
                                type="button"
                                onClick={() => removeItem(i)}
                                className="mt-2 text-gray-500 hover:text-primary transition-colors shrink-0"
                                aria-label="문단 삭제"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addItem}
                        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                        <Plus size={15} /> 문단 추가
                    </button>
                </div>
                {field.help && <p className="text-xs text-gray-500 mt-2">{field.help}</p>}
            </div>
        );
    }

    // text
    return (
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
            <input
                type="text"
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary"
            />
            {field.help && <p className="text-xs text-gray-500 mt-1.5">{field.help}</p>}
        </div>
    );
}
