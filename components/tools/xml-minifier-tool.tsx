"use client"

import { useRef, useState, type ChangeEvent } from "react"

import { minifyXml, type XmlMinifyResult } from "@/lib/tools/xml-minifier"
import { analyzeText } from "@/lib/tools/word-counter"
import { countCharacters } from "@/lib/tools/text-metrics"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CopyButton } from "@/components/tools/copy-button"
import { DownloadButton } from "@/components/tools/download-button"
import { ToolStats } from "@/components/tools/tool-stats"
import { ValidationMessage } from "@/components/tools/validation-message"

export function XmlMinifierTool() {
  const [input, setInput] = useState("")
  const [result, setResult] = useState<XmlMinifyResult>({ output: "" })
  const [hasMinified, setHasMinified] = useState(false)

  // Set by onPaste (which fires before the browser inserts the pasted
  // text), then read and cleared by the onChange that immediately follows
  // it — onChange is the first point where `event.target.value` reflects
  // the textarea's full content with the paste merged in, so minifying
  // there (rather than trying to read clipboard data directly) naturally
  // handles a paste into the middle of existing text the same way the
  // browser does. Plain typing never sets this flag, so it never triggers
  // minification.
  const pastedRef = useRef(false)

  function handleMinify() {
    setResult(minifyXml(input))
    setHasMinified(true)
  }

  function handleInputChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value
    setInput(value)

    if (pastedRef.current) {
      pastedRef.current = false
      setResult(minifyXml(value))
      setHasMinified(true)
    }
  }

  function handleInputPaste() {
    pastedRef.current = true
  }

  function handleClear() {
    setInput("")
    setResult({ output: "" })
    setHasMinified(false)
  }

  const statItems = [
    { label: "Input Characters", value: countCharacters(input) },
    { label: "Output Characters", value: countCharacters(result.output) },
    { label: "Lines", value: analyzeText(result.output).lines },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="xml-minifier-input" className="text-sm font-medium text-foreground">
            XML Input
          </label>
          <Textarea
            id="xml-minifier-input"
            value={input}
            onChange={handleInputChange}
            onPaste={handleInputPaste}
            placeholder="Paste your XML here..."
            className="min-h-[320px] font-mono text-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="xml-minifier-output" className="text-sm font-medium text-foreground">
            Minified XML
          </label>
          <Textarea
            id="xml-minifier-output"
            value={result.output}
            readOnly
            placeholder="Minified XML will appear here..."
            className="min-h-[320px] font-mono text-sm"
          />
          <ValidationMessage
            status={hasMinified && result.error ? "invalid" : "idle"}
            message={result.error}
          />
        </div>
      </div>

      <ToolStats stats={statItems} />

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={handleMinify} disabled={!input}>
          Minify
        </Button>
        <CopyButton value={result.output} disabled={!result.output || !!result.error} />
        <DownloadButton
          value={result.output}
          filename="minified.xml"
          label="Download XML"
          disabled={!result.output || !!result.error}
        />
        <Button
          type="button"
          variant="ghost"
          onClick={handleClear}
          disabled={!input && !result.output}
        >
          Clear
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Your XML is minified locally in your browser and is not uploaded to a server.
      </p>
    </div>
  )
}
