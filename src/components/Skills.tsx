"use client";

import { IconCloud } from "./ui/icon-cloud";
import { SectionHeading } from "./SectionHeading";
import { iconCloudSlugs, skillGroups, type SkillColor } from "@/data/skills";
import { useLang } from "@/i18n/LanguageProvider";

const colorMap: Record<SkillColor, { border: string; bg: string; hover: string }> = {
  blue: { border: "border-brand-500/20 hover:border-brand-500/50", bg: "from-brand-500/5", hover: "hover:bg-brand-500/10" },
  cyan: { border: "border-brand2-500/20 hover:border-brand2-500/50", bg: "from-brand2-500/5", hover: "hover:bg-brand2-500/10" },
  indigo: { border: "border-indigo-500/20 hover:border-indigo-500/50", bg: "from-indigo-500/5", hover: "hover:bg-indigo-500/10" },
  teal: { border: "border-teal-500/20 hover:border-teal-500/50", bg: "from-teal-500/5", hover: "hover:bg-teal-500/10" },
};

export function Skills() {
  const { lang, t } = useLang();
  return (
    <section id="skills" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <SectionHeading
          title={t.skills.title}
          highlight={t.skills.highlight}
          description={t.skills.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillGroups.map((group) => {
              const colors = colorMap[group.color];
              return (
                <div
                  key={group.title.pt}
                  className={`p-6 rounded-2xl border bg-gradient-to-br to-transparent backdrop-blur-sm transition-all duration-300 hover:glow ${colors.border} ${colors.bg}`}
                >
                  <h3 className="flex items-center gap-3 mb-5 font-bold text-lg">
                    <group.icon className="w-5 h-5" aria-hidden="true" />
                    {group.title[lang]}
                  </h3>
                  <ul className="grid grid-cols-2 gap-2.5">
                    {group.skills.map(({ name, icon: Icon }) => (
                      <li
                        key={name}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border/30 bg-background/50 transition-colors duration-200 ${colors.hover}`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 text-foreground/50" aria-hidden="true" />
                        <span className="text-xs font-medium text-foreground/80 truncate">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Nuvem de ícones: decorativa, só em telas grandes */}
          <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
            <IconCloud images={iconCloudSlugs.map((slug) => `https://cdn.simpleicons.org/${slug}/${slug}`)} />
          </div>
        </div>
      </div>
    </section>
  );
}
