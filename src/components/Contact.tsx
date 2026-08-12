"use client"

import { useState } from "react";
import { Globe } from "./ui/globe";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:mariajuliaf160@gmail.com?subject=Contato via Portfólio - ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0ADe: ${formData.email}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-3xl" />

      {/* Globe background */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-20 hidden md:block">
        <Globe size={400} />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Vamos <span className="gradient-text">conversar</span>?
        </h2>
        <p className="text-foreground/60 mb-12 max-w-lg">
          Tem um projeto, uma vaga ou só quer trocar uma ideia? Me chama!
        </p>

        <div >
         
          {/* Form */}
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
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium text-sm hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              Enviar mensagem 
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
