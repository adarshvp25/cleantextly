"use client"

import { useMemo, useState } from "react"

import { analyzeText } from "@/lib/tools/word-counter"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CopyButton } from "@/components/tools/copy-button"
import { ToolStats } from "@/components/tools/tool-stats"

function formatDuration(totalSeconds: number): string {
  if (totalSeconds === 0) return "0 sec"
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes === 0) return `${seconds} sec`
  if (seconds === 0) return `${minutes} min`
  return `${minutes} min ${seconds} sec`
}

export function WordCounterTool() {
  const [input, setInput] = useState("")
  const [wordLimitInput, setWordLimitInput] = useState("")

  const stats = useMemo(() => analyzeText(input), [input])
  const wordLimit = wordLimitInput.trim() === "" ? null : Number(wordLimitInput)
  const hasWordLimit = wordLimit !== null && Number.isSafeInteger(wordLimit) && wordLimit > 0
  const remainingWords = hasWordLimit ? Math.max(wordLimit - stats.words, 0) : null
  const wordsOverLimit = hasWordLimit ? Math.max(stats.words - wordLimit, 0) : null
  const limitProgress = hasWordLimit
    ? Math.min((stats.words / wordLimit) * 100, 100)
    : 0
  const speakingTime = formatDuration(Math.ceil((stats.words / 130) * 60))

  function handleClear() {
    setInput("")
    setWordLimitInput("")
  }

  const statItems = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.characters },
    { label: "Characters (No Spaces)", value: stats.charactersNoSpaces },
    { label: "Lines", value: stats.lines },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Sentences", value: stats.sentences },
    { label: "Reading Time", value: `${stats.readingTimeMinutes} min` },
    { label: "Speaking Time", value: speakingTime },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="word-counter-input" className="text-sm font-medium text-foreground">
          Enter or paste your text
        </label>
        <Textarea
          id="word-counter-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Paste or type your text here..."
          className="min-h-[320px] font-mono text-sm"
        />
      </div>

      <section className="rounded-lg border border-border bg-card p-4" aria-labelledby="word-limit-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 id="word-limit-heading" className="text-sm font-semibold text-foreground">
              Custom word limit
            </h2>
            <p className="text-xs text-muted-foreground">
              Set a target for an essay, assignment, article, or other writing task.
            </p>
          </div>
          <div className="flex flex-col gap-1 sm:w-48">
            <label htmlFor="word-limit-input" className="text-xs font-medium text-foreground">
              Target words
            </label>
            <input
              id="word-limit-input"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={wordLimitInput}
              onChange={(event) => setWordLimitInput(event.target.value)}
              placeholder="e.g. 1000"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {hasWordLimit && (
          <div className="mt-4 flex flex-col gap-2" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium text-foreground">
                {stats.words.toLocaleString()} of {wordLimit.toLocaleString()} words
              </span>
              {wordsOverLimit !== null && wordsOverLimit > 0 ? (
                <span className="font-medium text-destructive">
                  {wordsOverLimit.toLocaleString()} words over the limit
                </span>
              ) : (
                <span className="text-muted-foreground">
                  {remainingWords?.toLocaleString()} words remaining
                </span>
              )}
            </div>
            <progress
              className="h-2 w-full overflow-hidden rounded-full accent-primary"
              value={limitProgress}
              max="100"
              aria-label="Word limit progress"
            />
            <p className="text-xs text-muted-foreground">
              {wordsOverLimit !== null && wordsOverLimit > 0
                ? "Shorten your text to meet the target."
                : stats.words === wordLimit
                  ? "You have reached your word limit."
                  : "Your count updates as you edit the text."}
            </p>
          </div>
        )}
      </section>

      <ToolStats stats={statItems} />

      <div className="flex flex-wrap gap-3">
        <CopyButton value={input} disabled={!input} />
        <Button type="button" variant="ghost" onClick={handleClear} disabled={!input && !wordLimitInput}>
          Clear
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Reading time is estimated at 200 words per minute. Speaking time is estimated at 130 words per minute.
        Both are approximate and vary with reading or speaking pace. All counting happens locally in your browser.
      </p>
    </div>
  )
}
