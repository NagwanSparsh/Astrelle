import { Moon } from "lucide-react"

const columns = [
  {
    title: "Explore",
    links: ["Daily Horoscope", "Birth Chart", "Compatibility", "Tarot"],
  },
  {
    title: "Company",
    links: ["About", "Astrologers", "Careers", "Press"],
  },
  {
    title: "Support",
    links: ["Help Center", "Contact", "Privacy", "Terms"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#" className="flex items-center gap-2">
              <Moon className="size-6 text-accent" aria-hidden />
              <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">
                Astrelle
              </span>
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Decoding the language of the cosmos into personal insight, one
              chart at a time.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Astrelle. All rights reserved.</p>
          <p>Made among the stars.</p>
        </div>
      </div>
    </footer>
  )
}
