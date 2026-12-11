import { describe, expect, it } from 'vitest'
import { blankPlaceholders, blanksLabel, fillPlaceholders, markPlaceholders, placeholderParts } from '../app/utils/templatePlaceholders'

describe('blankPlaceholders', () => {
  it('lists each empty placeholder once', () => {
    expect(blankPlaceholders('{name:a} and {name:b} broke {rule}, said {name:a}', { 'name:b': 'Sam', 'rule': ' ' })).toEqual(['name:a', 'rule'])
  })

  it('is empty once everything is filled', () => {
    expect(blankPlaceholders('Hi {name}', { name: 'Sam' })).toEqual([])
  })

  it('counts blanks in words', () => {
    expect(blanksLabel(1)).toBe('1 blank')
    expect(blanksLabel(3)).toBe('3 blanks')
  })
})

describe('fillPlaceholders', () => {
  it('swaps filled placeholders and leaves empty ones', () => {
    expect(fillPlaceholders('Hi {name}, from {server}', { name: 'Sam', server: ' ' })).toBe('Hi Sam, from {server}')
  })
})

describe('tagged placeholders', () => {
  it('splits a tag off the label', () => {
    expect(placeholderParts('name:a')).toEqual({ label: 'name', tag: 'a' })
    expect(placeholderParts('name')).toEqual({ label: 'name', tag: '' })
    expect(placeholderParts('time: 5 mins')).toEqual({ label: 'time: 5 mins', tag: '' })
  })

  it('fills each tag separately and drops tags from empty ones', () => {
    expect(fillPlaceholders('{name:a} reported {name:b} to {name}', { 'name:a': 'Sam' })).toBe('Sam reported {name} to {name}')
  })
})

describe('markPlaceholders', () => {
  it('turns placeholders in text into placeholder nodes', () => {
    expect(markPlaceholders([['p', {}, 'Hi {name}!']])).toEqual([
      ['p', {}, 'Hi ', ['template-placeholder', { name: 'name' }], '!'],
    ])
  })

  it('leaves code alone', () => {
    const code = ['p', {}, ['code', {}, '{name}']] as const
    expect(markPlaceholders([[...code]])).toEqual([[...code]])
  })

  it('only marks snippets when asked to', () => {
    const nodes = [
      ['p', {}, 'Guide {x}'],
      ['template-snippet', { title: 'A' }, ['p', {}, 'Hi {name}']],
    ] as Parameters<typeof markPlaceholders>[0]
    expect(markPlaceholders(nodes, true)).toEqual([
      ['p', {}, 'Guide {x}'],
      ['template-snippet', { title: 'A' }, ['p', {}, 'Hi ', ['template-placeholder', { name: 'name' }]]],
    ])
  })
})
