"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Pencil, Save, X, Check, Loader2, Eye } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

// ----------------------------------------------------------------------------
// 경로(dot-path) 기반 get/set 유틸
// ----------------------------------------------------------------------------
function clone<T>(v: T): T {
    if (typeof structuredClone === "function") return structuredClone(v);
    return JSON.parse(JSON.stringify(v));
}

function getByPath(obj: any, path: string): any {
    if (!path) return obj;
    return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

function setByPath(obj: any, path: string, value: any): any {
    const keys = path.split(".");
    const root = clone(obj ?? {});
    let cur = root;
    for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        cur[k] = cur[k] == null ? {} : cur[k];
        cur = cur[k];
    }
    cur[keys[keys.length - 1]] = value;
    return root;
}

// ----------------------------------------------------------------------------
// Context
// ----------------------------------------------------------------------------
interface EditContextValue {
    isAdmin: boolean;
    editing: boolean;
    seed: (section: string, value: any) => void;
    get: (section: string, path: string) => any;
    set: (section: string, path: string, value: any) => void;
    setSection: (section: string, value: any) => void;
    isDirty: boolean;
}

const EditContext = createContext<EditContextValue | null>(null);

export function useEdit(): EditContextValue {
    const ctx = useContext(EditContext);
    if (!ctx) {
        // Provider 밖에서 사용될 경우의 안전한 기본값 (편집 비활성)
        return {
            isAdmin: false,
            editing: false,
            seed: () => {},
            get: () => undefined,
            set: () => {},
            setSection: () => {},
            isDirty: false,
        };
    }
    return ctx;
}

// ----------------------------------------------------------------------------
// Provider
// ----------------------------------------------------------------------------
export default function EditProvider({ children }: { children: React.ReactNode }) {
    const [isAdmin, setIsAdmin] = useState(false);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [content, setContent] = useState<Record<string, any>>({});
    const [dirty, setDirty] = useState<Set<string>>(new Set());
    const originals = useRef<Record<string, any>>({});

    const pathname = usePathname();
    const router = useRouter();

    // 관리자 여부 확인
    useEffect(() => {
        let active = true;
        fetch("/api/admin/me")
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (active && data?.user) setIsAdmin(true);
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    // 관리자 콘솔(/admin) 안에서는 인라인 편집 비활성
    const onAdminConsole = pathname?.startsWith("/admin");

    const seed = useCallback(
        (section: string, value: any) => {
            setContent((prev) => {
                // 이미 시드되었고 편집 중이거나 변경된 섹션은 덮어쓰지 않음
                if (section in prev && (editing || dirty.has(section))) return prev;
                originals.current[section] = clone(value);
                return { ...prev, [section]: clone(value) };
            });
        },
        [editing, dirty]
    );

    const get = useCallback(
        (section: string, path: string) => {
            if (!(section in content)) return undefined;
            return getByPath(content[section], path);
        },
        [content]
    );

    const markDirty = useCallback((section: string) => {
        setDirty((prev) => {
            const next = new Set(prev);
            next.add(section);
            return next;
        });
    }, []);

    const set = useCallback(
        (section: string, path: string, value: any) => {
            setContent((prev) => ({
                ...prev,
                [section]: setByPath(prev[section] ?? {}, path, value),
            }));
            markDirty(section);
        },
        [markDirty]
    );

    const setSection = useCallback(
        (section: string, value: any) => {
            setContent((prev) => ({ ...prev, [section]: clone(value) }));
            markDirty(section);
        },
        [markDirty]
    );

    const handleSave = useCallback(async () => {
        if (dirty.size === 0) {
            setEditing(false);
            return;
        }
        setSaving(true);
        try {
            const supabase = createClient();
            const sections = Array.from(dirty);
            for (const section of sections) {
                const { error } = await supabase
                    .from("site_content")
                    .upsert({ key: section, content: content[section] }, { onConflict: "key" });
                if (error) throw error;
                originals.current[section] = clone(content[section]);
            }
            setDirty(new Set());
            toast.success("저장되었습니다. 실제 사이트에 반영됩니다.");
            setEditing(false);
            router.refresh();
        } catch (err: any) {
            console.error("Inline save error:", err);
            toast.error(err?.message || "저장에 실패했습니다.");
        } finally {
            setSaving(false);
        }
    }, [dirty, content, router]);

    const handleDiscard = useCallback(() => {
        setContent((prev) => {
            const next = { ...prev };
            for (const section of dirty) {
                next[section] = clone(originals.current[section]);
            }
            return next;
        });
        setDirty(new Set());
        setEditing(false);
    }, [dirty]);

    const value = useMemo<EditContextValue>(
        () => ({
            isAdmin: isAdmin && !onAdminConsole,
            editing: editing && isAdmin && !onAdminConsole,
            seed,
            get,
            set,
            setSection,
            isDirty: dirty.size > 0,
        }),
        [isAdmin, onAdminConsole, editing, seed, get, set, setSection, dirty.size]
    );

    return (
        <EditContext.Provider value={value}>
            {children}
            {isAdmin && !onAdminConsole && (
                <EditToolbar
                    editing={editing}
                    saving={saving}
                    dirtyCount={dirty.size}
                    onStart={() => setEditing(true)}
                    onSave={handleSave}
                    onDiscard={handleDiscard}
                />
            )}
        </EditContext.Provider>
    );
}

// ----------------------------------------------------------------------------
// Floating Toolbar
// ----------------------------------------------------------------------------
function EditToolbar({
    editing,
    saving,
    dirtyCount,
    onStart,
    onSave,
    onDiscard,
}: {
    editing: boolean;
    saving: boolean;
    dirtyCount: number;
    onStart: () => void;
    onSave: () => void;
    onDiscard: () => void;
}) {
    if (!editing) {
        return (
            <button
                onClick={onStart}
                className="fixed bottom-6 right-6 z-[200] flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-full shadow-lg shadow-black/40 hover:bg-red-900 transition-colors text-sm font-bold"
            >
                <Pencil size={16} /> 사이트 편집
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-2 bg-black/90 backdrop-blur-md border border-gray-700 rounded-full px-3 py-2 shadow-xl shadow-black/50">
            <span className="flex items-center gap-1.5 text-xs text-amber-400 px-2">
                <Eye size={14} /> 편집 모드
            </span>
            <span className="text-xs text-gray-400 px-1">
                {dirtyCount > 0 ? `${dirtyCount}곳 변경됨` : "변경 없음"}
            </span>
            <button
                onClick={onDiscard}
                disabled={saving}
                className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
                <X size={15} /> 취소
            </button>
            <button
                onClick={onSave}
                disabled={saving}
                className="flex items-center gap-1.5 text-sm font-bold text-white bg-primary px-4 py-1.5 rounded-full hover:bg-red-900 transition-colors disabled:opacity-50"
            >
                {saving ? <Loader2 size={15} className="animate-spin" /> : dirtyCount > 0 ? <Save size={15} /> : <Check size={15} />}
                {saving ? "저장 중..." : "저장"}
            </button>
        </div>
    );
}
