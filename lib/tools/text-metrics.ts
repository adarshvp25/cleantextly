// Segment text into user-perceived characters (Unicode grapheme clusters).
// This keeps joined emoji, flags, skin-tone modifiers, and combining marks
// together instead of counting each underlying code point separately.
const graphemeSegmenter = new Intl.Segmenter(undefined, {
  granularity: "grapheme",
})

export function toCharacters(input: string): string[] {
  return Array.from(
    graphemeSegmenter.segment(input),
    ({ segment }) => segment,
  )
}

export function countCharacters(input: string): number {
  return toCharacters(input).length
}
