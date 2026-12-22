import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Tool } from "@/lib/tools"
import { cn } from "@/lib/utils"

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon
  const cardClassName = cn(
    "group relative flex h-full min-h-56 flex-col gap-4 overflow-hidden rounded-2xl border border-border/80 bg-card p-6 text-left shadow-[0_2px_12px_rgba(25,20,50,0.035)] transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_38px_rgba(60,40,110,0.10)]",
    !tool.comingSoon && "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
  )
  const content = (
    <>
      {tool.comingSoon && <span className="absolute right-4 top-4 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground">Coming soon</span>}
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition duration-200 group-hover:rotate-[-5deg] group-hover:scale-105">
          <Icon aria-hidden="true" className="size-6" />
        </span>
        {!tool.comingSoon && <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />}
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold tracking-tight text-card-foreground">{tool.name}</h3>
        <p className="text-sm leading-6 text-muted-foreground">{tool.description}</p>
      </div>
      <span className="mt-auto text-xs font-semibold text-primary">{tool.comingSoon ? "Coming soon" : "Open tool"}</span>
    </>
  )
  if (tool.comingSoon) return <div className={cardClassName}>{content}</div>
  return <Link href={tool.href} className={cardClassName}>{content}</Link>
}