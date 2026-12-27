"use client"

import { useMemo, useState } from "react"

import { analyzeCharacters } from "@/lib/tools/character-counter"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CopyButton } from "@/components/tools/copy-button"
import { PasteButton } from "@/components/tools/paste-button"
import { DownloadButton } from "@/components/tools/download-button"
import { ToolStats } from "@/components/tools/tool-stats"

export function CharacterCounterTool() {
  const [input, setInput] = useState("")
  const [characterLimitInput, setCharacterLimitInput] = useState("")

  const stats = useMemo(() => analyzeCharacters(input), [input])
  const characterLimit = characterLimitInput.trim() === "" ? null : Number(characterLimitInput)
  const hasCharacterLimit = characterLimit !== null && Number.isSafeInteger(characterLimit) && characterLimit > 0
  const remainingCharacters = hasCharacterLimit ? Math.max(characterLimit - stats.charactersWithSpaces, 0) : null
  const charactersOverLimit = hasCharacterLimit ? Math.max(stats.charactersWithSpaces - characterLimit, 0) : null
  const limitProgress = hasCharacterLimit ? Math.min((stats.charactersWithSpaces / characterLimit) * 100, 100) : 0

  function handleClear() {
    setInput("")
    setCharacterLimitInput("")
  }

  const statItems = [
    { label: "Characters (With Spaces)", value: stats.charactersWithSpaces },
    { label: "Characters (No Spaces)", value: stats.charactersWithoutSpaces },
    { label: "Letters", value: stats.letters },
    { label: "Numbers", value: stats.numbers },
    { label: "Whitespace", value: stats.whitespace },
    { label: "Words", value: stats.words },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Lines", value: stats.lines },
    { label: "Reading Time", value: `${stats.readingTimeMinutes} min` },
    { label: "Speaking Time", value: `${stats.speakingTimeMinutes} min` },
    { label: "Estimated Pages", value: stats.pages },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="character-counter-input" className="text-sm font-medium text-foreground">
          Input
        </label>
        <Textarea
          id="character-counter-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Paste or type your text here..."
          className="min-h-[320px] font-mono text-sm"
        />
      </div>

      <section className="rounded-lg border border-border bg-card p-4" aria-labelledby="character-limit-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 id="character-limit-heading" className="text-sm font-semibold text-foreground">Custom character limit</h2>
            <p className="text-xs text-muted-foreground">Set a maximum for a social post, bio, title, meta description, or form field. The limit uses Characters (With Spaces).</p>
          </div>
          <div className="flex flex-col gap-1 sm:w-48">
            <label htmlFor="character-limit-input" className="text-xs font-medium text-foreground">Maximum characters</label>
            <input id="character-limit-input" type="number" min="1" step="1" inputMode="numeric" value={characterLimitInput} onChange={(event) => setCharacterLimitInput(event.target.value)} placeholder="e.g. 280" className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
        </div>
        {hasCharacterLimit && (
          <div className="mt-4 flex flex-col gap-2" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium text-foreground">{stats.charactersWithSpaces.toLocaleString()} of {characterLimit.toLocaleString()} characters</span>
              {charactersOverLimit !== null && charactersOverLimit > 0 ? <span className="font-medium text-destructive">{charactersOverLimit.toLocaleString()} characters over the limit</span> : <span className="text-muted-foreground">{remainingCharacters?.toLocaleString()} characters remaining</span>}
            </div>
            <progress className="h-2 w-full overflow-hidden rounded-full accent-primary" value={limitProgress} max="100" aria-label="Character limit progress" />
            <p className="text-xs text-muted-foreground">{charactersOverLimit !== null && charactersOverLimit > 0 ? "Shorten your text to meet the character limit." : stats.charactersWithSpaces === characterLimit ? "You have reached your character limit." : "The count updates as you edit your text."}</p>
          </div>
        )}
      </section>

      <ToolStats stats={statItems} />

      <div className="flex flex-wrap gap-3">
        <CopyButton value={input} disabled={!input} />
        <PasteButton onPaste={setInput} />
        <DownloadButton value={input} filename="character-counter.txt" disabled={!input} />
        <Button type="button" variant="ghost" onClick={handleClear} disabled={!input && !characterLimitInput}>
          Clear
        </Button>
      </div>
    </div>
  )
}
