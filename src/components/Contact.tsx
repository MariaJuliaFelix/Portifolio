"use client"

import { useState } from "react";
import { OrbitingCircles } from "./ui/orbiting-circles";
import { Mail, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { FadeIn } from "./ui/motion-wrapper";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./icons";
import { social, WEB3FORMS_KEY } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/50 transition placeholder:text-foreground/30";

const orbitItemClass =
  "w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center hover:scale-110 hover:border-brand-500/50 transition-all shadow-md";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { lang, t } = useLang();

  const update = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const finish = (next: Status) => {
    setStatus(next);
    setTimeout(() => setStatus("idle"), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = WEB3FORMS_KEY
        ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject: `Contato via Portfólio - ${formData.name}`,
              from_name: "Portfólio",
              name: formData.name,
              email: formData.email,
              message: formData.message,
              botcheck: formData.website, // honeypot: bots preenchem e o Web3Forms descarta
            }),
          })
        : await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...formData, lang }),
          });

      if (res.ok) {
        setFormData({ name: "", email: "", message: "", website: "" });
        setErrorMessage("");
        finish("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error ?? "");
        finish("error");
      }
    } catch {
      setErrorMessage("");
      finish("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <SectionHeading
          title={t.contact.title}
          highlight={t.contact.highlight}
          suffix={t.contact.suffix}
          description={t.contact.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <FadeIn direction="left" delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">{t.contact.name}</label>
                <input type="text" id="name" name="name" autoComplete="name" required maxLength={100} value={formData.name} onChange={update("name")} className={inputClass} placeholder={t.contact.namePlaceholder} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">{t.contact.email}</label>
                <input type="email" id="email" name="email" autoComplete="email" required maxLength={200} value={formData.email} onChange={update("email")} className={inputClass} placeholder={t.contact.emailPlaceholder} />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">{t.contact.message}</label>
                <textarea id="message" name="message" required rows={4} maxLength={5000} value={formData.message} onChange={update("message")} className={`${inputClass} resize-none`} placeholder={t.contact.messagePlaceholder} />
              </div>

              {/* Honeypot anti-spam: invisível para pessoas */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">{t.contact.honeypot}</label>
                <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={update("website")} />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3 px-4 bg-gradient-to-r from-brand-500 to-brand2-500 text-white rounded-xl font-medium text-sm hover:opacity-90 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : status === "success" ? <CheckCircle className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                {t.contact.status[status]}
              </button>

              <p role="status" aria-live="polite" className="text-xs text-center min-h-4 text-foreground/60">
                {status === "error" && (errorMessage || <>{t.contact.writeDirectly} <a className="text-brand-500 underline" href={`mailto:${social.email}`}>{social.email}</a>.</>)}
              </p>
            </form>

            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-foreground/60">
              <Mail className="w-4 h-4 text-brand-500" aria-hidden="true" />
              {t.contact.orEmail}
              <a href={`mailto:${social.email}`} className="font-medium text-brand-500 underline-offset-4 hover:underline break-all">
                {social.email}
              </a>
            </p>
          </FadeIn>

          {/* Órbita de contatos */}
          <FadeIn direction="right" delay={0.4} className="hidden md:flex items-center justify-center">
            <div className="relative h-[320px] w-[320px] lg:h-[400px] lg:w-[400px]">
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <div className="w-[150px] h-[150px] lg:w-[180px] lg:h-[180px] rounded-full border border-border/40" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <div className="w-[270px] h-[270px] lg:w-[320px] lg:h-[320px] rounded-full border border-border/40" />
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-brand2-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <Mail className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
              </div>

              <OrbitingCircles radius={90} duration={18} delay={0}>
                <a href={`mailto:${social.email}`} className={orbitItemClass} aria-label={t.contact.sendEmail}>
                  <Mail className="w-5 h-5 text-brand-500" aria-hidden="true" />
                </a>
              </OrbitingCircles>
              <OrbitingCircles radius={90} duration={18} delay={9}>
                <a href={social.github} target="_blank" rel="noopener noreferrer" className={orbitItemClass} aria-label="GitHub">
                  <GithubIcon size={20} />
                </a>
              </OrbitingCircles>
              <OrbitingCircles radius={160} duration={25} delay={6} reverse>
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className={orbitItemClass} aria-label="LinkedIn">
                  <LinkedinIcon size={20} className="text-brand-600" />
                </a>
              </OrbitingCircles>
              <OrbitingCircles radius={160} duration={25} delay={18.5} reverse>
                <div className={orbitItemClass} title={t.contact.location}>
                  <MapPin className="w-5 h-5 text-brand2-500" aria-hidden="true" />
                  <span className="sr-only">{t.contact.location}</span>
                </div>
              </OrbitingCircles>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
