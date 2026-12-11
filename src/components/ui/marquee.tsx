import { createContext, useContext, type ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean
  /**
   * Whether to pause the animation on hover
   * @default false
   */
  pauseOnHover?: boolean
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number
}

/**
 * true dentro das cópias extras (só existem para o loop infinito).
 * Os itens usam isso para sair da navegação por teclado (tabIndex -1),
 * mas continuam clicáveis com mouse e toque.
 */
const MarqueeCopyContext = createContext(false)
export const useIsMarqueeCopy = () => useContext(MarqueeCopyContext)

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex gap-[var(--gap)] overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            // As cópias existem só para o loop infinito: leitores de tela leem apenas a primeira.
            // Não usar "inert" aqui: ele bloqueia o clique e, como as cópias passam na tela
            // o tempo todo, metade dos cards parava de abrir.
            aria-hidden={i > 0 || undefined}
            className={cn("flex shrink-0 justify-around gap-[var(--gap)]", {
              "animate-marquee flex-row": !vertical,
              "animate-marquee-vertical flex-col": vertical,
              "group-hover:[animation-play-state:paused]": pauseOnHover,
              "[animation-direction:reverse]": reverse,
            })}
          >
            <MarqueeCopyContext.Provider value={i > 0}>{children}</MarqueeCopyContext.Provider>
          </div>
        ))}
    </div>
  )
}
