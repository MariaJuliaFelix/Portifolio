"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Card em perspectiva que "levanta" conforme a rolagem (adaptado do Aceternity UI). */
export function ContainerScroll({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "center center"] });

  const rotate = useTransform(scrollYProgress, [0, 1], [25, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.9, 1] : [1.05, 1]);

  return (
    <div ref={containerRef} className="flex items-center justify-center py-6 md:py-10" style={{ perspective: "1000px" }}>
      <motion.div
        style={{
          rotateX: rotate,
          scale,
          boxShadow:
            "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
        }}
        className="max-w-5xl mx-auto w-full md:h-[34rem] border-4 border-[#6C6C6C] p-1 md:p-2 bg-[#222222] rounded-[30px]"
      >
        <div className="h-full w-full overflow-hidden rounded-2xl bg-background">{children}</div>
      </motion.div>
    </div>
  );
}
