"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"

interface Bubble {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  hue: number
}

export function BubbleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bubblesRef = useRef<Bubble[]>([])
  const animationRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createBubbles = () => {
      const bubbles: Bubble[] = []
      const bubbleCount = Math.floor((window.innerWidth * window.innerHeight) / 8000) // Increased density

      for (let i = 0; i < bubbleCount; i++) {
        bubbles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 80 + 30, // Larger bubbles
          speedX: (Math.random() - 0.5) * 1,
          speedY: (Math.random() - 0.5) * 1,
          opacity: Math.random() * 0.4 + 0.2, // More visible
          hue: Math.random() * 60 + 200,
        })
      }
      bubblesRef.current = bubbles
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const isDark = theme === "dark"

      bubblesRef.current.forEach((bubble, index) => {
        // Mouse interaction
        const dx = mouseRef.current.x - bubble.x
        const dy = mouseRef.current.y - bubble.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 150) {
          const force = (150 - distance) / 150
          bubble.x -= dx * force * 0.01
          bubble.y -= dy * force * 0.01
          bubble.opacity = Math.min(bubble.opacity + force * 0.02, 0.6)
        } else {
          bubble.opacity = Math.max(bubble.opacity - 0.005, 0.1)
        }

        // Update position
        bubble.x += bubble.speedX
        bubble.y += bubble.speedY

        // Bounce off edges
        if (bubble.x < 0 || bubble.x > canvas.width) bubble.speedX *= -1
        if (bubble.y < 0 || bubble.y > canvas.height) bubble.speedY *= -1

        // Keep bubbles in bounds
        bubble.x = Math.max(0, Math.min(canvas.width, bubble.x))
        bubble.y = Math.max(0, Math.min(canvas.height, bubble.y))

        // Create gradient
        const gradient = ctx.createRadialGradient(bubble.x, bubble.y, 0, bubble.x, bubble.y, bubble.size)

        const baseColor = isDark
          ? `hsla(${bubble.hue}, 70%, 60%, ${bubble.opacity})`
          : `hsla(${bubble.hue}, 50%, 70%, ${bubble.opacity})`

        const centerColor = isDark
          ? `hsla(${bubble.hue}, 80%, 80%, ${bubble.opacity * 0.8})`
          : `hsla(${bubble.hue}, 60%, 85%, ${bubble.opacity * 0.6})`

        gradient.addColorStop(0, centerColor)
        gradient.addColorStop(0.7, baseColor)
        gradient.addColorStop(1, "transparent")

        // Draw bubble
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2)
        ctx.fill()

        // Add glassy effect
        const highlightGradient = ctx.createRadialGradient(
          bubble.x - bubble.size * 0.3,
          bubble.y - bubble.size * 0.3,
          0,
          bubble.x - bubble.size * 0.3,
          bubble.y - bubble.size * 0.3,
          bubble.size * 0.5,
        )

        const highlightColor = isDark
          ? `hsla(${bubble.hue}, 100%, 90%, ${bubble.opacity * 0.3})`
          : `hsla(${bubble.hue}, 80%, 95%, ${bubble.opacity * 0.4})`

        highlightGradient.addColorStop(0, highlightColor)
        highlightGradient.addColorStop(1, "transparent")

        ctx.fillStyle = highlightGradient
        ctx.beginPath()
        ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    createBubbles()
    animate()

    window.addEventListener("resize", () => {
      resizeCanvas()
      createBubbles()
    })
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: -1,
        background:
          theme === "dark"
            ? "radial-gradient(ellipse at center, rgba(15, 23, 42, 0.95) 0%, rgba(2, 6, 23, 0.98) 100%)"
            : "radial-gradient(ellipse at center, rgba(248, 250, 252, 0.95) 0%, rgba(241, 245, 249, 0.98) 100%)",
      }}
    />
  )
}
