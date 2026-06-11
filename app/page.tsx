import FadeIn from "@/components/FadeIn";
import { getSiteContent } from "@/lib/content.server";

export const revalidate = 60;

export default async function Home() {
    const home = await getSiteContent("home");
    const introLines = home.introBody.split("\n").filter(Boolean);

    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center scale-105 opacity-60"
                        style={{ backgroundImage: `url(${home.heroImage})` }}
                    />
                    {/* 다층 그라데이션으로 깊이감과 가독성 확보 */}
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center px-4">
                    <FadeIn delay={100}>
                        <p className="text-primary text-xs md:text-sm tracking-[0.4em] uppercase mb-6">
                            Seoul · Floral Studio
                        </p>
                    </FadeIn>
                    <FadeIn delay={300}>
                        <h1 className="font-serif text-5xl md:text-8xl text-white mb-6 tracking-wider">
                            {home.heroTitle}
                        </h1>
                    </FadeIn>
                    <FadeIn delay={600}>
                        <p className="text-gray-200 text-base md:text-2xl font-light tracking-[0.25em] uppercase">
                            {home.heroSubtitle}
                        </p>
                    </FadeIn>
                    <FadeIn delay={1000}>
                        <div className="mt-12">
                            <a
                                href={home.heroCtaHref}
                                className="group relative inline-flex items-center gap-3 border border-white/70 px-9 py-3.5 text-white tracking-widest text-sm overflow-hidden transition-colors duration-300"
                            >
                                <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                                <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                                    {home.heroCtaLabel}
                                </span>
                                <span className="relative z-10 group-hover:text-black transition-colors duration-300">→</span>
                            </a>
                        </div>
                    </FadeIn>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
                    <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase">Scroll</span>
                    <span className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
                </div>
            </section>

            {/* Introduction Section */}
            <section className="py-28 md:py-36 px-4 bg-background">
                <div className="container mx-auto max-w-3xl text-center space-y-10">
                    <FadeIn>
                        <div className="flex flex-col items-center gap-6">
                            <span className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
                            <h2 className="font-serif text-3xl md:text-5xl text-primary">
                                {home.introHeading}
                            </h2>
                        </div>
                    </FadeIn>
                    <FadeIn delay={200}>
                        <div className="text-gray-400 leading-loose text-base md:text-lg font-light space-y-1">
                            {introLines.map((line, i) => (
                                <p key={i}>{line}</p>
                            ))}
                        </div>
                    </FadeIn>
                    <FadeIn delay={400}>
                        <div className="pt-4">
                            <a
                                href="/about"
                                className="inline-block text-sm tracking-widest text-white/70 border-b border-white/30 pb-1 hover:text-primary hover:border-primary transition-colors duration-300"
                            >
                                MORE ABOUT
                            </a>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </main>
    );
}
