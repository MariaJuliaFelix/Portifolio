/** Arvorezinha de Natal em pixel art (9x11). */
export function PixelTree({ className }: { className?: string }) {
  const rows = [
    "....Y....",
    "...YYY...",
    "....G....",
    "...GGG...",
    "..GGRGG..",
    "...GGG...",
    "..GGGGG..",
    ".GBGGGYG.",
    "GGGGGGGGG",
    "....T....",
    "....T....",
  ];
  const fill: Record<string, string> = { Y: "#facc15", G: "#16a34a", R: "#ef4444", B: "#3b82f6", T: "#92400e" };
  return (
    <svg viewBox="0 0 9 11" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        row.split("").map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill[c]} />))
      )}
    </svg>
  );
}
