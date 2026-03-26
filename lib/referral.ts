export function buildShareUrl(params: {
  analysisId?: string;
  source: "kakao" | "instagram" | "link";
}): string {
  if (typeof window === "undefined") {
    const query = new URLSearchParams({ ref: params.source });
    if (params.analysisId) {
      query.set("from", params.analysisId);
    }
    return `/analyze?${query.toString()}`;
  }

  const url = new URL("/analyze", window.location.origin);
  url.searchParams.set("ref", params.source);

  if (params.analysisId) {
    url.searchParams.set("from", params.analysisId);
  }

  return url.toString();
}
