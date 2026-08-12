"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface HyperTextProps {
  text: string
  className?: string
  duration?: number
  delay?: number
}

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"

export function HyperText({
  text,
  className,
  duration = 800,
  delay = 0,
}: HyperTextProps) {
  const [display, setDisplay] = useState(text)
  const [started, setStarted] = useState(false)
  const iterRef = useRef(0)

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (!started) return

    const interval = duration / (text.length * 3)
    let frame: number

    const scramble = () => {
      iterRef.current += 1
      const progress = iterRef.current / (text.length * 3)

      const result = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " "
          if (i < iterRef.current / 3) return text[i]
          return chars[Math.floor(Math.random() * chars.length)]
        })
        .join("")

      setDisplay(result)

      if (progress < 1) {
        frame = window.setTimeout(scramble, interval)
      } else {
        setDisplay(text)
      }
    }

    scramble()
    return () => clearTimeout(frame)
  }, [started, text, duration])

  return <span className={cn("inline-block", className)}>{display}</span>
}
