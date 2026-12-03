import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Starfield } from "@/components/starfield"

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 px-6 py-16 text-center md:px-16 md:py-20">
        <Starfield count={50} />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-75 w-75 -translate-x-1/2 rounded-full bg-primary/30 blur-[120px]"
        />
        <div className="relative mx-auto max-w-xl">
          <h2 className="text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            Begin your cosmic journey tonight
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Join over two million stargazers. Get your free reading and a daily
            horoscope delivered straight to your inbox.
          </p>

          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              required
              placeholder="you@thestars.com"
              aria-label="Email address"
              className="h-12 flex-1 border-border bg-background/60 text-foreground placeholder:text-muted-foreground"
            />
            <Button
              type="submit"
              size="lg"
              className="h-12 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get my free reading
            </Button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">
            No spam, just stardust. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
