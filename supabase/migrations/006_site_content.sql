-- =====================================================
-- 006. SITE CONTENT TABLE (사이트 콘텐츠 CMS)
-- -----------------------------------------------------
-- 홈/소개/포트폴리오/이벤트/연락처/상단메뉴/푸터 등 정적 콘텐츠의
-- 텍스트·이미지를 비개발자가 관리자 페이지(/admin/content)에서 편집할 수 있게 하는
-- 키-값(JSONB) 저장소.
--
-- 각 행(row)은 하나의 "섹션"입니다.
--   key: 'header' | 'global' | 'home' | 'about' | 'portfolio' | 'contact' | 'event'
--
-- 코드(lib/content.ts)의 DEFAULT_CONTENT 가 항상 폴백으로 동작하므로,
-- 이 테이블이 비어 있어도 사이트는 정상 표시됩니다.
--
-- ※ 이 스크립트는 여러 번 실행해도 안전합니다 (idempotent).
-- =====================================================

-- 1) 테이블
CREATE TABLE IF NOT EXISTS site_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2) RLS 활성화
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- 3) 정책 (재실행 안전을 위해 먼저 삭제 후 생성)
DROP POLICY IF EXISTS "Public can view site_content" ON site_content;
CREATE POLICY "Public can view site_content"
  ON site_content FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Authenticated users can manage site_content" ON site_content;
CREATE POLICY "Authenticated users can manage site_content"
  ON site_content FOR ALL
  USING (auth.role() = 'authenticated');

-- 4) updated_at 자동 갱신 트리거 (001 마이그레이션의 함수 재사용)
DROP TRIGGER IF EXISTS update_site_content_updated_at ON site_content;
CREATE TRIGGER update_site_content_updated_at
  BEFORE UPDATE ON site_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 참고:
-- - 관리자가 저장하기 전에는 행이 없어도 됩니다. 저장 시 upsert(onConflict: key)로 생성됩니다.
-- - 콘텐츠 이미지는 기존 'byunhwa-images' 버킷의 'content/' 폴더에 업로드됩니다.
