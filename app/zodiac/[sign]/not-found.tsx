import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Starfield } from "@/components/starfield"

export default function SignNotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <Starfield count={50} />
      <div className="relative text-center">
        <p className="text-5xl text-accent">✧</p>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-foreground">
          Sign not found
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
          That constellation isn&apos;t on our map. Choose a sign from the zodiac wheel
          instead.
        </p>
        <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/zodiac">
            <ArrowLeft className="size-4" />
            Browse all signs
          </Link>
        </Button>
      </div>
    </main>
  )
}
