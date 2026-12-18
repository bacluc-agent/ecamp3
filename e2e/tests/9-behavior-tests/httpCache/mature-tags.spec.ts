import { test, expect } from '@playwright/test'
import { readFileSync } from 'fs'

test('httpCache categories spec keeps its mature tags', { tag: '@mature' }, () => {
  const source = readFileSync(new URL('./categories.spec.ts', import.meta.url), 'utf8')
  const matureTags = source.match(/\{ tag: '@mature' \}/g) ?? []
  expect(matureTags).toHaveLength(6)
})
