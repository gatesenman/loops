import test from 'node:test'
import assert from 'node:assert/strict'
import { validateLoopDraft, lintLoop } from '../../src/lib/validate.ts'

const draft = (over = {}, payload = {}) => ({
  id: 'd1', kind: 'loop', title: '示例', slug: '', description: '', category: '', tags: [], visibility: 'private',
  version: '1.0.0', variables: [], triggers: [], scope: { appliesTo: ['all'] },
  payload: { goal: 'g', instructions: 'i'.repeat(30), stopCondition: 's', maxIterations: 3, ...payload },
  ...over,
})
const loopAsset = (id, title, triggers) => ({ id, title, slug: id, triggers, kind: 'loop', tags: [], variables: [], payload: {}, scope: { appliesTo: ['all'] } })

test('最大迭代次数必须是整数：2.5 被拒绝，整数通过', () => {
  assert.ok(validateLoopDraft(draft({}, { maxIterations: 2.5 }), []).errors.some((e) => e.includes('整数')))
  assert.deepEqual(validateLoopDraft(draft({}, { maxIterations: 3 }), []).errors, [])
  assert.ok(validateLoopDraft(draft({}, { maxIterations: 0 }), []).errors.length === 1)
  assert.ok(validateLoopDraft(draft({}, { maxIterations: Infinity }), []).errors.length === 1)
})

test('lint 把小数迭代次数判为无效（warn），整数为 pass', () => {
  const lvl = (n) => lintLoop(draft({}, { maxIterations: n })).items.find((i) => i.label === '最大迭代').level
  assert.equal(lvl(2.5), 'warn')
  assert.equal(lvl(5), 'pass')
  assert.equal(lvl(undefined), 'warn')
})
