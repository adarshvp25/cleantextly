"use client"
import { useMemo, useState } from "react"
import { Download, Sparkles, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const STOP_WORDS = new Set("a an and are as at be been but by can for from had has have i if in into is it its of on or our that the their them then there these they this to was we were what when where which who will with you your".split(" "))
function analyze(input: string) {
  const words = input.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? []
  const sentences = input.split(/[.!?]+(?:\s|$)/).map(s => s.trim()).filter(Boolean)
  const paragraphs = input.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)
  const frequencies = new Map<string, number>()
  for (const word of words) { const key = word.toLocaleLowerCase(); if (key.length > 2 && !STOP_WORDS.has(key)) frequencies.set(key, (frequencies.get(key) ?? 0) + 1) }
  const topWords = [...frequencies.entries()].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0])).slice(0,5)
  const longestWord = [...words].sort((a,b) => b.length-a.length)[0] ?? "—"
  const averageSentence = sentences.length ? Math.round(words.length/sentences.length) : 0
  const vocabulary = words.length ? Math.round(new Set(words.map(w=>w.toLocaleLowerCase())).size/words.length*100) : 0
  const readingMinutes = words.length ? Math.max(1,Math.ceil(words.length/238)) : 0
  // Score each writing vibe independently so one simple threshold cannot
  // dominate every result. Require enough text before assigning a strong label.
  const scores = {
    "The Explorer": 1,
    "The Straight Shooter": words.length >= 20 && averageSentence <= 12 ? 2 + (averageSentence <= 8 ? 1 : 0) : 0,
    "The Deep Thinker": words.length >= 20 && averageSentence >= 20 ? 2 + (averageSentence >= 26 ? 1 : 0) : 0,
    "The Story Builder": words.length >= 60 && paragraphs.length >= 3 ? 2 + (paragraphs.length >= 6 ? 1 : 0) : 0,
    "The Word Wanderer": words.length >= 30 && vocabulary >= 65 ? 2 + (vocabulary >= 75 ? 1 : 0) : 0,
  }
  const notes = {
    "The Explorer": "Your writing explores a mix of ideas and patterns. Keep experimenting with your voice.",
    "The Straight Shooter": "You tend to get to the point with short, direct sentences.",
    "The Deep Thinker": "Your sentences give ideas room to develop and connect.",
    "The Story Builder": "You organize thoughts into distinct sections and build a longer flow.",
    "The Word Wanderer": "You use a varied vocabulary across this sample.",
  }
  const style = Object.entries(scores).sort((a,b) => b[1]-a[1])[0][0]
  const note = notes[style as keyof typeof notes]
  return {words:words.length,characters:input.length,sentences:sentences.length,paragraphs:paragraphs.length,longestWord,averageSentence,vocabulary,readingMinutes,topWords,style,note}
}
export function TextWrappedTool(){
 const [input,setInput]=useState(""); const stats=useMemo(()=>analyze(input),[input]); const hasText=input.trim().length>0
 function downloadCard(){
  if(!hasText)return
  const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=1500
  const ctx=canvas.getContext("2d");if(!ctx)return
  const roundRect=(x:number,y:number,w:number,h:number,r:number)=>{
   ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.closePath()
  }
  const drawWrapped=(value:string,x:number,y:number,maxWidth:number,lineHeight:number,maxLines:number)=>{
   const words=value.split(/\\s+/);let line="";let lines=0
   for(const word of words){
    const next=line?line+" "+word:word
    if(ctx.measureText(next).width>maxWidth&&line){
     if(lines<maxLines){ctx.fillText(line,x,y+lines*lineHeight);lines++}
     line=word
    }else line=next
   }
   if(line&&lines<maxLines)ctx.fillText(line,x,y+lines*lineHeight)
  }
  const bg=ctx.createLinearGradient(0,0,1200,1500)
  bg.addColorStop(0,"#10152f");bg.addColorStop(.55,"#20245a");bg.addColorStop(1,"#382b78")
  ctx.fillStyle=bg;ctx.fillRect(0,0,1200,1500)
  // Soft ambient highlights and a restrained editorial frame.
  const glow=ctx.createRadialGradient(1010,180,20,1010,180,620)
  glow.addColorStop(0,"rgba(167,139,250,.24)");glow.addColorStop(1,"rgba(167,139,250,0)")
  ctx.fillStyle=glow;ctx.fillRect(0,0,1200,900)
  ctx.strokeStyle="rgba(221,214,254,.18)";ctx.lineWidth=2
  roundRect(38,38,1124,1424,34);ctx.stroke()
  ctx.textAlign="left";ctx.textBaseline="alphabetic"
  ctx.fillStyle="#c4b5fd";ctx.font="700 25px Arial"
  ctx.fillText("CLEANTEXTLY",86,112)
  ctx.fillStyle="rgba(221,214,254,.55)";ctx.font="600 20px Arial"
  ctx.fillText("TEXT WRAPPED  /  YOUR WRITING SNAPSHOT",86,151)
  ctx.fillStyle="#fff";ctx.font="700 88px Arial"
  ctx.fillText("Your words.",86,300);ctx.fillText("Your story.",86,398)
  ctx.fillStyle="#a5b4fc";ctx.font="700 24px Arial"
  ctx.fillText("YOUR WRITING VIBE",88,515)
  ctx.fillStyle="#fff";ctx.font="700 62px Arial"
  ctx.fillText(stats.style,86,594)
  ctx.fillStyle="#dbe2ff";ctx.font="400 27px Arial"
  drawWrapped(stats.note,88,650,1000,39,2)
  // Accent rule separates the interpretation from the measurable snapshot.
  const rule=ctx.createLinearGradient(88,0,1112,0)
  rule.addColorStop(0,"#a78bfa");rule.addColorStop(1,"rgba(167,139,250,0)")
  ctx.fillStyle=rule;ctx.fillRect(88,770,1024,3)
  const items=[["01","WORDS",String(stats.words)],["02","CHARACTERS",String(stats.characters)],["03","SENTENCES",String(stats.sentences)],["04","READING TIME",stats.readingMinutes+" min"]]
  items.forEach((item,i)=>{
   const x=88+(i%2)*530,y=824+Math.floor(i/2)*205
   ctx.fillStyle="rgba(255,255,255,.085)";roundRect(x,y,484,164,20);ctx.fill()
   ctx.strokeStyle="rgba(196,181,253,.18)";ctx.lineWidth=1.5;ctx.stroke()
   ctx.fillStyle="#a5b4fc";ctx.font="700 18px Arial";ctx.fillText(item[0],x+26,y+39)
   ctx.fillStyle="#c4b5fd";ctx.font="700 19px Arial";ctx.fillText(item[1],x+72,y+39)
   ctx.fillStyle="#fff";ctx.font="700 54px Arial";ctx.fillText(item[2],x+26,y+112)
  })
  ctx.fillStyle="rgba(221,226,255,.72)";ctx.font="400 21px Arial"
  ctx.fillText("A little snapshot of how you write.",88,1324)
  ctx.fillStyle="#c4b5fd";ctx.font="700 21px Arial"
  ctx.fillText("MADE PRIVATELY IN YOUR BROWSER",88,1380)
  ctx.fillStyle="rgba(221,226,255,.65)";ctx.font="400 19px Arial"
  ctx.fillText("CLEANTEXTLY.COM",88,1418)
  const a=document.createElement("a");a.download="my-text-wrapped.png";a.href=canvas.toDataURL("image/png");a.click()
 }
 return <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
  <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
   <div className="flex flex-col gap-4">
    <label htmlFor="text-wrapped-input" className="text-sm font-semibold">Paste a piece of your writing</label>
    <Textarea id="text-wrapped-input" value={input} onChange={e=>setInput(e.target.value)} placeholder="Paste a paragraph, essay, story, journal entry, or any text…" className="min-h-[320px] resize-y font-mono text-sm"/>
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-muted-foreground">Your text stays in this browser. Nothing is uploaded.</p><Button type="button" variant="ghost" size="sm" onClick={()=>setInput("")} disabled={!hasText}><RotateCcw className="mr-2 size-4"/>Clear</Button></div>
    <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground"><strong className="text-foreground">A playful snapshot, not a personality test.</strong> Writing-style labels are lighthearted interpretations of this sample, not psychological assessments.</div>
   </div>
   <div className="rounded-2xl border border-border bg-gradient-to-br from-slate-950 to-indigo-950 p-6 text-white shadow-sm sm:p-8">
    <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-violet-200"><Sparkles className="size-4"/>YOUR TEXT WRAPPED</div>
    {hasText?<><p className="mt-10 text-sm text-indigo-200">YOUR WRITING VIBE</p><h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{stats.style}</h2><p className="mt-4 max-w-md text-sm leading-6 text-indigo-100">{stats.note}</p>
     <div className="mt-8 grid grid-cols-2 gap-3">{[["Words",stats.words],["Characters",stats.characters],["Sentences",stats.sentences],["Reading time",stats.readingMinutes+" min"]].map(([label,value])=><div key={label} className="rounded-xl bg-white/10 p-4"><p className="text-xs text-indigo-200">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}</div>
     <Button type="button" onClick={downloadCard} className="mt-8 w-full bg-white text-slate-950 hover:bg-indigo-100"><Download className="mr-2 size-4"/>Download share card</Button></>:<div className="flex min-h-[360px] flex-col items-center justify-center text-center"><Sparkles className="size-12 text-violet-300"/><h2 className="mt-5 text-2xl font-bold">Your words have a story.</h2><p className="mt-2 max-w-xs text-sm text-indigo-200">Paste your text to reveal its stats, patterns, and playful writing vibe.</p></div>}
   </div>
  </div>
  {hasText&&<section className="grid gap-6 md:grid-cols-2"><div className="rounded-xl border border-border p-6"><h3 className="font-semibold">A few more discoveries</h3><dl className="mt-4 grid grid-cols-2 gap-4 text-sm">{[["Paragraphs",stats.paragraphs],["Avg. words / sentence",stats.averageSentence],["Vocabulary variety",stats.vocabulary+"%"],["Longest word",stats.longestWord]].map(([label,value])=><div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="mt-1 break-words text-lg font-semibold">{value}</dd></div>)}</dl></div><div className="rounded-xl border border-border p-6"><h3 className="font-semibold">Words that stand out</h3>{stats.topWords.length?<ol className="mt-4 space-y-3">{stats.topWords.map(([word,count])=><li key={word} className="flex items-center justify-between text-sm"><span className="font-medium">{word}</span><span className="text-muted-foreground">{count}×</span></li>)}</ol>:<p className="mt-4 text-sm text-muted-foreground">Add a little more text to discover recurring words.</p>}</div></section>}
 </div>
}
