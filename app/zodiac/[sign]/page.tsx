import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Star,
  Users,
  Wind,
  Droplets,
} from "lucide-react"
import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import {
  getAdjacentSigns,
  getAllSignSlugs,
  getSignBySlug,
  type ZodiacElement,
} from "@/lib/zodiac"

const ELEMENT_ICONS: Record<ZodiacElement, typeof Flame> = {
  Fire: Flame,
  Earth: Star,
  Air: Wind,
  Water: Droplets,
}

type PageProps = {
  params: Promise<{ sign: string }>
}

export function generateStaticParams() {
  return getAllSignSlugs().map((sign) => ({ sign }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { sign: slug } = await params
  const sign = getSignBySlug(slug)

  if (!sign) {
    return { title: "Sign not found — Astrelle" }
  }

  return {
    title: `${sign.name} — Zodiac Sign Profile`,
    description: sign.tagline,
  }
}

export default async function SignDetailPage({ params }: PageProps) {
  const { sign: slug } = await params
  const sign = getSignBySlug(slug)

  if (!sign) {
    notFound()
  }

  const { previous, next } = getAdjacentSigns(sign.slug)
  const compatible = sign.compatibleSigns
    .map((compatibleSlug) => getSignBySlug(compatibleSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const ElementIcon = ELEMENT_ICONS[sign.element]

  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <Starfield count={70} />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-105 w-105 -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-6 pt-28">
        <Link
          href="/zodiac"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All signs
        </Link>

        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            Zodiac profile
          </span>
          <p className="mt-6 text-6xl text-accent md:text-7xl">{sign.symbol}</p>
          <h1 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            {sign.name}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{sign.dates}</p>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-foreground/90">
            {sign.tagline}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: ElementIcon, label: "Element", value: sign.element },
            { icon: Briefcase, label: "Modality", value: sign.modality },
            { icon: Star, label: "Ruling planet", value: sign.rulingPlanet },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-card/60 p-5 text-center backdrop-blur"
            >
              <item.icon className="mx-auto size-5 text-accent" />
              <p className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 font-serif text-xl text-foreground">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card/60 p-8 backdrop-blur">
          <h2 className="font-serif text-2xl text-foreground">Overview</h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground/90">
            {sign.overview}
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
            <h2 className="font-serif text-xl text-foreground">Strengths</h2>
            <ul className="mt-4 space-y-3">
              {sign.strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
            <h2 className="font-serif text-xl text-foreground">Growth edges</h2>
            <ul className="mt-4 space-y-3">
              {sign.growthEdges.map((edge) => (
                <li
                  key={edge}
                  className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {edge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card/60 p-8 backdrop-blur">
          <div className="flex items-center gap-2">
            <Users className="size-5 text-accent" />
            <h2 className="font-serif text-2xl text-foreground">Compatible signs</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Signs that often harmonize with {sign.name} through shared rhythm, chemistry,
            or complementary energy.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {compatible.map((match) => (
              <Link
                key={match.slug}
                href={`/zodiac/${match.slug}`}
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-secondary/40 p-4 transition-colors hover:border-accent/50 hover:bg-secondary/60"
              >
                <span className="text-2xl text-accent">{match.symbol}</span>
                <span className="text-sm font-medium text-foreground">{match.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
          >
            <Link href="/horoscope">
              Read today&apos;s horoscope
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full border-border bg-transparent text-foreground hover:bg-secondary sm:w-auto"
          >
            <Link href="/compatibility">Check compatibility</Link>
          </Button>
        </div>

        <nav
          aria-label="Adjacent zodiac signs"
          className="mt-12 flex items-stretch justify-between gap-4 border-t border-border pt-8"
        >
          <Link
            href={`/zodiac/${previous.slug}`}
            className="group flex flex-1 items-center gap-3 rounded-xl border border-border bg-card/40 p-4 transition-colors hover:border-primary/50 hover:bg-card/70"
          >
            <ChevronLeft className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
            <div className="min-w-0 text-left">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Previous
              </p>
              <p className="truncate font-serif text-lg text-foreground">
                {previous.symbol} {previous.name}
              </p>
            </div>
          </Link>

          <Link
            href={`/zodiac/${next.slug}`}
            className="group flex flex-1 items-center justify-end gap-3 rounded-xl border border-border bg-card/40 p-4 transition-colors hover:border-primary/50 hover:bg-card/70"
          >
            <div className="min-w-0 text-right">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Next</p>
              <p className="truncate font-serif text-lg text-foreground">
                {next.name} {next.symbol}
              </p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </nav>
      </div>
    </main>
  )
}
