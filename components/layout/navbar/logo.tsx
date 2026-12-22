import Link from "next/link"
import { Sparkles } from "lucide-react"

export function Logo() {
  return (
    <Link href="/" aria-label="CleanTextly home" className="group flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-rotate-6">
        <Sparkles aria-hidden="true" className="size-5" />
      </span>
      <span className="text-[1.35rem] font-extrabold tracking-[-0.055em] text-foreground">
        Clean<span className="text-primary">Textly</span>
      </span>
    </Link>
  )
}