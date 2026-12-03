"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface FlickeringGridProps {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  maxOpacity?: number
  className?: string
}

export function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "rgb(236, 72, 153)",
  maxOpacity = 0.3,
  className,
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const updateSize = () => {
      setDimensions({
        width: container.clientWidth,
        height: container.clientHeight,
      })
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  // Only animate when visible
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || dimensions.width === 0 || !isVisible) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = dimensions.width
    canvas.height = dimensions.height

    const cols = Math.ceil(dimensions.width / (squareSize + gridGap))
    const rows = Math.ceil(dimensions.height / (squareSize + gridGap))

    const opacities = Array.from({ length: cols * rows }, () => Math.random() * maxOpacity)

    let frameId: number
    let lastTime = 0
    const interval = 1000 / 15 // Cap at 15fps - this is a subtle background effect

    const draw = (time: number) => {
      if (time - lastTime < interval) {
        frameId = requestAnimationFrame(draw)
        return
      }
      lastTime = time

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const idx = i * rows + j
          if (Math.random() < flickerChance) {
            opacities[idx] = Math.random() * maxOpacity
          }

          ctx.fillStyle = color
          ctx.globalAlpha = opacities[idx]
          ctx.fillRect(
            i * (squareSize + gridGap),
            j * (squareSize + gridGap),
            squareSize,
            squareSize
          )
        }
      }

      ctx.globalAlpha = 1
      frameId = requestAnimationFrame(draw)
    }

    frameId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frameId)
  }, [dimensions, squareSize, gridGap, flickerChance, color, maxOpacity, isVisible])

  return (
    <div ref={containerRef} className={cn("absolute inset-0 overflow-hidden", className)}>
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ display: "block" }}
        aria-hidden="true"
      />
    </div>
  )
}
