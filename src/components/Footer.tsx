"use client"

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold gradient-text">MARIAJULIAFELIX</span>
          <span className="text-sm text-foreground/50">
            © {new Date().getFullYear()}
          </span>
        </div>
       
        <div className="flex gap-4">
          <a
            href="https://github.com/MariaJuliaFelix"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/50 hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/maria-julia-felix"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/50 hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
