import Link from "next/link"
import { ZODIAC_SIGNS } from "@/lib/zodiac"

type ZodiacGridProps = {
  embedded?: boolean
}

export function ZodiacGrid({ embedded = false }: ZodiacGridProps) {
  return (
    <section
      id={embedded ? undefined : "zodiac"}
      className={
        embedded
          ? "relative"
          : "relative mx-auto max-w-6xl px-6 py-20 md:py-28"
      }
    >
      {!embedded && (
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            The Twelve Signs
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            Find your place in the zodiac
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Tap your sign to uncover its personality, ruling planet, and the
            cosmic forces shaping your path today.
          </p>
        </div>
      )}

      <ul className={embedded ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" : "mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"}>
        {ZODIAC_SIGNS.map((sign) => (
          <li key={sign.slug}>
            <Link
              href={`/zodiac/${sign.slug}`}
              className="group flex w-full flex-col items-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center transition-all hover:-translate-y-1 hover:border-primary/60 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-serif text-4xl text-accent transition-transform group-hover:scale-110">
                {sign.symbol}
              </span>
              <span className="font-serif text-xl font-medium text-foreground">
                {sign.name}
              </span>
              <span className="text-xs text-muted-foreground">{sign.dates}</span>
              <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                {sign.element}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
