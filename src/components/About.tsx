"use client";

import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Testimonials } from "./Testimonials";
import { education, experiences } from "@/data/experience";
import { useLang } from "@/i18n/LanguageProvider";

type TimelineItem = { period: string; title: string; subtitle: string; description?: string };

const timelineColors = {
  blue: {
    card: "border-brand-500/20 from-brand-500/5 hover:border-brand-500/40",
    iconBg: "bg-brand-500/10",
    icon: "text-brand-500",
    line: "border-brand-500/40",
    dot: "bg-brand-500",
    badge: "text-brand-500 dark:text-brand-400 bg-brand-500/10",
  },
  cyan: {
    card: "border-brand2-500/20 from-brand2-500/5 hover:border-brand2-500/40",
    iconBg: "bg-brand2-500/10",
    icon: "text-brand2-500",
    line: "border-brand2-500/40",
    dot: "bg-brand2-500",
    badge: "text-brand2-500 dark:text-brand2-400 bg-brand2-500/10",
  },
} as const;

function TimelineCard({ title, icon: Icon, color, items }: {
  title: string;
  icon: LucideIcon;
  color: keyof typeof timelineColors;
  items: TimelineItem[];
}) {
  const c = timelineColors[color];
  return (
    <div className={`p-6 md:p-7 rounded-2xl border bg-gradient-to-br to-transparent backdrop-blur-sm transition-colors ${c.card}`}>
      <h3 className="text-xl font-bold mb-5 flex items-center gap-3">
        <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.iconBg}`}>
          <Icon className={`w-5 h-5 ${c.icon}`} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ol className={`space-y-6 pl-4 border-l-2 ${c.line}`}>
        {items.map((item) => (
          <li key={item.title} className="relative">
            <span aria-hidden="true" className={`absolute -left-[calc(1rem+6px)] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-background ${c.dot}`} />
            <span className={`inline-block px-2 py-0.5 text-xs font-mono rounded-md ${c.badge}`}>{item.period}</span>
            <h4 className="font-semibold text-sm mt-2">{item.title}</h4>
            <p className="text-xs text-foreground/50 mt-0.5 font-medium">{item.subtitle}</p>
            {item.description && <p className="text-sm text-foreground/60 mt-2 leading-relaxed">{item.description}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function About() {
  const { lang, t } = useLang();
  return (
    <section id="about" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <div aria-hidden="true" className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-brand-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <SectionHeading
          title={t.about.title}
          highlight={t.about.highlight}
          description={t.about.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <TimelineCard
              title={t.about.experience}
              icon={Briefcase}
              color="blue"
              items={experiences.map((e) => ({ period: e.period[lang], title: e.title[lang], subtitle: e.company, description: e.description[lang] }))}
            />
            <TimelineCard
              title={t.about.education}
              icon={GraduationCap}
              color="cyan"
              items={education.map((e) => ({ period: e.period[lang], title: e.title[lang], subtitle: e.institution[lang] }))}
            />
          </div>

          <Testimonials className="relative md:min-h-[600px]" />
        </div>
      </div>
    </section>
  );
}
