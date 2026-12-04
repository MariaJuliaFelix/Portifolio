"use client"

import { useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useLang } from "@/i18n/LanguageProvider"

const clipPaths: Record<string, (x: number, y: number, r: number) => string> = {
  circle: (x, y, r) => `circle(${r}px at ${x}px ${y}px)`,
  star: (x, y, r) => {
    const points = 5
    const outerR = r
    const innerR = r * 0.4
    let path = "polygon("
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerR : innerR
      const angle = (i * Math.PI) / points - Math.PI / 2
      const px = x + radius * Math.cos(angle)
      const py = y + radius * Math.sin(angle)
      path += `${px}px ${py}px`
      if (i < points * 2 - 1) path += ", "
    }
    path += ")"
    return path
  },
}

interface AnimatedThemeTogglerProps {
  variant?: "circle" | "star"
}

export function AnimatedThemeToggler({ variant = "star" }: AnimatedThemeTogglerProps) {
  const [dark, setDark] = useState(true)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const stored = localStorage.getItem("theme")
    if (stored === "light") {
      setDark(false)
      document.documentElement.classList.remove("dark")
    } else {
      setDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggle = () => {
    const next = !dark

    if (
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      buttonRef.current
    ) {
      const rect = buttonRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const getClipPath = clipPaths[variant]

      // @ts-ignore
      const transition = document.startViewTransition(() => {
        if (next) {
          document.documentElement.classList.add("dark")
          localStorage.setItem("theme", "dark")
        } else {
          document.documentElement.classList.remove("dark")
          localStorage.setItem("theme", "light")
        }
        setDark(next)
      })

      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [getClipPath(x, y, 0), getClipPath(x, y, maxRadius)] },
          {
            duration: 600,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
    } else {
      if (next) {
        document.documentElement.classList.add("dark")
        localStorage.setItem("theme", "dark")
      } else {
        document.documentElement.classList.remove("dark")
        localStorage.setItem("theme", "light")
      }
      setDark(next)
    }
  }

  return (
    <button
      ref={buttonRef}
      onClick={toggle}
      aria-label={dark ? t.theme.toLight : t.theme.toDark}
      className="relative p-1.5 sm:p-2 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <Sun className={`w-[18px] h-[18px] transition-all duration-300 ${dark ? "rotate-90 scale-0 absolute inset-0 m-auto" : "rotate-0 scale-100"}`} />
      <Moon className={`w-[18px] h-[18px] transition-all duration-300 ${dark ? "rotate-0 scale-100" : "-rotate-90 scale-0 absolute inset-0 m-auto"}`} />
    </button>
  )
}
