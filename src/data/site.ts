export const SITE_URL = "https://portifolio-dusky-chi-39.vercel.app";

/**
 * Chave do Web3Forms (https://web3forms.com): é pública e pode ficar no código.
 * Com ela preenchida, o formulário envia direto pelo Web3Forms, sem senha do Gmail na Vercel.
 * Vazia, o formulário usa a rota /api/contact (Gmail com EMAIL_USER e EMAIL_PASS).
 */
export const WEB3FORMS_KEY = "d66411aa-4705-4a59-8155-fca5c0fa64e1";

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
