import { expect, test } from 'bun:test'
import { toHtml } from 'hast-util-to-html'
import { codeToHTML } from '../src'
import { highlightLine } from '../src/highlightLine'
import { highlightWord } from '../src/highlightWord'

test('marks words and only the requested line in serialized code', () => {
  expect(toHtml(highlightWord({ type: 'text', value: '__marked__' }))).toBe(
    '<span class="highlight-word">marked</span>'
  )
  const html = codeToHTML('a\nb', 'tsx', '2')
  expect(html).toContain('data-line="1"')
  expect(html).toContain('data-highlighted="false"')
  expect(html).toContain('data-line="2"')
  expect(html).toContain('data-highlighted="true"')
})

// Checked by the strict test project without executing invalid input.
type Word = Parameters<typeof highlightWord>[0]
type Line = Parameters<typeof highlightLine>
type MustBeFalse<T extends false> = T
export type RejectRawHTML = MustBeFalse<'word' extends Word ? true : false>
export type RejectStringLine = MustBeFalse<
  [{ type: 'text'; value: 'word' }, ['1']] extends Line ? true : false
>
