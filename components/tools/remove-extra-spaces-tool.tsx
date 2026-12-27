"use client"

import { useMemo, useState } from "react"

import {
  removeExtraSpaces,
  type RemoveExtraSpacesMode,
} from "@/lib/tools/remove-extra-spaces"
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CopyButton } from "@/components/tools/copy-button"
import { PasteButton } from "@/components/tools/paste-button"
import { DownloadButton } from "@/components/tools/download-button"
import { ToolStats } from "@/components/tools/tool-stats"

const MODE_OPTIONS: { value: RemoveExtraSpacesMode; label: string }[] = [
  { value: "collapse", label: "Collapse Extra Spaces" },
  { value: "trim", label: "Trim Leading & Trailing Spaces" },
  { value: "remove-spaces", label: "Remove All Spaces" },
  { value: "remove-whitespace", label: "Remove All Whitespace" },
]

export function RemoveExtraSpacesTool() {
  const [input, setInput] = useState("")
  const [mode, setMode] = useState<RemoveExtraSpacesMode>("collapse")

  const result = useMemo(() => removeExtraSpaces(input, mode), [input, mode])

  function handleClear() {
    setInput("")
  }

  const statItems = [
    { label: "Input Characters", value: result.inputCharacters },
    { label: "Output Characters", value: result.outputCharacters },
    { label: "Characters Removed", value: result.charactersRemoved },
    { label: "Input Words", value: result.inputWords },
    { label: "Output Words", value: result.outputWords },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:max-w-sm">
        <label htmlFor="remove-spaces-mode" className="text-sm font-medium text-foreground">
          Cleanup Mode
        </label>
        <Select
          id="remove-spaces-mode"
          value={mode}
          onChange={(event) => setMode(event.target.value as RemoveExtraSpacesMode)}
        >
          {MODE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <p className="text-sm text-muted-foreground">
          {mode === "collapse" &&
            "Collapse repeated spaces and tabs to one space while preserving line breaks."}
          {mode === "trim" &&
            "Remove spaces and tabs at the start and end of each line while preserving internal spacing and the original line breaks."}\n          {mode === "remove-spaces" &&
            "Remove every ordinary space and tab while keeping line breaks."}
          {mode === "remove-whitespace" &&
            "Remove spaces, tabs, and line breaks to join all text together."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="remove-extra-spaces-input" className="text-sm font-medium text-foreground">
            Input
          </label>
          <Textarea
            id="remove-extra-spaces-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Paste your text here..."
            className="min-h-[320px] font-mono text-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="remove-extra-spaces-output" className="text-sm font-medium text-foreground">
            Output
          </label>
          <Textarea
            id="remove-extra-spaces-output"
            value={result.output}
            readOnly
            placeholder="Cleaned text will appear here..."
            className="min-h-[320px] font-mono text-sm"
          />
        </div>
      </div>

      <ToolStats stats={statItems} />

      <div className="flex flex-wrap gap-3">
        <CopyButton value={result.output} disabled={!result.output} />
        <PasteButton onPaste={setInput} />
        <DownloadButton
          value={result.output}
          filename="remove-extra-spaces.txt"
          disabled={!result.output}
        />
        <Button type="button" variant="ghost" onClick={handleClear} disabled={!input}>
          Clear
        </Button>
      </div>
    </div>
  )
}
