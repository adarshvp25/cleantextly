export type ToolFeature = {
  title: string
  description: string
}

export type ToolGuideStep = {
  title: string
  description: string
}

export type ToolExample = {
  title?: string
  inputLabel?: string
  outputLabel?: string
  input: string
  output: string
}

export type ToolFaq = {
  question: string
  answer: string
}

export type ToolPageContent = {
  introduction: string
  features: ToolFeature[]
  howToUse: ToolGuideStep[]
  example?: ToolExample
  useCases: ToolFeature[]
  faqs: ToolFaq[]
  relatedTools: string[]
}

// Keyed by a tool's `href` (from lib/tools.ts). Populated one tool at a
// time as SEO content is written for each page.
export const toolContent: Partial<Record<string, ToolPageContent>> = {
  "/tools/case-converter": {
    introduction:
      "CleanTextly's Case Converter is a free online text case converter that switches text between 8 case styles — UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case — right in your browser. Paste a heading, a list of names, or a block of code, pick a style, and the result updates instantly. Nothing is uploaded, so it's just as safe for a paragraph of client notes as it is for a batch of variable names.",
    features: [
      {
        title: "8 Case Styles",
        description:
          "Convert between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case from a single dropdown.",
      },
      {
        title: "Live Conversion",
        description:
          "Output updates instantly as you type or switch modes — no need to click a button to see the result.",
      },
      {
        title: "Multi-Line & Multi-Paragraph Support",
        description:
          "Line breaks and paragraph spacing are preserved, and identifier styles like camelCase are applied to each line on its own.",
      },
      {
        title: "Handles Messy Input Correctly",
        description:
          "Inconsistent or random capitalization is normalized properly instead of being carried through into the result.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to convert into the input box.",
      },
      {
        title: "Select a case style",
        description:
          "Choose from UPPERCASE, Title Case, camelCase, snake_case, and more in the Conversion Mode dropdown.",
      },
      {
        title: "Review the live result",
        description:
          "The output box updates instantly as you type or change modes — there's nothing else to run.",
      },
      {
        title: "Copy or clear",
        description:
          "Copy the converted text with one click, or clear both fields to start over.",
      },
    ],
    example: {
      title: "Convert a Title to snake_case",
      input: "Total Monthly Revenue",
      output: "total_monthly_revenue",
    },
    useCases: [
      {
        title: "Preparing Code Variables",
        description:
          "Turn a descriptive phrase into camelCase or PascalCase for use as a variable, function, or class name.",
      },
      {
        title: "Formatting Database & CSV Columns",
        description:
          "Convert column headers into snake_case or kebab-case for SQL schemas, CSV files, or config keys.",
      },
      {
        title: "Cleaning Up Titles & Headings",
        description:
          "Fix inconsistent capitalization in headlines, titles, or text pasted from another source.",
      },
      {
        title: "Polishing Written Content",
        description:
          "Apply Sentence case or Title Case to keep blog posts, documentation, or emails looking consistent.",
      },
    ],
    faqs: [
      {
        question: "What is a case converter?",
        answer:
          "A case converter is a tool that rewrites your text in a different letter case — such as UPPERCASE, lowercase, Title Case, or Sentence case — without you having to retype it. CleanTextly's version also converts to identifier styles like camelCase, PascalCase, snake_case, and kebab-case.",
      },
      {
        question: "How do I change text case online?",
        answer:
          "Paste your text into the input box, pick a style from the Conversion Mode dropdown, and the converted text appears in the output box instantly. Nothing is uploaded and there's nothing to install.",
      },
      {
        question: "What is the difference between uppercase and lowercase?",
        answer:
          "Uppercase (capitals) writes every letter in its large form, like THIS. Lowercase writes every letter in its small form, like this. Switching between them only changes the letters — numbers, punctuation, and spacing stay exactly as they were.",
      },
      {
        question: "Can I convert lowercase to uppercase and uppercase to lowercase?",
        answer:
          "Yes. Choose UPPERCASE to turn lowercase text into capitals, or lowercase to turn capitals into small letters. Both work on a single word or a whole document at once.",
      },
      {
        question: "What is title case?",
        answer:
          'Title case capitalizes the first letter of each word, like "Total Monthly Revenue". This tool capitalizes every word and lowercases the rest of each one, so it also fixes inconsistent capitalization. It does not apply style-guide rules that keep short words like "of" or "the" lowercase.',
      },
      {
        question: "What is sentence case?",
        answer:
          'Sentence case capitalizes the first letter of each sentence and makes everything else lowercase, so "the FIRST line. the second line." becomes "The first line. The second line." New sentences are detected after a period, question mark, exclamation mark, or line break. It will not re-capitalize proper nouns or a standalone "I".',
      },
      {
        question: "What's the difference between camelCase and PascalCase?",
        answer:
          "camelCase starts with a lowercase letter, e.g. totalMonthlyRevenue. PascalCase capitalizes every word including the first, e.g. TotalMonthlyRevenue.",
      },
      {
        question: "Does the tool preserve line breaks and punctuation?",
        answer:
          "For UPPERCASE, lowercase, Title Case, and Sentence case, only the letter casing changes — line breaks, punctuation, numbers, and spacing are all left untouched. camelCase, PascalCase, snake_case, and kebab-case are applied to each line separately so line breaks stay in place, but they do remove spaces and punctuation within a line, since those aren't valid in identifiers.",
      },
      {
        question: "Does it handle inconsistent or random capitalization correctly?",
        answer:
          'Yes. Messy input like "hELLo WoRLD" is normalized to the correct word boundaries instead of carrying the random capitalization through into the result.',
      },
      {
        question: "Does it work with text copied from Word, Excel, or Google Docs?",
        answer:
          "Yes. Paste text from Word, Excel, Google Docs, a PDF, or anywhere else — it's treated as plain text and only the letter casing is changed. Formatting like bold, fonts, or colors isn't carried over, since the tool works with plain text only.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. All conversion happens locally in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/word-counter",
      "/tools/character-counter",
      "/tools/find-and-replace",
      "/tools/remove-extra-spaces",
      "/tools/slug-generator",
      "/tools/text-sorter",
    ],
  },
  "/tools/remove-duplicate-lines": {
    introduction:
      "CleanTextly's Remove Duplicate Lines tool scans any block of text and strips out repeated lines, keeping only the first occurrence of each one — instantly, right in your browser. Paste a list, a log file, or an exported spreadsheet column, and watch duplicates disappear as you type. Nothing you paste is ever uploaded, so it's safe for anything from a mailing list to internal notes.",
    features: [
      {
        title: "Instant Deduplication",
        description:
          "Duplicate lines are removed live as you type or paste — there's no button you have to click to see the result.",
      },
      {
        title: "Keeps First Occurrence, Preserves Order",
        description:
          "When a line repeats, only the first time it appears is kept, and every remaining line stays in its original relative order.",
      },
      {
        title: "Optional Whitespace & Empty Line Handling",
        description:
          'Turn on "Trim whitespace" to treat lines that differ only by leading or trailing spaces as duplicates, or "Ignore empty lines" to strip blank lines entirely.',
      },
      {
        title: "Live Statistics",
        description:
          "See Input Lines, Output Lines, and Duplicate Lines Removed update in real time as you edit your text.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to deduplicate into the input box.",
      },
      {
        title: "Choose your options",
        description:
          'Optionally enable "Ignore empty lines" or "Trim whitespace" before lines are compared.',
      },
      {
        title: "Review the live result",
        description:
          "Duplicate lines are removed instantly, and the line-count stats update as you type.",
      },
      {
        title: "Copy or clear",
        description:
          "Copy the cleaned text with one click, or clear both fields to start over.",
      },
    ],
    example: {
      title: "Removing Duplicate Emails from a List",
      input: "alice@example.com\nbob@example.com\nalice@example.com\ncarol@example.com\nbob@example.com",
      output: "alice@example.com\nbob@example.com\ncarol@example.com",
    },
    useCases: [
      {
        title: "Cleaning Email & Contact Lists",
        description:
          "Remove repeated email addresses or names before importing a list into a CRM or mailing tool.",
      },
      {
        title: "Deduplicating Data Exports",
        description:
          "Clean up duplicate rows, IDs, or values copied from spreadsheets, logs, or database exports.",
      },
      {
        title: "Tidying Keyword & Tag Lists",
        description:
          "Remove duplicate keywords, tags, or hashtags before using them in SEO or content tools.",
      },
      {
        title: "Simplifying Code & Config Lists",
        description:
          "Strip duplicate lines from import statements, dependency lists, or configuration files.",
      },
    ],
    faqs: [
      {
        question: "Does this tool preserve the order of my original text?",
        answer:
          "Yes. When a line repeats, only its first occurrence is kept, and every remaining line stays in its original position relative to the others.",
      },
      {
        question: "Can I remove duplicates while ignoring blank lines?",
        answer:
          'Yes. Turn on "Ignore empty lines" to strip every blank line from the output, no matter how many appear in your original text.',
      },
      {
        question: 'Will "  Apple" and "Apple" be treated as duplicates?',
        answer:
          'Only if you enable "Trim whitespace" — this treats lines that differ only by leading or trailing spaces as the same line before comparing them.',
      },
      {
        question: "Is duplicate detection case-sensitive?",
        answer:
          'Yes, comparison is always case-sensitive, so "Apple" and "apple" are treated as two different lines. There\'s currently no option to ignore case.',
      },
      {
        question: "What do the Input Lines, Output Lines, and Duplicates Removed stats mean?",
        answer:
          "Input Lines is the total number of lines you pasted, Output Lines is how many remain after deduplication, and Duplicates Removed is how many repeated lines were stripped out.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. Deduplication happens entirely in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/text-sorter",
      "/tools/case-converter",
      "/tools/word-counter",
    ],
  },
  "/tools/json-formatter": {
    introduction:
      "CleanTextly's JSON Formatter is a free online JSON formatter, validator, and minifier that runs entirely in your browser. Paste a minified API response, a config file, or hand-written JSON, and instantly format, pretty-print, or beautify it with readable indentation, validate its syntax with a clear error message if something's wrong, or minify it down to a compact single line — all in one tool, with nothing ever uploaded to a server.",
    features: [
      {
        title: "Format & Pretty-Print",
        description:
          "Beautifies JSON with clean, consistent 2-space indentation, turning a minified or hand-typed blob into JSON that's easy to read and review.",
      },
      {
        title: "Instant Validation",
        description:
          'Acts as a JSON syntax checker as you type, showing a clear "Valid JSON" confirmation or a specific error the moment something breaks.',
      },
      {
        title: "Minify JSON",
        description:
          'Strips all formatting whitespace to produce compact JSON for storage or transmission — minifying `{ "name": "John" }` produces `{"name":"John"}` — while text inside strings is always left untouched.',
      },
      {
        title: "Clear, Located Error Messages",
        description:
          "Invalid JSON shows a specific error message — including the line and column where parsing failed when it can be determined — instead of a generic failure or a raw browser exception.",
      },
      {
        title: "Handles Any Valid JSON",
        description:
          "Correctly formats, validates, and minifies deeply nested objects and arrays, Unicode text and emoji, escaped strings, and root-level arrays or primitive values — not just objects.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser using the native JSON parser. Your data is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your JSON",
        description:
          "Add the JSON you want to format, validate, or minify into the input box.",
      },
      {
        title: "Choose a mode",
        description:
          "Select Format to pretty-print it, Validate to check its syntax, or Minify to compact it.",
      },
      {
        title: "Check the result",
        description:
          'A "Valid JSON" confirmation appears instantly, or a clear, specific error message if the syntax is invalid.',
      },
      {
        title: "Copy or download",
        description: "Copy the result with one click, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Formatting a Minified API Response",
      input: '{"id":101,"name":"Jordan Lee","active":true,"roles":["admin","editor"]}',
      output:
        '{\n  "id": 101,\n  "name": "Jordan Lee",\n  "active": true,\n  "roles": [\n    "admin",\n    "editor"\n  ]\n}',
    },
    useCases: [
      {
        title: "Debugging API Responses",
        description:
          "Paste a minified or raw API response to instantly see its structure and spot formatting mistakes.",
      },
      {
        title: "Working with Configuration Files",
        description:
          "Format compact config files like package.json or tsconfig.json for easier reading and review, or validate them before committing.",
      },
      {
        title: "Checking JSON Before Using It",
        description:
          "Validate hand-written or generated JSON — catching missing commas, unclosed brackets, or malformed quotes — before using it in your application or code.",
      },
      {
        title: "Reducing JSON Size for Transmission or Storage",
        description:
          "Minify JSON to remove unnecessary whitespace before sending it over a network or storing it, without changing the underlying data.",
      },
    ],
    faqs: [
      {
        question: "What is a JSON formatter?",
        answer:
          "A JSON formatter — also called a JSON beautifier or JSON pretty print tool — takes JSON data and rewrites it with consistent indentation and line breaks, making it easier to read without changing the underlying data.",
      },
      {
        question: "What is JSON pretty printing?",
        answer:
          "JSON pretty printing is the process of adding indentation and line breaks to JSON so its structure is easy to read, without changing any of the underlying data. This tool pretty-prints JSON automatically in Format mode, using consistent 2-space indentation.",
      },
      {
        question: "What is a JSON beautifier?",
        answer:
          "A JSON beautifier is another name for a JSON formatter — a tool that reformats JSON with readable indentation and spacing. CleanTextly's Format mode works as a JSON beautifier, turning minified or messy JSON into a clean, readable structure.",
      },
      {
        question: "What is a JSON validator?",
        answer:
          "A JSON validator checks whether a piece of text is syntactically valid JSON, acting as a JSON syntax checker that flags problems like trailing commas, unquoted keys, or unclosed brackets.",
      },
      {
        question: "How do I format JSON online?",
        answer:
          "Paste your JSON into the input box and select Format — CleanTextly instantly pretty-prints it with 2-space indentation, right in your browser, with no upload required.",
      },
      {
        question: "Can I use this JSON formatter online without installing software?",
        answer:
          "Yes. Everything runs directly in your browser using JavaScript's built-in JSON parser — there's nothing to install, and no account or sign-up is needed.",
      },
      {
        question: "How do I validate JSON?",
        answer:
          'Paste your JSON and select Validate. A "Valid JSON" message appears instantly if the syntax is correct, or a specific error describing what went wrong if it isn\'t.',
      },
      {
        question: "What is JSON minification?",
        answer:
          'JSON minification removes all unnecessary whitespace — spaces, tabs, and line breaks — between JSON tokens to produce the smallest valid JSON, e.g. minifying `{ "name": "John" }` produces `{"name":"John"}`. Whitespace inside string values is never touched.',
      },
      {
        question: "What's the difference between formatting and minifying JSON?",
        answer:
          "Formatting adds indentation and line breaks to make JSON easier for a person to read. Minifying does the opposite — it removes that formatting whitespace to make the JSON as compact as possible for storage or transmission. Both represent exactly the same data.",
      },
      {
        question: "Does formatting change my JSON data?",
        answer:
          "No. Formatting only adds or removes whitespace — indentation, line breaks, and spacing. The actual data (keys, values, types, and structure) is never altered.",
      },
      {
        question: "What happens if my JSON is invalid?",
        answer:
          "You'll see a clear error message instead of any output — including the line and column where parsing failed when it can be determined — so nothing is silently guessed at or partially formatted.",
      },
      {
        question: "Why is my JSON invalid?",
        answer:
          "The most common causes are a trailing comma after the last item, an unquoted or single-quoted property name, a missing closing brace or bracket, or a value like `undefined` that isn't valid JSON. The error message shown points to roughly where parsing failed.",
      },
      {
        question: "Will my JSON be uploaded anywhere?",
        answer:
          "No. Formatting, validation, and minification all happen entirely in your browser. Your JSON is never sent to a server or stored.",
      },
    ],
    relatedTools: ["/tools/csv-to-json", "/tools/xml-formatter", "/tools/yaml-to-json"],
  },
  "/tools/text-sorter": {
    introduction:
      "CleanTextly's Text Sorter reorders any list of lines — alphabetically or numerically, ascending or descending — right in your browser. Paste a list of names, scores, or reference data, pick a sort mode, and the result updates instantly. Duplicate lines are always preserved and nothing you paste is ever uploaded, so it's just as safe for a spreadsheet export as it is for a personal list.",
    features: [
      {
        title: "4 Sort Modes",
        description:
          "Sort lines Alphabetically (A → Z), Reverse Alphabetically (Z → A), or Numerically in ascending or descending order.",
      },
      {
        title: "Live Sorting",
        description:
          "Output updates instantly as you type, paste, or change the sort mode — there's no button you have to click to see the result.",
      },
      {
        title: "Stable, Predictable Order",
        description:
          "Lines that compare equal keep their original relative order, and duplicate lines are always preserved rather than removed.",
      },
      {
        title: "Flexible Sorting Options",
        description:
          'Optionally remove empty lines, trim whitespace before comparing, or turn on "Case sensitive" sorting.',
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the list or lines you want to sort into the input box.",
      },
      {
        title: "Choose a sort mode",
        description:
          "Select Alphabetical, Reverse Alphabetical, or Numeric (Ascending or Descending) from the Sort Mode dropdown.",
      },
      {
        title: "Adjust the options",
        description:
          'Optionally enable "Remove empty lines", "Trim whitespace before sorting", or "Case sensitive".',
      },
      {
        title: "Copy or clear",
        description:
          "The sorted result appears instantly — copy it with one click, or clear both fields to start over.",
      },
    ],
    example: {
      title: "Sorting a List Alphabetically",
      input: "Banana\nApple\nOrange\nMango",
      output: "Apple\nBanana\nMango\nOrange",
    },
    useCases: [
      {
        title: "Alphabetizing Lists",
        description:
          "Sort names, product titles, or reference lists into a clean A → Z or Z → A order.",
      },
      {
        title: "Ranking Numeric Data",
        description:
          'Sort scores, prices, or IDs numerically, so values compare correctly instead of as text (where "10" would come before "2").',
      },
      {
        title: "Preparing Data for Import",
        description:
          "Order rows or values before pasting them into a spreadsheet, database, or CMS.",
      },
      {
        title: "Organizing Reference Material",
        description:
          "Sort glossary terms, tags, or keyword lists for easier scanning and lookup.",
      },
    ],
    faqs: [
      {
        question: "What's the difference between Alphabetical and Numeric sorting?",
        answer:
          'Alphabetical sorting compares lines as text, so "10" would come before "2". Numeric sorting compares them as numbers, so "2" correctly comes before "10".',
      },
      {
        question: "What happens to non-numeric lines in Numeric mode?",
        answer:
          "Lines that aren't valid numbers are moved to the end of the result, keeping their original relative order, while the numeric lines are sorted normally.",
      },
      {
        question: "Does sorting remove duplicate lines?",
        answer:
          "No. Duplicate lines are kept exactly as they appear — this tool only reorders lines. If you also want duplicates removed, try the Remove Duplicate Lines tool.",
      },
      {
        question: "Is sorting case-sensitive?",
        answer:
          'Only if you enable "Case sensitive". By default, sorting ignores case, so "apple" and "Apple" are treated the same for ordering purposes.',
      },
      {
        question: "Will lines that compare equal keep their original order?",
        answer:
          "Yes. The sort is stable, so when two lines are equal — such as identical duplicate lines — they stay in the same relative order as your original text.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. Sorting happens entirely in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/remove-duplicate-lines",
      "/tools/case-converter",
      "/tools/word-counter",
    ],
  },
  "/tools/csv-to-json": {
    introduction:
      "CleanTextly's CSV to JSON Converter lets you convert CSV to JSON online, right in your browser. The first row is treated as the header, and every other row becomes one JSON object — quoted fields, commas inside quotes, and escaped double quotes are all handled correctly. Paste a spreadsheet export or a hand-written CSV, and the result updates instantly, with a clear error message if anything is malformed.",
    features: [
      {
        title: "Instant Conversion",
        description:
          "CSV is parsed and converted to formatted JSON live as you type or paste — there's no button you have to click to see the result.",
      },
      {
        title: "Handles Quoted & Escaped Values",
        description:
          'Correctly parses quoted fields, commas inside quotes, and escaped double quotes ("") within a value.',
      },
      {
        title: "Clear Error Messages",
        description:
          'Malformed CSV shows a clear "Invalid CSV format." message instead of silently producing broken output.',
      },
      {
        title: "Smart Column Handling",
        description:
          "Rows with missing columns get empty string values automatically, and extra columns beyond the header are ignored.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your CSV data is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your CSV",
        description:
          "Add the CSV data you want to convert into the input box. The first row is treated as the header.",
      },
      {
        title: "Check the validation status",
        description:
          "A clear error message appears instantly if the CSV is malformed, such as an unterminated quote.",
      },
      {
        title: "Review the formatted JSON",
        description:
          "Valid CSV is converted into a pretty-printed JSON array of objects automatically as you type.",
      },
      {
        title: "Copy or clear",
        description:
          "Copy the JSON result with one click, or clear both fields to start over.",
      },
    ],
    example: {
      title: "Converting a Contact List",
      input: "name,email,city\nJohn,john@example.com,London\nAlice,alice@example.com,Paris",
      output:
        '[\n  {\n    "name": "John",\n    "email": "john@example.com",\n    "city": "London"\n  },\n  {\n    "name": "Alice",\n    "email": "alice@example.com",\n    "city": "Paris"\n  }\n]',
    },
    useCases: [
      {
        title: "Migrating Spreadsheet Data",
        description:
          "Turn a CSV export from Excel or Google Sheets into JSON for use in an app or API.",
      },
      {
        title: "Preparing Test Fixtures",
        description:
          "Quickly convert sample CSV data into JSON objects for testing or prototyping.",
      },
      {
        title: "Feeding Data into JavaScript Apps",
        description:
          "Convert CSV files into ready-to-use JSON arrays for frontend or Node.js projects.",
      },
      {
        title: "Cleaning Up Exported Reports",
        description:
          "Turn CSV reports from analytics tools or databases into structured, readable JSON.",
      },
    ],
    faqs: [
      {
        question: "What does converting CSV to JSON mean?",
        answer:
          "Converting CSV to JSON turns comma-separated rows of data into a JSON array of objects — each row becomes one object, using the values from your first row as the property names (keys) for every other row.",
      },
      {
        question: "How do I convert CSV to JSON online?",
        answer:
          "Paste your CSV data into the Input box — it's converted to formatted JSON automatically as you type, with nothing to install or upload.",
      },
      {
        question: "What happens to blank lines in my CSV?",
        answer:
          "Blank lines — including ones with only spaces or tabs — are ignored automatically and never produce empty JSON objects.",
      },
      {
        question: "What if a row has fewer columns than the header?",
        answer:
          "Missing values are filled in as empty strings, so every object in the output always has the same set of keys.",
      },
      {
        question: "What if a row has more columns than the header?",
        answer:
          "Extra columns beyond the header are ignored and don't appear in the output.",
      },
      {
        question: "Does it support commas and quotes inside a field?",
        answer:
          'Yes. Wrap a value in double quotes to include commas, and use two double quotes ("") inside a quoted field to represent a single literal quote.',
      },
      {
        question: "What happens if my CSV is malformed?",
        answer:
          'You\'ll see a clear "Invalid CSV format." message — for example, if a quoted field is never closed.',
      },
      {
        question: "Is the JSON output formatted or minified?",
        answer:
          "The output is pretty-printed with 2-space indentation as a JSON array of objects, so it's easy to read — not minified onto a single line.",
      },
      {
        question: "Is my CSV data uploaded anywhere?",
        answer:
          "No. Conversion happens entirely in your browser. Your CSV is never sent to a server or stored.",
      },
    ],
    relatedTools: ["/tools/json-formatter", "/tools/yaml-to-json"],
  },
  "/tools/yaml-to-json": {
    introduction:
      "CleanTextly's YAML to JSON converter is a free, bidirectional YAML ↔ JSON converter that runs entirely in your browser. Paste YAML and convert YAML to JSON instantly, or switch direction to convert JSON to YAML — both use the same conversion direction toggle at the top of the tool, so you never need a second page. Objects, nested objects, arrays, strings, numbers, booleans, and null values are all preserved correctly in both directions, with clean, readable indentation.",
    features: [
      {
        title: "One Tool, Both Directions",
        description:
          "Switch between YAML → JSON and JSON → YAML with a single toggle — input and output labels update instantly, with no page reload.",
      },
      {
        title: "Handles Nested Structures",
        description:
          "Nested objects, arrays, and arrays of objects are converted correctly in both directions, not just flat key-value pairs.",
      },
      {
        title: "Readable, Formatted Output",
        description:
          "YAML to JSON output is pretty-printed with 2-space indentation; JSON to YAML output uses clean, standard YAML formatting.",
      },
      {
        title: "Clear Error Messages",
        description:
          "Invalid YAML or JSON shows a specific, readable error — including line and column information when the parser provides it — instead of a blank or broken result.",
      },
      {
        title: "Preserves Data Types",
        description:
          "Strings, numbers, booleans, and null values keep their type in both directions, so \"true\" doesn't silently become the text \"true\".",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your YAML and JSON are never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Choose a direction",
        description:
          "Select YAML → JSON or JSON → YAML from the Conversion Direction toggle at the top of the tool.",
      },
      {
        title: "Paste your data",
        description: "Add your YAML or JSON into the input box, based on the direction you picked.",
      },
      {
        title: "Review the converted result",
        description:
          "The output updates automatically. A clear error message appears instead if the input isn't valid.",
      },
      {
        title: "Copy or clear",
        description:
          "Copy the converted result with one click, or clear both fields to start over.",
      },
    ],
    example: {
      title: "Converting YAML to JSON",
      inputLabel: "YAML Input",
      outputLabel: "JSON Output",
      input: "name: CleanTextly\nversion: 1\nfeatures:\n  - JSON Formatter\n  - YAML Converter\nactive: true",
      output:
        '{\n  "name": "CleanTextly",\n  "version": 1,\n  "features": [\n    "JSON Formatter",\n    "YAML Converter"\n  ],\n  "active": true\n}',
    },
    useCases: [
      {
        title: "Migrating Configuration Files",
        description:
          "Convert YAML config files (Docker Compose, Kubernetes manifests, CI pipelines) to JSON for tools or scripts that expect JSON, or the reverse.",
      },
      {
        title: "Working with APIs",
        description:
          "Turn a JSON API response into YAML for a more compact, readable config file, or convert a YAML config back to JSON to send in a request.",
      },
      {
        title: "Debugging & Inspecting Data",
        description:
          "Convert deeply nested YAML to JSON (or vice versa) to more easily spot structural issues or missing values.",
      },
      {
        title: "Moving Data Between Tools",
        description:
          "Convert between formats when one tool or platform outputs YAML and another expects JSON, without hand-editing the structure.",
      },
    ],
    faqs: [
      {
        question: "What is a YAML to JSON converter?",
        answer:
          "A YAML to JSON converter takes YAML — a human-readable data format often used for configuration files — and rewrites it as equivalent JSON, preserving the same structure, keys, and values.",
      },
      {
        question: "How do I convert YAML to JSON?",
        answer:
          "Select YAML → JSON, paste your YAML into the input box, and the converted JSON appears automatically. Copy it with one click when you're ready.",
      },
      {
        question: "How do I convert JSON to YAML?",
        answer:
          "Select JSON → YAML using the direction toggle, paste your JSON into the input box, and the converted YAML appears automatically.",
      },
      {
        question: "Is YAML better than JSON for configuration files?",
        answer:
          "Neither is strictly \"better\" — YAML is often preferred for hand-written config files because it supports comments and reads cleanly without braces or quotes, while JSON is simpler to parse and more common for APIs and data interchange. Which one to use usually comes down to what your tools and teammates already expect.",
      },
      {
        question: "Can this tool convert nested YAML to JSON?",
        answer:
          "Yes. Nested objects — objects inside objects, several levels deep — are converted correctly, keeping every level's structure intact in the JSON output.",
      },
      {
        question: "Can this tool convert arrays and objects?",
        answer:
          "Yes. Arrays, objects, and arrays of objects are all supported and convert correctly in both directions.",
      },
      {
        question: "Does this converter work with large YAML files?",
        answer:
          "Yes, for typical config-file-sized documents. Conversion happens entirely in your browser, so very large files are limited only by your device's available memory rather than any upload limit.",
      },
      {
        question: "Is my YAML or JSON uploaded to a server?",
        answer:
          "No. All conversion happens entirely in your browser. Your data is never uploaded, logged, or sent to a server.",
      },
      {
        question: "What happens if my YAML is invalid?",
        answer:
          "You'll see a specific, readable error message describing what's wrong — such as a badly indented value or an unclosed structure — instead of a blank or broken result.",
      },
      {
        question: "Can I format the converted JSON?",
        answer:
          "The JSON output from YAML → JSON is already pretty-printed with 2-space indentation. If you need to reformat or minify JSON separately, CleanTextly's JSON Formatter handles that.",
      },
      {
        question: "What is the difference between YAML and JSON?",
        answer:
          "JSON uses braces, brackets, and quotes to mark structure, while YAML uses indentation and largely omits punctuation, making it more compact to read and write by hand. Both represent the same kinds of data — objects, arrays, strings, numbers, booleans, and null — so converting between them doesn't change the underlying data, only its syntax.",
      },
    ],
    relatedTools: [
      "/tools/json-formatter",
      "/tools/csv-to-json",
      "/tools/xml-formatter",
      "/tools/xml-minifier",
    ],
  },
  "/tools/word-counter": {
    introduction:
      "CleanTextly's free online Word Counter counts words in essays, paragraphs, articles, emails, and other text as you type. See live word, character, line, paragraph, and sentence totals, estimate reading and speaking time, and set a custom word limit to track how many words you have left. Your text is processed locally in your browser.",
    features: [
      {
        title: "Live Word and Text Statistics",
        description:
          "See word count, characters with and without spaces, lines, paragraphs, and sentences update instantly as you type or paste.",
      },
      {
        title: "Custom Essay and Assignment Word Limits",
        description:
          "Enter a target word count for an essay, assignment, article, or other writing task. The counter shows your progress, remaining words, and how far you are over the limit.",
      },
      {
        title: "Reading and Speaking Time Estimates",
        description:
          "Estimate reading time at 200 words per minute and speaking time at 130 words per minute. Actual times vary with pace.",
      },
      {
        title: "Clear Word-Counting Rules",
        description:
          "Words are separated by whitespace. Punctuation attached to a word does not create extra words, and repeated blank lines count as one paragraph break.",
      },
      {
        title: "Private Browser-Based Counting",
        description:
          "Text analysis runs locally in your browser. Your text is not uploaded to a server.",
      },
    ],
    howToUse: [
      {
        title: "Paste or type your text",
        description:
          "Add an essay, paragraph, article, email, or any other text to the input box.",
      },
      {
        title: "Check the live word count",
        description:
          "Watch the word, character, line, paragraph, sentence, reading-time, and speaking-time statistics update as you edit.",
      },
      {
        title: "Set an optional word limit",
        description:
          "Enter a positive whole number under Custom word limit to see your progress, remaining words, or words over your target.",
      },
      {
        title: "Copy or clear your text",
        description:
          "Copy the original text with one click, or clear the text and target to start a new count.",
      },
    ],
    example: {
      title: "Checking an Essay Against a Word Limit",
      inputLabel: "Essay text",
      outputLabel: "Word count",
      input:
        "A clear introduction helps readers understand the topic. Each paragraph should develop one main idea with relevant evidence.",
      output:
        "Words: 18\nCharacters: 124\nCharacters (No Spaces): 107\nLines: 1\nParagraphs: 1\nSentences: 2\nReading Time: 1 min\nSpeaking Time: 9 sec",
    },
    useCases: [
      {
        title: "Essay and Assignment Word Counts",
        description:
          "Check an essay against a required minimum or maximum, set the target in the word-limit field, and see how many words remain before submission.",
      },
      {
        title: "Paragraph and Article Length",
        description:
          "Count the words in a paragraph, report, article, or draft without manually selecting text or opening a word processor.",
      },
      {
        title: "Speech and Presentation Preparation",
        description:
          "Use the speaking-time estimate to get a rough idea of how long a script or presentation may take to deliver.",
      },
      {
        title: "Reading-Time Planning",
        description:
          "Estimate how long a passage or article may take to read before publishing or sharing it.",
      },
      {
        title: "Character and Structure Checks",
        description:
          "Review character totals, sentence counts, and paragraph counts alongside the word count.",
      },
    ],
    faqs: [
      {
        question: "What is a word counter?",
        answer:
          "A word counter is an online tool that counts the words in text and can also report related measurements such as characters, sentences, paragraphs, and estimated reading time.",
      },
      {
        question: "How do I count words online?",
        answer:
          "Paste or type your text into the input box. The word total and other text statistics update automatically as you edit, with no upload or sign-up required.",
      },
      {
        question: "How many words are in my essay or paragraph?",
        answer:
          "Paste the essay or paragraph into the counter. The Words statistic shows the total immediately. You can also enter a target under Custom word limit to see how many words remain or how far you are over your target.",
      },
      {
        question: "Can I set a word limit for an essay or assignment?",
        answer:
          "Yes. Enter a positive whole number in the Target words field. The tool compares your live word count with that target and shows remaining words, or the number of words over the limit.",
      },
      {
        question: "Does the word counter show how many words I have left?",
        answer:
          "Yes. After you set a custom word limit, the counter subtracts your current word count from the target and displays the remaining words. If your text exceeds the target, it shows how many words you are over instead.",
      },
      {
        question: "How are words counted, and does punctuation affect the count?",
        answer:
          "Words are separated by whitespace. Punctuation attached to a word, such as a comma, period, or apostrophe, does not split it into multiple words. Multiple spaces between words are treated as a single separator.",
      },
      {
        question: "What's the difference between word count and character count?",
        answer:
          "Word count measures the number of whitespace-separated words. Character count measures individual characters, including letters, numbers, punctuation, spaces, and line breaks. This tool shows both total characters and characters without whitespace.",
      },
      {
        question: "How is reading time calculated?",
        answer:
          "Reading time is estimated at 200 words per minute and rounded up to the next whole minute. It is a rough guide, since actual reading speed varies.",
      },
      {
        question: "How is speaking time calculated?",
        answer:
          "Speaking time is estimated at 130 words per minute and displayed in minutes and seconds. Your actual delivery time depends on your speaking pace and pauses.",
      },
      {
        question: "How are paragraphs counted?",
        answer:
          "A new paragraph starts after one or more blank lines. Consecutive blank lines act as a single paragraph break, and leading or trailing blank lines do not add paragraphs.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. Word counting and time estimates are calculated locally in your browser. Your text is not sent to a server.",
      },
    ],
    relatedTools: [
      "/tools/character-counter",
      "/tools/line-counter",
      "/tools/reading-time-calculator",
      "/tools/remove-extra-spaces",
      "/tools/remove-empty-lines",
      "/tools/find-and-replace",
    ],
  },
  "/tools/character-counter": {
    introduction:
      "Character count is the total number of characters — letters, numbers, punctuation, symbols, and spaces — in a piece of text. CleanTextly's Character Counter is a free online character counter that gives you a live count with spaces and without spaces, alongside letters, numbers, whitespace, words, sentences, paragraphs, lines, reading time, speaking time, and an estimated page count — all updating instantly as you type. Paste a post, page description, essay, or form response, set an optional character limit, and track the remaining count or overage as you edit. Every calculation runs in your browser.",
    features: [
      {
        title: "Custom Character Limit Checker",
        description:
          "Set your own maximum character count and see how many characters remain or how far over the limit your text is. The progress indicator updates live and uses the Characters (With Spaces) total.",
      },
      {
        title: "12 Live Statistics",
        description:
          "See characters (with and without spaces), letters, numbers, whitespace, words, sentences, paragraphs, lines, reading time, speaking time, and estimated pages all at once.",
      },
      {
        title: "Unicode-Aware Character Counting",
        description:
          "The counter measures user-perceived characters (Unicode grapheme clusters), rather than UTF-16 code units or individual code points. Joined family emoji, flags, skin-tone emoji, and letters with combining marks each stay together as one visible character. Letters are recognized across scripts, including Arabic and Hebrew.",
      },
      {
        title: "Instant Updates",
        description:
          "Every statistic recalculates live as you type or paste — there's nothing to click or run.",
      },
      {
        title: "Reading & Speaking Time",
        description:
          "Reading time is estimated at 200 words per minute and speaking time at 130 words per minute, both rounded up to the nearest minute.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste or type your text",
        description: "Add the text you want to analyze into the input box.",
      },
      {
        title: "Set an optional character limit",
        description:
          "Enter a maximum such as 280 for a social post or another limit required by a form. The tool shows remaining characters and a live progress bar.",
      },
      {
        title: "Watch the stats update live",
        description:
          "All twelve statistics recalculate instantly as you type — there's no button to click.",
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy the text to your clipboard, paste directly from your clipboard into the box, or download it as a .txt file.",
      },
      {
        title: "Clear to start over",
        description: "Clear the input to reset every statistic back to zero.",
      },
    ],
    example: {
      title: "Analyzing a Short Sentence",
      inputLabel: "Sample Text",
      outputLabel: "Live Statistics",
      input: "CleanTextly counts characters instantly. Try it now!",
      output:
        "Characters (With Spaces): 52\nCharacters (No Spaces): 46\nLetters: 44\nNumbers: 0\nWhitespace: 6\nWords: 7\nSentences: 2\nParagraphs: 1\nLines: 1\nReading Time: 1 min\nSpeaking Time: 1 min\nEstimated Pages: 0",
    },
    useCases: [
      {
        title: "Checking Social & Messaging Character Limits",
        description:
          "Set a custom maximum for a post, caption, or message and see whether your text fits before publishing or sending. For SMS, encoding and provider rules affect message segments; this tool counts characters but does not calculate SMS segments.",
      },
      {
        title: "Writing SEO Titles & Meta Descriptions",
        description:
          "Draft and compare page titles and meta descriptions by character count. Search snippets can be truncated according to pixel width, device, and query, so character count is a drafting guide rather than a guarantee of how much text Google will display.",
      },
      {
        title: "Meeting Form & Field Character Limits",
        description:
          "Confirm bios, reviews, and other form fields stay within a required character limit before you submit them.",
      },
      {
        title: "Estimating Reading & Speaking Time",
        description:
          "Get a quick estimate of how long a script, speech, or article will take to read or deliver out loud.",
      },
      {
        title: "Checking Multilingual & Emoji-Heavy Text",
        description:
          "Count visible characters in text mixing scripts, accented letters, combining marks, flags, and joined emoji. Each grapheme cluster is counted as one user-perceived character.",
      },
    ],
    faqs: [
      {
        question: "What is a character count?",
        answer:
          "A character count is the total number of individual characters in your text — every letter, number, punctuation mark, and symbol. CleanTextly shows it two ways: \"with spaces\" includes every space between words, while \"without spaces\" excludes them, so you can see both at once.",
      },
      {
        question: "Do spaces and punctuation count as characters?",
        answer:
          "Yes. Spaces, punctuation marks, and symbols are all included in the Characters (With Spaces) total. Characters (No Spaces) still includes punctuation and symbols — it only excludes whitespace.",
      },
      {
        question: "Do tabs and line breaks count as characters?",
        answer:
          "Yes. Tabs and line breaks are whitespace, so they are included in Characters (With Spaces) and excluded from Characters (No Spaces). This is useful when checking text copied from documents or spreadsheets.",
      },
      {
        question: "What's the difference between Characters and Letters?",
        answer:
          "Characters counts every character exactly as typed, including numbers, punctuation, symbols, and spaces. Letters counts only alphabetic characters, in any script.",
      },
      {
        question: "What's the difference between character count and word count?",
        answer:
          "Character count measures every individual character in your text, while word count measures whole words. A short word like \"a\" counts as 1 word but only 1 character, so the two numbers rarely match — this tool shows both at once.",
      },
      {
        question: "Can I set my own character limit?",
        answer:
          "Yes. Enter a positive whole number in the Custom Character Limit field. The tool compares it with Characters (With Spaces) and shows the remaining count, the number over the limit, and a progress bar as you edit.",
      },
      {
        question: "Does the custom character limit include spaces?",
        answer:
          "Yes. The custom limit uses Characters (With Spaces), which includes spaces, punctuation, symbols, tabs, and line breaks. The Characters (No Spaces) statistic is shown separately.",
      },
      {
        question: "How do I count characters online?",
        answer:
          "Paste or type your text into the box above — every statistic, including character count with and without spaces, updates instantly with nothing to click or upload.",
      },
      {
        question: "How many characters are in my text?",
        answer:
          "Paste or type your text into the Character Counter. The Characters (With Spaces) total includes letters, numbers, punctuation, symbols, spaces, tabs, and line breaks. The Characters (No Spaces) total excludes whitespace. Both totals update as you edit.",
      },
      {
        question: "How does the counter count emoji and combined symbols?",
        answer:
          "The counter counts user-perceived characters (Unicode grapheme clusters). A basic emoji such as 🙂 counts as one, and joined sequences such as 👨‍👩‍👧‍👦, skin-tone emoji such as 👍🏽, flags such as 🇮🇳, and a letter with a combining accent each count as one visible character.",
      },
      {
        question: "Does the counter calculate SMS message segments?",
        answer:
          "No. It reports character totals, but it does not determine SMS encoding or segment counts. SMS message length can depend on the character encoding and the rules used by the messaging provider.",
      },
      {
        question: "How is reading time calculated?",
        answer:
          "Reading time is estimated at 200 words per minute, and speaking time at 130 words per minute — both rounded up to the next whole minute when the text contains words.",
      },
      {
        question: "How is the estimated page count calculated?",
        answer:
          "Pages are estimated at 250 words per page, a common standard for double-spaced documents, shown to one decimal place.",
      },
      {
        question: "Does it handle right-to-left languages like Arabic or Hebrew?",
        answer:
          "Yes. Letters and characters in right-to-left scripts are counted correctly, the same as any other language.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. The counting calculations run entirely in your browser. The text you enter is not sent to a CleanTextly processing endpoint.",
      },
    ],
    relatedTools: [
      "/tools/word-counter",
      "/tools/line-counter",
      "/tools/reading-time-calculator",
      "/tools/remove-extra-spaces",
      "/tools/case-converter",
      "/tools/text-sorter",
      "/tools/remove-duplicate-lines",
    ],
  },
  "/tools/remove-empty-lines": {
    introduction:
      "CleanTextly's Remove Empty Lines tool is a free online empty line remover that instantly deletes blank and whitespace-only lines while leaving normal line breaks and content untouched. Paste content with scattered blank lines — from a document export, a code file, or a list copied from somewhere else — and every completely empty line, along with lines containing only spaces or tabs, is removed automatically, while every other line keeps its exact original content and order.",
    features: [
      {
        title: "Removes Blank & Whitespace-Only Lines",
        description:
          "Deletes completely empty lines as well as lines containing only spaces or tabs — a single pass handles both.",
      },
      {
        title: "Instant, Live Processing",
        description:
          "Empty lines are removed as you type or paste — there's no button to click and no submit step.",
      },
      {
        title: "Preserves Line Order & Exact Content",
        description:
          "Every remaining line keeps its original position and its exact original text — nothing is trimmed or rewritten.",
      },
      {
        title: "Works With Any Line Ending",
        description:
          "Windows (CRLF), Mac (CR), and Unix (LF) line endings are all detected and handled correctly, even when mixed in the same file.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to clean up into the input box.",
      },
      {
        title: "Watch empty lines disappear",
        description:
          "Blank and whitespace-only lines are removed instantly as you type — there's nothing to run.",
      },
      {
        title: "Review the live statistics",
        description:
          "Input lines, output lines, and empty lines removed update in real time as you edit your text.",
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy the cleaned result to your clipboard, paste directly from your clipboard into the box, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Cleaning Up a Document With Scattered Blank Lines",
      input: "First line.\n\n\nSecond line.\n   \nThird line.\n\t\nFourth line.",
      output: "First line.\nSecond line.\nThird line.\nFourth line.",
    },
    useCases: [
      {
        title: "Cleaning Up Pasted Documents",
        description:
          "Remove blank lines left behind when copying text out of a Word document, PDF, or email into a plain-text field.",
      },
      {
        title: "Tidying Code & Config Files",
        description:
          "Delete empty lines from source files, config files, or log exports to make them shorter and easier to scan.",
      },
      {
        title: "Preparing Lists for Import",
        description:
          "Strip stray blank rows from a list of names, emails, or values before importing it into a spreadsheet or database.",
      },
      {
        title: "Formatting Content for Publishing",
        description:
          "Delete empty lines online before pasting content into a CMS, markdown file, or documentation page.",
      },
    ],
    faqs: [
      {
        question: "What are empty or blank lines?",
        answer:
          "An empty (or blank) line is any line in your text with no content — either completely empty or containing only spaces or tabs. They're different from the normal line breaks that separate lines of real content, which this tool always keeps.",
      },
      {
        question: "How do I remove blank lines from text online?",
        answer:
          "Paste your text into the input box — every empty or whitespace-only line is removed automatically as you type, with nothing to click or upload.",
      },
      {
        question: "Does this tool remove lines that only contain spaces or tabs?",
        answer:
          "Yes. Any line that's completely empty, or contains only spaces or tabs, is treated as a blank line and removed.",
      },
      {
        question: "Will it change the content of my other lines?",
        answer:
          "No. Every line that isn't empty is kept exactly as written — this tool only deletes empty lines, it never trims or rewrites the lines you keep.",
      },
      {
        question: "What's the difference between removing empty lines and removing extra spaces?",
        answer:
          "Removing empty lines deletes entire blank rows from your text, while removing extra spaces collapses repeated spaces and tabs within a line instead. If you need the latter, CleanTextly's Remove Extra Spaces tool handles that separately.",
      },
      {
        question: "Does removing empty lines merge my remaining lines together?",
        answer:
          "No. Blank lines are deleted, but your remaining lines stay on their own separate lines — this tool removes empty lines, it doesn't join lines together. Use the Remove Line Breaks tool if you want to join lines into one paragraph.",
      },
      {
        question: "Does it preserve the order of my remaining lines?",
        answer:
          "Yes. Lines that survive keep the exact same relative order they had in your original text.",
      },
      {
        question: "Does it work with Windows, Mac, and Unix line endings?",
        answer:
          "Yes. CRLF (Windows), CR (old Mac), and LF (Unix) line endings are all recognized correctly, even if a single file mixes more than one.",
      },
      {
        question: "Can I use this with text copied from Word, PDF, or spreadsheets?",
        answer:
          "Yes. Text copied from a Word document, PDF, spreadsheet, or email often carries stray blank lines, and this tool removes them the same way it handles any other pasted text — entirely in your browser.",
      },
      {
        question: "Can I use this as an online empty line remover for large files?",
        answer:
          "Yes. Processing happens instantly in your browser and comfortably handles large documents with tens of thousands of lines.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. All processing happens entirely in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/remove-extra-spaces",
      "/tools/remove-line-breaks",
      "/tools/find-and-replace",
      "/tools/remove-duplicate-lines",
    ],
  },
  "/tools/find-and-replace": {
    introduction:
      "CleanTextly's Find and Replace tool lets you find and replace text online instantly — paste your content, enter the words, phrases, or characters to find and what to replace them with, and every occurrence updates live as you type. This text replacer handles cleaning up a document, updating placeholder text, or fixing a recurring typo, entirely in your browser with no waiting and nothing uploaded.",
    features: [
      {
        title: "Instant, Live Replacement",
        description:
          "Every occurrence is replaced as you type — there's no button to click and no submit step.",
      },
      {
        title: "Match Case & Match Whole Word",
        description:
          "Toggle case-sensitive matching, or restrict replacements to whole words so \"cat\" won't touch \"category\" or \"cats\".",
      },
      {
        title: "Live Occurrence Counts",
        description:
          "See exactly how many matches were found and replaced, updating in real time as you refine your search.",
      },
      {
        title: "Preserves Everything Else Exactly",
        description:
          "Every character outside your matches — spacing, indentation, line endings, Unicode, and emoji — is kept exactly as written.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to search into the Input box.",
      },
      {
        title: "Enter what to find and replace",
        description:
          "Type the text to find and the text to replace it with — the output updates instantly.",
      },
      {
        title: "Adjust match options if needed",
        description:
          'Enable "Match Case" for case-sensitive matching, or "Match Whole Word" to avoid partial-word matches.',
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy the updated text to your clipboard, paste directly from your clipboard into the input, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Replacing a Repeated Word",
      inputLabel: "Input",
      outputLabel: "Output",
      input: "The cat sat next to the cat while another cat watched.",
      output: "The dog sat next to the dog while another dog watched.",
    },
    useCases: [
      {
        title: "Updating Placeholder Text",
        description:
          "Replace placeholder names, dates, or values across a document or template in one pass.",
      },
      {
        title: "Fixing Repeated Typos",
        description:
          "Correct a misspelled word or name everywhere it appears in a block of text at once.",
      },
      {
        title: "Cleaning Up Copied Content",
        description:
          "Replace curly quotes, stray characters, or inconsistent terms after pasting text from another source.",
      },
      {
        title: "Preparing Text for Publishing",
        description:
          "Swap out draft terminology, brand names, or formatting artifacts before publishing content.",
      },
    ],
    faqs: [
      {
        question: "How do I find and replace text online with this tool?",
        answer:
          'Paste your text into the Input box, type the text to find and what to replace it with, and every occurrence updates instantly — there\'s no "Replace" button to click.',
      },
      {
        question: "What does Match Whole Word do?",
        answer:
          'When enabled, only standalone words are matched — searching for "cat" won\'t match "cats" or "category". It works correctly with accented letters and non-Latin scripts, not just plain English.',
      },
      {
        question: "Is the search case-sensitive?",
        answer:
          'By default, no — "Cat" and "cat" are treated the same. Turn on "Match Case" to only replace text that matches the exact capitalization.',
      },
      {
        question: "Can I use this tool to remove text instead of replacing it?",
        answer:
          'Yes. Leave "Replace With" empty and every match of your "Find" text is deleted instead of being swapped for something else — a quick way to strip out repeated words, phrases, or stray characters.',
      },
      {
        question: "Does this text replacer support regular expressions?",
        answer:
          'No — this tool always matches your "Find" text literally, so characters like "." or "$" are treated as plain text rather than pattern syntax. If you need pattern-based matching, CleanTextly\'s Regex Tester lets you build and test regular expressions separately.',
      },
      {
        question: "Will it change anything other than my matches?",
        answer:
          "No. Every character outside of what you're replacing — spacing, line breaks, Unicode, and emoji — is preserved exactly as written.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. All find and replace processing happens entirely in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/regex-tester",
      "/tools/remove-extra-spaces",
      "/tools/remove-duplicate-lines",
    ],
  },
  "/tools/remove-extra-spaces": {
    introduction:
      "CleanTextly's free online Remove Extra Spaces tool cleans unwanted spacing in plain text. Collapse repeated spaces and tabs, trim leading and trailing spaces on every line, remove all spaces and tabs while keeping line breaks, or remove all whitespace to join text into one string. Paste text copied from Word, PDFs, spreadsheets, emails, or web pages and see the result instantly. Processing stays in your browser, so your text is never uploaded.",
    features: [
      {
        title: "Four Text Cleanup Modes",
        description:
          "Choose Collapse Extra Spaces, Trim Leading & Trailing Spaces, Remove All Spaces, or Remove All Whitespace to match the cleanup you need.",
      },
      {
        title: "Trim Line Edges Without Changing Word Spacing",
        description:
          "Remove spaces and tabs from the beginning and end of each line while preserving every internal space, tab, and original line break.",
      },
      {
        title: "Preserves Paragraphs When Cleaning",
        description:
          "The collapse and trim modes preserve line breaks and blank paragraphs. The trim mode also keeps the original LF, CRLF, or CR line-ending characters.",
      },
      {
        title: "Live Output & Text Statistics",
        description:
          "The cleaned result and input/output character and word counts update immediately as you type or switch modes.",
      },
      {
        title: "Copy, Paste & Download",
        description:
          "Copy the cleaned text, paste from your clipboard, or download the output as a .txt file.",
      },
      {
        title: "Private Browser-Based Processing",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored on CleanTextly's servers.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to clean up into the Input box.",
      },
      {
        title: "Choose a cleanup mode",
        description:
          "Select Collapse Extra Spaces to reduce repeated spacing, Trim Leading & Trailing Spaces to clean line edges, Remove All Spaces to delete spaces and tabs, or Remove All Whitespace to remove line breaks too.",
      },
      {
        title: "Review the live result",
        description:
          "The output and input/output character and word counts update as you type or change the cleanup mode.",
      },
      {
        title: "Copy or download",
        description:
          "Copy the cleaned text, paste new text into the input, or download the result as a .txt file.",
      },
    ],
    example: {
      title: "Trim Spaces at the Start and End of Each Line",
      inputLabel: "Text with extra spaces",
      outputLabel: "Trimmed text",
      input: "   Hello   world   \n\tCleanTextly   tool  \n  Keep   internal spacing  ",
      output: "Hello   world   \nCleanTextly   tool  \nKeep   internal spacing",
    },
    useCases: [
      {
        title: "Removing Leading and Trailing Spaces",
        description:
          "Trim accidental spaces or tabs before and after each line without changing the spacing between words.",
      },
      {
        title: "Cleaning Text Copied From Documents",
        description:
          "Collapse repeated spaces and tabs left behind when copying text out of Word documents, PDFs, or other sources.",
      },
      {
        title: "Cleaning Spreadsheet Data",
        description:
          "Trim line-edge whitespace from copied spreadsheet values while preserving intentional spaces inside names, labels, and phrases.",
      },
      {
        title: "Removing Spaces From Data",
        description:
          "Delete all spaces and tabs from identifiers, codes, or values while keeping the original line structure.",
      },
      {
        title: "Joining Text Without Whitespace",
        description:
          "Remove all whitespace, including line breaks, when you need to join text into one continuous string.",
      },
      {
        title: "Preparing Content for Publishing",
        description:
          "Clean up inconsistent spacing before pasting text into a CMS, Markdown file, email, or documentation page.",
      },
    ],
    faqs: [
      {
        question: "How do I remove extra spaces from text online?",
        answer:
          "Paste your text into the Input box and choose Collapse Extra Spaces. Repeated spaces and tabs are reduced to one space automatically, while line breaks remain in place.",
      },
      {
        question: "How do I remove leading and trailing spaces from text?",
        answer:
          "Choose Trim Leading & Trailing Spaces. The tool removes ordinary spaces and tabs from the beginning and end of each line, while keeping internal spacing and line breaks unchanged.",
      },
      {
        question: "How do I remove spaces at the beginning or end of every line?",
        answer:
          "Select Trim Leading & Trailing Spaces to trim each line independently. This is useful for cleaning copied lists, spreadsheet data, and multi-line text without joining words together.",
      },
      {
        question: "Does trimming remove multiple spaces between words?",
        answer:
          "No. Trim Leading & Trailing Spaces only removes spaces and tabs at the start and end of each line. Internal spaces and tabs are preserved exactly. Choose Collapse Extra Spaces if you also want repeated internal spaces reduced to one.",
      },
      {
        question: "How do I remove double spaces between words?",
        answer:
          "Select Collapse Extra Spaces. The tool reduces repeated spaces or tabs between words to one space, while keeping line breaks and paragraph structure.",
      },
      {
        question: "How do I remove all spaces from text?",
        answer:
          "Choose Remove All Spaces. The tool deletes ordinary spaces and tabs throughout your text but keeps line breaks, so separate lines remain separate.",
      },
      {
        question: "How do I remove all whitespace from text?",
        answer:
          "Choose Remove All Whitespace to delete spaces, tabs, and line breaks, joining the remaining characters into one continuous string.",
      },
      {
        question: "Can I remove spaces from text without deleting line breaks?",
        answer:
          "Yes. Choose Remove All Spaces to delete ordinary spaces and tabs while keeping line breaks. To preserve internal spaces but trim line edges, choose Trim Leading & Trailing Spaces. To keep one space between words, choose Collapse Extra Spaces.",
      },
      {
        question: "What's the difference between the four cleanup modes?",
        answer:
          "Collapse Extra Spaces reduces repeated spaces and tabs to one. Trim Leading & Trailing Spaces removes only spaces and tabs at the start and end of each line. Remove All Spaces deletes spaces and tabs but keeps line breaks. Remove All Whitespace deletes spaces, tabs, and line breaks.",
      },
      {
        question: "Will the default mode remove blank lines or merge my paragraphs?",
        answer:
          "No. Collapse Extra Spaces cleans horizontal spacing within each line and leaves paragraph breaks in place. Trim Leading & Trailing Spaces also preserves line breaks. Remove All Whitespace is the option that removes line breaks.",
      },
      {
        question: "Can I clean text copied from Excel, Word, PDFs, or spreadsheets?",
        answer:
          "Yes. Paste text from Excel, Word, PDFs, or another source, then choose the cleanup mode that matches the result you need. Processing happens in your browser.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. All processing happens entirely in your browser. Your text is never sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/remove-empty-lines",
      "/tools/remove-duplicate-lines",
      "/tools/remove-line-breaks",
      "/tools/find-and-replace",
      "/tools/text-reverser",
      "/tools/case-converter",
    ],
  },
  "/tools/remove-line-breaks": {
    introduction:
      "CleanTextly's Remove Line Breaks tool lets you remove line breaks from text online instantly, joining separate lines into one continuous paragraph. Paste in text copied from a PDF, a Word document, or anywhere else lines got split up, and every line break — LF, CRLF, or CR, however many in a row — is replaced with a single space as you type. This line break remover never joins words together without a space, and it never touches ordinary spacing elsewhere in your text.",
    features: [
      {
        title: "Removes Every Line Break Style",
        description:
          "Unix (LF), Windows (CRLF), and old Mac (CR) line breaks are all detected and removed correctly, even when mixed in the same text.",
      },
      {
        title: "Joins Lines Without Merging Words",
        description:
          "Each removed line break becomes a single space, so \"Hello\" and \"World\" on separate lines always come out as \"Hello World\", never \"HelloWorld\".",
      },
      {
        title: "No Accidental Double Spaces",
        description:
          "Spaces or tabs sitting right next to a line break are absorbed into that same single space, instead of leaving extra spacing behind.",
      },
      {
        title: "Leaves Ordinary Spacing Alone",
        description:
          "This tool only removes new lines — spaces and tabs that aren't next to a line break are left exactly as you typed them.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text",
        description: "Add the text you want to join into the Input box.",
      },
      {
        title: "Watch line breaks disappear",
        description:
          "Every line break is replaced with a single space instantly as you type — there's nothing to run.",
      },
      {
        title: "Review the live statistics",
        description:
          "See exactly how many line breaks were removed, along with character and word counts, updating in real time.",
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy the joined text to your clipboard, paste directly from your clipboard into the input, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Joining a Multi-Line Paragraph",
      input: "This is a\nmulti-line\nparagraph.",
      output: "This is a multi-line paragraph.",
    },
    useCases: [
      {
        title: "Cleaning Text Copied From PDFs",
        description:
          "PDFs often break lines at a fixed width — join them back into flowing paragraphs after copying the text out.",
      },
      {
        title: "Fixing Text Copied From Word or Documents",
        description:
          "Remove the line breaks left behind when copying paragraphs out of a word processor into a plain-text field.",
      },
      {
        title: "Preparing Single-Line Values",
        description:
          "Turn a multi-line address, note, or description into a single line for a spreadsheet cell or form field.",
      },
      {
        title: "Cleaning Up Song Lyrics or Poetry Line Breaks",
        description:
          "Join line-broken text into a single paragraph before searching, comparing, or reformatting it elsewhere.",
      },
    ],
    faqs: [
      {
        question: "What is a line break?",
        answer:
          "A line break is the invisible character that starts a new line — written as LF, CRLF, or CR depending on the operating system that created the text.",
      },
      {
        question: "Does this tool remove blank lines?",
        answer:
          "Blank lines are made of consecutive line breaks, and this tool removes all of them the same way — a run of one or more line breaks, blank lines included, always collapses to a single space rather than leaving extra gaps.",
      },
      {
        question: "Will removing line breaks join my words together?",
        answer:
          "No. Every removed line break is replaced with a space, so words that were on separate lines always end up separated by exactly one space, never joined directly together.",
      },
      {
        question: "Does this remove spaces from my text?",
        answer:
          "No. This tool only removes line breaks. Ordinary spaces and tabs that aren't sitting next to a line break are left completely untouched — for cleaning up extra spaces elsewhere in your text, use the Remove Extra Spaces tool instead.",
      },
      {
        question: "Does it work with text copied from Word, PDFs, or other documents?",
        answer:
          "Yes. Text copied from documents, PDFs, and word processors often carries line breaks in the middle of paragraphs, and this tool joins them back into flowing text right in your browser.",
      },
      {
        question: "Is the tool free?",
        answer:
          "Yes. This tool, like every other tool on CleanTextly, is completely free to use with no sign-up required.",
      },
    ],
    relatedTools: [
      "/tools/remove-extra-spaces",
      "/tools/remove-empty-lines",
      "/tools/remove-duplicate-lines",
    ],
  },
  "/tools/line-counter": {
    introduction:
      "CleanTextly's Line Counter lets you count lines in text online instantly — paste or type your text, and the line count updates live as you go. It works with any pasted or typed text, counts blank lines the same as any other line, and never modifies what you paste. Whether you need a quick line count for a script, a document, a list, or a block of code, this line counter online tool gives you an accurate number in real time, without uploading anything.",
    features: [
      {
        title: "Instant Line Count",
        description:
          "The number of lines updates live as you type or paste — there's nothing to click or run.",
      },
      {
        title: "Counts Blank Lines Too",
        description:
          "A blank line between two paragraphs counts as its own line, exactly like any line with text on it.",
      },
      {
        title: "Supports Every Line Ending",
        description:
          "Unix (LF), Windows (CRLF), and old Mac (CR) line endings are all recognized correctly, with CRLF always counted as a single line break.",
      },
      {
        title: "Never Modifies Your Text",
        description:
          "This is a counting tool only — your input is never trimmed, reformatted, or changed in any way.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste or type your text",
        description: "Add the text you want to count lines in into the Input box.",
      },
      {
        title: "Watch the line count update live",
        description:
          "The Lines statistic recalculates instantly as you type or paste — there's no button to click.",
      },
      {
        title: "Check the other statistics",
        description:
          "Character and word counts update alongside the line count for a fuller picture of your text.",
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy your text to your clipboard, paste directly from your clipboard into the input, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Counting Lines in a Short List",
      inputLabel: "Input",
      outputLabel: "Result",
      input: "Hello\nWorld\nAgain",
      output: "Lines: 3",
    },
    useCases: [
      {
        title: "Checking Script or Code Length",
        description:
          "Quickly count lines in a code snippet, config file, or script pasted from an editor.",
      },
      {
        title: "Counting Items in a List",
        description:
          "Count how many lines are in a list of names, emails, or values before importing or processing it.",
      },
      {
        title: "Verifying Line Limits",
        description:
          "Check that a block of text fits within a line-count limit required by a form, submission, or document template.",
      },
      {
        title: "Reviewing Pasted Documents",
        description:
          "Get an instant line count for text copied from a document, email, or spreadsheet without opening another app.",
      },
    ],
    faqs: [
      {
        question: "What is a line counter?",
        answer:
          "A line counter is a tool that counts how many lines a piece of text contains, based on where line breaks occur — it's the online equivalent of counting rows in a text editor.",
      },
      {
        question: "How do I count lines in text?",
        answer:
          "Paste or type your text into the Input box, and the Lines statistic updates instantly — there's no button to click or file to upload.",
      },
      {
        question: "How does the Line Counter count lines?",
        answer:
          "It counts the number of segments your text is split into by line breaks. A single line with no breaks counts as 1 line, and each additional line break adds one more line to the count.",
      },
      {
        question: "What is the difference between line count and word count?",
        answer:
          "Line count measures how many lines your text is split into by line breaks, while word count measures how many words it contains regardless of how they're arranged across those lines. A single line can hold many words, so the two numbers are usually very different — this tool shows both side by side.",
      },
      {
        question: "Does the Line Counter count blank lines?",
        answer:
          "Yes. A blank line is still a line — for example, \"Hello\", a blank line, then \"World\" counts as 3 lines in total, not 2.",
      },
      {
        question: "Can I count lines online without installing software?",
        answer:
          "Yes. This tool runs entirely in your browser, so you can count lines online instantly without installing anything or creating an account.",
      },
      {
        question: "Does it work with text copied from documents?",
        answer:
          "Yes. You can paste text from a Word document, PDF, spreadsheet, or any other source directly into the Input box — or use the Paste button to insert it from your clipboard automatically — and the line count updates immediately.",
      },
      {
        question: "Does it support different line endings such as Windows CRLF?",
        answer:
          "Yes. Windows-style CRLF, Unix-style LF, and old Mac-style CR line endings are all recognized correctly, and a CRLF pair always counts as a single line break, never two.",
      },
      {
        question: "Is my text uploaded to a server?",
        answer:
          "No. All counting happens entirely in your browser. Your text is never sent to a server, logged, or stored.",
      },
    ],
    relatedTools: [
      "/tools/remove-empty-lines",
      "/tools/remove-extra-spaces",
      "/tools/character-counter",
      "/tools/word-counter",
      "/tools/reading-time-calculator",
    ],
  },
  "/tools/reading-time-calculator": {
    introduction:
      "CleanTextly's Reading Time Calculator estimates how long it takes to read any piece of text — right in your browser. Paste an article, blog post, or script, and it instantly shows word count, character count, sentence count, and paragraph count, alongside an estimated reading time based on your chosen reading speed. Switch between Slow, Average, and Fast presets, or enter a custom words-per-minute (WPM) value, and every number updates immediately as you type or adjust the speed.",
    features: [
      {
        title: "Live Reading-Time Estimate",
        description:
          "Estimated reading time updates instantly as you type, paste, or adjust the reading speed — there's no button to click.",
      },
      {
        title: "Slow, Average & Fast Presets, Plus Custom WPM",
        description:
          "Choose Slow (150 WPM), Average (238 WPM), or Fast (300 WPM), or type any custom words-per-minute value of your own.",
      },
      {
        title: "Full Text Statistics",
        description:
          "See word count, character count, sentence count, and paragraph count alongside the reading-time estimate.",
      },
      {
        title: "Estimated Speaking Time",
        description:
          "A separate, adjustable estimate (183 WPM by default) based on the reported English oral-reading average; use your own pace for presentations or conversational speaking.",
      },
      {
        title: "Human-Readable Duration",
        description:
          'Results are shown as "2 min 30 sec" rather than a decimal, with seconds, minutes, or hours used depending on the length of the text.',
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste or type your text",
        description: "Add the text you want to estimate reading time for into the input box.",
      },
      {
        title: "Choose a reading speed",
        description:
          "Pick Slow, Average, or Fast, or enter your own custom words-per-minute value.",
      },
      {
        title: "Read the live estimate",
        description:
          "Estimated Reading Time, Estimated Speaking Time, and every text statistic update instantly.",
      },
      {
        title: "Copy or clear",
        description:
          "Copy your original text with one click, or clear the input to start over.",
      },
    ],
    example: {
      title: "Estimating Reading Time for a Short Paragraph",
      inputLabel: "Sample Text",
      outputLabel: "Live Result",
      input:
        "CleanTextly's Reading Time Calculator estimates how long it takes to read any piece of text. Paste an article, an email, or a set of instructions, and the tool instantly shows word count, character count, sentence count, paragraph count, and an estimated reading time based on your chosen reading speed.",
      output:
        "Words: 49\nCharacters: 303\nSentences: 2\nParagraphs: 1\nEstimated Reading Time: 12 sec\nBased on 238 words per minute",
    },
    useCases: [
      {
        title: "Estimating Blog Post & Article Reading Time",
        description:
          "Check how long a draft will take readers to get through before publishing it.",
      },
      {
        title: "Timing Scripts & Presentations",
        description:
          "Use the speaking-time estimate to check whether a script or speech fits a target time slot.",
      },
      {
        title: "Planning Newsletter & Email Content",
        description:
          "Gauge how long a newsletter or email will take to read so it matches your audience's attention span.",
      },
      {
        title: "Comparing Reading Speeds",
        description:
          "Switch between Slow, Average, and Fast presets to see how reading time changes for different kinds of readers.",
      },
    ],
    faqs: [
      {
        question: "What is a reading time calculator?",
        answer:
          "A reading time calculator estimates how long it will take an average reader to read a piece of text, based on its word count and a chosen reading speed measured in words per minute (WPM).",
      },
      {
        question: "How long will it take to read my text?",
        answer:
          "Paste your text into the calculator to see an instant estimate. The time is based on your word count and selected reading speed in words per minute (WPM). Choose a preset or enter a custom speed to adjust the estimate to your pace.",
      },
      {
        question: "How is reading time calculated?",
        answer:
          "Reading time is calculated by dividing the word count by a reading speed in words per minute, then converting the result into seconds: (words ÷ WPM) × 60. For example, 500 words at 238 WPM works out to about 2 min 6 sec.",
      },
      {
        question: "What reading speed should I use?",
        answer:
          "238 words per minute is the reported average adult silent reading rate for English non-fiction in a 2019 meta-analysis. It is the default here; use the Slow (150 WPM) or Fast (300 WPM) presets, or a custom value, for a different pace. The research average is not a prediction for every reader or language.",
      },
      {
        question: "What is WPM?",
        answer:
          "WPM stands for words per minute — a measure of reading (or speaking) speed. A higher WPM means text is read faster, producing a shorter estimated reading time for the same word count.",
      },
      {
        question: "How long does it take to read 1,000 words?",
        answer:
          "At the default 238 WPM English non-fiction average, 1,000 words takes about 4 min 12 sec to read. At 150 WPM it's about 6 min 40 sec, and at 300 WPM it's about 3 min 20 sec.",
      },
      {
        question: "How long does it take to read 2,000 words?",
        answer:
          "At the default 238 WPM English non-fiction average, 2,000 words takes about 8 min 24 sec to read. At 150 WPM that's roughly 13 min 20 sec, and at 300 WPM about 6 min 40 sec.",
      },
      {
        question: "Can I calculate reading time for an article or blog post?",
        answer:
          "Yes. Paste the full text of an article, blog post, or any other document into the input box to get its word count and estimated reading time.",
      },
      {
        question: "Is the reading time estimate exact?",
        answer:
          "No — it's an estimate based on word count and reading speed only. Actual reading time varies with the difficulty of the text, how familiar you are with the subject, distractions, and each individual's own reading speed.",
      },
      {
        question: "Can I calculate speaking time too?",
        answer:
          "Yes. Estimated Speaking Time is shown alongside reading time, using a default oral-reading speed of 183 words per minute that you can also adjust. This is a research average for English oral reading, not a universal presentation or conversation rate.",
      },
      {
        question: "Is my text uploaded anywhere?",
        answer:
          "No. All calculations happen entirely in your browser. Your text is never uploaded, logged, or stored.",
      },
    ],
    relatedTools: [
      "/tools/word-counter",
      "/tools/character-counter",
      "/tools/line-counter",
      "/tools/remove-extra-spaces",
      "/tools/remove-empty-lines",
    ],
  },
  "/tools/text-reverser": {
    introduction:
      "Use this free text reverser to reverse text online instantly. Choose Reverse Text to flip every character, Reverse Words to change word order, Reverse Each Word to spell each word backwards, or Reverse Lines to move the last line to the top. The result updates as you type, and all processing happens in your browser — your text is never uploaded.",
    features: [
      {
        title: "Reverse Text",
        description:
          'Reverses the entire text character by character, so "Hello World" becomes "dlroW olleH".',
      },
      {
        title: "Reverse Words",
        description:
          'Keeps each word intact but flips their order, so "Hello World from CleanTextly" becomes "CleanTextly from World Hello".',
      },
      {
        title: "Reverse Each Word",
        description:
          'Keeps word order intact but reverses the letters within each word, so "Hello World" becomes "olleH dlroW".',
      },
      {
        title: "Reverse Lines",
        description:
          "Reverses the order of lines in multi-line text, useful for flipping lists, logs, or any line-by-line content.",
      },
      {
        title: "Unicode & Emoji Safe",
        description:
          "Text mode reverses visible characters (grapheme clusters), keeping family emoji, skin-tone emoji, flags, combining accents, and Indic-script character sequences together.",
      },
      {
        title: "Live Preview, Copy & Download",
        description:
          "See the reversed result update as you type or change modes, then copy it or download the output as a plain-text file.",
      },
    ],
    howToUse: [
      {
        title: "Paste or type your text",
        description: "Add the text you want to reverse into the Input box.",
      },
      {
        title: "Choose a reversal mode",
        description:
          "Select Reverse Text, Reverse Words, Reverse Each Word, or Reverse Lines from the Reversal Mode dropdown.",
      },
      {
        title: "Review the live output",
        description:
          "The reversed result updates instantly as you type or switch modes — there's nothing to run.",
      },
      {
        title: "Copy, paste, or download",
        description:
          "Copy the reversed text to your clipboard, paste directly from your clipboard into the input, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Reversing a Sentence",
      input: "Hello World",
      output: "dlroW olleH",
    },
    useCases: [
      {
        title: "Word Games & Puzzles",
        description:
          "Create reversed words or phrases for word games, puzzles, or riddles.",
      },
      {
        title: "Checking Palindromes",
        description:
          "Reverse a word or phrase to check whether it reads the same forwards and backwards.",
      },
      {
        title: "Creative & Social Content",
        description:
          "Generate reversed text for captions, usernames, or novelty messages.",
      },
      {
        title: "Reordering Lists or Logs",
        description:
          "Use Reverse Lines to flip the order of a list, changelog, or log file without retyping it.",
      },
    ],
    faqs: [
      {
        question: "What is a text reverser?",
        answer:
          "A text reverser is a tool that flips text — the full text, the order of its words, the letters in each word, or the order of its lines — depending on the mode you choose.",
      },
      {
        question: "How do I reverse text online?",
        answer:
          "Paste or type your text into the Input box and pick a reversal mode — the reversed result appears instantly, with no button to click.",
      },
      {
        question: "What's the difference between Reverse Text and Reverse Words?",
        answer:
          'Reverse Text flips every character in the text, including spaces, so "Hello World" becomes "dlroW olleH". Reverse Words keeps each word spelled normally but flips their order, so the same input becomes "World Hello".',
      },
      {
        question: "Can I reverse each word separately?",
        answer:
          'Yes. Reverse Each Word keeps the words in their original order but reverses the letters inside each one, so "Hello World" becomes "olleH dlroW".',
      },
      {
        question: "Can I reverse multiple lines at once?",
        answer:
          "Yes. Reverse Lines flips the order of all lines in your text at once, including blank lines, while leaving the text within each line untouched.",
      },
      {
        question: "Does the text reverser work with Unicode and emojis?",
        answer:
          "Yes. Reversal uses Unicode grapheme clusters, so multi-code-point characters such as family emoji, skin-tone emoji, combining accents, and Indic-script character sequences stay together.",
      },
      {
        question: "How do I write text backwards online?",
        answer:
          "Paste or type your text into the input box and keep Reverse Text selected. The tool puts the last visible character first and updates the output immediately. Choose another mode if you only want to reverse word order, each word, or the lines.",
      },
      {
        question: "Can I reverse the order of words without spelling them backwards?",
        answer:
          "Yes. Select Reverse Words. Each word keeps its original spelling, but the words change order on each line. For example, \"one two three\" becomes \"three two one\".",
      },
      {
        question: "Does a text reverser turn letters upside down or mirror them?",
        answer:
          "No. This tool changes the order of characters; it does not replace letters with upside-down or mirror-lookalike symbols. Use an upside-down text generator if you want stylized, rotated-looking characters.",
      },
      {
        question: "Can I reverse Arabic or Hebrew text?",
        answer:
          "The tool reverses the stored order of visible characters. Arabic and Hebrew use right-to-left display rules, so the result may look unexpected when the browser lays it out. Reversing text does not convert its writing direction.",
      },
      {
        question: "Is this text reverser free?",
        answer:
          "Yes. This tool, like every other tool on CleanTextly, is completely free to use with no sign-up required.",
      },
      {
        question: "Is my text uploaded or stored?",
        answer:
          "No. All reversal happens entirely in your browser using JavaScript — your text is never sent to a server or stored anywhere.",
      },
    ],
    relatedTools: [
      "/tools/case-converter",
      "/tools/text-sorter",
      "/tools/word-counter",
    ],
  },
  "/tools/url-encoder-decoder": {
    introduction:
      "CleanTextly's URL Encoder & Decoder converts text and URLs to and from percent-encoded (URL-safe) format entirely in your browser. Encode a query parameter with encodeURIComponent, encode a full link while keeping its structure intact with encodeURI, or decode an already-encoded string back to readable text — all instantly, with nothing uploaded to a server.",
    features: [
      {
        title: "Encode URI Component",
        description:
          'Escapes every reserved character — including &, =, ?, and / — so it\'s safe to use inside a query string or URL segment, e.g. "hello world" becomes "hello%20world".',
      },
      {
        title: "Encode Full URI",
        description:
          "Leaves URL-structure characters like :, /, ?, #, &, and = untouched while still escaping spaces and other unsafe characters, so a complete URL stays valid after encoding.",
      },
      {
        title: "Decode Either Format",
        description:
          "Reverses percent-encoded text back to its original characters, matching whichever encoding type — URI or URI Component — was used to encode it.",
      },
      {
        title: "Unicode & Emoji Safe",
        description:
          "Encodes and decodes multi-byte Unicode characters and emoji correctly, since encoding operates on UTF-8 byte sequences.",
      },
      {
        title: "Clear Error Messages",
        description:
          "If the input contains an invalid percent-encoded sequence, the tool shows a clear error message instead of crashing or silently producing garbage output.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text or URL",
        description:
          "Add the text, URL, or query string you want to encode or decode into the Input box.",
      },
      {
        title: "Choose Encode or Decode",
        description:
          "Select Encode to percent-encode your input, or Decode to convert an already-encoded string back to plain text.",
      },
      {
        title: "Pick an encoding type",
        description:
          "Choose URI Component for query parameters or arbitrary text, or Full URI to keep a complete URL's structure intact.",
      },
      {
        title: "Copy, swap, or download",
        description:
          "Copy the result to your clipboard, use Swap to reverse the operation, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Encoding a Query Parameter",
      input: "hello world",
      output: "hello%20world",
    },
    useCases: [
      {
        title: "Building Query Strings",
        description:
          "Encode parameter values before appending them to a URL, so spaces and special characters don't break the link.",
      },
      {
        title: "Debugging URLs",
        description: "Decode a percent-encoded URL to see exactly what data it contains.",
      },
      {
        title: "API Requests",
        description: "Prepare user input for safe inclusion in API request URLs.",
      },
      {
        title: "Sharing Links",
        description:
          "Encode text containing spaces or symbols before sharing it as part of a link.",
      },
    ],
    faqs: [
      {
        question: "What is URL encoding?",
        answer:
          "URL encoding (percent-encoding) replaces characters that aren't allowed in a URL — like spaces or & — with a % followed by their hex code, so text can be safely included in a URL.",
      },
      {
        question: "What's the difference between encodeURI and encodeURIComponent?",
        answer:
          "encodeURI keeps URL-structure characters like :, /, ?, #, &, and = intact so a whole URL stays valid, while encodeURIComponent escapes those same characters too, since a single query value or piece of text shouldn't be interpreted as URL structure.",
      },
      {
        question: "When should I use URI Component instead of Full URI?",
        answer:
          "Use URI Component when encoding a single query parameter, form value, or arbitrary text. Use Full URI only when encoding an entire, already-structured URL.",
      },
      {
        question: "Why did decoding show an error?",
        answer:
          "Decoding fails if the input contains a % that isn't followed by a valid two-digit hex code, or is missing part of a multi-byte Unicode sequence — that means the text isn't validly encoded.",
      },
      {
        question: "Does this tool handle emoji and other Unicode characters?",
        answer:
          "Yes. Encoding and decoding operate on UTF-8 byte sequences, so emoji and non-Latin characters encode and decode correctly.",
      },
      {
        question: "Is this URL encoder free?",
        answer:
          "Yes. Like every tool on CleanTextly, it's completely free to use with no sign-up required.",
      },
      {
        question: "Is my URL or text uploaded anywhere?",
        answer:
          "No. All encoding and decoding happens entirely in your browser using JavaScript — nothing is sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/find-and-replace",
      "/tools/character-counter",
      "/tools/case-converter",
    ],
  },
  "/tools/base64-encoder-decoder": {
    introduction:
      "CleanTextly's Base64 Encoder & Decoder converts text to Base64 and decodes Base64 back to text, entirely in your browser. It's a fast, free online Base64 converter — paste a string, switch between encode and decode, and the result updates instantly, with correct support for Unicode text like emoji and non-Latin scripts. Base64 encoding is not encryption: it makes text safe to store or transmit in text-only formats, but it doesn't hide or protect its contents, since anyone can decode Base64 back to the original text just as easily.",
    features: [
      {
        title: "Encode Text to Base64",
        description:
          'Converts any text into Base64 for use in data URLs, config files, or systems that only accept plain text, e.g. "Hello World" becomes "SGVsbG8gV29ybGQ=".',
      },
      {
        title: "Decode Base64 to Text",
        description:
          "Converts a Base64 string back to its original, readable text — the standard way to decode base64 online.",
      },
      {
        title: "Unicode & Emoji Safe",
        description:
          "Encodes and decodes through the correct UTF-8 byte sequence rather than raw UTF-16 code units, so emoji, accented letters, and non-Latin scripts like Chinese, Korean, and Cyrillic round-trip correctly instead of breaking.",
      },
      {
        title: "Clear Error Messages",
        description:
          "If the input isn't valid Base64, or decodes to bytes that aren't valid text, the tool shows a clear error instead of crashing or silently producing garbled output.",
      },
      {
        title: "Whitespace-Tolerant Decoding",
        description:
          "Ignores line breaks and spaces in pasted Base64 input, since Base64 is often wrapped across multiple lines by email clients and other tools.",
      },
    ],
    howToUse: [
      {
        title: "Paste your text or Base64 string",
        description:
          "Add the text you want to encode, or the Base64 string you want to decode, into the Input box.",
      },
      {
        title: "Choose Encode or Decode",
        description:
          "Select Encode to convert text to Base64, or Decode to convert a Base64 string back to text.",
      },
      {
        title: "Review the live output",
        description:
          "The result updates instantly as you type — there's no button to click or page to reload.",
      },
      {
        title: "Copy, swap, or download",
        description:
          "Copy the result to your clipboard, use Swap to reverse the operation, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Encoding Text to Base64",
      input: "Hello World",
      output: "SGVsbG8gV29ybGQ=",
    },
    useCases: [
      {
        title: "Embedding Data in URLs or CSS",
        description:
          "Encode small text or binary-safe strings for use in data URLs, config files, or environment variables that only accept plain text.",
      },
      {
        title: "Debugging APIs & Tokens",
        description:
          "Decode a Base64-encoded API payload, JWT segment, or Basic Auth header to see exactly what data it contains.",
      },
      {
        title: "Working with Config & Log Files",
        description:
          "Decode Base64 values found in configuration files, environment variables, or log output back into readable text.",
      },
      {
        title: "Learning How Base64 Works",
        description:
          "Encode and decode simple examples to see exactly how text maps to Base64 characters and back.",
      },
    ],
    faqs: [
      {
        question: "What is Base64 encoding?",
        answer:
          "Base64 is a way of representing binary or text data using only 64 printable ASCII characters (A–Z, a–z, 0–9, +, /), so it can be safely stored or transmitted in systems that only support plain text.",
      },
      {
        question: "Is Base64 the same as encryption?",
        answer:
          "No. Base64 is an encoding scheme, not encryption — it doesn't use a key, and anyone can decode a Base64 string back to its original text with a tool like this one. Don't use Base64 to protect passwords, secrets, or sensitive data; use real encryption for that.",
      },
      {
        question: "How do I decode a Base64 string?",
        answer:
          'Paste the Base64 string into the Input box and select Decode — the original text appears instantly in the Output box.',
      },
      {
        question: "How do I encode text to Base64?",
        answer:
          "Paste your text into the Input box and select Encode — the Base64-encoded result appears instantly, ready to copy or download.",
      },
      {
        question: "Why did decoding show an error?",
        answer:
          "Decoding fails if the input contains characters outside the Base64 alphabet (A–Z, a–z, 0–9, +, /, =), has invalid padding, or decodes to bytes that don't form valid UTF-8 text — that means the input isn't a valid Base64-encoded string.",
      },
      {
        question: "Does this tool handle emoji and other Unicode characters?",
        answer:
          "Yes. Encoding and decoding both go through the correct UTF-8 byte representation, so emoji, accented letters, and non-Latin scripts encode and decode correctly instead of breaking.",
      },
      {
        question: "Is my text or Base64 data uploaded anywhere?",
        answer:
          "No. All encoding and decoding happens entirely in your browser using JavaScript — nothing is sent to a server or stored.",
      },
    ],
    relatedTools: [
      "/tools/url-encoder-decoder",
      "/tools/find-and-replace",
      "/tools/character-counter",
    ],
  },
  "/tools/html-encoder-decoder": {
    introduction:
      "CleanTextly's HTML Encoder & Decoder converts HTML special characters into HTML entities, and decodes HTML entities back into readable text — entirely in your browser. HTML encoding (also called HTML escaping) replaces characters like <, >, &, and \" with safe entity codes such as &lt;, &gt;, &amp;, and &quot; so they display as literal text instead of being interpreted as markup. Decoding reverses the process, turning named entities like &copy;, decimal codes like &#169;, and hex codes like &#xA9; back into their original characters.",
    features: [
      {
        title: "Encode HTML Special Characters",
        description:
          'Escapes <, >, &, ", and \' into their entity equivalents, e.g. `<div>` becomes `&lt;div&gt;`, so HTML-sensitive text can be safely displayed as plain text.',
      },
      {
        title: "Decode Named, Decimal & Hex Entities",
        description:
          "Decodes named entities like &amp; and &copy;, decimal entities like &#169;, and hexadecimal entities like &#xA9;, back into their original characters — including mixed content with several entity types at once.",
      },
      {
        title: "No Double-Encoding",
        description:
          'Recognizes text that\'s already a valid entity and leaves it alone, so encoding "&amp;" doesn\'t turn it into "&amp;amp;" — only genuinely unescaped ampersands are encoded.',
      },
      {
        title: "Unicode & Emoji Safe",
        description:
          "Encodes and decodes correctly alongside Unicode text and emoji, so multi-byte characters pass through unchanged instead of breaking.",
      },
      {
        title: "Displayed as Text, Never Rendered",
        description:
          "Input and output are always shown as plain text, never interpreted as live HTML — pasting a <script> tag displays it as text and never executes it.",
      },
      {
        title: "100% Private",
        description:
          "Everything runs locally in your browser. Your HTML is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Paste your HTML or entities",
        description:
          "Add the HTML/text you want to encode, or the HTML entities you want to decode, into the input box.",
      },
      {
        title: "Choose Encode or Decode",
        description:
          "Select Encode to convert special characters into HTML entities, or Decode to convert entities back into readable text.",
      },
      {
        title: "Review the live output",
        description:
          "The result updates instantly as you type — there's no button to click or page to reload.",
      },
      {
        title: "Copy, swap, or download",
        description:
          "Copy the result to your clipboard, use Swap to reverse the operation, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Encoding an HTML Snippet",
      input: '<div class="test">Hello & welcome</div>',
      output: "&lt;div class=&quot;test&quot;&gt;Hello &amp; welcome&lt;/div&gt;",
    },
    useCases: [
      {
        title: "Escaping User-Generated Content",
        description:
          "Encode text before displaying it inside an HTML page, so characters like < and & can't be mistaken for markup.",
      },
      {
        title: "Decoding API or Database Output",
        description:
          "Decode HTML entities that come back from an API response or database export, turning &amp; and &lt; back into readable & and <.",
      },
      {
        title: "Debugging HTML Snippets",
        description:
          "Encode a snippet of HTML so you can display and inspect its exact markup as visible text instead of having the browser render it.",
      },
      {
        title: "Preparing Text for HTML Documents",
        description:
          "Encode plain text containing quotes, ampersands, or angle brackets before embedding it in an HTML document or template.",
      },
    ],
    faqs: [
      {
        question: "What is HTML encoding?",
        answer:
          "HTML encoding — also called HTML escaping — replaces characters that have special meaning in HTML, like <, >, and &, with entity codes such as &lt;, &gt;, and &amp;, so they display as literal text instead of being interpreted as markup.",
      },
      {
        question: "What is HTML decoding?",
        answer:
          "HTML decoding is the reverse of encoding: it converts HTML entities — named (&amp;), decimal (&#38;), or hexadecimal (&#x26;) — back into the original characters they represent.",
      },
      {
        question: "What are HTML entities?",
        answer:
          "HTML entities are text sequences, starting with & and ending with ;, that represent a character that would otherwise be difficult or unsafe to include directly in HTML — for example &copy; for ©, or &#169; and &#xA9; for the same character using decimal and hex character codes.",
      },
      {
        question: "What characters need to be escaped in HTML?",
        answer:
          'The characters with special meaning in HTML markup are the ones that most need escaping: & (as &amp;), < (as &lt;), > (as &gt;), " (as &quot;), and \' (as &#39;) — especially inside attribute values or anywhere user-provided text is displayed.',
      },
      {
        question: "What is &amp; in HTML?",
        answer:
          "&amp; is the HTML entity for the ampersand character (&). It exists because a literal & can start an entity reference, so a standalone ampersand is normally escaped to &amp; to avoid ambiguity.",
      },
      {
        question: "How do I encode HTML online?",
        answer:
          "Paste your HTML or text into the input box and select Encode — CleanTextly instantly converts special characters into HTML entities, right in your browser, with no upload required.",
      },
      {
        question: "How do I decode HTML entities?",
        answer:
          "Paste text containing HTML entities into the input box and select Decode — named, decimal, and hexadecimal entities are converted back into their original characters instantly.",
      },
      {
        question: "What is the difference between HTML encoding and URL encoding?",
        answer:
          "HTML encoding escapes characters that have special meaning inside HTML markup, like <, >, and &, using entities such as &lt; and &amp;. URL encoding (percent-encoding) escapes characters that aren't allowed in a URL, like spaces, using %-prefixed codes such as %20 — it's a different encoding for a different context. Use CleanTextly's URL Encoder & Decoder for URLs and query parameters.",
      },
    ],
    relatedTools: [
      "/tools/url-encoder-decoder",
      "/tools/find-and-replace",
      "/tools/character-counter",
    ],
  },
  "/tools/regex-tester": {
    introduction:
      "CleanTextly's Regex Tester lets you test regular expressions instantly in your browser. Enter a pattern, choose your flags, and paste a test string — matches are highlighted live, along with their positions and capture groups, so you can check a regex or debug why it isn't matching without leaving the page. This is a JavaScript regex tester: patterns run through the browser's native RegExp engine, so syntax matches what you'd use in JavaScript or Node.js rather than PCRE, Python, or .NET regex.",
    features: [
      {
        title: "Live Match Highlighting",
        description:
          "Matches are highlighted directly in your test string as you type, so you can see exactly what your pattern does and doesn't catch.",
      },
      {
        title: "All Standard JavaScript Flags",
        description:
          "Toggle g (global), i (case insensitive), m (multiline), s (dot all), and u (Unicode) independently to test how each one changes the result.",
      },
      {
        title: "Match Details & Positions",
        description:
          "Every match shows its matched text and start/end position in the string, so you can check a regex or debug a pattern with precision.",
      },
      {
        title: "Capture Groups, Including Named Groups",
        description:
          "Numbered capture groups and named groups like (?<username>...) are broken out individually for every match, not just the overall match text.",
      },
      {
        title: "Clear Error Messages",
        description:
          "An invalid pattern — an unterminated character class, an unmatched parenthesis, and similar — shows a specific, readable error instead of crashing or failing silently.",
      },
      {
        title: "100% Private",
        description:
          "Your regex and test data are processed locally in your browser using JavaScript's built-in RegExp engine — nothing is ever sent to a server.",
      },
    ],
    howToUse: [
      {
        title: "Enter your pattern",
        description:
          'Type a regular expression into the Regex Pattern field — just the pattern itself, no need to wrap it in slashes like /pattern/.',
      },
      {
        title: "Choose your flags",
        description:
          "Check g to find every match instead of just the first, and add i, m, s, or u as your pattern needs.",
      },
      {
        title: "Paste your test string",
        description:
          "Add the text you want to check the regex against into the Test String box.",
      },
      {
        title: "Review the matches",
        description:
          "Matches are highlighted instantly, with match count, positions, and any capture groups listed below.",
      },
    ],
    example: {
      title: "Matching Email Addresses",
      inputLabel: "Pattern (with the g flag)",
      outputLabel: "Test String",
      input: "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}",
      output: "Contact john@example.com or jane@test.org for details.",
    },
    useCases: [
      {
        title: "Checking a Regex Before Using It",
        description:
          "Test a pattern against real examples before pasting it into your code, to confirm it matches what you expect and nothing else.",
      },
      {
        title: "Debugging Why a Pattern Doesn't Match",
        description:
          "See exactly which parts of your test string a regex catches, so you can spot a missing flag or an overly strict pattern quickly.",
      },
      {
        title: "Extracting Data with Capture Groups",
        description:
          "Use capture groups to check how a pattern splits a match into parts — like a username and domain from an email address — before wiring it into a script.",
      },
      {
        title: "Validating Input Formats",
        description:
          "Test whether values like usernames, dates, or hex colors match an expected pattern using the built-in common regex presets as a starting point.",
      },
    ],
    faqs: [
      {
        question: "What is a regex tester?",
        answer:
          "A regex tester is a tool that runs a regular expression against a piece of text and shows you which parts of the text it matches, so you can check whether a pattern works as intended.",
      },
      {
        question: "How do I test a regex?",
        answer:
          "Enter your pattern into the Regex Pattern field, choose any flags you need, and paste text into the Test String box — matches are highlighted instantly as you type.",
      },
      {
        question: "How do I test regex online?",
        answer:
          "CleanTextly's Regex Tester runs entirely in your browser, so you can test a pattern online without installing anything or sending your data anywhere.",
      },
      {
        question: "How do I check if a string matches a regex?",
        answer:
          'Enter the pattern and paste the string into Test String. If the pattern matches, it\'s highlighted and listed under Match Details; "No matches found" means it doesn\'t match.',
      },
      {
        question: "What regex flavor does this tool use?",
        answer:
          "This tool uses JavaScript's native RegExp engine — the same regex flavor used in browsers and Node.js. Syntax can differ from PCRE, Python, or .NET regular expressions.",
      },
      {
        question: "What's the difference between the g flag on and off?",
        answer:
          "With the g (global) flag, the tool finds and highlights every match in the test string. Without it, only the first match is shown, matching how JavaScript's RegExp behaves by default.",
      },
      {
        question: "Is this regex tester free?",
        answer:
          "Yes. Like every tool on CleanTextly, it's completely free to use with no sign-up required.",
      },
      {
        question: "Is my regex or test data sent to a server?",
        answer:
          "No. Your regex and test data are processed locally in your browser using JavaScript's built-in RegExp engine — nothing is ever uploaded, logged, or sent to a server.",
      },
    ],
    relatedTools: [
      "/tools/find-and-replace",
      "/tools/case-converter",
      "/tools/html-encoder-decoder",
    ],
  },
  "/tools/html-formatter": {
    introduction:
      "CleanTextly's HTML Formatter beautifies messy, minified, or inconsistently indented HTML into clean, readable markup — entirely in your browser. \"HTML formatter\" and \"HTML beautifier\" both describe the same kind of tool: paste your HTML, pick an indentation style, and get consistently structured markup back, with script, style, and pre content left exactly as written since their whitespace is meaningful. Formatting only changes indentation and layout — it doesn't check whether your HTML is valid, so a formatted result can still contain markup mistakes.",
    features: [
      {
        title: "Consistent Indentation",
        description:
          "Nested elements are indented consistently based on their depth, so deeply nested markup is easy to scan at a glance.",
      },
      {
        title: "Readable, Not Line-by-Line",
        description:
          'An element containing only text is kept on one line — e.g. <h1>Hello</h1> — rather than being split across three lines, matching how HTML is conventionally hand-formatted.',
      },
      {
        title: "Script, Style & Pre Left Untouched",
        description:
          "Content inside <script>, <style>, <pre>, and <textarea> is preserved exactly as written, since reformatting it could change what the JavaScript, CSS, or preformatted text actually means.",
      },
      {
        title: "Choice of Indentation",
        description: "Format with 2 spaces, 4 spaces, or tabs, to match your project's style.",
      },
      {
        title: "Handles Imperfect HTML Gracefully",
        description:
          "Unclosed or mismatched tags are formatted as gracefully as possible instead of crashing the page or destroying your content.",
      },
      {
        title: "100% Private",
        description:
          "Your HTML is formatted locally in your browser and is never uploaded, logged, or sent to a server.",
      },
    ],
    howToUse: [
      {
        title: "Paste your HTML",
        description: "Add the HTML you want to format into the HTML Input box.",
      },
      {
        title: "Choose an indentation style",
        description: "Pick 2 spaces, 4 spaces, or Tab from the Indentation selector.",
      },
      {
        title: "Click Format",
        description:
          "Formatting runs on demand rather than as you type, so pasting or editing large HTML stays smooth.",
      },
      {
        title: "Copy or download",
        description: "Copy the formatted HTML to your clipboard, or download it as an .html file.",
      },
    ],
    example: {
      title: "Beautifying a Minified Snippet",
      inputLabel: "Minified HTML",
      outputLabel: "Formatted HTML",
      input: "<div><h1>Hello</h1><p>This is a test.</p></div>",
      output: "<div>\n  <h1>Hello</h1>\n  <p>This is a test.</p>\n</div>",
    },
    useCases: [
      {
        title: "Reading Minified HTML",
        description:
          "Paste HTML copied from a browser's dev tools or a minified build output to see its actual structure.",
      },
      {
        title: "Cleaning Up Hand-Written Markup",
        description:
          "Beautify inconsistently indented HTML written or edited by hand into a clean, uniform style.",
      },
      {
        title: "Reviewing HTML Snippets",
        description:
          "Format a snippet from an email template, CMS, or API response before reviewing or reusing it.",
      },
      {
        title: "Preparing Code for Documentation",
        description:
          "Pretty-print HTML before pasting it into documentation, a code review, or a support ticket.",
      },
    ],
    faqs: [
      {
        question: "What is an HTML formatter?",
        answer:
          "An HTML formatter (also called an HTML beautifier) takes HTML markup and rewrites it with consistent indentation and line breaks, making it easier to read without changing what the page actually renders.",
      },
      {
        question: "How do I format HTML?",
        answer:
          "Paste your HTML into the HTML Input box, choose an indentation style, and click Format — the beautified result appears in the Formatted HTML box.",
      },
      {
        question: "How do I beautify HTML?",
        answer:
          '"Beautify" and "format" mean the same thing here — paste your HTML and click Format to get clean, consistently indented markup.',
      },
      {
        question: "How do I pretty print HTML?",
        answer:
          "Pretty printing HTML just means formatting it with readable indentation. Paste your markup into this tool and click Format to pretty print it instantly.",
      },
      {
        question: "Is this HTML formatter free?",
        answer:
          "Yes. Like every tool on CleanTextly, it's completely free to use with no sign-up required.",
      },
      {
        question: "Does this HTML formatter upload my code?",
        answer:
          "No. Formatting happens entirely in your browser — your HTML is never uploaded, logged, or sent to a server.",
      },
      {
        question: "What is the difference between an HTML formatter and an HTML beautifier?",
        answer:
          'There isn\'t really one — "HTML formatter" and "HTML beautifier" are two common names for the same kind of tool: something that reformats HTML with consistent indentation and structure.',
      },
      {
        question: "Can I format HTML online?",
        answer:
          "Yes — this tool runs entirely in your browser, so you can format HTML online without installing anything or sending your markup anywhere.",
      },
      {
        question: "Does formatting mean my HTML is valid?",
        answer:
          "No. Formatting only reorganizes indentation and whitespace — it doesn't check your HTML against the HTML specification, so formatted markup can still contain mistakes like unclosed or mismatched tags.",
      },
    ],
    relatedTools: [
      "/tools/html-encoder-decoder",
      "/tools/regex-tester",
      "/tools/url-encoder-decoder",
    ],
  },
  "/tools/xml-formatter": {
    introduction:
      "CleanTextly's XML Formatter beautifies messy, minified, or inconsistently indented XML into clean, readable markup — entirely in your browser. \"XML formatter,\" \"XML beautifier,\" and \"pretty-print XML\" all describe the same formatting task: paste your XML, pick an indentation style, and get consistently structured markup back, with the XML declaration, comments, CDATA sections, and entity references preserved exactly. Because XML is stricter than HTML, malformed input — mismatched tags, an unterminated attribute, an invalid XML declaration — is reported as a clear error instead of being silently guessed at.",
    features: [
      {
        title: "Consistent Indentation",
        description:
          "Nested elements are indented consistently based on their depth, so deeply nested XML is easy to scan at a glance.",
      },
      {
        title: "Compact Where It Should Be",
        description:
          'An element containing only text stays on one line — e.g. <name>John</name> — and mixed content like <p>Hello <b>World</b>!</p> stays inline too, rather than being split across several lines and picking up whitespace that was never there.',
      },
      {
        title: "XML Declaration, Comments & CDATA Preserved",
        description:
          "The <?xml ... ?> declaration, comments, and CDATA sections are kept exactly as written — CDATA content in particular is never reformatted or reinterpreted as markup, even if it contains characters like < and > .",
      },
      {
        title: "Self-Closing Elements Stay Self-Closing",
        description:
          'An element written as <item id="1"/> is formatted as <item id="1"/>, not expanded into <item id="1"></item>.',
      },
      {
        title: "Choice of Indentation",
        description: "Format with 2 spaces, 4 spaces, or tabs, to match your project's style.",
      },
      {
        title: "Clear Errors for Malformed XML",
        description:
          "XML is stricter than HTML — a mismatched closing tag, an unterminated attribute, or a duplicated XML declaration produces a specific, readable error instead of guessed-at output.",
      },
      {
        title: "100% Private",
        description:
          "Your XML is formatted locally in your browser and is never uploaded, logged, or sent to a server.",
      },
    ],
    howToUse: [
      {
        title: "Paste your XML",
        description:
          "Add the XML you want to format into the XML Input box — it formats automatically once you paste.",
      },
      {
        title: "Choose an indentation style",
        description: "Pick 2 spaces, 4 spaces, or Tab from the Indentation selector.",
      },
      {
        title: "Click Format after editing",
        description:
          "If you type or edit the XML by hand, click Format to refresh the output — formatting doesn't run on every keystroke.",
      },
      {
        title: "Copy or download",
        description: "Copy the formatted XML to your clipboard, or download it as an .xml file.",
      },
    ],
    example: {
      title: "Beautifying Minified XML",
      inputLabel: "Minified XML",
      outputLabel: "Formatted XML",
      input:
        "<root><item><name>John</name><age>25</age></item><item><name>Jane</name><age>30</age></item></root>",
      output:
        "<root>\n  <item>\n    <name>John</name>\n    <age>25</age>\n  </item>\n  <item>\n    <name>Jane</name>\n    <age>30</age>\n  </item>\n</root>",
    },
    useCases: [
      {
        title: "Reading Minified XML",
        description:
          "Paste an XML API response, config file, or export to see its actual structure instead of one long unreadable line.",
      },
      {
        title: "Cleaning Up Hand-Written XML",
        description:
          "Beautify inconsistently indented XML written or edited by hand into a clean, uniform style.",
      },
      {
        title: "Reviewing XML Feeds & Configs",
        description:
          "Format an RSS/Atom feed, SOAP payload, Maven pom.xml, or Android layout XML before reviewing or debugging it.",
      },
      {
        title: "Catching Structural Mistakes",
        description:
          "A mismatched or unterminated tag surfaces as a clear error, helping you spot structural problems before using the XML elsewhere.",
      },
    ],
    faqs: [
      {
        question: "What is an XML formatter?",
        answer:
          "An XML formatter (also called an XML beautifier or XML pretty printer) takes XML data and rewrites it with consistent indentation and line breaks, making it easier to read without changing what the document actually contains.",
      },
      {
        question: "How do I format XML online?",
        answer:
          "Paste your XML into the XML Input box — it formats automatically. If you edit it afterward, click Format to refresh the result, all in your browser with no upload required.",
      },
      {
        question: "How do I beautify XML?",
        answer:
          '"Beautify" and "format" mean the same thing here — paste your XML and it\'s pretty-printed instantly with consistent indentation.',
      },
      {
        question: "What is the difference between an XML formatter, beautifier, and pretty printer?",
        answer:
          "There isn't really one — \"XML formatter,\" \"XML beautifier,\" and \"XML pretty printer\" are different names for the same kind of tool: something that reformats XML with consistent indentation and structure.",
      },
      {
        question: "Is this XML formatter free?",
        answer:
          "Yes. Like every tool on CleanTextly, it's completely free to use with no sign-up required.",
      },
      {
        question: "Does this XML formatter upload my data?",
        answer:
          "No. Formatting happens entirely in your browser — your XML is never uploaded, logged, or sent to a server.",
      },
      {
        question: "Why did formatting show an error instead of output?",
        answer:
          "XML is strict about well-formedness. A mismatched or unterminated tag, an unterminated attribute value, a malformed comment or CDATA section, or more than one XML declaration will show a specific error rather than a guessed-at, potentially misleading result.",
      },
      {
        question: "Does formatting mean my XML is valid?",
        answer:
          "Formatting checks that your XML is well-formed enough to safely restructure — it isn't a full schema/DTD validator, so formatted XML can still fail validation against a specific schema even though it formats successfully.",
      },
      {
        question: "What does it mean to pretty-print XML?",
        answer:
          "Pretty-printing XML means rewriting it with line breaks and indentation added so its nested structure is easy to read — it's the same result this tool produces when you format your XML, just described with a different verb.",
      },
    ],
    relatedTools: [
      "/tools/html-formatter",
      "/tools/json-formatter",
      "/tools/html-encoder-decoder",
      "/tools/xml-minifier",
      "/tools/yaml-to-json",
    ],
  },
  "/tools/xml-minifier": {
    introduction:
      "CleanTextly's XML Minifier compresses XML into compact markup by stripping unnecessary formatting whitespace — entirely in your browser. \"XML minifier,\" \"XML compressor,\" and \"minify XML\" all describe the same job: paste pretty-printed or messy XML and get it back on as few characters as possible, with the XML declaration, comments, CDATA sections, entities, and every piece of meaningful text preserved exactly. This is a minifier, not a validator — it doesn't check your XML against a schema or DTD, and it never pretty-prints or reformats the result.",
    features: [
      {
        title: "Removes Only Formatting Whitespace",
        description:
          "Indentation and line breaks between elements are stripped away, while any text node that actually contains data is left completely untouched.",
      },
      {
        title: "Preserves Meaningful Text Exactly",
        description:
          'Mixed content like <p>Hello <b>World</b>!</p> keeps its exact spacing — minifying never glues words or tags together that were meant to stay apart.',
      },
      {
        title: "XML Declaration, Comments & CDATA Preserved",
        description:
          "The <?xml ... ?> declaration, comments, and CDATA sections are kept exactly as written — CDATA content in particular is never reformatted or reinterpreted as markup, even if it contains characters like < and >.",
      },
      {
        title: "Self-Closing Elements Stay Self-Closing",
        description:
          'An element written as <item id="1" /> becomes <item id="1"/>, not <item id="1"></item> — minifying only removes whitespace, it never changes an element\'s shape.',
      },
      {
        title: "Attributes Preserved Exactly",
        description:
          'Multiple attributes stay correctly separated, and quoted attribute values keep their exact spacing and characters — including < or > inside a valid quoted value.',
      },
      {
        title: "Clear Errors for Malformed XML",
        description:
          "XML is strict about well-formedness — a mismatched closing tag, an unterminated attribute, or a duplicated XML declaration produces a specific, readable error instead of guessed-at output.",
      },
      {
        title: "100% Private",
        description:
          "Your XML is minified locally in your browser and is never uploaded, logged, or sent to a server.",
      },
    ],
    howToUse: [
      {
        title: "Paste your XML",
        description:
          "Add the XML you want to compress into the XML Input box — it minifies automatically once you paste.",
      },
      {
        title: "Click Minify after editing",
        description:
          "If you type or edit the XML by hand, click Minify to refresh the output — minifying doesn't run on every keystroke.",
      },
      {
        title: "Check the character counts",
        description:
          "Compare Input Characters and Output Characters to see how much smaller the minified XML is.",
      },
      {
        title: "Copy or download",
        description: "Copy the minified XML to your clipboard, or download it as a .txt file.",
      },
    ],
    example: {
      title: "Minifying Pretty-Printed XML",
      inputLabel: "Pretty-Printed XML",
      outputLabel: "Minified XML",
      input:
        "<root>\n  <item>\n    <name>John</name>\n    <age>25</age>\n  </item>\n</root>",
      output: "<root><item><name>John</name><age>25</age></item></root>",
    },
    useCases: [
      {
        title: "Compact Storage & Transmission",
        description:
          "Shrink XML config files, feeds, or payloads before storing them or sending them over a network.",
      },
      {
        title: "Minifying XML to a Single Line",
        description:
          "Turn multi-line, hand-formatted XML into one compact line for embedding in code, logs, or a config value.",
      },
      {
        title: "Reducing File Size Before Upload",
        description:
          "Compress an XML export or sitemap so it takes up less space, without changing what it contains.",
      },
      {
        title: "Preparing XML for APIs",
        description:
          "Minify a SOAP payload or XML API request body down to its essential bytes before sending it.",
      },
    ],
    faqs: [
      {
        question: "What is an XML minifier?",
        answer:
          "An XML minifier (also called an XML compressor) removes unnecessary formatting whitespace — indentation and line breaks — from XML, producing a smaller file that represents exactly the same structure and data.",
      },
      {
        question: "How do I minify XML online?",
        answer:
          "Paste your XML into the XML Input box — it minifies automatically. If you edit it afterward, click Minify to refresh the result, all in your browser with no upload required.",
      },
      {
        question: "Does minifying XML change its structure or data?",
        answer:
          "No. Minifying only removes insignificant formatting whitespace between elements. Every element, attribute, comment, CDATA section, and piece of meaningful text is preserved exactly as it was.",
      },
      {
        question: "Will minifying break text that relies on spacing, like <p>Hello <b>World</b>!</p>?",
        answer:
          "No. Any text node that contains real content is left completely untouched, so meaningful spacing around inline elements is always preserved exactly.",
      },
      {
        question: "What's the difference between minifying and compressing XML?",
        answer:
          '"Minify" and "compress" are used interchangeably here — both mean stripping formatting whitespace to shrink the file. This tool doesn\'t apply binary compression (like gzip); it produces smaller, still-readable XML text.',
      },
      {
        question: "Is this XML minifier free?",
        answer:
          "Yes. Like every tool on CleanTextly, it's completely free to use with no sign-up required.",
      },
      {
        question: "Does this XML minifier upload my data?",
        answer:
          "No. Minifying happens entirely in your browser — your XML is never uploaded, logged, or sent to a server.",
      },
      {
        question: "Why did minifying show an error instead of output?",
        answer:
          "XML is strict about well-formedness. A mismatched or unterminated tag, an unterminated attribute value, a malformed comment or CDATA section, or more than one XML declaration will show a specific error rather than a guessed-at, potentially misleading result.",
      },
      {
        question: "Does minifying successfully mean my XML is valid?",
        answer:
          "Minifying checks that your XML is well-formed enough to safely compress — it isn't a full schema/DTD validator, so minified XML can still fail validation against a specific schema even though it minifies successfully.",
      },
    ],
    relatedTools: [
      "/tools/xml-formatter",
      "/tools/json-formatter",
      "/tools/html-encoder-decoder",
      "/tools/yaml-to-json",
    ],
  },
  "/tools/slug-generator": {
    introduction:
      "CleanTextly's Slug Generator is a free, browser-based URL slug generator that turns a title or any text into a clean slug — the readable part of a web address that identifies a page, like the last segment of /blog/how-to-build-a-website. Type or paste your text and the slug updates as you type: lowercase, accents removed, punctuation stripped, and words joined with single hyphens. Everything runs locally in your browser, so nothing you enter is uploaded.",
    features: [
      {
        title: "Live Slug Generation",
        description:
          "The slug updates instantly as you type or paste — there's no button to click and no page reload.",
      },
      {
        title: "Clean, Predictable Output",
        description:
          "Text is lowercased, punctuation and symbols are removed, and spaces, underscores, and repeated hyphens become a single hyphen. Slugs never start or end with a hyphen.",
      },
      {
        title: "Accent Handling",
        description:
          "Accented Latin letters are converted to plain letters, so \"Café\" becomes \"cafe\" and \"Crème brûlée\" becomes \"creme-brulee\". Letters like ß and ø are converted too.",
      },
      {
        title: "One Slug per Line",
        description:
          "Enter several titles, one per line, and get one slug per line in the same order. Blank lines stay blank so your lists stay aligned.",
      },
      {
        title: "Works With Other Scripts",
        description:
          "Text in non-Latin scripts such as Cyrillic, Greek, Devanagari, or Japanese is kept as-is rather than being guessed at or dropped.",
      },
      {
        title: "100% Private",
        description:
          "Slugs are generated locally in your browser. Your text is never uploaded, logged, or stored anywhere.",
      },
    ],
    howToUse: [
      {
        title: "Enter your title or text",
        description:
          "Type or paste a page title, post title, or any text into the input box. Use Paste to insert from your clipboard.",
      },
      {
        title: "Check the generated slug",
        description:
          "The URL slug appears right away in the output box. To convert several titles at once, put each on its own line.",
      },
      {
        title: "Copy it into your URL",
        description:
          "Click Copy Output and paste the slug into your CMS, router, or file name. Use Clear to start over.",
      },
    ],
    example: {
      title: "Turn a title into a URL slug",
      inputLabel: "Title",
      outputLabel: "Slug",
      input: "How to Convert YAML to JSON – A Practical Guide",
      output: "how-to-convert-yaml-to-json-a-practical-guide",
    },
    useCases: [
      {
        title: "Blog Post URLs",
        description:
          "Create a readable URL for a new article from its headline, e.g. 10 Best Tools for Web Developers! becomes 10-best-tools-for-web-developers.",
      },
      {
        title: "Web Pages and Product Pages",
        description:
          "Generate consistent slugs for landing pages, category pages, and product names so your URL structure stays tidy.",
      },
      {
        title: "CMS and Static Site Content",
        description:
          "Get a ready-to-paste slug for WordPress, Ghost, Markdown files, or any framework that builds routes from a slug field.",
      },
      {
        title: "File Names and Identifiers",
        description:
          "Use the same lowercase, hyphenated format for file names, anchors, or IDs — for example Café & Restaurant Guide becomes cafe-restaurant-guide.",
      },
      {
        title: "Batch Slug Lists",
        description:
          "Paste a list of titles from a content plan or spreadsheet column and get a matching list of slugs in one step.",
      },
    ],
    faqs: [
      {
        question: "What is a URL slug?",
        answer:
          "A URL slug is the human-readable part of a web address that identifies a specific page. In https://example.com/blog/how-to-build-a-website, the slug is how-to-build-a-website.",
      },
      {
        question: "What is a slug generator?",
        answer:
          "A slug generator converts a title or other text into a URL-friendly slug — typically lowercase, with punctuation removed and words separated by hyphens.",
      },
      {
        question: "How do I create a URL slug?",
        answer:
          "Enter your title in the input box and copy the generated slug. Doing it by hand means lowercasing the text, removing punctuation, and replacing spaces with hyphens.",
      },
      {
        question: "Should URL slugs be lowercase?",
        answer:
          "Lowercase is the safest convention. Paths can be case-sensitive on some servers, so a single consistent lowercase format avoids duplicate or mismatched URLs.",
      },
      {
        question: "Should spaces be replaced with hyphens?",
        answer:
          "Yes. Spaces aren't valid in URLs and get encoded as %20, which is hard to read. Hyphens keep words visually separate and are the common convention for slugs.",
      },
      {
        question: "Should punctuation be removed from a URL slug?",
        answer:
          "Generally yes. Characters like commas, question marks, ampersands, and quotes have special meaning in URLs or need encoding. Removing them keeps the slug short and readable. This tool also drops apostrophes, so \"Don't\" becomes \"dont\".",
      },
      {
        question: "Should I remove stop words from a slug?",
        answer:
          "It's optional. Words like \"the\", \"a\", and \"of\" can make a slug longer, but removing them can also change its meaning. This tool keeps them, so you can shorten the slug yourself if you want to.",
      },
      {
        question: "Can I use numbers in a URL slug?",
        answer:
          "Yes. Numbers are valid and kept as-is, so \"10 Ways to Improve CSS\" becomes 10-ways-to-improve-css.",
      },
      {
        question: "Are URL slugs case-sensitive?",
        answer:
          "The domain part of a URL is not case-sensitive, but the path — which includes the slug — can be, depending on the server. Using lowercase everywhere avoids surprises.",
      },
      {
        question: "What happens to accents and non-English characters?",
        answer:
          "Accented Latin letters are converted to plain letters (é becomes e). Letters from other scripts, such as Cyrillic or Japanese, are kept as they are rather than transliterated. Browsers may show them percent-encoded when copied into a URL, so check how your platform handles them.",
      },
      {
        question: "Is my text uploaded anywhere?",
        answer:
          "No. Slugs are generated locally in your browser. Your text is never sent to a server or stored.",
      },
      {
        question: "Can I use this slug generator for blog posts and web pages?",
        answer:
          "Yes. It works for blog posts, landing pages, product pages, and any other content that needs a readable URL slug. A clean slug makes a URL easier to read and share, but it isn't a ranking guarantee on its own.",
      },
    ],
    relatedTools: [
      "/tools/case-converter",
      "/tools/remove-extra-spaces",
      "/tools/find-and-replace",
      "/tools/character-counter",
      "/tools/url-encoder-decoder",
    ],
  },
}
