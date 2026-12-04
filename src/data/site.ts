export const SITE_URL = "https://portifolio-dusky-chi-39.vercel.app";

export const social = {
  email: "mariajuliaf160@gmail.com",
  github: "https://github.com/MariaJuliaFelix",
  linkedin: "https://www.linkedin.com/in/maria-julia-felix",
} as const;

/** Mesma ordem em que as seções aparecem na página. */
export const navItems = [
  { key: "home", href: "#hero" },
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

/** Arquivos ficam em /public. Com o site em inglês, o currículo em inglês aparece primeiro. */
export const resumes = [
  { lang: "PT", label: "Português", title: "Currículo — Português", href: "/cv-pt.pdf" },
  { lang: "EN", label: "English", title: "Resume — English", href: "/cv-en.pdf" },
] as const;

export type Resume = (typeof resumes)[number];
