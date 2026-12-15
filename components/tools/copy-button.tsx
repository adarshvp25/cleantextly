"use client"

import { useState } from "react"
import { sendGAEvent } from "@next/third-parties/google"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CopyButton({
  value,
  disabled,
}: {
  value: string
  disabled?: boolean
}) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard API unavailable or permission denied; nothing to recover.
      return
    }

    try {
      sendGAEvent("event", "tool_copy", {
        tool_path: window.location.pathname,
      })
    } catch {
      // Analytics must never prevent a successful copy from updating the UI.
    }

    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Button type="button" variant="outline" onClick={handleCopy} disabled={disabled}>
      {copied ? <Check /> : <Copy />}
      {copied ? "Copied!" : "Copy Output"}
    </Button>
  )
}
