"use client"

import { useMemo, useState } from "react"
import { Download, RefreshCw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const palettes = {
  violet: ["#6d28d9", "#8b5cf6", "#2563eb", "#0f766e", "#c026d3", "#334155"],
  sunset: ["#be123c", "#ea580c", "#ca8a04", "#7c2d12", "#9333ea", "#1e293b"],
  ocean: ["#0e7490", "#0369a1", "#2563eb", "#0f766e", "#4f46e5", "#164e63"],
}
type Palette = keyof typeof palettes

function getWords(input: string) {
  const counts = new Map<string, number>()
  const stop = new Set("the a an and or but to of in on for with is are was were be been it this that as at by from i you your we our they their".split(" "))
  const matches = input.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
  for (const word of matches) if (word.length > 2 && !stop.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1)
  return [...counts.entries()].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0])).slice(0,36)
}

export function WordCloudTool() {
  const [input, setInput] = useState("Creativity grows when ideas meet curiosity. Great ideas become meaningful through practice, learning, imagination, and sharing. Keep creating, keep learning, and make something useful.")
  const [palette, setPalette] = useState<Palette>("violet")
  const words = useMemo(() => getWords(input), [input])
  const max = words[0]?.[1] ?? 1
  function download() {
    if (!words.length) return
    const canvas = document.createElement("canvas")
    canvas.width = 1400; canvas.height = 1000
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const gradient = ctx.createLinearGradient(0,0,1400,1000)
    gradient.addColorStop(0,"#f8f7ff"); gradient.addColorStop(1,"#e8efff")
    ctx.fillStyle = gradient; ctx.fillRect(0,0,1400,1000)
    ctx.textAlign = "center"; ctx.textBaseline = "middle"
    const colors = palettes[palette]
    // Place the most frequent terms first in a centred, staggered layout.
    words.forEach(([word,count],i) => {
      const col = i % 5
      const row = Math.floor(i / 5)
      const x = 150 + col * 275 + (row % 2 ? 38 : 0)
      const y = 170 + row * 105
      const size = 26 + Math.round((count/max) * 64) + (i < 3 ? 14 : 0)
      ctx.save()
      ctx.translate(x,y)
      if (i % 7 === 4) ctx.rotate(-Math.PI/12)
      ctx.font = `700 ${Math.min(size,100)}px Arial`
      ctx.fillStyle = colors[i % colors.length]
      ctx.fillText(word,0,0,250)
      ctx.restore()
    })
    ctx.fillStyle = "#64748b"; ctx.font = "600 18px Arial"; ctx.textAlign = "left"
    ctx.fillText("YOUR WORD CLOUD  ·  CLEANTEXTLY.COM",70,945)
    const link = document.createElement("a")
    link.download = "my-word-cloud.png"; link.href = canvas.toDataURL("image/png"); link.click()
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <label htmlFor="word-cloud-input" className="text-sm font-semibold">Your text</label>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">Paste a paragraph, notes, an essay or a list of ideas. Repeated words become more prominent.</p>
        <Textarea id="word-cloud-input" value={input} onChange={event => setInput(event.target.value)} className="mt-4 min-h-64 resize-y text-sm leading-6" placeholder="Paste your text here…"/>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground"><span>{input.trim() ? input.trim().split(/\s+/).length : 0} words</span><button type="button" onClick={() => setInput("")} className="font-semibold text-primary hover:underline">Clear text</button></div>
        <fieldset className="mt-6"><legend className="text-sm font-semibold">Choose a colour mood</legend><div className="mt-3 flex gap-3">
          {(Object.keys(palettes) as Palette[]).map(name => <button key={name} type="button" aria-label={name} aria-pressed={palette===name} onClick={() => setPalette(name)} className={`flex h-11 flex-1 items-center justify-center gap-1 rounded-xl border-2 capitalize transition ${palette===name ? "border-primary bg-primary/5" : "border-border bg-muted/30"}`}>
            {palettes[name].slice(0,3).map(color => <span key={color} className="size-4 rounded-full" style={{backgroundColor:color}}/>)}<span className="sr-only">{name}</span>
          </button>)}
        </div></fieldset>
        <Button onClick={download} disabled={!words.length} className="mt-7 h-11 w-full rounded-xl"><Download className="mr-2 size-4"/>Download word cloud</Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">Your text is processed locally and never uploaded.</p>
      </section>
      <section className="overflow-hidden rounded-2xl border border-border bg-[#f8f7ff] shadow-sm">
        <div className="flex items-center justify-between border-b border-violet-100 px-5 py-4"><div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Sparkles className="size-4 text-violet-600"/>Your word cloud</div><span className="text-xs text-slate-500">{words.length} standout words</span></div>
        <div className="flex min-h-[390px] flex-wrap content-center items-center justify-center gap-x-4 gap-y-3 p-7 sm:min-h-[490px] sm:p-10">
          {words.length ? words.map(([word,count],i) => <span key={word} title={`${count} occurrence${count===1?"":"s"}`} className="font-bold leading-none tracking-tight transition-transform hover:scale-110" style={{fontSize:`clamp(${Math.min(13,15+i*.15)}px, ${Math.min(4.5,1.05+(count/max)*3.2)}vw, ${Math.min(64,22+(count/max)*42)}px)`,color:palettes[palette][i%palettes[palette].length]}}>{word}</span>) : <div className="text-center text-sm text-slate-500"><RefreshCw className="mx-auto mb-3 size-8 opacity-50"/>Add some text to build your word cloud.</div>}
        </div>
        <div className="border-t border-violet-100 px-5 py-3 text-center text-xs text-slate-500">Made with CleanTextly · A picture made from your words</div>
      </section>
    </div>
  )
}
