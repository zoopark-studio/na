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
  type SiteContent,
  type SiteContentKey,
} from "@/lib/content";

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
