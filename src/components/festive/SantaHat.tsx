/** Gorrinho de Natal em pixel art (12x10), posicionado sobre o botão de tema. */
export function SantaHat({ className }: { className?: string }) {
  // R = vermelho, W = branco
  const rows = [
    "...........W",
    ".........RRW",
    ".......RRRR.",
    ".....RRRRR..",
    "....RRRRRR..",
    "...RRRRRRR..",
    "..RRRRRRRR..",
    ".WWWWWWWWWW.",
    ".WWWWWWWWWW.",
  ];
  const fill = { R: "#dc2626", W: "#f8fafc" } as const;
  return (
    <svg viewBox="0 0 12 9" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill[c as keyof typeof fill]} />
        )
      )}
    </svg>
  );
}
