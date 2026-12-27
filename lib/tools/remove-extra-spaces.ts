import { analyzeText } from "@/lib/tools/word-counter"
import { countCharacters } from "@/lib/tools/text-metrics"

export type RemoveExtraSpacesMode = "collapse" | "trim" | "remove-spaces" | "remove-whitespace"

export type RemoveExtraSpacesResult = {
  output: string
  inputCharacters: number
  outputCharacters: number
  inputWords: number
  outputWords: number
  charactersRemoved: number
}

// The default mode preserves line breaks and collapses repeated ASCII
// spaces/tabs. Trim removes only line-edge spaces/tabs. The remaining modes
// deliberately remove horizontal whitespace or all JavaScript whitespace.
export function removeExtraSpaces(
  input: string,
  mode: RemoveExtraSpacesMode = "collapse",
): RemoveExtraSpacesResult {
  let output: string

  switch (mode) {
    case "trim":
      output = input
        .split(/(\r\n|\r|\n)/)
        .map((part, index) =>
          index % 2 === 0 ? part.replace(/^[ \t]+|[ \t]+$/g, "") : part,
        )
        .join("")
      break
    case "remove-spaces":
      output = input.replace(/[ \t]/g, "")
      break
    case "remove-whitespace":
      output = input.replace(/\s/g, "")
      break
    case "collapse":
    default:
      output = input
        .split(/\r\n|\r|\n/)
        .map((line) =>
          line.replace(/^[ \t]+/, "").replace(/[ \t]+$/, "").replace(/[ \t]+/g, " "),
        )
        .join("\n")
      break
  }

  const inputCharacters = countCharacters(input)
  const outputCharacters = countCharacters(output)

  return {
    output,
    inputCharacters,
    outputCharacters,
    inputWords: analyzeText(input).words,
    outputWords: analyzeText(output).words,
    charactersRemoved: Math.max(0, inputCharacters - outputCharacters),
  }
}
