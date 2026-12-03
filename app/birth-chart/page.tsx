"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Sparkles, Moon, Sun, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Starfield } from "@/components/starfield"

const ZODIAC = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
]

type ChartResult = {
  sun: string
  moon: string
  rising: string
}

export default function BirthChartPage() {
  const [name, setName] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [place, setPlace] = useState("")
  const [result, setResult] = useState<ChartResult | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Deterministic placeholder reading derived from the birth date.
    const seed = date
      ? date.split("-").reduce((acc, n) => acc + Number(n), 0)
      : name.length + 7
    const pick = (offset: number) => ZODIAC[(seed + offset) % ZODIAC.length]
    setResult({
      sun: pick(0),
      moon: pick(4),
      rising: pick(8),
    })
  }

  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <Starfield count={70} />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-105 w-105 -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl px-6 pt-28">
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
            Personalized birth chart
          </span>
          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Reveal your cosmic blueprint
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Enter your birth details and we&apos;ll map the position of the sun,
            moon, and stars at the moment you arrived.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-md rounded-2xl border border-border bg-card/60 p-6 backdrop-blur"
        >
          <div className="grid gap-4">
            <div className="grid gap-2 text-left">
              <label htmlFor="name" className="text-sm text-muted-foreground">
                Full name
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Luna Starborn"
                required
              />
            </div>
            <div className="grid gap-2 text-left">
              <label htmlFor="date" className="text-sm text-muted-foreground">
                Date of birth
              </label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2 text-left">
              <label htmlFor="time" className="text-sm text-muted-foreground">
                Time of birth
              </label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <div className="grid gap-2 text-left">
              <label htmlFor="place" className="text-sm text-muted-foreground">
                Place of birth
              </label>
              <Input
                id="place"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Lisbon, Portugal"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Generate my chart
            </Button>
          </div>
        </form>

        {result && (
          <div className="mx-auto mt-10 grid max-w-md gap-4 sm:grid-cols-3">
            {[
              { icon: Sun, label: "Sun sign", value: result.sun },
              { icon: Moon, label: "Moon sign", value: result.moon },
              { icon: Compass, label: "Rising sign", value: result.rising },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card/60 p-5 text-center backdrop-blur"
              >
                <item.icon className="mx-auto size-6 text-accent" />
                <p className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 font-serif text-xl text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
