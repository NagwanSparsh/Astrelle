import Link from "next/link"
import { ArrowUpRight, Sun, Orbit, Moon, Compass } from "lucide-react"

const features = [
  {
    icon: Sun,
    title: "Daily Horoscopes",
    desc: "Wake up to a forecast tailored to your sun, moon, and rising signs — delivered fresh each morning.",
    href: "/horoscope",
  },
  {
    icon: Orbit,
    title: "Natal Birth Charts",
    desc: "Map the exact sky of the moment you were born and decode every planet, house, and aspect.",
    href: "/birth-chart",
  },
  {
    icon: Moon,
    title: "Transit Tracking",
    desc: "Stay ahead of retrogrades, full moons, and planetary shifts with personalized alerts.",
    href: "/transits",
  },
  {
    icon: Compass,
    title: "Compatibility",
    desc: "Compare charts with friends and partners to understand the chemistry written in your stars.",
    href: "/compatibility",
  },
]

export function Features() {
  return (
    <section id="horoscopes" className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          What you&apos;ll discover
        </p>
        <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
          Cosmic tools for everyday clarity
        </h2>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-8 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowUpRight className="absolute right-6 top-6 size-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-accent">
              <feature.icon className="size-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-medium text-foreground">
              {feature.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {feature.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
