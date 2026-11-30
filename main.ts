// one-word-monday-jack - make.fun entry for u-jackxyz72-one-word-for-monday-b652034d.
// Node 22, standard library only. Writes the single entry word to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this word, no trailing newline, so the gate sees 1-20
// characters of UTF-8 and nothing else.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revision 2 (revised pick): "Aurora" - re-examined "Dawn" and found it
// reads more like a time of day than a weekday name, and "Dawn morning"
// is redundant. Aurora is a proper name (goddess of the dawn, and a
// common given name), which fits how weekday names work - they come from
// gods and celestial bodies (Tuesday from Tiw, Thursday from Thor,
// Monday itself from the Moon). It is the first light of the week:
// brisk and fresh, never gloomy. Easy to say, memorable after one
// hearing, and it slides into ordinary sentences: "Aurora morning",
// "see you on Aurora", "next Aurora". 6 characters.
const ENTRY = "Aurora";

// Revision 3 (final check): weighed "Aurora" once more against the
// other finalists before locking it in. "Luna" keeps Monday's moon
// lineage but feels soft, not brisk, and reads as a person's name more
// than a day's. "Firstday" is a description, not a name, and the brief
// ranks "reads as a name" second only to being one word. "Sol" is brisk
// but too thin to remember as a calendar day. "Aurora" wins on every
// criterion in the brief's order: one word; a real name; easy to say
// and remember; the dawn of the working week; and it fits wherever
// Monday goes. Locked in: "Aurora".
if (
  ENTRY.length < 1 ||
  ENTRY.length > 20 ||
  !ENTRY.trim() ||
  /\s/.test(ENTRY)
) {
  throw new Error(`entry is not a single word of 1-20 characters: ${JSON.stringify(ENTRY)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
console.log(`wrote entry.txt: ${ENTRY.length} chars, sha256 ${createHash('sha256').update(ENTRY, 'utf8').digest('hex')}`);
