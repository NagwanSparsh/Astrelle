"use client"

import { useEffect, useMemo, useState } from "react"

type Star = {
  top: string
  left: string
  size: number
  delay: string
  duration: string
}

export function Starfield({ count = 60 }: { count?: number }) {
  // Render only on the client to avoid float-precision hydration mismatches.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const stars = useMemo<Star[]>(() => {
    const round = (n: number) => Math.round(n * 1000) / 1000
    const seeded = (i: number, salt: number) => {
      const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
      return x - Math.floor(x)
    }
    return Array.from({ length: count }, (_, i) => ({
      top: `${round(seeded(i, 1) * 100)}%`,
      left: `${round(seeded(i, 2) * 100)}%`,
      size: round(seeded(i, 3) * 2 + 1),
      delay: `${round(seeded(i, 4) * 4)}s`,
      duration: `${round(seeded(i, 5) * 3 + 2)}s`,
    }))
  }, [count])

  if (!mounted) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-foreground"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animation: `twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}
