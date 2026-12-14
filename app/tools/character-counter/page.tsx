import type { Metadata } from "next"

import { CharacterCounterTool } from "@/components/tools/character-counter-tool"
import { ToolContentSections } from "@/components/tools/content/tool-content-sections"
import { ToolStructuredData } from "@/components/tools/content/tool-structured-data"
import { toolContent } from "@/lib/tools/content"
import { siteConfig, ogImage } from "@/lib/site"

const title = "Character Counter Online – Count Characters With or Without Spaces"
const description =
  "Count visible characters online instantly, with or without spaces. Also count words, letters, numbers and more. Free, fast and private in your browser."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/tools/character-counter",
  },
  openGraph: {
    title,
    description,
    url: "/tools/character-counter",
    siteName: siteConfig.name,
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
}

export default function CharacterCounterPage() {
  const content = toolContent["/tools/character-counter"]

  return (
    <main className="flex flex-1 flex-col bg-background">
      <ToolStructuredData
        name="Character Counter"
        description={description}
        path="/tools/character-counter"
      />

      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Character Counter
          </h1>
          <p className="mt-3 text-muted-foreground">
            Count characters online instantly, with or without spaces, along
            with words, letters, numbers, sentences, and lines.
          </p>
        </div>

        <div className="mt-10">
          <CharacterCounterTool />
        </div>

        {content && (
          <div className="mt-16 border-t border-border pt-16">
            <ToolContentSections content={content} />
          </div>
        )}
      </section>
    </main>
  )
}
