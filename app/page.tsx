import FadeIn from "@/components/FadeIn";
import { getSiteContent } from "@/lib/content.server";
import { ContentSeeder, EditableText } from "@/components/edit/Editable";
import HomeHero from "@/components/home/HomeHero";
import BlockCanvas from "@/components/edit/BlockCanvas";

export const revalidate = 60;

export default async function Home() {
    const home = await getSiteContent("home");

    return (
        <main className="min-h-screen bg-background">
            <ContentSeeder section="home" value={home} />

            {/* Hero (인라인 편집) */}
            <HomeHero home={home} />

            {/* Introduction Section */}
            <section className="py-28 md:py-36 px-4 bg-background">
                <div className="container mx-auto max-w-3xl text-center space-y-10">
                    <FadeIn>
                        <div className="flex flex-col items-center gap-6">
                            <span className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
                            <EditableText
                                as="h2"
                                section="home"
                                path="introHeading"
                                value={home.introHeading}
                                className="font-serif text-3xl md:text-5xl text-primary"
                            />
                        </div>
                    </FadeIn>
                    <FadeIn delay={200}>
                        <EditableText
                            as="div"
                            section="home"
                            path="introBody"
                            value={home.introBody}
                            multiline
                            className="text-gray-400 leading-loose text-base md:text-lg font-light"
                        />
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

            {/* 자유 편집 블록 영역 */}
            <BlockCanvas section="home" path="blocks" value={home.blocks} />
        </main>
    );
}
