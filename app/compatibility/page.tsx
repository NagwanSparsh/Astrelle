"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Sparkles, Heart } from "lucide-react"
import { Starfield } from "@/components/starfield"

const SIGNS = [
  { name: "Aries", symbol: "♈", element: "Fire" },
  { name: "Taurus", symbol: "♉", element: "Earth" },
  { name: "Gemini", symbol: "♊", element: "Air" },
  { name: "Cancer", symbol: "♋", element: "Water" },
  { name: "Leo", symbol: "♌", element: "Fire" },
  { name: "Virgo", symbol: "♍", element: "Earth" },
  { name: "Libra", symbol: "♎", element: "Air" },
  { name: "Scorpio", symbol: "♏", element: "Water" },
  { name: "Sagittarius", symbol: "♐", element: "Fire" },
  { name: "Capricorn", symbol: "♑", element: "Earth" },
  { name: "Aquarius", symbol: "♒", element: "Air" },
  { name: "Pisces", symbol: "♓", element: "Water" },
]

const ELEMENT_PAIRS: Record<string, string> = {
  "Fire-Fire": "Two flames feeding one another — passionate, bold, and never boring.",
  "Earth-Earth": "Grounded and steady, you build something that lasts on shared values.",
  "Air-Air": "A meeting of minds. Endless conversation and effortless mental chemistry.",
  "Water-Water": "Deep, intuitive, and emotionally fluent — you feel each other completely.",
  "Fire-Air": "Air fans the flame. Inspiration and excitement flow freely between you.",
  "Earth-Water": "Water nourishes earth. A nurturing, supportive bond that grows over time.",
  "Fire-Earth": "Heat meets ground. It takes patience, but the warmth can be steadying.",
  "Fire-Water": "Steam and intensity. Powerful attraction that needs care to stay balanced.",
  "Earth-Air": "Different rhythms — grounding meets movement. Growth comes through compromise.",
  "Air-Water": "Head meets heart. A tender pairing that thrives on open communication.",
}

function pairKey(a: string, b: string) {
  return [a, b].sort().join("-")
}

function SignPicker({
  label,
  value,
  onChange,
}: {
  label: string
  value: (typeof SIGNS)[number]
  onChange: (s: (typeof SIGNS)[number]) => void
}) {
  return (
    <div className="flex-1">
      <p className="mb-3 text-center text-sm font-medium text-muted-foreground">
        {label}
      </p>
      <div className="grid grid-cols-4 gap-2">
        {SIGNS.map((sign) => {
          const active = sign.name === value.name
          return (
            <button
              key={sign.name}
              type="button"
              onClick={() => onChange(sign)}
              title={sign.name}
              className={`flex flex-col items-center gap-0.5 rounded-lg border p-2 transition-colors ${
                active
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card/40 text-muted-foreground hover:bg-secondary"
              }`}
            >
              <span className="text-xl leading-none">{sign.symbol}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function CompatibilityPage() {
  const [first, setFirst] = useState(SIGNS[4])
  const [second, setSecond] = useState(SIGNS[6])

  const key = pairKey(first.element, second.element)
  const summary =
    ELEMENT_PAIRS[key] ??
    ELEMENT_PAIRS[`${first.element}-${second.element}`] ??
    "A unique cosmic blend full of lessons and surprises."

  // deterministic score from the two signs
  const a = SIGNS.findIndex((s) => s.name === first.name)
  const b = SIGNS.findIndex((s) => s.name === second.name)
  const score = 55 + ((a * 7 + b * 13 + Math.abs(a - b) * 3) % 46)

  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <Starfield count={70} />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-105 w-105 -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-6 pt-28">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>

        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            Synastry reading
          </span>
          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Compatibility
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Pick two signs to reveal the chemistry written in your stars.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur sm:flex-row sm:gap-8 sm:p-8">
          <SignPicker label="Your sign" value={first} onChange={setFirst} />
          <SignPicker label="Their sign" value={second} onChange={setSecond} />
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card/60 p-8 text-center backdrop-blur">
          <div className="flex items-center justify-center gap-4 text-4xl text-accent">
            <span>{first.symbol}</span>
            <Heart className="size-7 fill-accent text-accent" />
            <span>{second.symbol}</span>
          </div>
          <h2 className="mt-4 font-serif text-2xl text-foreground">
            {first.name} &amp; {second.name}
          </h2>

          <div className="mx-auto mt-6 max-w-md">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Cosmic match</span>
              <span className="font-medium text-accent">{score}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-relaxed text-foreground/90">
            {summary}
          </p>
        </div>
      </div>
    </main>
  )
}
