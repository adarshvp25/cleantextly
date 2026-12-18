import type { Metadata } from "next"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/tools/content/section-heading"
import { FeatureList } from "@/components/tools/content/feature-list"
import { ArticleStructuredData } from "@/components/blog/article-structured-data"
import { getRequiredBlogPost } from "@/lib/blog/posts"
import { siteConfig, ogImage } from "@/lib/site"
import type { ToolFeature } from "@/lib/tools/content"

const post = getRequiredBlogPost("how-long-does-it-take-to-read-1000-words")

const title = "How Long Does It Take to Read 1,000 Words?"
const description =
  "Learn how long it takes to read 1,000 words using research-backed reading speeds for non-fiction, fiction, and reading aloud, plus time estimates for other word counts."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog/how-long-does-it-take-to-read-1000-words",
  },
  openGraph: {
    title,
    description,
    url: "/blog/how-long-does-it-take-to-read-1000-words",
    siteName: siteConfig.name,
    type: "article",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
}

const readingSpeedRows: { wpm: string; time: string }[] = [
  { wpm: "150 WPM", time: "6 min 40 sec" },
  { wpm: "200 WPM", time: "5 min" },
  { wpm: "238 WPM (non-fiction average)", time: "4 min 12 sec" },
  { wpm: "260 WPM (fiction average)", time: "3 min 51 sec" },
  { wpm: "300 WPM", time: "3 min 20 sec" },
]

const wordCountRows: { words: string; time: string }[] = [
  { words: "500 words", time: "2 min 6 sec" },
  { words: "1,000 words", time: "4 min 12 sec" },
  { words: "1,200 words", time: "5 min 03 sec" },
  { words: "2,000 words", time: "8 min 24 sec" },
  { words: "3,000 words", time: "12 min 36 sec" },
  { words: "7,000 words", time: "29 min 25 sec" },
  { words: "8,000 words", time: "33 min 37 sec" },
]

const readingFactors: ToolFeature[] = [
  {
    title: "Reading Difficulty",
    description:
      "Dense, technical, or academic writing is naturally slower to get through than a casual blog post or news article.",
  },
  {
    title: "Familiarity With the Topic",
    description:
      "A subject you already know well reads faster than one full of new concepts or unfamiliar terminology.",
  },
  {
    title: "Distractions",
    description:
      "Reading in short, interrupted bursts takes longer overall than reading the same text in one sitting.",
  },
  {
    title: "Reading Purpose",
    description:
      "Skimming for the gist is much faster than reading carefully to study, review, or fact-check a text.",
  },
  {
    title: "Individual Reading Speed",
    description:
      "People simply read at different paces — reading speed varies from person to person, and even for the same person from day to day.",
  },
  {
    title: "Technical or Unfamiliar Vocabulary",
    description:
      "Jargon, abbreviations, and uncommon words slow reading down, since the eye and brain need more time to process them.",
  },
]

const h2Class = "text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
const linkClass = "text-primary underline-offset-4 hover:underline"

export default function HowLongToRead1000WordsPage() {
  return (
    <main className="flex flex-1 flex-col bg-background">
      <ArticleStructuredData
        headline={title}
        description={description}
        path="/blog/how-long-does-it-take-to-read-1000-words"
        datePublished={post.publishedAt}
      />

      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-muted-foreground">
            A quick answer for different reading speeds, plus how to work out
            reading time for any piece of text.
          </p>
        </div>

        <article className="mt-16 flex flex-col gap-16">
          <div>
            <p className="text-muted-foreground">
              Reading 1,000 words of English non-fiction takes about 4
              minutes and 12 seconds at the average adult silent reading
              rate of 238 words per minute (WPM). Fiction averages 260 WPM,
              which puts 1,000 words at about 3 minutes and 51 seconds.
              Reading the same amount aloud takes about 5 minutes and 28
              seconds at the research average of 183 WPM.
            </p>
            <p className="mt-4 text-muted-foreground">
              These are research averages, not guarantees for every reader
              or every text. Your actual time depends on reading speed,
              vocabulary, text difficulty, familiarity with the subject,
              and whether you are reading silently or aloud. To estimate
              your own time, divide the word count by your chosen WPM rate.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>
              How Long Does It Take to Read 1,000 Words?
            </h2>
            <p className="mt-4 text-muted-foreground">
              The research averages are 238 WPM for adult silent reading
              of English non-fiction and 260 WPM for fiction. The table
              includes those benchmarks alongside other useful speeds so
              you can estimate a slower or faster personal pace:
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-card-foreground">
                      Reading Speed
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-card-foreground">
                      Time to Read 1,000 Words
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {readingSpeedRows.map((row) => (
                    <tr key={row.wpm} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-medium text-card-foreground">
                        {row.wpm}
                      </th>
                      <td className="px-4 py-3 text-muted-foreground">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-muted-foreground">
              The 238 WPM and 260 WPM figures are averages reported for
              English non-fiction and fiction respectively. Individual
              reading rates vary substantially, so use the figures as
              starting points rather than personal predictions.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>
              How Long Does It Take to Read 1,000 Words Aloud?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Reading aloud is slower than silent reading for most people.
              A meta-analysis of 77 studies involving 5,965 participants
              estimated an average adult oral reading rate of 183 WPM.
              At that pace, reading 1,000 words aloud takes about 5 minutes
              and 28 seconds.
            </p>
            <p className="mt-4 text-muted-foreground">
              Oral reading rate is not identical to presentation or
              conversational speaking speed. Pauses, emphasis, audience
              interaction, and the complexity of the material can all
              change how long a spoken script takes. For a presentation,
              time yourself reading a representative section at the pace
              you intend to use.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>
              How Long Does It Take to Read 500, 1,200, 2,000, 3,000, and 7,000–8,000 Words?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Using the 238 WPM adult non-fiction average as a reference,
              here&apos;s how reading time scales for other common word
              counts. These are estimates rounded to the nearest second:
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-card-foreground">
                      Word Count
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-card-foreground">
                      Time at 238 WPM
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {wordCountRows.map((row) => (
                    <tr key={row.words} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-medium text-card-foreground">
                        {row.words}
                      </th>
                      <td className="px-4 py-3 text-muted-foreground">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-muted-foreground">
              Reading time scales linearly with word count at a fixed WPM,
              so doubling the word count doubles the reading time — 2,000
              words takes twice as long as 1,000, and 3,000 takes three
              times as long.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>How Is Reading Time Calculated?</h2>
            <p className="mt-4 text-muted-foreground">
              Reading time is calculated with a simple formula:
            </p>
            <p className="mt-4 rounded-lg border border-border bg-muted/40 px-4 py-3 text-center font-mono text-sm text-card-foreground">
              reading time = word count ÷ words per minute
            </p>
            <p className="mt-4 text-muted-foreground">
              Divide the number of words by a chosen reading speed, and the
              result is the reading time in minutes. For example:
            </p>
            <p className="mt-4 rounded-lg border border-border bg-muted/40 px-4 py-3 text-center font-mono text-sm text-card-foreground">
              1,000 words ÷ 238 WPM ≈ 4 min 12 sec
            </p>
            <p className="mt-4 text-muted-foreground">
              When the result isn&apos;t a whole number, multiply the
              fractional minute by 60 to convert it to seconds. For
              example, 1,000 ÷ 238 ≈ 4.2017 minutes; the fractional
              0.2017 × 60 is about 12 seconds, giving approximately
              4 min 12 sec.
            </p>
          </div>

          <div>
            <SectionHeading title="What Affects How Long It Takes to Read?" />
            <div className="mt-8">
              <FeatureList features={readingFactors} />
            </div>
          </div>

          <div>
            <h2 className={h2Class}>What Is a Typical Reading Speed?</h2>
            <p className="mt-4 text-muted-foreground">
              A 2019 meta-analysis by Marc Brysbaert reviewed 190 studies
              involving 18,573 participants. It estimated an average silent
              reading rate of 238 WPM for English non-fiction and 260 WPM
              for fiction. For non-fiction, most adult native English
              readers in the studies fell between 175 and 300 WPM. The
              analysis also found an average oral reading rate of 183 WPM
              across 77 studies involving 5,965 participants.
            </p>
            <p className="mt-4 text-muted-foreground">
              These findings describe group averages, not a required pace.
              Reading rates tend to be lower for people reading in a second
              language, and they change with age, text difficulty, and
              reading purpose. The research is specifically about English,
              so its word-per-minute estimates should not automatically be
              treated as universal benchmarks for every language.
            </p>
            <p className="mt-4 text-muted-foreground">
              Research source:{" "}
              <a
                href="https://doi.org/10.1016/j.jml.2019.104047"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Marc Brysbaert, “How many words do we read per minute? A
                review and meta-analysis of reading rate,” Journal of
                Memory and Language (2019)
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className={h2Class}>
              How to Calculate the Reading Time of Any Text
            </h2>
            <p className="mt-4 text-muted-foreground">
              The same formula works for any piece of text — an article,
              essay, script, report, or anything else. Get the word count,
              divide it by a reading speed, and you have an estimate. If you
              just need the word count first, CleanTextly&apos;s{" "}
              <Link href="/tools/word-counter" className={linkClass}>
                Word Counter
              </Link>{" "}
              gives you that instantly.
            </p>
            <p className="mt-4 text-muted-foreground">
              To calculate the reading time of your own text instantly, use
              CleanTextly&apos;s free{" "}
              <Link href="/tools/reading-time-calculator" className={linkClass}>
                Reading Time Calculator
              </Link>
              . Paste in your text and it shows word count alongside an
              estimated reading time, with presets for slow, average, and
              fast readers or a custom WPM value of your own.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>Reading Time vs Speaking Time</h2>
            <p className="mt-4 text-muted-foreground">
              Reading time and speaking time aren&apos;t the same thing.
              For English adults, the research averages are 238 WPM for
              non-fiction silent reading, 260 WPM for fiction, and 183 WPM
              for oral reading. Oral reading and prepared presentations are
              not exactly the same task: presentations often include
              deliberate pauses, emphasis, and audience interaction. Use
              the oral-reading figure as a reference, then rehearse your
              actual script for a more reliable estimate.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>Conclusion</h2>
            <p className="mt-4 text-muted-foreground">
              At the research average of 238 WPM for English non-fiction,
              1,000 words takes about 4 minutes and 12 seconds to read
              silently. The average is 260 WPM for fiction and 183 WPM for
              reading aloud. Your own result may differ, but the same
              word-count-divided-by-WPM formula works for any length of
              text when you use a realistic speed for the reader and task.
            </p>
            <p className="mt-4 text-muted-foreground">
              For an instant estimate on your own writing, paste it into the{" "}
              <Link href="/tools/reading-time-calculator" className={linkClass}>
                Reading Time Calculator
              </Link>{" "}
              and see the reading time update as you type.
            </p>
          </div>
        </article>
      </section>

      <section
        aria-labelledby="reading-time-cta-heading"
        className="w-full border-t border-border bg-muted/30 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeading
            id="reading-time-cta-heading"
            title="Ready to Check Your Own Reading Time?"
            description="Paste your text into CleanTextly's free Reading Time Calculator and get an instant estimate."
          />

          <div className="mt-8 flex justify-center">
            <Button
              render={<Link href="/tools/reading-time-calculator" />}
              nativeButton={false}
              size="lg"
            >
              Try the Reading Time Calculator
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
