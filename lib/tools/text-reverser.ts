import { analyzeText } from "@/lib/tools/word-counter"
import { countCharacters } from "@/lib/tools/text-metrics"

export type ReversalMode = "text" | "words" | "each-word" | "lines"

export const REVERSAL_MODE_OPTIONS: { value: ReversalMode; label: string }[] = [
  { value: "text", label: "Reverse Text" },
  { value: "words", label: "Reverse Words" },
  { value: "each-word", label: "Reverse Each Word" },
  { value: "lines", label: "Reverse Lines" },
]

export type ReverseTextResult = {
  output: string
  inputCharacters: number
  outputCharacters: number
  inputWords: number
  outputWords: number
}

// Segment by Unicode grapheme cluster rather than code point. A visible
// character can contain multiple code points, including ZWJ emoji sequences,
// skin-tone modifiers, combining accents, and Indic-script vowel signs.
// Intl.Segmenter keeps each of these sequences together when reversing.
const graphemeSegmenter = new Intl.Segmenter(undefined, {
  granularity: "grapheme",
})

function reverseCharacters(text: string): string {
  return Array.from(
    graphemeSegmenter.segment(text),
    ({ segment }) => segment,
  )
    .reverse()
    .join("")
}

function reverseWordsInLine(line: string): string {
  const words = line.split(/\s+/).filter((word) => word !== "")
  return words.reverse().join(" ")
}

// Only non-whitespace runs are replaced, so spaces, tabs, and line endings
// stay exactly where they were while each word is reversed by grapheme.
function reverseEachWord(input: string): string {
  return input.replace(/\S+/g, (word) => reverseCharacters(word))
}

function reverseLines(input: string): string {
  return input.split(/\r\n|\r|\n/).reverse().join("\n")
}

// Operates per line so paragraph/line structure survives. Runs of whitespace
// between words are normalized to a single space after the words are swapped.
function reverseWords(input: string): string {
  return input.split(/\r\n|\r|\n/).map(reverseWordsInLine).join("\n")
}

export function reverseText(input: string, mode: ReversalMode): ReverseTextResult {
  let output: string

  if (input === "") {
    output = ""
  } else {
    switch (mode) {
      case "text":
        output = reverseCharacters(input)
        break
      case "words":
        output = reverseWords(input)
        break
      case "each-word":
        output = reverseEachWord(input)
        break
      case "lines":
        output = reverseLines(input)
        break
    }
  }

  return {
    output,
    inputCharacters: countCharacters(input),
    outputCharacters: countCharacters(output),
    inputWords: analyzeText(input).words,
    outputWords: analyzeText(output).words,
  }
}
