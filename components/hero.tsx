import Image from "next/image"
import Link from "next/link"
import { Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Starfield } from "@/components/starfield"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <Starfield count={80} />

      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-105 w-105 -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            Your daily cosmic guidance
          </span>

          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
            Read the stars,
            <span className="block text-accent">know yourself.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground lg:mx-0">
            Astrelle decodes the language of the cosmos into personal insight.
            Explore your birth chart, track planetary transits, and receive
            horoscopes written just for you.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Button
              asChild
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              <Link href="/birth-chart">Reveal my chart</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-border bg-transparent text-foreground hover:bg-secondary sm:w-auto"
            >
              <Link href="/horoscope">Read today&apos;s horoscope</Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 lg:justify-start">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Loved by <span className="text-foreground">2M+</span> stargazers
            </p>
          </div>
        </div>

        <div className="relative mx-auto max-w-sm lg:max-w-none">
          <div className="animate-float-slow">
            <Image
              src="/images/birth-chart.png"
              alt="Ornate golden astrological birth chart wheel glowing against a cosmic backdrop"
              width={620}
              height={620}
              priority
              className="rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
