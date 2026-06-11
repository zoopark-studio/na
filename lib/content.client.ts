// ============================================================================
// Site Content — 클라이언트 전용 헬퍼
// ----------------------------------------------------------------------------
// "use client" 컴포넌트에서 useEffect 등으로 호출하세요.
// 브라우저 Supabase 클라이언트로 site_content 를 읽어 기본값과 병합합니다.
// 실패하더라도 항상 기본값으로 폴백합니다.
// ============================================================================

import { createClient } from "@/lib/supabase/client";
import {
  DEFAULT_CONTENT,
  mergeSection,
  STORAGE_BUCKET,
  CONTENT_IMAGE_FOLDER,
  type SiteContent,
  type SiteContentKey,
} from "@/lib/content";

/** 콘텐츠 이미지를 Supabase Storage에 업로드하고 public URL을 반환 */
export async function uploadContentImage(file: File): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
  const filePath = `${CONTENT_IMAGE_FOLDER}/${fileName}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });
  if (error) throw new Error(error.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return publicUrl;
}

/** 단일 섹션을 기본값과 병합해 반환 */
export async function fetchSection<K extends SiteContentKey>(
  key: K
): Promise<SiteContent[K]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("content")
      .eq("key", key)
      .maybeSingle();
    if (error) throw error;
    return mergeSection(key, data?.content);
  } catch (err) {
    console.error(`[content.client] '${key}' fetch failed, using defaults:`, err);
    return DEFAULT_CONTENT[key];
  }
}
