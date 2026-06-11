"use client";

import FadeIn from "@/components/FadeIn";
import { EditableText, EditableBgImage } from "@/components/edit/Editable";
import { useEdit } from "@/components/edit/EditProvider";
import type { HomeContent } from "@/lib/content";

export default function HomeHero({ home }: { home: HomeContent }) {
    const { editing, get } = useEdit();
    const ctaHref = (get("home", "heroCtaHref") as string) ?? home.heroCtaHref;
    const ctaLabel = (get("home", "heroCtaLabel") as string) ?? home.heroCtaLabel;

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image (편집 모드에서 클릭하여 교체) */}
            <div className="absolute inset-0 z-0">
                <EditableBgImage
                    section="home"
                    path="heroImage"
                    value={home.heroImage}
                    className="absolute inset-0 bg-cover bg-center scale-105 opacity-60"
                />
                <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black pointer-events-none" />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-4">
                <FadeIn delay={100}>
                    <p className="text-primary text-xs md:text-sm tracking-[0.4em] uppercase mb-6">
                        Seoul · Floral Studio
                    </p>
                </FadeIn>
                <FadeIn delay={300}>
                    <EditableText
                        as="h1"
                        section="home"
                        path="heroTitle"
                        value={home.heroTitle}
                        className="font-serif text-5xl md:text-8xl text-white mb-6 tracking-wider"
                    />
                </FadeIn>
                <FadeIn delay={600}>
                    <EditableText
                        as="p"
                        section="home"
                        path="heroSubtitle"
                        value={home.heroSubtitle}
                        className="text-gray-200 text-base md:text-2xl font-light tracking-[0.25em] uppercase"
                    />
                </FadeIn>
                <FadeIn delay={1000}>
                    <div className="mt-12">
                        <a
                            href={ctaHref}
                            onClick={(e) => editing && e.preventDefault()}
                            className="group relative inline-flex items-center gap-3 border border-white/70 px-9 py-3.5 text-white tracking-widest text-sm overflow-hidden transition-colors duration-300"
                        >
                            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                            <EditableText
                                as="span"
                                section="home"
                                path="heroCtaLabel"
                                value={ctaLabel}
                                className="relative z-10 group-hover:text-black transition-colors duration-300"
                            />
                            {!editing && (
                                <span className="relative z-10 group-hover:text-black transition-colors duration-300">→</span>
                            )}
                        </a>
                        {editing && (
                            <div className="mt-3">
                                <EditableText
                                    as="span"
                                    section="home"
                                    path="heroCtaHref"
                                    value={ctaHref}
                                    className="text-[11px] text-amber-400/80"
                                    placeholder="버튼 링크 (예: /portfolio)"
                                />
                            </div>
                        )}
                    </div>
                </FadeIn>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase">Scroll</span>
                <span className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
            </div>
        </section>
    );
}
