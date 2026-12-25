/*
  A word can have several example sentences. They're saved together in the one
  `example` text, one per line, each starting with "- ". Keeping a single text
  means older copies of the app, old backups and sync all still understand it.
*/

const BULLET = /^\s*[-–•*]+\s*/

/** "- One.\n- Two." → ["One.", "Two."] */
export function splitExamples(text: string | undefined): string[] {
  if (!text?.trim()) return []
  let t = text.replace(/\r\n?/g, '\n').trim()
  if (!BULLET.test(t)) {
    // No dash at the start. Dashes on later lines still count; otherwise each line is a sentence.
    if (!t.split('\n').some((l) => BULLET.test(l))) return t.split('\n').map((l) => l.trim()).filter(Boolean)
  } else {
    // "- One. - Two." typed on a single line.
    t = t.replace(/([.!?…]["”’')]*)[ \t]+-[ \t]+/g, '$1\n- ')
  }
  // A line without a dash carries on the sentence above it (e.g. a bit of dialogue).
  const out: string[] = []
  for (const line of t.split('\n')) {
    if (BULLET.test(line) || out.length === 0) out.push(line.replace(BULLET, '').trim())
    else out[out.length - 1] += `\n${line.trim()}`
  }
  return out.map((s) => s.trim()).filter(Boolean)
}

/** ["One.", "Two."] → "- One.\n- Two." A single one-line sentence is saved as it is. */
export function joinExamples(sentences: string[]): string | undefined {
  const list = sentences.map((s) => s.trim()).filter(Boolean)
  if (list.length === 0) return undefined
  if (list.length === 1 && !list[0].includes('\n')) return list[0]
  // Text pasted in with its own dashes keeps them, so it splits up too.
  return list.map((s) => (BULLET.test(s) ? s : `- ${s}`)).join('\n')
}
