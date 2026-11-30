import { cn } from "@/lib/utils";
import { FadeIn } from "./ui/motion-wrapper";

type SectionHeadingProps = {
  /** Parte do título em cor normal. */
  title: string;
  /** Parte do título com gradiente. */
  highlight: string;
  /** Texto exibido depois do destaque (ex.: "?"). */
  suffix?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ title, highlight, suffix, description, align = "left", className }: SectionHeadingProps) {
  return (
    <FadeIn className={cn("mb-10 md:mb-12", align === "center" && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl font-bold">
        {title} <span className="gradient-text">{highlight}</span>
        {suffix}
      </h2>
      {description && (
        <p className={cn("mt-2 text-foreground/60 max-w-lg", align === "center" && "mx-auto")}>{description}</p>
      )}
    </FadeIn>
  );
}
