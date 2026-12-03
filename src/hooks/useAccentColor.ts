"use client"

import { useEffect, useState } from "react";
import { ACCENT_EVENT } from "@/lib/accent";

/** Cor de destaque atual como "rgb(r, g, b)", para componentes que desenham em canvas. */
export function useAccentColor(shade: string = "500", fallback = "rgb(244, 63, 94)") {
  const [color, setColor] = useState(fallback);

  useEffect(() => {
    const read = () => {
      const triplet = getComputedStyle(document.documentElement).getPropertyValue(`--brand-${shade}`).trim();
      if (triplet) setColor(`rgb(${triplet.split(/\s+/).join(", ")})`);
    };
    read();
    window.addEventListener(ACCENT_EVENT, read);
    return () => window.removeEventListener(ACCENT_EVENT, read);
  }, [shade]);

  return color;
}
