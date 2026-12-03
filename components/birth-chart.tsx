import Image from "next/image"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Starfield } from "@/components/starfield"

const points = [
  "Pinpoint planetary placements at your exact birth moment",
  "Understand your sun, moon, and rising sign trio",
  "Reveal hidden strengths through house and aspect analysis",
  "Receive a written interpretation crafted by astrologers",
]

export function BirthChart() {
  return (
    <section id="birthchart" className="relative overflow-hidden py-20 md:py-28">
      <Starfield count={40} />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 h-90 w-90 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="relative mx-auto max-w-sm lg:order-last lg:max-w-none">
          <Image
            src="/images/cosmic-hero.png"
            alt="Deep purple cosmic nebula with glowing stars and golden constellation lines"
            width={620}
            height={620}
            className="animate-spin-slow rounded-3xl border border-border"
          />
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Your cosmic blueprint
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            A birth chart as unique as you are
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            No two charts are alike. Enter your birth date, time, and place, and
            Astrelle calculates the precise positions of the planets to map your
            celestial signature.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
                  <Check className="size-3.5" />
                </span>
                <span className="leading-relaxed text-foreground/90">{point}</span>
              </li>
            ))}
          </ul>

          <Button
            size="lg"
            className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Generate my birth chart
          </Button>
        </div>
      </div>
    </section>
  )
}
