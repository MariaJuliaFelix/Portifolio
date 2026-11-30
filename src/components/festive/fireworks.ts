/** Fogos de artifício em pixels, desenhados num canvas temporário sobre a página. */

const COLORS = ["#60a5fa", "#22d3ee", "#facc15", "#f472b6", "#4ade80", "#ffffff"];

type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };

export function launchFireworks(originX: number, originY: number, bursts = 3) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const particles: Particle[] = [];
  const burst = (x: number, y: number) => {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const count = 36;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 120 + Math.random() * 140;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: Math.random() < 0.8 ? color : "#ffffff",
        size: Math.random() < 0.5 ? 3 : 4,
      });
    }
  };

  for (let b = 0; b < bursts; b++) {
    setTimeout(() => {
      const spread = b === 0 ? 0 : 160;
      burst(originX + (Math.random() - 0.5) * spread * 2, originY - Math.random() * spread);
    }, b * 220);
  }

  let last = performance.now();
  const start = last;
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const p of particles) {
      p.vy += 220 * dt; // gravidade
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 0.9;
      if (p.life <= 0) continue;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, p.size, p.size);
    }
    if (now - start < 2500) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}
