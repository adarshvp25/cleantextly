import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/site"
import { Logo } from "@/components/layout/navbar/logo"
import { NavLink } from "@/components/layout/navbar/nav-link"
import { MobileNav } from "@/components/layout/navbar/mobile-nav"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => <NavLink key={link.href} link={link} />)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/tools" className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:inline-flex">
            Explore tools <ArrowUpRight className="size-4" />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}