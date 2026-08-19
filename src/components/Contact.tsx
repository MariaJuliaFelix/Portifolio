"use client"

import { useState } from "react";
import { OrbitingCircles } from "./ui/orbiting-circles";
import { Mail, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { FadeIn } from "./ui/motion-wrapper";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Vamos <span className="gradient-text">conversar</span>?
          </h2>
          <p className="text-foreground/60 mb-12 max-w-lg">
            Tem um projeto ou só quer trocar uma ideia? Me chama!
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Form */}
          <FadeIn direction="left" delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Nome
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition placeholder:text-foreground/30"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition placeholder:text-foreground/30"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition resize-none placeholder:text-foreground/30"
                placeholder="Me conta sobre sua ideia ou oportunidade..."
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium text-sm hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
              {status === "success" && <CheckCircle className="w-4 h-4" />}
              {status === "idle" && <Send className="w-4 h-4" />}
              {status === "error" && <Send className="w-4 h-4" />}
              {status === "loading" ? "Enviando..." : status === "success" ? "Enviado com sucesso!" : status === "error" ? "Erro ao enviar. Tente novamente." : "Enviar mensagem"}
            </button>
          </form>
          </FadeIn>

          {/* Orbiting circles */}
          <FadeIn direction="right" delay={0.4} className="hidden md:flex items-center justify-center">
            <div className="relative h-[300px] w-[300px] md:h-[320px] md:w-[320px] lg:h-[400px] lg:w-[400px]">
              {/* Orbit lines */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[140px] h-[140px] md:w-[150px] md:h-[150px] lg:w-[180px] lg:h-[180px] rounded-full border border-border/40" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[250px] h-[250px] md:w-[270px] md:h-[270px] lg:w-[320px] lg:h-[320px] rounded-full border border-border/40" />
              </div>

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Mail className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Inner orbit - Email & GitHub */}
              <OrbitingCircles radius={90} duration={18} delay={0}>
                <a href="mailto:mariajuliaf160@gmail.com" className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center hover:scale-110 hover:border-blue-500/50 transition-all shadow-md">
                  <Mail className="w-5 h-5 text-blue-500" />
                </a>
              </OrbitingCircles>

              <OrbitingCircles radius={90} duration={18} delay={9}>
                <a href="https://github.com/MariaJuliaFelix" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center hover:scale-110 hover:border-blue-500/50 transition-all shadow-md">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </OrbitingCircles>

              {/* Outer orbit - LinkedIn & Location */}
              <OrbitingCircles radius={160} duration={25} delay={0} reverse>
                <a href="https://www.linkedin.com/in/maria-julia-felix" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center hover:scale-110 hover:border-blue-500/50 transition-all shadow-md">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </OrbitingCircles>

              <OrbitingCircles radius={160} duration={25} delay={12.5} reverse>
                <div className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center shadow-md">
                  <MapPin className="w-5 h-5 text-cyan-500" />
                </div>
              </OrbitingCircles>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
