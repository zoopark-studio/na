import FadeIn from "@/components/FadeIn";
import { getSiteContent } from "@/lib/content.server";
import { ContentSeeder, EditableText, EditableImage } from "@/components/edit/Editable";

export const revalidate = 60;

export default async function AboutPage() {
    const [about, global] = await Promise.all([
        getSiteContent("about"),
        getSiteContent("global"),
    ]);

    return (
        <div className="pt-32 pb-24 px-4 min-h-screen bg-background">
            <ContentSeeder section="about" value={about} />
            <ContentSeeder section="global" value={global} />
            <div className="container mx-auto max-w-5xl">
                {/* Section kicker */}
                <FadeIn>
                    <p className="text-primary text-xs tracking-[0.4em] uppercase mb-12 text-center md:text-left">
                        About
                    </p>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                    {/* Image */}
                    <FadeIn>
                        <div className="relative aspect-[3/4] w-full max-w-sm md:max-w-none mx-auto md:mx-0 bg-gray-900 overflow-hidden group/img">
                            <EditableImage
                                section="about"
                                path="image"
                                value={about.image}
                                alt={about.name}
                                fill
                                imgClassName="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />
                        </div>
                    </FadeIn>

                    {/* Content */}
                    <FadeIn delay={300}>
                        <div className="space-y-8">
                            <h1 className="font-serif text-white">
                                <EditableText
                                    as="span"
                                    section="about"
                                    path="roleLabel"
                                    value={about.roleLabel}
                                    className="text-2xl md:text-3xl block mb-3 text-gray-400 font-medium"
                                />
                                <EditableText
                                    as="span"
                                    section="about"
                                    path="name"
                                    value={about.name}
                                    className="text-5xl md:text-6xl font-bold tracking-tight block"
                                />
                            </h1>

                            <div className="space-y-6 text-gray-300 leading-relaxed font-light">
                                {about.paragraphs.map((p, i) => (
                                    <EditableText
                                        key={i}
                                        as="p"
                                        section="about"
                                        path={`paragraphs.${i}`}
                                        value={p}
                                        multiline
                                    />
                                ))}
                            </div>

                            <div className="pt-8 border-t border-gray-800">
                                <h3 className="font-serif text-xl text-white mb-4">Contact</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li>
                                        Instagram:{" "}
                                        <a
                                            href={global.instagramUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-primary transition-colors"
                                        >
                                            {global.instagram}
                                        </a>
                                    </li>
                                    <li>
                                        Email:{" "}
                                        <a
                                            href={`mailto:${global.email}`}
                                            className="hover:text-primary transition-colors"
                                        >
                                            {global.email}
                                        </a>
                                    </li>
                                    <li>
                                        Tel:{" "}
                                        <a
                                            href={`tel:${global.phone.replace(/[^0-9+]/g, "")}`}
                                            className="hover:text-primary transition-colors"
                                        >
                                            {global.phone}
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
