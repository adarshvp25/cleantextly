import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check, Clock3, Code2, FileText, Hash, LockKeyhole, Sparkles, WandSparkles, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ToolGrid } from "@/components/tools/tool-grid"
import { SectionHeading } from "@/components/tools/content/section-heading"
import { FeatureList } from "@/components/tools/content/feature-list"
import { StepGuide } from "@/components/tools/content/step-guide"
import { FaqSection } from "@/components/tools/content/faq-section"
import { getFeaturedTools } from "@/lib/tools"
import { siteConfig, ogImage } from "@/lib/site"
import { benefits, howItWorks, useCases, homeFaqs } from "@/lib/home-content"

const title = "CleanTextly — Free Online Text Tools"
const description = "Clean, count, format and transform text with free browser-based tools. Fast, private and easy to use — no sign-up required."
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: siteConfig.name, type: "website", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
}

const trust = [
  { icon: LockKeyhole, title: "Private by design", text: "Your text stays in your browser." },
  { icon: Zap, title: "Instant results", text: "No waiting, uploads or setup." },
  { icon: Clock3, title: "Free to use", text: "No account or subscription needed." },
]

const discoveries = [
  { href: "/text-wrapped", eyebrow: "A little self-discovery", title: "Meet your Text Wrapped", text: "Explore your writing patterns and make a shareable snapshot.", action: "Discover your writing vibe", icon: Sparkles, className: "bg-[#eee9ff] text-[#4c1d95]", iconClass: "bg-white text-[#7c3aed]" },
  { href: "/tools/word-cloud-generator", eyebrow: "Turn words into art", title: "Make a word cloud", text: "Transform a block of text into a colourful graphic worth sharing.", action: "Create a word cloud", icon: WandSparkles, className: "bg-[#e5f3ff] text-[#123e72]", iconClass: "bg-white text-[#2563eb]" },
]

export default function Home() {
  return (
    <main className="flex flex-1 flex-col overflow-hidden">
      <section className="relative isolate">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.14),transparent_65%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:pt-28">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3.5 py-2 text-xs font-semibold text-primary shadow-sm">
              <Sparkles className="size-3.5" /> YOUR EVERYDAY TEXT TOOLKIT
            </div>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-[-0.055em] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Make text work <span className="bg-linear-to-r from-violet-600 via-purple-600 to-blue-500 bg-clip-text text-transparent">better.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
              Clean it. Count it. Format it. Create something interesting. Handy little tools for the words and data you work with every day.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button render={<Link href="/tools" />} nativeButton={false} size="lg" className="h-12 rounded-xl px-6 text-sm shadow-md shadow-primary/15">
                Explore all tools <ArrowUpRight className="ml-1 size-4" />
              </Button>
              <Button render={<Link href="/text-wrapped" />} nativeButton={false} variant="outline" size="lg" className="h-12 rounded-xl border-border bg-card px-6 text-sm">
                Try something fun <Sparkles className="ml-1 size-4 text-primary" />
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground lg:justify-start">
              {["No sign-up", "Browser-based", "Privacy-first"].map(item => <span key={item} className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-emerald-600" />{item}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[510px]">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] bg-linear-to-br from-violet-200/60 via-blue-100/40 to-emerald-100/60 blur-2xl" />
            <div className="relative rounded-[1.8rem] border border-white/80 bg-white/85 p-4 shadow-[0_28px_80px_rgba(57,42,105,0.14)] backdrop-blur sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700"><FileText className="size-4"/></span><span className="text-sm font-bold text-slate-900">Your text workspace</span></div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">READY TO GO</span>
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="mb-3 flex items-center justify-between"><span className="text-xs font-semibold text-slate-700">A little text cleanup</span><span className="text-[10px] text-slate-400">LIVE PREVIEW</span></div>
                <div className="space-y-2 font-mono text-xs leading-6 text-slate-500"><p>Clean text makes everything easier.</p><p className="rounded-md bg-violet-100/80 px-2 py-1 text-violet-900">Clean text makes everything easier.</p><p className="text-slate-400">Extra spaces removed ✓</p></div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[{icon:Hash,label:"Count",value:"Words + chars"},{icon:Code2,label:"Format",value:"JSON + HTML"},{icon:WandSparkles,label:"Create",value:"Shareable art"}].map(item => <div key={item.label} className="rounded-xl bg-slate-50 p-3"><item.icon className="size-4 text-violet-600"/><p className="mt-2 text-xs font-bold text-slate-800">{item.label}</p><p className="mt-1 text-[10px] text-slate-500">{item.value}</p></div>)}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-white"><Sparkles className="size-4 text-violet-300"/><p className="text-xs font-medium">Small tools. Surprisingly useful results.</p><ArrowRight className="ml-auto size-4 text-violet-300"/></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/70">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-7 sm:grid-cols-3 sm:px-6">
          {trust.map(item => <div key={item.title} className="flex items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><item.icon className="size-5"/></span><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{item.text}</p></div></div>)}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Explore & play</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Discover something fun.</h2><p className="mt-3 max-w-xl text-muted-foreground">Not every tool has to feel like work. Try an experiment, make something, and share it.</p></div>
          <Link href="/tools" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Browse every tool <ArrowUpRight className="size-4"/></Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {discoveries.map(item => <Link key={item.href} href={item.href} className={`group relative overflow-hidden rounded-[1.6rem] p-7 transition hover:-translate-y-1 hover:shadow-xl sm:p-9 ${item.className}`}>
            <div className={`flex size-12 items-center justify-center rounded-2xl shadow-sm ${item.iconClass}`}><item.icon className="size-6"/></div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] opacity-70">{item.eyebrow}</p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{item.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 opacity-80">{item.text}</p>
            <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold">{item.action}<ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1"/></span>
            <item.icon aria-hidden="true" className="absolute -bottom-8 -right-5 size-44 opacity-[0.07]"/>
          </Link>)}
        </div>
      </section>

      <section id="tools" className="border-y border-border/70 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading id="tools-heading" title="Your everyday essentials" description="Reliable, free tools to clean, count, convert and format text — all in one place." />
          <div className="mt-10"><ToolGrid tools={getFeaturedTools()} /></div>
          <div className="mt-9 flex justify-center"><Button render={<Link href="/tools"/>} nativeButton={false} variant="outline" size="lg" className="rounded-xl bg-card">Explore all {getFeaturedTools().length}+ featured tools <ArrowRight className="ml-2 size-4"/></Button></div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Made for everyday work</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Less busywork.<br/>More getting things done.</h2><p className="mt-4 max-w-lg leading-7 text-muted-foreground">From quick text fixes to structured data formatting, CleanTextly keeps useful utilities close at hand without adding friction to your workflow.</p><div className="mt-8"><FeatureList features={benefits}/></div></div>
        <div className="rounded-[1.6rem] border border-border bg-card p-6 shadow-sm sm:p-8"><SectionHeading id="how-it-works-heading" title="Simple by design" description="Three steps. No account. No complicated setup."/><div className="mt-7"><StepGuide steps={howItWorks}/></div><div className="mt-8 rounded-xl bg-secondary/70 p-4 text-sm text-secondary-foreground"><span className="font-semibold">Your privacy matters.</span> Supported tools process your content locally in your browser.</div></div>
      </section>

      <section className="border-t border-border/70 bg-card/60 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-4 sm:px-6"><SectionHeading id="use-cases-heading" title="One toolkit. Many ways to use it." description="Useful for the little text tasks that show up throughout your day."/><div className="mt-10"><FeatureList features={useCases}/></div></div></section>
      <section className="border-t border-border/70 py-20 sm:py-24"><div className="mx-auto max-w-3xl px-4 sm:px-6"><SectionHeading id="faq-heading" title="Frequently asked questions" description="A few things people often want to know before getting started."/><div className="mt-9"><FaqSection faqs={homeFaqs}/></div></div></section>
      <section className="px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl overflow-hidden rounded-[1.8rem] bg-slate-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16"><div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/10 text-violet-300"><Sparkles className="size-6"/></div><h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Ready to make text work better?</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">Find the right tool, get your result, and get back to what matters.</p><Button render={<Link href="/tools"/>} nativeButton={false} size="lg" className="mt-7 rounded-xl bg-white text-slate-950 hover:bg-violet-100">Find your tool <ArrowUpRight className="ml-2 size-4"/></Button></div></section>
    </main>
  )
}
