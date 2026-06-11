import { AtSign, Mail, Phone } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { getSiteContent } from "@/lib/content.server";
import { ContentSeeder, EditableText } from "@/components/edit/Editable";

export const revalidate = 60;

export default async function ContactPage() {
    const [contact, global] = await Promise.all([
        getSiteContent("contact"),
        getSiteContent("global"),
    ]);

    const phoneHref = `tel:${global.phone.replace(/[^0-9+]/g, "")}`;

    return (
        <div className="pt-32 pb-24 px-4 min-h-screen bg-background flex items-center justify-center">
            <ContentSeeder section="contact" value={contact} />
            <ContentSeeder section="global" value={global} />
            <div className="container mx-auto max-w-2xl text-center">
                <FadeIn>
                    <p className="text-primary text-xs tracking-[0.4em] uppercase mb-6">
                        Get in touch
                    </p>
                    <EditableText
                        as="h1"
                        section="contact"
                        path="heading"
                        value={contact.heading}
                        className="font-serif text-4xl md:text-5xl text-white mb-6 block"
                    />
                    <EditableText
                        as="p"
                        section="contact"
                        path="subtitle"
                        value={contact.subtitle}
                        multiline
                        className="text-gray-400 mb-14 leading-relaxed block"
                    />
                </FadeIn>

                <FadeIn delay={200}>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Instagram */}
                        <a
                            href={global.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col items-center gap-3 bg-gray-900/40 border border-gray-800 p-8 hover:border-primary/50 hover:bg-gray-900/70 transition-all duration-300"
                        >
                            <AtSign className="w-6 h-6 text-primary" />
                            <span className="text-[11px] tracking-widest uppercase text-gray-500">
                                Instagram
                            </span>
                            <span className="text-white group-hover:text-primary transition-colors break-all">
                                {global.instagram}
                            </span>
                        </a>

                        {/* Email */}
                        <a
                            href={`mailto:${global.email}`}
                            className="group flex flex-col items-center gap-3 bg-gray-900/40 border border-gray-800 p-8 hover:border-primary/50 hover:bg-gray-900/70 transition-all duration-300"
                        >
                            <Mail className="w-6 h-6 text-primary" />
                            <span className="text-[11px] tracking-widest uppercase text-gray-500">
                                Email
                            </span>
                            <span className="text-white group-hover:text-primary transition-colors break-all">
                                {global.email}
                            </span>
                        </a>

                        {/* Phone */}
                        <a
                            href={phoneHref}
                            className="group flex flex-col items-center gap-3 bg-gray-900/40 border border-gray-800 p-8 hover:border-primary/50 hover:bg-gray-900/70 transition-all duration-300"
                        >
                            <Phone className="w-6 h-6 text-primary" />
                            <span className="text-[11px] tracking-widest uppercase text-gray-500">
                                Phone
                            </span>
                            <span className="text-white group-hover:text-primary transition-colors">
                                {global.phone}
                            </span>
                        </a>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
