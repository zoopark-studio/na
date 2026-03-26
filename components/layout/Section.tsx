import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article" | "aside";
  title?: string;
  subtitle?: string;
};

export function Section({
  children,
  className,
  id,
  as: Tag = "section",
  title,
  subtitle,
}: SectionProps) {
  const headingId = title
    ? id
      ? `${id}-heading`
      : `section-${title.replace(/\s+/g, "-")}`
    : undefined;

  return (
    <Tag
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12",
        className
      )}
    >
      {(title || subtitle) && (
        <Reveal>
          <div className="mb-5 md:mb-7">
            {title && (
              <h2
                id={headingId}
                className="font-serif text-xl font-bold tracking-tight text-foreground md:text-2xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1.5 text-sm text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>
      )}
      {children}
    </Tag>
  );
}
