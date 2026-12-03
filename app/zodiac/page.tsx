import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Sparkles } from "lucide-react"
import { Starfield } from "@/components/starfield"
import { ZodiacGrid } from "@/components/zodiac-grid"

export const metadata: Metadata = {
  title: "Zodiac Signs — Astrelle",
  description:
    "Explore all twelve zodiac signs — personality, ruling planets, and cosmic traits.",
}

export default function ZodiacIndexPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <Starfield count={70} />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-105 w-105 -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-28">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            The twelve signs
          </span>
          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Find your place in the zodiac
          </h1>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Tap a sign to explore its personality, ruling planet, strengths, and
            compatible matches.
          </p>
        </div>

        <div className="mt-10">
          <ZodiacGrid embedded />
        </div>
      </div>
    </main>
  )
}
