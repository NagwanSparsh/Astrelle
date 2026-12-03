"use client"

import { useState } from "react"
import Link from "next/link"
import { Moon, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const links = [
  { label: "Horoscopes", href: "/horoscope" },
  { label: "Zodiac Signs", href: "/zodiac" },
  { label: "Birth Chart", href: "/birth-chart" },
  { label: "Compatibility", href: "/compatibility" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Moon className="size-6 text-accent" aria-hidden />
          <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">
            Astrelle
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="text-foreground hover:bg-secondary">
            Sign in
          </Button>
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/birth-chart">Get your reading</Link>
          </Button>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border/60 bg-background/95 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Button variant="ghost" className="justify-start text-foreground hover:bg-secondary">
              Sign in
            </Button>
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/birth-chart" onClick={() => setOpen(false)}>
                Get your reading
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
