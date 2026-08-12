"use client"

import { useEffect, useRef } from "react"
import createGlobe from "cobe"
import { cn } from "@/lib/utils"

export function Globe({ className, size = 450 }: { className?: string; size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const phiRef = useRef(0)
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Ensure canvas has explicit dimensions before creating globe
    canvas.width = size * 2
    canvas.height = size * 2
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    // Delay to ensure DOM is ready
    const timer = requestAnimationFrame(() => {
      try {
        globeRef.current = createGlobe(canvas, {
          width: size * 2,
          height: size * 2,
          devicePixelRatio: 2,
          phi: 0,
          theta: 0.3,
          dark: 0,
          diffuse: 1.2,
          mapSamples: 16000,
          mapBrightness: 6,
          baseColor: [0.4, 0.6, 1],
          markerColor: [0.1, 0.4, 1],
          glowColor: [0.2, 0.4, 0.8],
          markers: [
            { location: [-22.55, -49.95], size: 0.08 },
            { location: [-23.5505, -46.6333], size: 0.06 },
            { location: [40.7128, -74.006], size: 0.05 },
          ],
          onRender: (state) => {
            phiRef.current += 0.003
            state.phi = phiRef.current
            state.width = size * 2
            state.height = size * 2
          },
        })
        canvas.style.opacity = "1"
      } catch (err) {
        // WebGL not available or other error
        console.warn("Globe:", err)
      }
    })

    return () => {
      cancelAnimationFrame(timer)
      if (globeRef.current) {
        globeRef.current.destroy()
        globeRef.current = null
      }
    }
  }, [size])

  return (
    <canvas
      ref={canvasRef}
      className={cn("opacity-0 transition-opacity duration-1000", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  )
}
