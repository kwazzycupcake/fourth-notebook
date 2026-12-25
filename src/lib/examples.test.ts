import { describe, expect, it } from 'vitest'
import { joinExamples, splitExamples } from './examples'

describe('example sentences', () => {
  it('leaves one plain sentence alone, dashes inside it included', () => {
    expect(splitExamples('A well-read man - rare, these days.')).toEqual(['A well-read man - rare, these days.'])
    expect(splitExamples(undefined)).toEqual([])
    expect(splitExamples('  ')).toEqual([])
  })

  it('splits the "- " lists already saved', () => {
    expect(splitExamples('- His theories.\n- Jake: Hello sir.')).toEqual(['His theories.', 'Jake: Hello sir.'])
    expect(splitExamples('His theories.\n-Jake: Hello sir.')).toEqual(['His theories.', 'Jake: Hello sir.'])
    expect(splitExamples('- His theories. - Jake: Hello sir.')).toEqual(['His theories.', 'Jake: Hello sir.'])
    expect(splitExamples('One.\n\nTwo.')).toEqual(['One.', 'Two.'])
  })

  it('keeps dialogue over several lines together', () => {
    const list = ['His theories.', 'Jake: Hello sir.\nHolt: You want something.']
    expect(splitExamples(joinExamples(list))).toEqual(list)
    expect(splitExamples(joinExamples([list[1]]))).toEqual([list[1]])
  })

  it('joins, dropping blanks', () => {
    expect(joinExamples(['', ' '])).toBeUndefined()
    expect(joinExamples([' One. ', ''])).toBe('One.')
    expect(joinExamples(['One.', 'Two.'])).toBe('- One.\n- Two.')
    expect(splitExamples(joinExamples(['- One.\n- Two.', 'Three.']))).toEqual(['One.', 'Two.', 'Three.'])
  })
})
