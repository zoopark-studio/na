// ============================================================================
// Site Content — 서버 전용 헬퍼
// ----------------------------------------------------------------------------
// 서버 컴포넌트에서만 import 하세요. (next/headers 기반 Supabase 클라이언트 사용)
// DB(site_content)에서 콘텐츠를 읽어 기본값과 병합해 반환합니다.
// DB가 비어 있거나 오류가 나도 항상 기본값으로 폴백하므로 사이트는 깨지지 않습니다.
// ============================================================================

import { createClient } from "@/lib/supabase/server";
import {
  DEFAULT_CONTENT,
  mergeSection,
  type SiteContent,
  type SiteContentKey,
} from "@/lib/content";

interface ContentRow {
  key: string;
  content: unknown;
}

async function fetchRows(): Promise<ContentRow[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("key, content");
    if (error) {
      console.error("[content] fetch error:", error.message);
      return [];
    }
    return (data as ContentRow[]) || [];
  } catch (err) {
    // 환경변수 누락 등으로 클라이언트 생성이 실패해도 사이트는 기본값으로 동작
    console.error("[content] supabase unavailable, using defaults:", err);
    return [];
  }
}

/** 단일 섹션을 기본값과 병합해 반환 */
export async function getSiteContent<K extends SiteContentKey>(
  key: K
): Promise<SiteContent[K]> {
  const rows = await fetchRows();
  const row = rows.find((r) => r.key === key);
  return mergeSection(key, row?.content);
}

/** 모든 섹션을 기본값과 병합해 반환 (관리자/푸터 등에서 사용) */
export async function getAllSiteContent(): Promise<SiteContent> {
  const rows = await fetchRows();
  const byKey = new Map(rows.map((r) => [r.key, r.content]));
  const result = {} as SiteContent;
  (Object.keys(DEFAULT_CONTENT) as SiteContentKey[]).forEach((key) => {
    (result[key] as unknown) = mergeSection(key, byKey.get(key));
  });
  return result;
}
