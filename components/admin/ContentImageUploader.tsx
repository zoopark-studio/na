"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { STORAGE_BUCKET, CONTENT_IMAGE_FOLDER } from "@/lib/content";

interface Props {
    value: string;
    onChange: (url: string) => void;
    label?: string;
}

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function ContentImageUploader({ value, onChange, label }: Props) {
    const [isUploading, setIsUploading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        if (!file.type.startsWith("image/")) {
            toast.error("이미지 파일만 업로드할 수 있습니다.");
            return;
        }
        if (file.size > MAX_SIZE) {
            toast.error("이미지 크기는 5MB 이하여야 합니다.");
            return;
        }

        setIsUploading(true);
        try {
            const supabase = createClient();
            const ext = file.name.split(".").pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
            const filePath = `${CONTENT_IMAGE_FOLDER}/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .upload(filePath, file, {
                    contentType: file.type,
                    cacheControl: "3600",
                    upsert: false,
                });
            if (uploadError) throw new Error(uploadError.message);

            const { data: { publicUrl } } = supabase.storage
                .from(STORAGE_BUCKET)
                .getPublicUrl(filePath);

            onChange(publicUrl);
            toast.success("이미지가 업로드되었습니다.");
        } catch (err: any) {
            console.error("Content image upload error:", err);
            toast.error(err.message || "이미지 업로드에 실패했습니다.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div>
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
            )}
            <div className="flex items-start gap-4">
                {/* Preview */}
                <div className="relative w-32 h-32 shrink-0 rounded-md overflow-hidden border border-gray-700 bg-black/40">
                    {value ? (
                        <Image src={value} alt="미리보기" fill className="object-cover" sizes="128px" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                            이미지 없음
                        </div>
                    )}
                    {value && (
                        <button
                            type="button"
                            onClick={() => onChange("")}
                            className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 hover:bg-primary transition-colors"
                            aria-label="이미지 제거"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>

                {/* Controls */}
                <div className="flex-1 space-y-2">
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        disabled={isUploading}
                        className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded-md transition-colors disabled:opacity-50"
                    >
                        {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        {isUploading ? "업로드 중..." : "이미지 선택"}
                    </button>
                    <p className="text-xs text-gray-500">JPG / PNG / WEBP · 최대 5MB</p>
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="또는 이미지 주소(URL) 직접 입력"
                        className="w-full bg-black/50 border border-gray-700 rounded-md px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-primary"
                    />
                </div>
            </div>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                    e.target.value = "";
                }}
            />
        </div>
    );
}
