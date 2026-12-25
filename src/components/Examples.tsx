import { splitExamples } from '../lib/examples'

/** A word's example sentences, each in its own quotes. */
export default function Examples({ text, className = '' }: { text?: string; className?: string }) {
  const list = splitExamples(text)
  if (list.length === 0) return null
  if (list.length === 1) return <p className={`whitespace-pre-line italic ${className}`}>“{list[0]}”</p>
  return (
    <ul className={`flex flex-col gap-3 ${className || 'my-1'}`}>
      {list.map((s, i) => (
        <li key={i} className="whitespace-pre-line border-l-2 border-line pl-3 italic">
          “{s}”
        </li>
      ))}
    </ul>
  )
}
