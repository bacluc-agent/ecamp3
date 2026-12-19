import { test, expect } from '@playwright/test'
import { readFileSync } from 'fs'
import path from 'path'

test('httpCache categories spec keeps its mature tags', { tag: '@mature' }, () => {
  const source = readFileSync(path.join(__dirname, 'categories.spec.ts'), 'utf8')
  const matureTags = source.match(/\{ tag: '@mature' \}/g) ?? []
  expect(matureTags).toHaveLength(6)
})
