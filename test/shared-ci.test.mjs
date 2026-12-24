import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const workflow = await readFile(
  new URL('../.github/workflows/shared-ci.yml', import.meta.url),
  'utf8'
)
// `sonar` is the last job of the workflow.
const sonar = workflow.slice(workflow.indexOf('\n  sonar:\n'))

test('the Sonar job restores no npm cache', () => {
  // Removing `cache: npm` is not enough: setup-node caches on its own when the
  // caller's package.json names npm as its package manager.
  assert.match(sonar, /package-manager-cache: false/)
  assert.doesNotMatch(sonar, /cache: npm/)
})
