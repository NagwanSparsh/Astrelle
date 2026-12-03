import Link from "next/link"
import { ArrowLeft, Sparkles, Moon, Sun, RotateCcw, Star } from "lucide-react"
import { Starfield } from "@/components/starfield"

const transits = [
  {
    icon: RotateCcw,
    planet: "Mercury Retrograde",
    window: "Active until Jun 18",
    note: "Double-check messages and travel plans. A perfect window to revisit unfinished projects.",
    status: "Caution",
  },
  {
    icon: Moon,
    planet: "Full Moon in Sagittarius",
    window: "Peaks Jun 11",
    note: "Emotions run high and truths surface. Release what no longer serves your bigger vision.",
    status: "Powerful",
  },
  {
    icon: Sun,
    planet: "Sun enters Cancer",
    window: "Begins Jun 21",
    note: "The solstice turns focus toward home, family, and emotional security. Nest and nurture.",
    status: "Gentle",
  },
  {
    icon: Star,
    planet: "Venus trine Jupiter",
    window: "Exact Jun 24",
    note: "A rare flow of luck in love and finances. Say yes to generosity — both giving and receiving.",
    status: "Lucky",
  },
]

export default function TransitsPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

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
            {today}
          </span>
          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Transit tracking
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Stay ahead of the planetary shifts shaping the weeks ahead.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {transits.map((t) => (
            <div
              key={t.planet}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur sm:flex-row sm:items-center"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
                <t.icon className="size-6" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-serif text-xl text-foreground">
                    {t.planet}
                  </h2>
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                    {t.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{t.window}</p>
                <p className="mt-2 text-pretty leading-relaxed text-foreground/90">
                  {t.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
