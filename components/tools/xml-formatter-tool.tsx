"use client"

import { useRef, useState, type ChangeEvent } from "react"

import {
  formatXml,
  INDENT_OPTIONS,
  type XmlFormatResult,
  type IndentOption,
} from "@/lib/tools/xml-formatter"
import { analyzeText } from "@/lib/tools/word-counter"
import { countCharacters } from "@/lib/tools/text-metrics"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { CopyButton } from "@/components/tools/copy-button"
import { DownloadButton } from "@/components/tools/download-button"
import { ToolStats } from "@/components/tools/tool-stats"
import { ValidationMessage } from "@/components/tools/validation-message"

type ValidationState = {
  status: "idle" | "valid" | "invalid"
  message?: string
}

export function XmlFormatterTool() {
  const [input, setInput] = useState("")
  const [indent, setIndent] = useState<IndentOption>("2")
  const [result, setResult] = useState<XmlFormatResult>({ output: "" })
  const [validation, setValidation] = useState<ValidationState>({ status: "idle" })
  const [fileName, setFileName] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Set by onPaste (which fires before the browser inserts the pasted
  // text), then read and cleared by the onChange that immediately
  // follows it. Plain typing never sets this flag.
  const pastedRef = useRef(false)

  function applyFormat(value: string) {
    const formatted = formatXml(value, indent)
    setResult(formatted)
    setValidation(
      formatted.error
        ? { status: "invalid", message: formatted.error }
        : { status: "valid" }
    )
  }

  function handleFormat() {
    applyFormat(input)
  }

  function handleValidate() {
    const checked = formatXml(input, indent)
    setValidation(
      checked.error
        ? { status: "invalid", message: checked.error }
        : { status: "valid" }
    )
  }

  function handleInputChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value
    setInput(value)
    setFileName("")
    setResult({ output: "" })
    setValidation({ status: "idle" })

    if (pastedRef.current) {
      pastedRef.current = false
      applyFormat(value)
    }
  }

  function handleInputPaste() {
    pastedRef.current = true
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const value = await file.text()
      setInput(value)
      setFileName(file.name)
      applyFormat(value)
    } catch {
      setInput("")
      setFileName("")
      setResult({ output: "" })
      setValidation({
        status: "invalid",
        message: "This file couldn't be read. Try opening it as a text-based XML file.",
      })
    } finally {
      // Allow the same file to be selected again after an error or edit.
      event.target.value = ""
    }
  }

  function handleClear() {
    setInput("")
    setResult({ output: "" })
    setFileName("")
    setValidation({ status: "idle" })
    pastedRef.current = false
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const statItems = [
    { label: "Input Characters", value: countCharacters(input) },
    { label: "Output Characters", value: countCharacters(result.output) },
    { label: "Lines", value: analyzeText(result.output).lines },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:max-w-xs">
        <label htmlFor="xml-formatter-indent" className="text-sm font-medium text-foreground">
          Indentation
        </label>
        <Select
          id="xml-formatter-indent"
          value={indent}
          onChange={(event) => setIndent(event.target.value as IndentOption)}
        >
          {INDENT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="xml-formatter-input" className="text-sm font-medium text-foreground">
            XML Input
          </label>
          <Textarea
            id="xml-formatter-input"
            value={input}
            onChange={handleInputChange}
            onPaste={handleInputPaste}
            placeholder="Paste your XML here..."
            className="min-h-[320px] font-mono text-sm"
          />
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xml,.xsl,.xslt,.svg,.xhtml,.wsdl,.xsd,.rss,.atom,.plist,.kml,.gpx,.csproj,application/xml,text/xml,image/svg+xml"
              onChange={handleFileChange}
              className="sr-only"
              tabIndex={-1}
              aria-label="Choose an XML file"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload XML File
            </Button>
            {fileName ? (
              <span className="text-xs text-muted-foreground" title={fileName}>
                Loaded: {fileName}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">
                Paste XML or upload a text-based XML file.
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="xml-formatter-output" className="text-sm font-medium text-foreground">
            Formatted XML
          </label>
          <Textarea
            id="xml-formatter-output"
            value={result.output}
            readOnly
            placeholder="Formatted XML will appear here..."
            className="min-h-[320px] font-mono text-sm"
          />
          <ValidationMessage
            status={validation.status}
            message={validation.message}
            validMessage="No structural XML errors detected."
          />
        </div>
      </div>

      <ToolStats stats={statItems} />

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={handleFormat} disabled={!input}>
          Format XML
        </Button>
        <Button type="button" variant="outline" onClick={handleValidate} disabled={!input}>
          Check XML
        </Button>
        <CopyButton value={result.output} disabled={!result.output || !!result.error} />
        <DownloadButton
          value={result.output}
          filename="formatted.xml"
          label="Download XML"
          disabled={!result.output || !!result.error}
        />
        <Button
          type="button"
          variant="ghost"
          onClick={handleClear}
          disabled={!input && !result.output && !fileName}
        >
          Clear
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        XML is read and processed locally in your browser. Uploaded files are not sent to a server.
        The check catches common structural markup errors; it does not validate against an XSD or DTD schema.
      </p>
    </div>
  )
}
