"use client"

import { cn } from "@/lib/utils"

interface OrbitingCirclesProps {
  className?: string
  children?: React.ReactNode
  reverse?: boolean
  duration?: number
  radius?: number
  delay?: number
}

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  radius = 160,
  delay = 0,
}: OrbitingCirclesProps) {
  return (
    <div
      className={cn(
        "absolute flex h-full w-full transform-gpu animate-orbit items-center justify-center",
        { "[animation-direction:reverse]": reverse },
        className
      )}
      style={
        {
          "--duration": duration,
          "--radius": radius,
          "--delay": -delay,
          animationDelay: `${-delay}s`,
          animationDuration: `${duration}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}
