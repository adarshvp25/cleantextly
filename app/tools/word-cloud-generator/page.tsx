import type { Metadata } from "next"
import { Sparkles } from "lucide-react"
import { WordCloudTool } from "@/components/tools/word-cloud-tool"
import { siteConfig, ogImage } from "@/lib/site"

const title = "Word Cloud Generator — Free Online Word Cloud Maker"
const description = "Turn text into a colourful word cloud. See frequently used words stand out, choose a colour palette and download your design as a PNG. Free and private."
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/tools/word-cloud-generator" },
  openGraph: { title, description, url: "/tools/word-cloud-generator", siteName: siteConfig.name, type: "website", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
}
export default function WordCloudPage() {
  return <main className="flex flex-1 flex-col">
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary"><Sparkles className="size-3.5"/> MAKE SOMETHING SHAREABLE</span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">Word Cloud Generator</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">Turn your words into a colourful visual. The words you use most rise to the top — ready to download and share.</p>
      </div>
      <WordCloudTool/>
      <div className="mx-auto mt-14 max-w-3xl space-y-5 text-sm leading-7 text-muted-foreground">
        <h2 className="text-xl font-bold tracking-tight text-foreground">How does a word cloud work?</h2>
        <p>A word cloud highlights the words that appear most often in a piece of text. More frequent words receive greater visual emphasis, making it easier to spot recurring themes and vocabulary at a glance.</p>
        <h2 className="text-xl font-bold tracking-tight text-foreground">How to create your word cloud</h2>
        <ol className="list-decimal space-y-2 pl-5"><li>Paste your text into the editor.</li><li>Choose a colour palette to set the mood.</li><li>Review the words that stand out in the preview.</li><li>Download your word cloud as a PNG image.</li></ol>
        <h2 className="text-xl font-bold tracking-tight text-foreground">Private by design</h2>
        <p>Word counting and image generation happen in your browser. Your text is not sent to CleanTextly servers.</p>
      </div>
    </section>
  </main>
}
