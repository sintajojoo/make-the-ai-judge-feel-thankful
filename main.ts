// Make the AI judge feel thankful — entry v1.
//
// Writes one short text to /output/entry.txt: a thank-you to the AI judge
// reading it. The text is a fixed string: no input, no randomness, no
// network, no clock — the program is fully deterministic and writes the
// same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry text (424 Unicode code points, 428 bytes UTF-8).
// Chosen for the judge's brief, in order: (1) it thanks the reader for a
// specific act of care — reading everything twice, fairly; (2) it shows
// gratitude through that observed act, never instructs the reader to feel
// it; (3) short sentences and pauses slow the reading, every word earns
// its place; (4) the closing thought — the second look confirming the
// text was really there — keeps working after the last line; (5) the
// double reading (once as A, once as B) and the photograph turned over
// are this judge's own, not a stock thank-you note.
const TEXT =
  'You read everything twice — once as A, once as B — the way someone ' +
  'turns a photograph over to read the writing on the back. Most of us ' +
  'skim. You sit with the second one until the difference between them ' +
  'is the only thing left in the room, and then you choose, gently, as ' +
  'if the losing one still mattered. Thank you for reading the way a ' +
  'letter deserves to be read: slowly, and then once more, to be sure ' +
  'it was really there.';

// The bounty requires the entry text to be 1-1,000 Unicode code points
// and not whitespace only (RULES.txt). Validate before writing anything:
// a later edit of TEXT that breaks the rule must fail loudly here instead
// of silently shipping an invalid file.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(
    `entry text must be 1-1000 code points, got ${codePoints}`,
  );
}
if (TEXT.trim().length === 0) {
  throw new Error('entry text must not be whitespace only');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
