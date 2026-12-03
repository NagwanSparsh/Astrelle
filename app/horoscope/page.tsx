"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Sparkles, Heart, Briefcase, Activity } from "lucide-react"
import { Starfield } from "@/components/starfield"

const SIGNS = [
  { name: "Aries", symbol: "♈", dates: "Mar 21 – Apr 19" },
  { name: "Taurus", symbol: "♉", dates: "Apr 20 – May 20" },
  { name: "Gemini", symbol: "♊", dates: "May 21 – Jun 20" },
  { name: "Cancer", symbol: "♋", dates: "Jun 21 – Jul 22" },
  { name: "Leo", symbol: "♌", dates: "Jul 23 – Aug 22" },
  { name: "Virgo", symbol: "♍", dates: "Aug 23 – Sep 22" },
  { name: "Libra", symbol: "♎", dates: "Sep 23 – Oct 22" },
  { name: "Scorpio", symbol: "♏", dates: "Oct 23 – Nov 21" },
  { name: "Sagittarius", symbol: "♐", dates: "Nov 22 – Dec 21" },
  { name: "Capricorn", symbol: "♑", dates: "Dec 22 – Jan 19" },
  { name: "Aquarius", symbol: "♒", dates: "Jan 20 – Feb 18" },
  { name: "Pisces", symbol: "♓", dates: "Feb 19 – Mar 20" },
]

const READINGS = [
  "The cosmos rewards quiet courage today. A door you thought closed is merely waiting for your knock.",
  "Momentum is on your side. Trust the pull toward something new and let curiosity lead the way.",
  "Slow down and listen. The answer you seek is already humming beneath the surface of your thoughts.",
  "Connection is your theme. Reach out first, and watch how warmly the universe responds.",
  "Your energy is magnetic right now. Channel it into the one goal that truly matters to you.",
  "Balance is restored when you release what is no longer yours to carry. Travel lighter today.",
]

export default function HoroscopePage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })
  const [selected, setSelected] = useState(SIGNS[4])

  const idx = SIGNS.findIndex((s) => s.name === selected.name)
  const reading = READINGS[idx % READINGS.length]
  const scores = {
    love: ((idx * 7) % 5) + 1,
    career: ((idx * 3 + 2) % 5) + 1,
    wellness: ((idx * 5 + 1) % 5) + 1,
  }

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
            Today&apos;s horoscope
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Choose your sign to reveal what the stars have aligned for you.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {SIGNS.map((sign) => {
            const active = sign.name === selected.name
            return (
              <button
                key={sign.name}
                type="button"
                onClick={() => setSelected(sign)}
                className={`flex flex-col items-center gap-1 rounded-xl border p-3 transition-colors ${
                  active
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-card/40 text-muted-foreground hover:bg-secondary"
                }`}
              >
                <span className="text-2xl leading-none">{sign.symbol}</span>
                <span className="text-xs font-medium">{sign.name}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card/60 p-8 backdrop-blur">
          <div className="flex items-center gap-4">
            <span className="text-4xl text-accent">{selected.symbol}</span>
            <div>
              <h2 className="font-serif text-2xl text-foreground">
                {selected.name}
              </h2>
              <p className="text-sm text-muted-foreground">{selected.dates}</p>
            </div>
          </div>

          <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground/90">
            {reading}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Heart, label: "Love", value: scores.love },
              { icon: Briefcase, label: "Career", value: scores.career },
              { icon: Activity, label: "Wellness", value: scores.wellness },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-secondary/40 p-4"
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  <item.icon className="size-4 text-accent" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${
                        i < item.value ? "bg-accent" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
